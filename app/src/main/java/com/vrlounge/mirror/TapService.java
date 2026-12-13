package com.vrlounge.mirror;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.GestureDescription;
import android.content.Intent;
import android.graphics.Path;
import android.graphics.PixelFormat;
import android.media.projection.MediaProjection;
import android.opengl.GLSurfaceView;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.util.DisplayMetrics;
import android.view.MotionEvent;
import android.view.WindowManager;
import android.view.accessibility.AccessibilityEvent;

public class TapService extends AccessibilityService {
    static TapService instance;

    private final Handler main = new Handler(Looper.getMainLooper());
    private WindowManager wm;
    private WindowManager.LayoutParams lp;
    private GLSurfaceView glView;
    private VrRenderer renderer;
    private long downAt = 0;
    private float downX, downY;
    private boolean longDone = false;

    @Override
    protected void onServiceConnected() {
        super.onServiceConnected();
        instance = this;
        wm = (WindowManager) getSystemService(WINDOW_SERVICE);
    }

    @Override public void onAccessibilityEvent(AccessibilityEvent event) { }
    @Override public void onInterrupt() { }

    @Override
    public boolean onUnbind(Intent intent) {
        hideVr();
        instance = null;
        return super.onUnbind(intent);
    }

    @Override
    public void onDestroy() {
        hideVr();
        instance = null;
        super.onDestroy();
    }

    void showVr(MediaProjection mp) {
        main.post(() -> {
            if (glView != null) return;
            glView = new GLSurfaceView(this);
            glView.setEGLContextClientVersion(2);
            renderer = new VrRenderer(this, mp);
            glView.setRenderer(renderer);
            glView.setRenderMode(GLSurfaceView.RENDERMODE_CONTINUOUSLY);
            glView.setOnTouchListener((v, e) -> onTouch(e));
            lp = new WindowManager.LayoutParams(
                    WindowManager.LayoutParams.MATCH_PARENT,
                    WindowManager.LayoutParams.MATCH_PARENT,
                    WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
                    WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE
                            | WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN
                            | WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS
                            | WindowManager.LayoutParams.FLAG_FULLSCREEN
                            | WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,
                    PixelFormat.OPAQUE);
            if (Build.VERSION.SDK_INT >= 28)
                lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            try {
                wm.addView(glView, lp);
                renderer.startSensors();
            } catch (Exception e) {
                glView = null;
                renderer = null;
            }
        });
    }

    void hideVr() {
        main.post(() -> {
            if (glView == null) return;
            if (renderer != null) renderer.release();
            try { wm.removeView(glView); } catch (Exception ignored) { }
            glView = null;
            renderer = null;
        });
    }

    void stopAll() {
        main.post(() -> {
            hideVr();
            startService(new Intent(this, MirrorService.class).setAction(MirrorService.ACTION_STOP));
        });
    }

    private boolean onTouch(MotionEvent e) {
        if (renderer == null) return true;
        switch (e.getActionMasked()) {
            case MotionEvent.ACTION_DOWN:
                downAt = SystemClock.uptimeMillis();
                downX = e.getX(); downY = e.getY();
                longDone = false;
                main.postDelayed(longPress, 800);
                break;
            case MotionEvent.ACTION_MOVE:
                if (Math.hypot(e.getX() - downX, e.getY() - downY) > 40) main.removeCallbacks(longPress);
                break;
            case MotionEvent.ACTION_UP:
                main.removeCallbacks(longPress);
                if (!longDone && SystemClock.uptimeMillis() - downAt < 600) {
                    final VrRenderer r = renderer;
                    if (glView != null) glView.queueEvent(r::requestClick);
                }
                break;
            case MotionEvent.ACTION_CANCEL:
                main.removeCallbacks(longPress);
                break;
        }
        return true;
    }

    private final Runnable longPress = () -> {
        longDone = true;
        if (renderer != null) renderer.recenter();
        vibrate(60);
    };

    // ---------- called from the GL thread ----------
    void tap(float x, float y) { main.post(() -> gesture(x, y, x, y, 60)); }

    void swipe(float x1, float y1, float x2, float y2) { main.post(() -> gesture(x1, y1, x2, y2, 280)); }

    void global(int action) { main.post(() -> performGlobalAction(action)); }

    private void gesture(float x1, float y1, float x2, float y2, long dur) {
        setTouchable(false);
        main.postDelayed(() -> {
            Path p = new Path();
            p.moveTo(Math.max(0, x1), Math.max(0, y1));
            if (x1 != x2 || y1 != y2) p.lineTo(Math.max(0, x2), Math.max(0, y2));
            GestureDescription g = new GestureDescription.Builder()
                    .addStroke(new GestureDescription.StrokeDescription(p, 0, dur)).build();
            boolean ok = dispatchGesture(g, new GestureResultCallback() {
                @Override public void onCompleted(GestureDescription d) { main.postDelayed(() -> setTouchable(true), 60); }
                @Override public void onCancelled(GestureDescription d) { main.postDelayed(() -> setTouchable(true), 60); }
            }, null);
            if (!ok) setTouchable(true);
        }, 50);
    }

    private void setTouchable(boolean t) {
        if (glView == null || lp == null) return;
        if (t) lp.flags &= ~WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
        else lp.flags |= WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE;
        try { wm.updateViewLayout(glView, lp); } catch (Exception ignored) { }
    }

    void vibrate(long ms) {
        try {
            Vibrator v = getSystemService(Vibrator.class);
            if (v != null) v.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
        } catch (Exception ignored) { }
    }

    @SuppressWarnings("deprecation")
    int displayRotationDeg() {
        try { return wm.getDefaultDisplay().getRotation() * 90; } catch (Exception e) { return 0; }
    }

    @SuppressWarnings("deprecation")
    DisplayMetrics realMetrics() {
        DisplayMetrics dm = new DisplayMetrics();
        try { wm.getDefaultDisplay().getRealMetrics(dm); } catch (Exception e) { dm = getResources().getDisplayMetrics(); }
        return dm;
    }
}
