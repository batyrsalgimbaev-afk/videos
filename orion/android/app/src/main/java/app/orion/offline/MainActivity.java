package app.orion.offline;

import android.Manifest;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Color;
import android.graphics.Matrix;
import android.media.ExifInterface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.util.Base64;
import android.util.Log;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.view.inputmethod.InputMethodManager;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Орион Офлайн: the web app (assets/web) runs in a WebView served from a local https origin
 * with cross-origin isolation, so the AI engine can use threads and Python can wait for input().
 * Native parts: camera and gallery, speech recognition, keep-screen-on, back button, widget actions.
 */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String START = "https://" + HOST + "/index.html";
    static final int REQ_FILE = 1, REQ_FILE_CAM = 2, REQ_WIDGET_CAM = 3, REQ_MIC = 4;
    static boolean crashed = false;

    private WebView web;
    private ValueCallback<Uri[]> fileCb;
    private Uri camUri;
    private SpeechRecognizer recognizer;
    private String voiceLang = "ru-RU";
    private boolean pageReady = false;
    private final List<String> pending = new ArrayList<>();
    private static final Map<String, String> MIME = new HashMap<>();

    static {
        MIME.put("html", "text/html");
        MIME.put("js", "text/javascript");
        MIME.put("mjs", "text/javascript");
        MIME.put("css", "text/css");
        MIME.put("json", "application/json");
        MIME.put("wasm", "application/wasm");
        MIME.put("zip", "application/zip");
        MIME.put("whl", "application/zip");
        MIME.put("png", "image/png");
        MIME.put("jpg", "image/jpeg");
        MIME.put("svg", "image/svg+xml");
        MIME.put("webmanifest", "application/manifest+json");
        MIME.put("woff2", "font/woff2");
        MIME.put("woff", "font/woff");
        MIME.put("ttf", "font/ttf");
        MIME.put("txt", "text/plain");
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.BLACK);
        getWindow().setNavigationBarColor(Color.BLACK);
        makeWebView();
        handleIntent(getIntent());
    }

    private void makeWebView() {
        pageReady = false;
        web = new WebView(this);
        web.setBackgroundColor(Color.BLACK);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(true);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.setWebViewClient(new Client());
        web.setWebChromeClient(new Chrome());
        web.addJavascriptInterface(new Bridge(), "OrionNative");
        web.loadUrl(crashed ? START + "?crashed=1" : START);
        crashed = false;
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleIntent(intent);
    }

    private void handleIntent(Intent i) {
        if (i == null) return;
        String a = i.getStringExtra("orion_action");
        if (a == null) return;
        i.removeExtra("orion_action");
        if ("camera".equals(a)) {
            openCamera(REQ_WIDGET_CAM);
            return;
        }
        js("window.OrionApp&&OrionApp.action(" + JSONObject.quote(a) + ")");
    }

    /* ---------- talking to the page ---------- */

    private void js(String code) {
        runOnUiThread(() -> {
            if (!pageReady || web == null) {
                pending.add(code);
                return;
            }
            web.evaluateJavascript(code, null);
        });
    }

    private void flush() {
        for (String c : pending) web.evaluateJavascript(c, null);
        pending.clear();
    }

    private void voice(String type, String text) {
        js("window.OrionApp&&OrionApp.voice(" + JSONObject.quote(type) + "," + JSONObject.quote(text == null ? "" : text) + ")");
    }

    /* ---------- local web server with cross-origin isolation ---------- */

    private class Client extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            return serve(u.getPath());
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost())) return false;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, u));
            } catch (Exception ignored) {
            }
            return true;
        }

        @Override
        public void onPageFinished(WebView v, String url) {
            pageReady = true;
            flush();
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            // usually: the model did not fit into the phone's memory. Start the page again, without auto-loading it.
            crashed = d.didCrash();
            ViewGroup p = (ViewGroup) v.getParent();
            if (p != null) p.removeView(v);
            v.destroy();
            if (v == web) web = null;
            runOnUiThread(MainActivity.this::makeWebView);
            return true;
        }
    }

    private WebResourceResponse serve(String path) {
        if (path == null || path.isEmpty() || path.equals("/")) path = "/index.html";
        Map<String, String> h = new HashMap<>();
        h.put("Cross-Origin-Opener-Policy", "same-origin");
        h.put("Cross-Origin-Embedder-Policy", "require-corp");
        h.put("Cross-Origin-Resource-Policy", "cross-origin");
        h.put("Access-Control-Allow-Origin", "*");
        h.put("Cache-Control", "no-cache");
        if (path.contains("..")) return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
        int dot = path.lastIndexOf('.');
        String ext = dot >= 0 ? path.substring(dot + 1).toLowerCase(Locale.ROOT) : "";
        String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
        try {
            InputStream in = getAssets().open("web" + path);
            boolean text = mime.startsWith("text/") || mime.contains("json") || mime.contains("javascript");
            return new WebResourceResponse(mime, text ? "UTF-8" : null, 200, "OK", h, in);
        } catch (IOException e) {
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
        }
    }

    /* ---------- photos ---------- */

    private class Chrome extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (fileCb != null) fileCb.onReceiveValue(null);
            fileCb = cb;
            if (p.isCaptureEnabled()) {
                if (!openCamera(REQ_FILE_CAM)) {
                    fileCb.onReceiveValue(null);
                    fileCb = null;
                }
                return true;
            }
            Intent i = new Intent(Intent.ACTION_GET_CONTENT);
            i.addCategory(Intent.CATEGORY_OPENABLE);
            i.setType("image/*");
            i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
            try {
                startActivityForResult(Intent.createChooser(i, "Выбери фото"), REQ_FILE);
            } catch (Exception e) {
                fileCb.onReceiveValue(null);
                fileCb = null;
            }
            return true;
        }

        @Override
        public void onPermissionRequest(PermissionRequest r) {
            runOnUiThread(r::deny); // the page never needs the camera or microphone directly
        }

        @Override
        public boolean onConsoleMessage(ConsoleMessage m) {
            Log.d("Orion", m.message());
            return true;
        }
    }

    private boolean openCamera(int req) {
        try {
            ContentValues cv = new ContentValues();
            cv.put(MediaStore.Images.Media.DISPLAY_NAME, "orion_" + System.currentTimeMillis() + ".jpg");
            cv.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
            cv.put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Orion");
            camUri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, cv);
            if (camUri == null) return false;
            Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
            i.putExtra(MediaStore.EXTRA_OUTPUT, camUri);
            i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
            startActivityForResult(i, req);
            return true;
        } catch (Exception e) {
            dropCam();
            return false;
        }
    }

    private void dropCam() {
        if (camUri != null) {
            try {
                getContentResolver().delete(camUri, null, null);
            } catch (Exception ignored) {
            }
        }
        camUri = null;
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_FILE) {
            Uri[] r = null;
            if (res == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int n = data.getClipData().getItemCount();
                    r = new Uri[n];
                    for (int k = 0; k < n; k++) r[k] = data.getClipData().getItemAt(k).getUri();
                } else if (data.getData() != null) {
                    r = new Uri[]{data.getData()};
                }
            }
            if (fileCb != null) fileCb.onReceiveValue(r);
            fileCb = null;
        } else if (req == REQ_FILE_CAM) {
            if (res == RESULT_OK && camUri != null) {
                if (fileCb != null) fileCb.onReceiveValue(new Uri[]{camUri});
            } else {
                dropCam();
                if (fileCb != null) fileCb.onReceiveValue(null);
            }
            fileCb = null;
        } else if (req == REQ_WIDGET_CAM) {
            if (res == RESULT_OK && camUri != null) {
                final Uri u = camUri;
                new Thread(() -> {
                    String d = photoData(u);
                    if (d != null) js("window.OrionApp&&OrionApp.photo(" + JSONObject.quote(d) + ")");
                }).start();
            } else {
                dropCam();
            }
        }
    }

    /** A photo as a small JPEG data URL: rotated upright, at most 1280 px. */
    private String photoData(Uri u) {
        try {
            BitmapFactory.Options o = new BitmapFactory.Options();
            o.inJustDecodeBounds = true;
            try (InputStream in = getContentResolver().openInputStream(u)) {
                BitmapFactory.decodeStream(in, null, o);
            }
            int max = Math.max(o.outWidth, o.outHeight), sample = 1;
            while (max / (sample * 2) >= 1280) sample *= 2;
            BitmapFactory.Options o2 = new BitmapFactory.Options();
            o2.inSampleSize = sample;
            Bitmap bm;
            try (InputStream in = getContentResolver().openInputStream(u)) {
                bm = BitmapFactory.decodeStream(in, null, o2);
            }
            if (bm == null) return null;
            int rot = 0;
            try (InputStream in = getContentResolver().openInputStream(u)) {
                int ori = new ExifInterface(in).getAttributeInt(ExifInterface.TAG_ORIENTATION, ExifInterface.ORIENTATION_NORMAL);
                rot = ori == ExifInterface.ORIENTATION_ROTATE_90 ? 90 : ori == ExifInterface.ORIENTATION_ROTATE_180 ? 180 : ori == ExifInterface.ORIENTATION_ROTATE_270 ? 270 : 0;
            } catch (Exception ignored) {
            }
            float k = Math.min(1f, 1280f / Math.max(bm.getWidth(), bm.getHeight()));
            Matrix m = new Matrix();
            m.postScale(k, k);
            if (rot != 0) m.postRotate(rot);
            Bitmap out = Bitmap.createBitmap(bm, 0, 0, bm.getWidth(), bm.getHeight(), m, true);
            ByteArrayOutputStream bo = new ByteArrayOutputStream();
            out.compress(Bitmap.CompressFormat.JPEG, 85, bo);
            return "data:image/jpeg;base64," + Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP);
        } catch (Exception e) {
            return null;
        }
    }

    /* ---------- voice messages ---------- */

    private void askMicThenListen() {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
            return;
        }
        listen(true);
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] perms, int[] res) {
        super.onRequestPermissionsResult(req, perms, res);
        if (req == REQ_MIC) {
            if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED) listen(true);
            else voice("error", "perm");
        }
    }

    private static String first(Bundle b) {
        ArrayList<String> r = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return r != null && !r.isEmpty() && r.get(0) != null ? r.get(0) : "";
    }

    private void destroyRecognizer() {
        if (recognizer != null) {
            try {
                recognizer.destroy();
            } catch (Exception ignored) {
            }
            recognizer = null;
        }
    }

    /** Listens once. Tries the offline recognizer first, then the phone's usual one. */
    private void listen(boolean preferOnDevice) {
        destroyRecognizer();
        final boolean onDevice = preferOnDevice && Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(this);
        if (!onDevice && !SpeechRecognizer.isRecognitionAvailable(this)) {
            voice("error", "unavail");
            return;
        }
        try {
            recognizer = onDevice ? SpeechRecognizer.createOnDeviceSpeechRecognizer(this) : SpeechRecognizer.createSpeechRecognizer(this);
        } catch (Exception e) {
            if (onDevice) listen(false);
            else voice("error", "unavail");
            return;
        }
        recognizer.setRecognitionListener(new RecognitionListener() {
            public void onReadyForSpeech(Bundle b) {
                voice("ready", "");
            }

            public void onBeginningOfSpeech() {
            }

            public void onRmsChanged(float v) {
            }

            public void onBufferReceived(byte[] b) {
            }

            public void onEndOfSpeech() {
            }

            public void onError(int code) {
                boolean noSpeech = code == SpeechRecognizer.ERROR_NO_MATCH || code == SpeechRecognizer.ERROR_SPEECH_TIMEOUT;
                if (onDevice && !noSpeech && code != SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) {
                    listen(false); // offline language pack missing, use the normal recognizer
                    return;
                }
                String c = noSpeech ? "nomatch"
                        : code == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "perm"
                        : (code == SpeechRecognizer.ERROR_NETWORK || code == SpeechRecognizer.ERROR_NETWORK_TIMEOUT || code == SpeechRecognizer.ERROR_SERVER) ? "net"
                        : code == SpeechRecognizer.ERROR_RECOGNIZER_BUSY ? "busy" : "other";
                voice("error", c);
                destroyRecognizer();
            }

            public void onResults(Bundle b) {
                String t = first(b);
                if (t.isEmpty()) voice("error", "nomatch");
                else voice("final", t);
                destroyRecognizer();
            }

            public void onPartialResults(Bundle b) {
                String t = first(b);
                if (!t.isEmpty()) voice("partial", t);
            }

            public void onEvent(int t, Bundle b) {
            }
        });
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, voiceLang);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        i.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
        try {
            recognizer.startListening(i);
        } catch (Exception e) {
            voice("error", "other");
            destroyRecognizer();
        }
    }

    /* ---------- bridge for the page ---------- */

    private class Bridge {
        @JavascriptInterface
        public boolean isApp() {
            return true;
        }

        @JavascriptInterface
        public boolean hasVoice() {
            return SpeechRecognizer.isRecognitionAvailable(MainActivity.this)
                    || (Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(MainActivity.this));
        }

        @JavascriptInterface
        public void startVoice(String lang) {
            voiceLang = (lang == null || lang.isEmpty()) ? "ru-RU" : lang;
            runOnUiThread(MainActivity.this::askMicThenListen);
        }

        @JavascriptInterface
        public void stopVoice() {
            runOnUiThread(() -> {
                if (recognizer != null) {
                    try {
                        recognizer.cancel();
                    } catch (Exception ignored) {
                    }
                }
                destroyRecognizer();
            });
        }

        @JavascriptInterface
        public void keepScreenOn(boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        @JavascriptInterface
        public void showKeyboard() {
            runOnUiThread(() -> {
                if (web == null) return;
                web.requestFocus();
                InputMethodManager im = (InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
                if (im != null) im.showSoftInput(web, InputMethodManager.SHOW_IMPLICIT);
            });
        }

        @JavascriptInterface
        public String version() {
            return "2";
        }
    }

    /* ---------- lifecycle ---------- */

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web == null) {
            super.onBackPressed();
            return;
        }
        web.evaluateJavascript("(window.OrionApp&&OrionApp.back())?'1':'0'", v -> {
            if (v == null || !v.contains("1")) moveTaskToBack(true); // keep the model loaded in the background
        });
    }

    @Override
    protected void onDestroy() {
        destroyRecognizer();
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
