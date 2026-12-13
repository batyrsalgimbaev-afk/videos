package com.vrlounge.mirror;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.media.projection.MediaProjection;
import android.media.projection.MediaProjectionManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.widget.Toast;

import androidx.lifecycle.LifecycleService;

public class MirrorService extends LifecycleService {
    static final String ACTION_STOP = "com.vrlounge.mirror.STOP";
    static MediaProjection projection;
    private HandTracker tracker;

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        super.onStartCommand(intent, flags, startId);
        if (intent == null || ACTION_STOP.equals(intent.getAction())) { stopSelf(); return START_NOT_STICKY; }

        NotificationManager nm = getSystemService(NotificationManager.class);
        nm.createNotificationChannel(new NotificationChannel("vr", "VR ТВ", NotificationManager.IMPORTANCE_LOW));
        PendingIntent stop = PendingIntent.getService(this, 1,
                new Intent(this, MirrorService.class).setAction(ACTION_STOP), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(this, "vr")
                .setContentTitle("VR ТВ работает")
                .setContentText("Выход: 2 пальца на экран или 3 раза громкость вниз")
                .setSmallIcon(android.R.drawable.ic_media_play)
                .addAction(new Notification.Action.Builder(null, "Стоп", stop).build())
                .setOngoing(true)
                .build();

        boolean cam = checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED;
        try {
            if (Build.VERSION.SDK_INT >= 30) {
                int type = ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION | (cam ? ServiceInfo.FOREGROUND_SERVICE_TYPE_CAMERA : 0);
                startForeground(1, n, type);
            } else {
                startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION);
            }
        } catch (Exception e) {
            cam = false;
            try { startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION); } catch (Exception e2) { stopSelf(); return START_NOT_STICKY; }
        }

        if (projection != null) return START_NOT_STICKY;

        int code = intent.getIntExtra("code", 0);
        Intent data = intent.getParcelableExtra("data");
        MediaProjectionManager mpm = (MediaProjectionManager) getSystemService(MEDIA_PROJECTION_SERVICE);
        try {
            projection = mpm.getMediaProjection(code, data);
        } catch (Exception e) {
            projection = null;
        }
        if (projection == null) { toast("Не получилось начать запись экрана"); stopSelf(); return START_NOT_STICKY; }

        projection.registerCallback(new MediaProjection.Callback() {
            @Override public void onStop() { stopSelf(); }
            @Override public void onCapturedContentResize(int width, int height) {
                VrRenderer.contentW = width;
                VrRenderer.contentH = height;
            }
        }, new Handler(Looper.getMainLooper()));

        if (TapService.instance == null) { toast("Включи «VR ТВ — управление» в Спец. возможностях"); stopSelf(); return START_NOT_STICKY; }
        TapService.instance.showVr(projection);

        if (cam) {
            tracker = new HandTracker();
            tracker.start(this, this);
        } else {
            HandTracker.status = "нет доступа к камере";
        }
        return START_NOT_STICKY;
    }

    @Override
    public void onDestroy() {
        if (tracker != null) tracker.stop(this);
        tracker = null;
        if (TapService.instance != null) TapService.instance.hideVr();
        if (projection != null) { try { projection.stop(); } catch (Exception ignored) { } }
        projection = null;
        VrRenderer.contentW = 0;
        VrRenderer.contentH = 0;
        super.onDestroy();
    }

    private void toast(String s) { Toast.makeText(this, s, Toast.LENGTH_LONG).show(); }
}
