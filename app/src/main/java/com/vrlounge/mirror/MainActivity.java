package com.vrlounge.mirror;

import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.media.projection.MediaProjectionManager;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

public class MainActivity extends Activity {
    private static final int REQ_CAPTURE = 7;
    private TextView status;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        ScrollView sv = new ScrollView(this);
        sv.setBackgroundColor(Color.rgb(10, 8, 32));
        LinearLayout col = new LinearLayout(this);
        col.setOrientation(LinearLayout.VERTICAL);
        int pad = dp(20);
        col.setPadding(pad, pad, pad, pad);
        sv.addView(col);

        TextView title = text("VR ТВ", 34, Color.WHITE, true);
        col.addView(title);
        col.addView(text("Любое приложение телефона — YouTube, игры, TikTok — как летающий телевизор в VR-очках.", 16, Color.rgb(167, 169, 201), false));

        status = text("", 15, Color.rgb(70, 230, 255), false);
        status.setPadding(0, dp(16), 0, dp(8));
        col.addView(status);

        col.addView(button("1. Включить «VR ТВ — управление»", Color.rgb(31, 143, 255), v -> {
            startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS));
            toast("Найди «VR ТВ — управление» (может быть в «Установленные приложения») и включи");
        }));
        col.addView(button("2. Разрешить камеру (для рук) и уведомления", Color.rgb(59, 61, 107), v -> askPerms()));
        col.addView(button("▶ Запустить VR-телевизор", Color.rgb(138, 92, 255), v -> start()));
        col.addView(button("■ Остановить", Color.rgb(110, 44, 60), v -> stopService(new Intent(this, MirrorService.class))));

        col.addView(text("\nКак пользоваться", 20, Color.WHITE, true));
        col.addView(text(
                "• Нажми «Запустить». Android спросит про запись экрана — выбери «Одно приложение» и нужное приложение (YouTube, игру…).\n" +
                "• Вставь телефон в очки. Перед тобой будет висеть телевизор с этим приложением.\n" +
                "• Крути головой. Кружок в центре — курсор.\n" +
                "• Руки: подними руку перед задней камерой. Щипок (большой + указательный) — нажать, щипок и веди — листать.\n" +
                "• Без рук: наведи курсор взглядом и нажми кнопку на очках (или тапни по экрану).\n" +
                "• ВЫХОД: коснись экрана двумя пальцами, или держи палец 3 секунды, или 3 раза нажми громкость вниз. Выключил экран — VR тоже выключится.\n" +
                "• Кнопки под телевизором: Назад, Домой, Окна, листать ▲▼, Центр, размер −/+, Линзы, ↻ поворот, Выход. Они срабатывают, если задержать на них взгляд.\n" +
                "• Долгое касание экрана — поставить телевизор перед собой.\n" +
                "• Если выбрать «Весь экран», будет «зеркало в зеркале» — выбирай одно приложение.",
                15, Color.rgb(214, 216, 240), false));
        setContentView(sv);
    }

    @Override
    protected void onResume() {
        super.onResume();
        String acc = (TapService.instance != null ? "✓ Управление включено" : "✗ Управление выключено — шаг 1")
                + "\n" + (checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED ? "✓ Камера для рук разрешена" : "✗ Камера не разрешена — шаг 2");
        String os = "Android " + Build.VERSION.RELEASE + (Build.VERSION.SDK_INT >= 34
                ? " — можно выбрать одно приложение ✓"
                : " — старый Android: будет показан весь экран");
        status.setText(acc + "\n" + os);
    }

    private void askPerms() {
        if (Build.VERSION.SDK_INT >= 33)
            requestPermissions(new String[]{Manifest.permission.CAMERA, "android.permission.POST_NOTIFICATIONS"}, 3);
        else requestPermissions(new String[]{Manifest.permission.CAMERA}, 3);
    }

    private void start() {
        if (checkSelfPermission(Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED)
            toast("Без камеры рук не будет — нажми шаг 2. Запускаю без рук");
        if (TapService.instance == null) {
            toast("Сначала шаг 1: включи «VR ТВ — управление»");
            startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS));
            return;
        }
        MediaProjectionManager mpm = (MediaProjectionManager) getSystemService(MEDIA_PROJECTION_SERVICE);
        startActivityForResult(mpm.createScreenCaptureIntent(), REQ_CAPTURE);
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != REQ_CAPTURE) return;
        if (res != RESULT_OK || data == null) { toast("Запись экрана не разрешена"); return; }
        Intent i = new Intent(this, MirrorService.class);
        i.putExtra("code", res);
        i.putExtra("data", data);
        startForegroundService(i);
        toast("Вставляй телефон в очки 🥽");
    }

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
        bg.setCornerRadius(dp(16));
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
