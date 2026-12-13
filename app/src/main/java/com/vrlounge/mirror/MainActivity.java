package com.vrlounge.mirror;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.media.projection.MediaProjectionManager;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.provider.Settings;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.GridLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class MainActivity extends Activity {
    private static final int REQ_CAPTURE = 7, REQ_PERMS = 3;
    private static final List<String> FAVORITES = Arrays.asList(
            "com.google.android.youtube", "com.zhiliaoapp.musically", "com.ss.android.ugc.trill", "com.android.chrome",
            "org.telegram.messenger", "com.whatsapp", "com.instagram.android", "com.google.android.apps.youtube.music",
            "com.spotify.music", "com.roblox.client", "com.mojang.minecraftpe", "com.axlebolt.standoff2",
            "com.supercell.brawlstars", "com.android.vending");

    private TextView status;
    private boolean launcherShown = false;
    private boolean pendingStart = false;
    private long launchedAt = 0;
    private String launchedName = "";

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (MirrorService.projection != null) showLauncher(); else showSetup();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (MirrorService.projection != null) showLauncher();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (MirrorService.projection != null) {
            if (!launcherShown) showLauncher();
            hideSystemBars();
        } else {
            if (launcherShown) showSetup();
            updateStatus();
        }
    }

    @Override
    protected void onStop() {
        super.onStop();
        // The chosen app opened in its own window instead of inside the TV
        if (MirrorService.projection != null && launchedAt > 0 && SystemClock.uptimeMillis() - launchedAt < 4000 && TapService.instance != null) {
            TapService.instance.vrMessage("«" + launchedName + "» открылось отдельно — Android не пускает его в окно ТВ. Нажми «Приложения».");
        }
        launchedAt = 0;
    }

    // ===================== start screen =====================
    private void showSetup() {
        launcherShown = false;
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        ScrollView sv = new ScrollView(this);
        sv.setBackgroundColor(Color.rgb(10, 8, 32));
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        int pad = dp(20);
        col.setPadding(pad, pad, pad, pad);
        sv.addView(col);

        col.addView(text("VR ТВ", 34, Color.WHITE, true));
        col.addView(text("Нажми «Запустить» и вставь телефон в очки. В VR появится летающий телевизор со всеми твоими приложениями — выбирай руками.", 16, Color.rgb(167, 169, 201), false));

        Button go = button("▶  ЗАПУСТИТЬ", Color.rgb(138, 92, 255), v -> start());
        go.setTextSize(22);
        ((LinearLayout.LayoutParams) go.getLayoutParams()).height = dp(84);
        ((LinearLayout.LayoutParams) go.getLayoutParams()).topMargin = dp(22);
        col.addView(go);

        status = text("", 15, Color.rgb(70, 230, 255), false);
        status.setPadding(0, dp(14), 0, dp(6));
        col.addView(status);

        col.addView(text("\nКогда Android спросит про показ экрана:", 18, Color.WHITE, true));
        col.addView(text("1) выбери «Одно приложение»\n2) в списке выбери «VR ТВ»\n3) нажми «Начать» — и вставляй телефон в очки.\n\nНе выбирай «Весь экран» — получится зеркало в зеркале.", 16, Color.rgb(214, 216, 240), false));

        col.addView(text("\nВ VR", 18, Color.WHITE, true));
        col.addView(text(
                "• Щипок (большой + указательный) — нажать. Щипок и веди — листать.\n" +
                "• Без рук: смотри на кнопку — она нажмётся сама, или нажми кнопку на очках.\n" +
                "• «Приложения» под телевизором — вернуться к списку.\n" +
                "• ВЫХОД: коснись экрана двумя пальцами, или 3 раза громкость вниз, или выключи экран.",
                15, Color.rgb(214, 216, 240), false));
        col.addView(button("■ Остановить VR", Color.rgb(110, 44, 60), v -> stopService(new Intent(this, MirrorService.class))));
        setContentView(sv);
        updateStatus();
    }

    private void updateStatus() {
        if (status == null) return;
        boolean acc = TapService.instance != null;
        boolean cam = checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED;
        status.setText((acc ? "✓ Управление включено" : "• Управление: включится при запуске") + "\n"
                + (cam ? "✓ Камера для рук разрешена" : "• Камера для рук: спросит при запуске") + "\n"
                + "Android " + Build.VERSION.RELEASE + (Build.VERSION.SDK_INT >= 34 ? "" : " — выбор «Одно приложение» появился только в Android 14"));
    }

    private void start() {
        if (TapService.instance == null) {
            toast("Найди «VR ТВ — управление» и включи. Потом вернись и нажми «Запустить».");
            startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS));
            return;
        }
        boolean cam = checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED;
        if (!cam || (Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED)) {
            pendingStart = true;
            if (Build.VERSION.SDK_INT >= 33)
                requestPermissions(new String[]{Manifest.permission.CAMERA, "android.permission.POST_NOTIFICATIONS"}, REQ_PERMS);
            else requestPermissions(new String[]{Manifest.permission.CAMERA}, REQ_PERMS);
            return;
        }
        requestCapture();
    }

    @Override
    public void onRequestPermissionsResult(int req, String[] perms, int[] res) {
        super.onRequestPermissionsResult(req, perms, res);
        if (req == REQ_PERMS && pendingStart) { pendingStart = false; requestCapture(); }
    }

    private void requestCapture() {
        MediaProjectionManager mpm = (MediaProjectionManager) getSystemService(MEDIA_PROJECTION_SERVICE);
        toast("Выбери «Одно приложение» → «VR ТВ» → «Начать»");
        startActivityForResult(mpm.createScreenCaptureIntent(), REQ_CAPTURE);
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != REQ_CAPTURE) return;
        if (res != RESULT_OK || data == null) { toast("Показ экрана не разрешён"); return; }
        Intent i = new Intent(this, MirrorService.class);
        i.putExtra("code", res);
        i.putExtra("data", data);
        startForegroundService(i);
        showLauncher();
    }

    // ===================== launcher shown on the VR TV =====================
    private void showLauncher() {
        launcherShown = true;
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        hideSystemBars();

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.rgb(12, 10, 34));
        root.setPadding(dp(24), dp(14), dp(24), dp(10));

        root.addView(text("Что открыть?", 30, Color.WHITE, true));
        root.addView(text("Наведи руку и сделай щипок по приложению", 15, Color.rgb(143, 145, 184), false));

        ScrollView sv = new ScrollView(this);
        GridLayout grid = new GridLayout(this);
        grid.setColumnCount(6);
        grid.setPadding(0, dp(10), 0, dp(10));
        sv.addView(grid);
        root.addView(sv, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));

        PackageManager pm = getPackageManager();
        Intent q = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> apps = new ArrayList<>(pm.queryIntentActivities(q, 0));
        apps.removeIf(r -> r.activityInfo.packageName.equals(getPackageName()));
        Collections.sort(apps, (a, b2) -> {
            int fa = FAVORITES.indexOf(a.activityInfo.packageName), fb = FAVORITES.indexOf(b2.activityInfo.packageName);
            if (fa < 0) fa = 1000;
            if (fb < 0) fb = 1000;
            if (fa != fb) return fa - fb;
            return a.loadLabel(pm).toString().compareToIgnoreCase(b2.loadLabel(pm).toString());
        });

        int w = Math.max(getResources().getDisplayMetrics().widthPixels, getResources().getDisplayMetrics().heightPixels);
        int cell = (w - dp(60)) / 6;
        for (ResolveInfo r : apps) {
            String label = r.loadLabel(pm).toString();
            LinearLayout tile = new LinearLayout(this);
            tile.setOrientation(LinearLayout.VERTICAL);
            tile.setGravity(Gravity.CENTER);
            tile.setPadding(dp(6), dp(10), dp(6), dp(8));
            GradientDrawable bg = new GradientDrawable();
            bg.setColor(Color.rgb(30, 30, 66));
            bg.setCornerRadius(dp(18));
            tile.setBackground(bg);
            ImageView iv = new ImageView(this);
            iv.setImageDrawable(r.loadIcon(pm));
            tile.addView(iv, new LinearLayout.LayoutParams(dp(56), dp(56)));
            TextView tv = text(label, 13, Color.WHITE, false);
            tv.setSingleLine(true);
            tv.setEllipsize(TextUtils.TruncateAt.END);
            tv.setGravity(Gravity.CENTER);
            tv.setPadding(0, dp(6), 0, 0);
            tile.addView(tv);
            GridLayout.LayoutParams lp = new GridLayout.LayoutParams();
            lp.width = cell - dp(10);
            lp.height = dp(112);
            lp.setMargins(dp(5), dp(5), dp(5), dp(5));
            tile.setLayoutParams(lp);
            final String pkg = r.activityInfo.packageName, cls = r.activityInfo.name;
            tile.setOnClickListener(v -> openApp(pkg, cls, label));
            grid.addView(tile);
        }
        setContentView(root);
    }

    private void openApp(String pkg, String cls, String label) {
        Intent i = new Intent(Intent.ACTION_MAIN);
        i.addCategory(Intent.CATEGORY_LAUNCHER);
        i.setClassName(pkg, cls);
        launchedAt = SystemClock.uptimeMillis();
        launchedName = label;
        try {
            startActivity(i);
        } catch (Exception e) {
            launchedAt = 0;
            toast("Не открылось: " + label);
        }
    }

    @SuppressWarnings("deprecation")
    private void hideSystemBars() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    // ===================== helpers =====================
    private TextView text(String s, int sp, int color, boolean bold) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(sp);
        t.setTextColor(color);
        t.setLineSpacing(0, 1.2f);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        return t;
    }

    private Button button(String s, int color, View.OnClickListener l) {
        Button btn = new Button(this);
        btn.setText(s);
        btn.setAllCaps(false);
        btn.setTextSize(17);
        btn.setTextColor(Color.WHITE);
        btn.setGravity(Gravity.CENTER);
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(color);
        bg.setCornerRadius(dp(18));
        btn.setBackground(bg);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(58));
        lp.topMargin = dp(10);
        btn.setLayoutParams(lp);
        btn.setOnClickListener(l);
        return btn;
    }

    private int dp(int v) { return (int) (v * getResources().getDisplayMetrics().density + 0.5f); }

    private void toast(String s) { Toast.makeText(this, s, Toast.LENGTH_LONG).show(); }
}
