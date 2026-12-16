package com.vrlounge.monkey;

import android.Manifest;
import android.app.Activity;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.webkit.RenderProcessGoneDetail;
import android.widget.Toast;
import java.io.PrintWriter;
import java.io.StringWriter;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.Display;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity implements SensorEventListener {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView wv;
    private SensorManager sm;

    // latest head pose from the gyro-fused rotation vector (device -> world) and raw gyro rates
    private final Object lock = new Object();
    private final float[] quat = new float[4];      // w, x, y, z
    private final float[] gyro = new float[3];
    private final float[] tmpQ = new float[4];
    private long quatTs = 0;
    private volatile boolean volTurn = false;
    private float refresh = 60f;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_FULLSCREEN);
        requestHighRefresh();
        hideBars();
        sm = (SensorManager) getSystemService(SENSOR_SERVICE);
        prefs = getSharedPreferences("mc", MODE_PRIVATE);
        final Thread.UncaughtExceptionHandler def = Thread.getDefaultUncaughtExceptionHandler();
        Thread.setDefaultUncaughtExceptionHandler((th, ex) -> {
            try { StringWriter sw = new StringWriter(); ex.printStackTrace(new PrintWriter(sw)); prefs.edit().putString("crash", "Java: " + sw.toString().substring(0, Math.min(600, sw.toString().length()))).commit(); } catch (Throwable ignored) { }
            if (def != null) def.uncaughtException(th, ex);
        });
        if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.CAMERA}, 1);
        }
        setupWebView();
    }

    private SharedPreferences prefs;

    private void setupWebView() {
        if (wv != null) { try { ((android.view.ViewGroup) wv.getParent()).removeView(wv); wv.destroy(); } catch (Throwable ignored) { } }
        wv = new WebView(this);
        wv.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = wv.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        wv.setBackgroundColor(0xff000000);
        wv.addJavascriptInterface(new Bridge(), "Android");

        wv.setWebViewClient(new WebViewClient() {
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                // The game's renderer died (usually out of memory). Don't let it take the whole app down: reload it.
                boolean duringHands = prefs.getBoolean("trackInit", false);
                prefs.edit().putString("crash", "Игра перезапущена: графика упала" + (detail.didCrash() ? " (сбой)" : " (мало памяти)")
                        + (duringHands ? " во время запуска трекинга рук" : "")).putBoolean("lowMem", true).apply();
                if (wv == view) { wv = null; }
                try { ((android.view.ViewGroup) view.getParent()).removeView(view); view.destroy(); } catch (Throwable ignored) { }
                runOnUiThread(() -> { Toast.makeText(MainActivity.this, "Игра перезапускается…", Toast.LENGTH_SHORT).show(); setupWebView(); });
                return true;
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                String path = u.getPath();
                if (!HOST.equals(u.getHost()) || path == null || !path.startsWith("/assets/")) return null;
                String asset = path.substring("/assets/".length());
                try {
                    InputStream in = getAssets().open(asset);
                    String mime = mimeOf(asset);
                    WebResourceResponse r = new WebResourceResponse(mime, mime.startsWith("text") ? "utf-8" : null, in);
                    Map<String, String> h = new HashMap<>();
                    h.put("Access-Control-Allow-Origin", "*");
                    h.put("Cache-Control", "no-cache");
                    r.setResponseHeaders(h);
                    return r;
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", new HashMap<>(), null);
                }
            }
        });
        wv.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest request) {
                runOnUiThread(() -> request.grant(request.getResources()));
            }
        });
        setContentView(wv);
        wv.loadUrl("https://" + HOST + "/assets/web/index.html");
    }

    /** Ask the screen for its fastest mode (120 Hz on Samsung A56). */
    @SuppressWarnings("deprecation")
    private void requestHighRefresh() {
        try {
            Display d = getWindowManager().getDefaultDisplay();
            Display.Mode cur = d.getMode(), best = cur;
            for (Display.Mode m : d.getSupportedModes()) {
                if (m.getPhysicalWidth() == cur.getPhysicalWidth() && m.getPhysicalHeight() == cur.getPhysicalHeight()
                        && m.getRefreshRate() > best.getRefreshRate()) best = m;
            }
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.preferredDisplayModeId = best.getModeId();
            lp.preferredRefreshRate = best.getRefreshRate();
            getWindow().setAttributes(lp);
            refresh = best.getRefreshRate();
        } catch (Exception ignored) { }
    }

    @Override
    protected void onResume() {
        super.onResume();
        requestHighRefresh();
        Sensor rot = sm.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR);
        if (rot == null) rot = sm.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        if (rot != null) sm.registerListener(this, rot, SensorManager.SENSOR_DELAY_FASTEST);
        Sensor gy = sm.getDefaultSensor(Sensor.TYPE_GYROSCOPE);
        if (gy != null) sm.registerListener(this, gy, SensorManager.SENSOR_DELAY_FASTEST);
    }

    @Override
    public void onSensorChanged(SensorEvent e) {
        int t = e.sensor.getType();
        if (t == Sensor.TYPE_GYROSCOPE) {
            synchronized (lock) { gyro[0] = e.values[0]; gyro[1] = e.values[1]; gyro[2] = e.values[2]; }
        } else {
            SensorManager.getQuaternionFromVector(tmpQ, e.values);
            synchronized (lock) { System.arraycopy(tmpQ, 0, quat, 0, 4); quatTs = e.timestamp; }
        }
    }

    @Override public void onAccuracyChanged(Sensor sensor, int accuracy) { }

    @Override
    public void onRequestPermissionsResult(int req, String[] p, int[] r) {
        super.onRequestPermissionsResult(req, p, r);
        if (wv != null) wv.evaluateJavascript("window.onCameraPermission && window.onCameraPermission()", null);
    }

    private static String mimeOf(String p) {
        String l = p.toLowerCase();
        if (l.endsWith(".html")) return "text/html";
        if (l.endsWith(".js") || l.endsWith(".mjs")) return "text/javascript";
        if (l.endsWith(".css")) return "text/css";
        if (l.endsWith(".json")) return "application/json";
        if (l.endsWith(".wasm")) return "application/wasm";
        if (l.endsWith(".png")) return "image/png";
        if (l.endsWith(".jpg")) return "image/jpeg";
        return "application/octet-stream";
    }

    @SuppressWarnings("deprecation")
    private void hideBars() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    @Override
    protected void onPause() {
        super.onPause();
        try { sm.unregisterListener(this); } catch (Exception ignored) { }
        if (wv != null) wv.evaluateJavascript("window.onAppPause && window.onAppPause()", null);
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (volTurn && (keyCode == KeyEvent.KEYCODE_VOLUME_UP || keyCode == KeyEvent.KEYCODE_VOLUME_DOWN)) {
            if (event.getRepeatCount() == 0 && wv != null)
                wv.evaluateJavascript("window.onVolKey && window.onVolKey(" + (keyCode == KeyEvent.KEYCODE_VOLUME_UP ? 1 : -1) + ")", null);
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    public boolean onKeyUp(int keyCode, KeyEvent event) {
        if (volTurn && (keyCode == KeyEvent.KEYCODE_VOLUME_UP || keyCode == KeyEvent.KEYCODE_VOLUME_DOWN)) return true;
        return super.onKeyUp(keyCode, event);
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (wv == null) { super.onBackPressed(); return; }
        wv.evaluateJavascript("window.onBack ? window.onBack() : 'exit'", v -> {
            if (v != null && v.contains("exit")) finish();
        });
    }

    private class Bridge {
        @JavascriptInterface
        public void vibrate(int ms) {
            try {
                Vibrator v = getSystemService(Vibrator.class);
                if (v != null) v.vibrate(VibrationEffect.createOneShot(Math.max(1, Math.min(ms, 400)), VibrationEffect.DEFAULT_AMPLITUDE));
            } catch (Exception ignored) { }
        }

        /** "w,x,y,z,gx,gy,gz,ageMs" — fresh head pose every frame, straight from the sensor. */
        @JavascriptInterface
        public String pose() {
            synchronized (lock) {
                if (quatTs == 0) return "";
                double age = (SystemClock.elapsedRealtimeNanos() - quatTs) / 1e6;
                return quat[0] + "," + quat[1] + "," + quat[2] + "," + quat[3] + "," + gyro[0] + "," + gyro[1] + "," + gyro[2] + "," + age;
            }
        }

        @JavascriptInterface
        public float refresh() { return refresh; }

        /** Why the game closed last time (empty if it didn't). Clears it. */
        @JavascriptInterface
        public String lastCrash() { String c = prefs.getString("crash", ""); prefs.edit().remove("crash").apply(); return c; }

        @JavascriptInterface
        public void setFlag(String key, boolean v) { prefs.edit().putBoolean(key, v).commit(); }

        @JavascriptInterface
        public boolean getFlag(String key) { return prefs.getBoolean(key, false); }

        @JavascriptInterface
        public void setVolTurn(boolean on) { volTurn = on; }
    }
}
