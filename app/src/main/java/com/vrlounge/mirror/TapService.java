package com.vrlounge.mirror;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.GestureDescription;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.view.KeyEvent;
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
    private final long[] volTimes = new long[3];
    private int volIdx = 0;
    private BroadcastReceiver screenOff;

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
                screenOff = new BroadcastReceiver() {
                    @Override public void onReceive(Context c, Intent i) { stopAll(); }
                };
                if (Build.VERSION.SDK_INT >= 33) registerReceiver(screenOff, new IntentFilter(Intent.ACTION_SCREEN_OFF), Context.RECEIVER_NOT_EXPORTED);
                else registerReceiver(screenOff, new IntentFilter(Intent.ACTION_SCREEN_OFF));
            } catch (Exception e) {
                glView = null;
                renderer = null;
            }
        });
    }

    void hideVr() {
        main.post(() -> {
            if (screenOff != null) { try { unregisterReceiver(screenOff); } catch (Exception ignored) { } screenOff = null; }
            main.removeCallbacks(longPress);
            main.removeCallbacks(exitHold);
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
            try { startService(new Intent(this, MirrorService.class).setAction(MirrorService.ACTION_STOP)); } catch (Exception ignored) { }
            vibrate(120);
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
                main.postDelayed(exitHold, 3000);
                break;
            case MotionEvent.ACTION_POINTER_DOWN:
                if (e.getPointerCount() >= 2) { stopAll(); return true; }
                break;
            case MotionEvent.ACTION_MOVE:
                if (Math.hypot(e.getX() - downX, e.getY() - downY) > 40) { main.removeCallbacks(longPress); main.removeCallbacks(exitHold); }
                break;
            case MotionEvent.ACTION_UP:
                main.removeCallbacks(longPress);
                main.removeCallbacks(exitHold);
                if (!longDone && SystemClock.uptimeMillis() - downAt < 600) {
                    final VrRenderer r = renderer;
                    if (glView != null) glView.queueEvent(r::requestClick);
                }
                break;
            case MotionEvent.ACTION_CANCEL:
                main.removeCallbacks(longPress);
                main.removeCallbacks(exitHold);
                break;
        }
        return true;
    }

    private final Runnable exitHold = () -> { vibrate(200); stopAll(); };

    /** Volume down pressed 3 times within 1.5 s, or held, exits VR. */
    @Override
    protected boolean onKeyEvent(KeyEvent e) {
        if (glView == null || e.getKeyCode() != KeyEvent.KEYCODE_VOLUME_DOWN || e.getAction() != KeyEvent.ACTION_DOWN) return false;
        if (e.getRepeatCount() >= 12) { stopAll(); return true; }
        if (e.getRepeatCount() == 0) {
            long now = SystemClock.uptimeMillis();
            volTimes[volIdx % 3] = now;
            volIdx++;
            if (volIdx >= 3 && now - volTimes[volIdx % 3] < 1500) { volIdx = 0; stopAll(); return true; }
        }
        return false;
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

    /** Bring the app list (our own screen, shown on the TV) back to the front. */
    void showLauncher() {
        main.post(() -> {
            try {
                startActivity(new Intent(this, MainActivity.class)
                        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP));
            } catch (Exception ignored) { }
        });
    }

    /** Short message floating above the TV. */
    void vrMessage(String text) {
        main.post(() -> {
            if (glView == null || renderer == null) return;
            final VrRenderer r = renderer;
            glView.queueEvent(() -> r.setMessage(text));
        });
    }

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
