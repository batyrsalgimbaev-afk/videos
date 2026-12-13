package com.vrlounge.mirror;

import android.content.Context;
import android.graphics.Bitmap;
import android.os.SystemClock;
import android.util.Size;
import android.view.Surface;

import androidx.camera.core.CameraSelector;
import androidx.camera.core.ImageAnalysis;
import androidx.camera.core.ImageProxy;
import androidx.camera.lifecycle.ProcessCameraProvider;
import androidx.lifecycle.LifecycleOwner;

import com.google.common.util.concurrent.ListenableFuture;
import com.google.mediapipe.framework.image.BitmapImageBuilder;
import com.google.mediapipe.framework.image.MPImage;
import com.google.mediapipe.tasks.components.containers.Landmark;
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark;
import com.google.mediapipe.tasks.core.BaseOptions;
import com.google.mediapipe.tasks.core.Delegate;
import com.google.mediapipe.tasks.vision.core.RunningMode;
import com.google.mediapipe.tasks.vision.handlandmarker.HandLandmarker;
import com.google.mediapipe.tasks.vision.handlandmarker.HandLandmarkerResult;

import java.nio.ByteBuffer;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Rear camera → MediaPipe hand landmarks. The newest result is kept in {@link #latest}. */
public class HandTracker {
    static class Frame {
        long t;
        int n;
        int w, h;
        final float[][] img = new float[2][42];
        final float[][] world = new float[2][63];
    }

    static volatile Frame latest;
    static volatile String status = "выключены";

    private HandLandmarker lm;
    private ExecutorService exec;
    private ProcessCameraProvider provider;
    private ImageAnalysis ia;
    private volatile boolean running;

    void start(Context ctx, LifecycleOwner owner) {
        running = true;
        status = "загрузка…";
        exec = Executors.newSingleThreadExecutor();
        exec.execute(() -> {
            try {
                lm = create(ctx, Delegate.GPU);
            } catch (Throwable t) {
                try {
                    lm = create(ctx, Delegate.CPU);
                } catch (Throwable t2) {
                    status = "ошибка модели";
                    return;
                }
            }
            status = "камера…";
            ctx.getMainExecutor().execute(() -> bindCamera(ctx, owner));
        });
    }

    private HandLandmarker create(Context ctx, Delegate d) {
        BaseOptions bo = BaseOptions.builder().setModelAssetPath("hand_landmarker.task").setDelegate(d).build();
        HandLandmarker.HandLandmarkerOptions o = HandLandmarker.HandLandmarkerOptions.builder()
                .setBaseOptions(bo)
                .setRunningMode(RunningMode.LIVE_STREAM)
                .setNumHands(2)
                .setMinHandDetectionConfidence(0.5f)
                .setMinHandPresenceConfidence(0.5f)
                .setMinTrackingConfidence(0.5f)
                .setResultListener(this::onResult)
                .setErrorListener(e -> { })
                .build();
        return HandLandmarker.createFromOptions(ctx, o);
    }

    @SuppressWarnings("deprecation")
    private void bindCamera(Context ctx, LifecycleOwner owner) {
        if (!running) return;
        ListenableFuture<ProcessCameraProvider> f = ProcessCameraProvider.getInstance(ctx);
        f.addListener(() -> {
            try {
                provider = f.get();
                ia = new ImageAnalysis.Builder()
                        .setTargetResolution(new Size(640, 480))
                        .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                        .setOutputImageFormat(ImageAnalysis.OUTPUT_IMAGE_FORMAT_RGBA_8888)
                        .build();
                ia.setTargetRotation(wantRotation());
                ia.setAnalyzer(exec, this::analyze);
                provider.unbindAll();
                provider.bindToLifecycle(owner, CameraSelector.DEFAULT_BACK_CAMERA, ia);
                status = "работают";
            } catch (Throwable t) {
                status = "камера не открылась";
            }
        }, ctx.getMainExecutor());
    }

    private static int wantRotation() {
        return VrRenderer.physRotStatic == 270 ? Surface.ROTATION_270 : Surface.ROTATION_90;
    }

    private void analyze(ImageProxy ip) {
        if (!running || lm == null) { ip.close(); return; }
        Bitmap up;
        try {
            int w = ip.getWidth(), h = ip.getHeight();
            ImageProxy.PlaneProxy plane = ip.getPlanes()[0];
            ByteBuffer buf = plane.getBuffer();
            int rs = plane.getRowStride();
            Bitmap bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
            if (rs == w * 4) {
                buf.rewind();
                bmp.copyPixelsFromBuffer(buf);
            } else {
                ByteBuffer tight = ByteBuffer.allocateDirect(w * h * 4);
                byte[] row = new byte[w * 4];
                for (int y = 0; y < h; y++) {
                    buf.position(y * rs);
                    buf.get(row, 0, w * 4);
                    tight.put(row);
                }
                tight.rewind();
                bmp.copyPixelsFromBuffer(tight);
            }
            int rot = ip.getImageInfo().getRotationDegrees();
            up = bmp;
            if (rot != 0) {
                android.graphics.Matrix m = new android.graphics.Matrix();
                m.postRotate(rot);
                up = Bitmap.createBitmap(bmp, 0, 0, w, h, m, false);
                bmp.recycle();
            }
        } catch (Throwable t) {
            ip.close();
            return;
        }
        ip.close();
        int want = wantRotation();
        if (ia != null && ia.getTargetRotation() != want) ia.setTargetRotation(want);
        try {
            MPImage mp = new BitmapImageBuilder(up).build();
            lm.detectAsync(mp, SystemClock.uptimeMillis());
        } catch (Throwable ignored) { }
    }

    private void onResult(HandLandmarkerResult r, MPImage img) {
        Frame f = new Frame();
        f.t = SystemClock.uptimeMillis();
        f.w = img.getWidth();
        f.h = img.getHeight();
        List<List<NormalizedLandmark>> L = r.landmarks();
        List<List<Landmark>> WL = r.worldLandmarks();
        f.n = Math.min(2, Math.min(L.size(), WL.size()));
        for (int i = 0; i < f.n; i++) {
            List<NormalizedLandmark> l = L.get(i);
            List<Landmark> wl = WL.get(i);
            for (int j = 0; j < 21 && j < l.size() && j < wl.size(); j++) {
                f.img[i][j * 2] = l.get(j).x();
                f.img[i][j * 2 + 1] = l.get(j).y();
                f.world[i][j * 3] = wl.get(j).x();
                f.world[i][j * 3 + 1] = wl.get(j).y();
                f.world[i][j * 3 + 2] = wl.get(j).z();
            }
        }
        latest = f;
    }

    void stop(Context ctx) {
        running = false;
        status = "выключены";
        latest = null;
        try { ctx.getMainExecutor().execute(() -> { try { if (provider != null) provider.unbindAll(); } catch (Throwable ignored) { } }); } catch (Throwable ignored) { }
        if (exec != null) {
            exec.execute(() -> { try { if (lm != null) lm.close(); } catch (Throwable ignored) { } });
            exec.shutdown();
        }
    }
}
