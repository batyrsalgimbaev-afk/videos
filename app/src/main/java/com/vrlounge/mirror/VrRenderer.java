package com.vrlounge.mirror;

import android.accessibilityservice.AccessibilityService;
import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.SurfaceTexture;
import android.graphics.Typeface;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.hardware.display.DisplayManager;
import android.hardware.display.VirtualDisplay;
import android.media.projection.MediaProjection;
import android.opengl.GLES11Ext;
import android.opengl.GLES20;
import android.opengl.GLSurfaceView;
import android.opengl.GLUtils;
import android.opengl.Matrix;
import android.os.SystemClock;
import android.util.DisplayMetrics;
import android.view.Surface;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.FloatBuffer;
import java.util.ArrayList;

import javax.microedition.khronos.egl.EGLConfig;
import javax.microedition.khronos.opengles.GL10;

public class VrRenderer implements GLSurfaceView.Renderer, SensorEventListener, SurfaceTexture.OnFrameAvailableListener {
    static volatile int contentW = 0, contentH = 0;
    static volatile int physRotStatic = 90;
    private static final int[][] BONES = {{0,1},{1,2},{2,3},{3,4},{0,5},{5,6},{6,7},{7,8},{5,9},{9,10},{10,11},{11,12},{9,13},{13,14},{14,15},{15,16},{13,17},{17,18},{18,19},{19,20},{0,17}};

    private final TapService svc;
    private final MediaProjection projection;
    private final SharedPreferences prefs;
    private final SensorManager sm;

    // surface / eyes
    private int surfW = 1, surfH = 1, eyeW = 1, eyeH = 1;
    private final int[] fbo = new int[2], fboTex = new int[2], fboDepth = new int[2];
    private boolean fboReady = false;

    // programs
    private int pColor, pTex, pOes, pComp, pCursor, pDot, hintTex;
    private FloatBuffer boneBuf;
    private FloatBuffer quad, grid;
    private int gridVerts;

    // screen capture
    private int oesTex;
    private SurfaceTexture st;
    private Surface vdSurface;
    private VirtualDisplay vd;
    private int vdW = 1080, vdH = 1920, dispW = 1080, dispH = 1920;
    private volatile boolean frameAvail = false;
    private final float[] stMat = new float[16];

    // head
    private final Object rotLock = new Object();
    private final float[] rotView = new float[16];
    private final float[] rIn = new float[16], rOut = new float[16];
    private volatile boolean haveRot = false;
    private volatile int physRot = 90;
    private static final float[] GL2ENU = {1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1};
    private float tvYaw = 0f;
    private volatile boolean needCenter = true;
    private int dispRot = 0;
    private int frameNo = 0;

    // settings
    private float tvW, tvDist, lens, ipdMm, pxPerMm;
    private int rotFix;

    // layout of TV in its plane (meters)
    private float tvWE = 2f, tvH = 1.125f;

    // buttons
    private static class Btn { String label; int color; int tex; float x, y, w, h; Runnable act; }
    private final ArrayList<Btn> btns = new ArrayList<>();

    // interaction
    private int hover = -1;               // -1 nothing, -2 TV, >=0 button index
    private float hitX, hitY;
    private boolean hitOk = false;
    private int dwellTarget = -1;
    private long dwellStart = 0;
    private float dwellProg = 0f;
    private volatile boolean clickReq = false;

    // hands (head space -> world)
    private final float[][] handHead = new float[2][63], handTarget = new float[2][63], handWorld = new float[2][63];
    private final boolean[] handVis = new boolean[2];
    private long lastHandFrame = 0;
    private float pinchD = 1f;
    private boolean handActive = false, wasPinching = false, pressing = false;
    private float pressSX, pressSY;
    private long startedAt = 0;
    private int msgTex = 0;
    private long msgUntil = 0;
    private final float[] invView = new float[16];

    private final float[] proj = new float[16], view = new float[16], eyeView = new float[16], tmp = new float[16],
            base = new float[16], model = new float[16], mvp = new float[16], vp = new float[16];

    VrRenderer(TapService svc, MediaProjection projection) {
        this.svc = svc;
        this.projection = projection;
        this.prefs = svc.getSharedPreferences("vrtv", Context.MODE_PRIVATE);
        this.sm = (SensorManager) svc.getSystemService(Context.SENSOR_SERVICE);
        tvW = prefs.getFloat("tvW", 2.0f);
        tvDist = prefs.getFloat("tvDist", 2.4f);
        lens = prefs.getFloat("lens", 0.22f);
        ipdMm = prefs.getFloat("ipd", 63f);
        rotFix = prefs.getInt("rotFix", 0);
        DisplayMetrics dm = svc.realMetrics();
        pxPerMm = Math.max(dm.xdpi, 100f) / 25.4f;
        Matrix.setIdentityM(stMat, 0);
        Matrix.setIdentityM(rotView, 0);
    }

    // ===================== sensors =====================
    void startSensors() {
        Sensor rot = sm.getDefaultSensor(Sensor.TYPE_GAME_ROTATION_VECTOR);
        if (rot == null) rot = sm.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR);
        if (rot != null) sm.registerListener(this, rot, SensorManager.SENSOR_DELAY_FASTEST);
        Sensor acc = sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
        if (acc != null) sm.registerListener(this, acc, SensorManager.SENSOR_DELAY_UI);
    }

    void release() {
        try { sm.unregisterListener(this); } catch (Exception ignored) { }
        try { if (vd != null) vd.release(); } catch (Exception ignored) { }
        vd = null;
        try { if (vdSurface != null) vdSurface.release(); } catch (Exception ignored) { }
        try { if (st != null) st.release(); } catch (Exception ignored) { }
    }

    @Override
    public void onSensorChanged(SensorEvent e) {
        int type = e.sensor.getType();
        if (type == Sensor.TYPE_ACCELEROMETER) {
            float ax = e.values[0], ay = e.values[1];
            if (Math.abs(ax) > 6f && Math.abs(ax) > Math.abs(ay) * 1.5f) { physRot = ax > 0 ? 90 : 270; physRotStatic = physRot; }
            return;
        }
        SensorManager.getRotationMatrixFromVector(rIn, e.values);
        if (physRot == 90) SensorManager.remapCoordinateSystem(rIn, SensorManager.AXIS_Y, SensorManager.AXIS_MINUS_X, rOut);
        else SensorManager.remapCoordinateSystem(rIn, SensorManager.AXIS_MINUS_Y, SensorManager.AXIS_X, rOut);
        synchronized (rotLock) {
            System.arraycopy(rOut, 0, rotView, 0, 16);
            haveRot = true;
        }
    }

    @Override public void onAccuracyChanged(Sensor sensor, int accuracy) { }

    @Override public void onFrameAvailable(SurfaceTexture surfaceTexture) { frameAvail = true; }

    void recenter() { needCenter = true; }

    void requestClick() { clickReq = true; }

    // ===================== GL setup =====================
    @Override
    public void onSurfaceCreated(GL10 unused, EGLConfig config) {
        String vsPlain = "uniform mat4 mvp; attribute vec4 pos; void main(){ gl_Position = mvp * pos; }";
        String fsColor = "precision mediump float; uniform vec4 col; void main(){ gl_FragColor = col; }";
        String vsTex = "uniform mat4 mvp; attribute vec4 pos; attribute vec2 uv; varying vec2 vuv; void main(){ vuv = uv; gl_Position = mvp * pos; }";
        String fsTex = "precision mediump float; uniform sampler2D tex; uniform float tint; varying vec2 vuv; void main(){ vec4 c = texture2D(tex, vuv); gl_FragColor = vec4(min(c.rgb * tint, vec3(1.0)), c.a); }";
        String vsOes = "uniform mat4 mvp; uniform mat4 stm; uniform vec4 crect; attribute vec4 pos; attribute vec2 uv; varying vec2 vuv;" +
                "void main(){ vec2 u = crect.xy + uv * crect.zw; vuv = (stm * vec4(u, 0.0, 1.0)).xy; gl_Position = mvp * pos; }";
        String fsOes = "#extension GL_OES_EGL_image_external : require\nprecision mediump float; uniform samplerExternalOES tex; varying vec2 vuv; void main(){ gl_FragColor = texture2D(tex, vuv); }";
        String fsCursor = "precision mediump float; uniform float prog; uniform vec4 col; varying vec2 vuv;" +
                "void main(){ vec2 c = vuv * 2.0 - 1.0; float r = length(c);" +
                " float ring = smoothstep(0.55, 0.62, r) * (1.0 - smoothstep(0.74, 0.8, r));" +
                " float dotv = 1.0 - smoothstep(0.18, 0.26, r);" +
                " float ang = atan(c.x, c.y) / 6.2831853 + 0.5;" +
                " float arc = (r > 0.84 && r < 1.0 && ang < prog) ? 1.0 : 0.0;" +
                " float a = max(max(ring, dotv), arc); if (a < 0.01) discard;" +
                " gl_FragColor = vec4(mix(col.rgb, vec3(1.0), max(dotv, arc * 0.0)), a * col.a); }";
        String vsComp = "attribute vec4 pos; void main(){ gl_Position = vec4(pos.xy * 2.0, 0.0, 1.0); }";
        String fsComp = "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n" +
                "uniform sampler2D t0; uniform sampler2D t1; uniform vec2 surf; uniform float rotq; uniform float k1; uniform float k2; uniform float asp; uniform float shift;" +
                "void main(){ vec2 p = gl_FragCoord.xy / surf; vec2 q;" +
                " if (rotq < 0.5) q = p; else if (rotq < 1.5) q = vec2(p.y, 1.0 - p.x); else if (rotq < 2.5) q = vec2(1.0 - p.x, 1.0 - p.y); else q = vec2(1.0 - p.y, p.x);" +
                " float eye = q.x < 0.5 ? 0.0 : 1.0; vec2 l = vec2(q.x * 2.0 - eye, q.y);" +
                " vec2 c = l * 2.0 - 1.0; c.x -= (eye < 0.5 ? shift : -shift); c.x *= asp;" +
                " float r2 = dot(c, c); vec2 d = c * (1.0 + k1 * r2 + k2 * r2 * r2) / (1.0 + k1 + k2); d.x /= asp; vec2 uv = d * 0.5 + 0.5;" +
                " if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }" +
                " gl_FragColor = eye < 0.5 ? texture2D(t0, uv) : texture2D(t1, uv); }";

        pColor = program(vsPlain, fsColor);
        pTex = program(vsTex, fsTex);
        pOes = program(vsOes, fsOes);
        pCursor = program(vsTex, fsCursor);
        pComp = program(vsComp, fsComp);
        String fsDot = "precision mediump float; uniform vec4 col; varying vec2 vuv; void main(){ float r = length(vuv * 2.0 - 1.0); float a = 1.0 - smoothstep(0.5, 1.0, r); if (a < 0.02) discard; gl_FragColor = vec4(mix(vec3(1.0), col.rgb, smoothstep(0.0, 0.55, r)), a * col.a); }";
        pDot = program(vsTex, fsDot);
        boneBuf = ByteBuffer.allocateDirect(BONES.length * 2 * 3 * 4).order(ByteOrder.nativeOrder()).asFloatBuffer();
        startedAt = SystemClock.uptimeMillis();

        quad = floats(new float[]{-0.5f, -0.5f, 0f, 0f, 0.5f, -0.5f, 1f, 0f, -0.5f, 0.5f, 0f, 1f, 0.5f, 0.5f, 1f, 1f});
        ArrayList<Float> g = new ArrayList<>();
        for (int i = -20; i <= 20; i++) {
            g.add((float) i); g.add(0f); g.add(-20f); g.add((float) i); g.add(0f); g.add(20f);
            g.add(-20f); g.add(0f); g.add((float) i); g.add(20f); g.add(0f); g.add((float) i);
        }
        float[] ga = new float[g.size()];
        for (int i = 0; i < ga.length; i++) ga[i] = g.get(i);
        grid = floats(ga);
        gridVerts = ga.length / 3;

        // screen capture texture
        int[] t = new int[1];
        GLES20.glGenTextures(1, t, 0);
        oesTex = t[0];
        GLES20.glBindTexture(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, oesTex);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_MIN_FILTER, GLES20.GL_LINEAR);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE);

        DisplayMetrics dm = svc.realMetrics();
        vdW = Math.max(dm.widthPixels, dm.heightPixels);
        vdH = Math.min(dm.widthPixels, dm.heightPixels);
        if (st != null) { try { st.release(); } catch (Exception ignored) { } }
        st = new SurfaceTexture(oesTex);
        st.setDefaultBufferSize(vdW, vdH);
        st.setOnFrameAvailableListener(this);
        Surface old = vdSurface;
        vdSurface = new Surface(st);
        try {
            if (vd == null) {
                vd = projection.createVirtualDisplay("VR-TV", vdW, vdH, dm.densityDpi,
                        DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, vdSurface, null, null);
            } else {
                vd.setSurface(vdSurface);
            }
        } catch (Exception e) {
            svc.stopAll();
        }
        if (old != null) { try { old.release(); } catch (Exception ignored) { } }

        buildButtons();
        hintTex = labelTextureWide("Щипок — нажать · щипок с движением — листать · Выход: 2 пальца на экран или 3× громкость вниз", Color.rgb(20, 18, 50));
    }

    @Override
    public void onSurfaceChanged(GL10 unused, int w, int h) {
        surfW = Math.max(1, w);
        surfH = Math.max(1, h);
        int L = Math.max(surfW, surfH), S = Math.min(surfW, surfH);
        eyeW = Math.max(1, L / 2);
        eyeH = Math.max(1, S);
        if (fboReady) {
            GLES20.glDeleteFramebuffers(2, fbo, 0);
            GLES20.glDeleteTextures(2, fboTex, 0);
            GLES20.glDeleteRenderbuffers(2, fboDepth, 0);
        }
        GLES20.glGenFramebuffers(2, fbo, 0);
        GLES20.glGenTextures(2, fboTex, 0);
        GLES20.glGenRenderbuffers(2, fboDepth, 0);
        for (int i = 0; i < 2; i++) {
            GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, fboTex[i]);
            GLES20.glTexImage2D(GLES20.GL_TEXTURE_2D, 0, GLES20.GL_RGBA, eyeW, eyeH, 0, GLES20.GL_RGBA, GLES20.GL_UNSIGNED_BYTE, null);
            GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MIN_FILTER, GLES20.GL_LINEAR);
            GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR);
            GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE);
            GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE);
            GLES20.glBindRenderbuffer(GLES20.GL_RENDERBUFFER, fboDepth[i]);
            GLES20.glRenderbufferStorage(GLES20.GL_RENDERBUFFER, GLES20.GL_DEPTH_COMPONENT16, eyeW, eyeH);
            GLES20.glBindFramebuffer(GLES20.GL_FRAMEBUFFER, fbo[i]);
            GLES20.glFramebufferTexture2D(GLES20.GL_FRAMEBUFFER, GLES20.GL_COLOR_ATTACHMENT0, GLES20.GL_TEXTURE_2D, fboTex[i], 0);
            GLES20.glFramebufferRenderbuffer(GLES20.GL_FRAMEBUFFER, GLES20.GL_DEPTH_ATTACHMENT, GLES20.GL_RENDERBUFFER, fboDepth[i]);
        }
        GLES20.glBindFramebuffer(GLES20.GL_FRAMEBUFFER, 0);
        fboReady = true;
    }

    // ===================== frame =====================
    @Override
    public void onDrawFrame(GL10 unused) {
        if (frameAvail && st != null) {
            frameAvail = false;
            try { st.updateTexImage(); st.getTransformMatrix(stMat); } catch (Exception ignored) { }
        }
        if ((frameNo++ & 31) == 0) {
            dispRot = svc.displayRotationDeg();
            DisplayMetrics dm = svc.realMetrics();
            dispW = dm.widthPixels;
            dispH = dm.heightPixels;
        }

        // head pose
        if (haveRot) {
            synchronized (rotLock) { System.arraycopy(rotView, 0, tmp, 0, 16); }
            Matrix.multiplyMM(view, 0, tmp, 0, GL2ENU, 0);
        } else {
            Matrix.setIdentityM(view, 0);
        }
        if (needCenter && haveRot) { tvYaw = yawOf(view); needCenter = false; }
        Matrix.transposeM(invView, 0, view, 0);
        processHands();

        // TV size from captured content
        float cw = contentW > 0 ? contentW : dispW, ch = contentH > 0 ? contentH : dispH;
        float aspect = Math.max(0.2f, cw / Math.max(1f, ch));
        tvWE = tvW;
        tvH = tvW / aspect;
        if (tvH > 1.6f) { tvH = 1.6f; tvWE = tvH * aspect; }
        layoutButtons();

        updateInteraction();

        // render both eyes
        float eyeAspect = (float) eyeW / eyeH;
        Matrix.perspectiveM(proj, 0, 85f, eyeAspect, 0.05f, 100f);
        Matrix.setIdentityM(base, 0);
        Matrix.rotateM(base, 0, tvYaw, 0, 1, 0);
        Matrix.translateM(base, 0, 0, 0, -tvDist);

        float ipd = ipdMm / 1000f;
        for (int e = 0; e < 2; e++) {
            GLES20.glBindFramebuffer(GLES20.GL_FRAMEBUFFER, fbo[e]);
            GLES20.glViewport(0, 0, eyeW, eyeH);
            GLES20.glClearColor(0.03f, 0.025f, 0.09f, 1f);
            GLES20.glClear(GLES20.GL_COLOR_BUFFER_BIT | GLES20.GL_DEPTH_BUFFER_BIT);
            Matrix.setIdentityM(tmp, 0);
            Matrix.translateM(tmp, 0, e == 0 ? ipd / 2f : -ipd / 2f, 0, 0);
            Matrix.multiplyMM(eyeView, 0, tmp, 0, view, 0);
            Matrix.multiplyMM(vp, 0, proj, 0, eyeView, 0);
            drawScene(cw, ch);
        }

        // composite to screen (rotation + lens distortion)
        GLES20.glBindFramebuffer(GLES20.GL_FRAMEBUFFER, 0);
        GLES20.glViewport(0, 0, surfW, surfH);
        GLES20.glDisable(GLES20.GL_DEPTH_TEST);
        GLES20.glDisable(GLES20.GL_BLEND);
        GLES20.glClearColor(0, 0, 0, 1);
        GLES20.glClear(GLES20.GL_COLOR_BUFFER_BIT);
        int delta = ((physRot - dispRot + rotFix * 90) % 360 + 360) % 360;
        GLES20.glUseProgram(pComp);
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0);
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, fboTex[0]);
        GLES20.glUniform1i(GLES20.glGetUniformLocation(pComp, "t0"), 0);
        GLES20.glActiveTexture(GLES20.GL_TEXTURE1);
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, fboTex[1]);
        GLES20.glUniform1i(GLES20.glGetUniformLocation(pComp, "t1"), 1);
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0);
        GLES20.glUniform2f(GLES20.glGetUniformLocation(pComp, "surf"), surfW, surfH);
        GLES20.glUniform1f(GLES20.glGetUniformLocation(pComp, "rotq"), delta / 90f);
        GLES20.glUniform1f(GLES20.glGetUniformLocation(pComp, "k1"), lens);
        GLES20.glUniform1f(GLES20.glGetUniformLocation(pComp, "k2"), lens * 0.45f);
        GLES20.glUniform1f(GLES20.glGetUniformLocation(pComp, "asp"), (float) eyeW / eyeH);
        float L4 = eyeW / 2f;
        float shift = lens > 0 ? clamp((L4 - ipdMm * pxPerMm / 2f) / L4, -0.35f, 0.35f) : 0f;
        GLES20.glUniform1f(GLES20.glGetUniformLocation(pComp, "shift"), shift);
        drawQuad(pComp, false);
    }

    private void drawScene(float cw, float ch) {
        GLES20.glEnable(GLES20.GL_DEPTH_TEST);
        GLES20.glEnable(GLES20.GL_BLEND);
        GLES20.glBlendFunc(GLES20.GL_SRC_ALPHA, GLES20.GL_ONE_MINUS_SRC_ALPHA);

        // floor grid
        Matrix.setIdentityM(model, 0);
        Matrix.translateM(model, 0, 0, -1.5f, 0);
        Matrix.multiplyMM(mvp, 0, vp, 0, model, 0);
        GLES20.glUseProgram(pColor);
        GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pColor, "mvp"), 1, false, mvp, 0);
        GLES20.glUniform4f(GLES20.glGetUniformLocation(pColor, "col"), 0.27f, 0.75f, 1f, 0.28f);
        int pos = GLES20.glGetAttribLocation(pColor, "pos");
        grid.position(0);
        GLES20.glEnableVertexAttribArray(pos);
        GLES20.glVertexAttribPointer(pos, 3, GLES20.GL_FLOAT, false, 12, grid);
        GLES20.glDrawArrays(GLES20.GL_LINES, 0, gridVerts);
        GLES20.glDisableVertexAttribArray(pos);

        // bezel
        place(0, 0, -0.012f, tvWE + 0.06f, tvH + 0.06f);
        GLES20.glUseProgram(pColor);
        GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pColor, "mvp"), 1, false, mvp, 0);
        GLES20.glUniform4f(GLES20.glGetUniformLocation(pColor, "col"), 0.07f, 0.07f, 0.12f, 1f);
        drawQuad(pColor, false);

        // screen
        place(0, 0, 0, tvWE, tvH);
        GLES20.glUseProgram(pOes);
        GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pOes, "mvp"), 1, false, mvp, 0);
        GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pOes, "stm"), 1, false, stMat, 0);
        float sc = Math.min(vdW / cw, vdH / ch);
        float rw = cw * sc / vdW, rh = ch * sc / vdH;
        GLES20.glUniform4f(GLES20.glGetUniformLocation(pOes, "crect"), (1f - rw) / 2f, (1f - rh) / 2f, rw, rh);
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0);
        GLES20.glBindTexture(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, oesTex);
        GLES20.glUniform1i(GLES20.glGetUniformLocation(pOes, "tex"), 0);
        drawQuad(pOes, true);

        // buttons
        GLES20.glUseProgram(pTex);
        for (int i = 0; i < btns.size(); i++) {
            Btn b = btns.get(i);
            float s = hover == i ? 1.08f : 1f;
            place(b.x, b.y, 0.01f, b.w * s, b.h * s);
            GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pTex, "mvp"), 1, false, mvp, 0);
            GLES20.glUniform1f(GLES20.glGetUniformLocation(pTex, "tint"), hover == i ? 1.35f : 1f);
            GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, b.tex);
            GLES20.glUniform1i(GLES20.glGetUniformLocation(pTex, "tex"), 0);
            drawQuad(pTex, true);
        }

        // message / hint above the TV
        if (msgTex != 0 && SystemClock.uptimeMillis() < msgUntil) {
            place(0, tvH / 2f + 0.16f, 0.01f, 2.0f, 0.14f);
            GLES20.glUseProgram(pTex);
            GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pTex, "mvp"), 1, false, mvp, 0);
            GLES20.glUniform1f(GLES20.glGetUniformLocation(pTex, "tint"), 1f);
            GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, msgTex);
            GLES20.glUniform1i(GLES20.glGetUniformLocation(pTex, "tex"), 0);
            drawQuad(pTex, true);
        } else if (SystemClock.uptimeMillis() - startedAt < 15000) {
            place(0, tvH / 2f + 0.16f, 0.01f, 2.0f, 0.14f);
            GLES20.glUseProgram(pTex);
            GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pTex, "mvp"), 1, false, mvp, 0);
            GLES20.glUniform1f(GLES20.glGetUniformLocation(pTex, "tint"), 1f);
            GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, hintTex);
            GLES20.glUniform1i(GLES20.glGetUniformLocation(pTex, "tex"), 0);
            drawQuad(pTex, true);
        }

        // hands
        for (int k = 0; k < 2; k++) {
            if (!handVis[k]) continue;
            float[] hw = handWorld[k];
            boneBuf.position(0);
            for (int[] b : BONES) {
                boneBuf.put(hw[b[0] * 3]).put(hw[b[0] * 3 + 1]).put(hw[b[0] * 3 + 2]);
                boneBuf.put(hw[b[1] * 3]).put(hw[b[1] * 3 + 1]).put(hw[b[1] * 3 + 2]);
            }
            boneBuf.position(0);
            GLES20.glUseProgram(pColor);
            GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pColor, "mvp"), 1, false, vp, 0);
            if (k == 0) GLES20.glUniform4f(GLES20.glGetUniformLocation(pColor, "col"), 0.27f, 0.9f, 1f, 0.9f);
            else GLES20.glUniform4f(GLES20.glGetUniformLocation(pColor, "col"), 0.7f, 0.48f, 1f, 0.9f);
            int bp = GLES20.glGetAttribLocation(pColor, "pos");
            GLES20.glEnableVertexAttribArray(bp);
            GLES20.glVertexAttribPointer(bp, 3, GLES20.GL_FLOAT, false, 12, boneBuf);
            GLES20.glLineWidth(4f);
            GLES20.glDrawArrays(GLES20.GL_LINES, 0, BONES.length * 2);
            GLES20.glDisableVertexAttribArray(bp);
            GLES20.glUseProgram(pDot);
            if (k == 0) GLES20.glUniform4f(GLES20.glGetUniformLocation(pDot, "col"), 0.27f, 0.9f, 1f, 1f);
            else GLES20.glUniform4f(GLES20.glGetUniformLocation(pDot, "col"), 0.7f, 0.48f, 1f, 1f);
            for (int i = 0; i < 21; i++) {
                boolean tip = i == 4 || i == 8 || i == 12 || i == 16 || i == 20;
                float size = tip ? ((i == 4 || i == 8) && wasPinching && k == 0 ? 0.03f : 0.02f) : 0.014f;
                System.arraycopy(invView, 0, model, 0, 16);
                model[12] = hw[i * 3]; model[13] = hw[i * 3 + 1]; model[14] = hw[i * 3 + 2];
                Matrix.scaleM(model, 0, size, size, 1f);
                Matrix.multiplyMM(mvp, 0, vp, 0, model, 0);
                GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pDot, "mvp"), 1, false, mvp, 0);
                drawQuad(pDot, true);
            }
        }

        // cursor
        if (hitOk) {
            GLES20.glDisable(GLES20.GL_DEPTH_TEST);
            place(hitX, hitY, 0.03f, 0.07f, 0.07f);
            GLES20.glUseProgram(pCursor);
            GLES20.glUniformMatrix4fv(GLES20.glGetUniformLocation(pCursor, "mvp"), 1, false, mvp, 0);
            GLES20.glUniform1f(GLES20.glGetUniformLocation(pCursor, "prog"), dwellProg);
            if (pressing) GLES20.glUniform4f(GLES20.glGetUniformLocation(pCursor, "col"), 0.24f, 0.86f, 0.52f, 1f);
            else if (hover == -2) GLES20.glUniform4f(GLES20.glGetUniformLocation(pCursor, "col"), 1f, 0.82f, 0.4f, 1f);
            else GLES20.glUniform4f(GLES20.glGetUniformLocation(pCursor, "col"), 0.27f, 0.9f, 1f, 1f);
            drawQuad(pCursor, true);
            GLES20.glEnable(GLES20.GL_DEPTH_TEST);
        }
    }

    // model = base * T(x,y,z) * S(w,h,1); mvp = vp * model
    private void place(float x, float y, float z, float w, float h) {
        System.arraycopy(base, 0, model, 0, 16);
        Matrix.translateM(model, 0, x, y, z);
        Matrix.scaleM(model, 0, w, h, 1f);
        Matrix.multiplyMM(mvp, 0, vp, 0, model, 0);
    }

    private void drawQuad(int prog, boolean withUv) {
        int pos = GLES20.glGetAttribLocation(prog, "pos");
        quad.position(0);
        GLES20.glEnableVertexAttribArray(pos);
        GLES20.glVertexAttribPointer(pos, 2, GLES20.GL_FLOAT, false, 16, quad);
        int uv = -1;
        if (withUv) {
            uv = GLES20.glGetAttribLocation(prog, "uv");
            if (uv >= 0) {
                quad.position(2);
                GLES20.glEnableVertexAttribArray(uv);
                GLES20.glVertexAttribPointer(uv, 2, GLES20.GL_FLOAT, false, 16, quad);
            }
        }
        GLES20.glDrawArrays(GLES20.GL_TRIANGLE_STRIP, 0, 4);
        GLES20.glDisableVertexAttribArray(pos);
        if (uv >= 0) GLES20.glDisableVertexAttribArray(uv);
    }

    // ===================== interaction =====================
    private boolean planeHit(float dx, float dy, float dz) {
        double a = Math.toRadians(-tvYaw);
        float c = (float) Math.cos(a), s = (float) Math.sin(a);
        float lx = c * dx + s * dz, lz = -s * dx + c * dz;
        if (lz >= -0.05f) return false;
        float t = -tvDist / lz;
        hitX = t * lx;
        hitY = t * dy;
        return Math.abs(hitX) < 6f && Math.abs(hitY) < 4f;
    }

    private int targetAt(float x, float y) {
        if (Math.abs(x) <= tvWE / 2f && Math.abs(y) <= tvH / 2f) return -2;
        for (int i = 0; i < btns.size(); i++) {
            Btn b = btns.get(i);
            if (Math.abs(x - b.x) <= b.w / 2f && Math.abs(y - b.y) <= b.h / 2f) return i;
        }
        return -1;
    }

    private float screenX(float x) { return (x / tvWE + 0.5f) * dispW; }
    private float screenY(float y) { return (1f - (y / tvH + 0.5f)) * dispH; }

    private void updateInteraction() {
        long now = SystemClock.uptimeMillis();
        int h = -1;
        if (handActive) {
            // ray from the eyes through the pinch point
            float px = (handWorld[0][4 * 3] + handWorld[0][8 * 3]) / 2f;
            float py = (handWorld[0][4 * 3 + 1] + handWorld[0][8 * 3 + 1]) / 2f;
            float pz = (handWorld[0][4 * 3 + 2] + handWorld[0][8 * 3 + 2]) / 2f;
            float len = (float) Math.sqrt(px * px + py * py + pz * pz);
            hitOk = len > 0.01f && planeHit(px / len, py / len, pz / len);
            if (hitOk) h = targetAt(hitX, hitY);
            boolean pin = pinchD < (wasPinching ? 0.05f : 0.03f);
            if (pin && !wasPinching) {
                if (h == -2) { pressing = true; pressSX = screenX(hitX); pressSY = screenY(hitY); svc.vibrate(15); }
                else if (h >= 0) fire(h);
            } else if (!pin && wasPinching && pressing) {
                pressing = false;
                float ex = hitOk ? screenX(Math.max(-tvWE / 2f, Math.min(tvWE / 2f, hitX))) : pressSX;
                float ey = hitOk ? screenY(Math.max(-tvH / 2f, Math.min(tvH / 2f, hitY))) : pressSY;
                if (Math.hypot(ex - pressSX, ey - pressSY) > dispW * 0.04f) svc.swipe(pressSX, pressSY, ex, ey);
                else svc.tap(pressSX, pressSY);
            }
            wasPinching = pin;
            dwellTarget = -1;
            dwellProg = 0f;
        } else {
            if (pressing) pressing = false;
            wasPinching = false;
            float fx = -view[2], fy = -view[6], fz = -view[10];
            hitOk = planeHit(fx, fy, fz);
            if (hitOk) h = targetAt(hitX, hitY);
            if (h >= 0) {
                if (h != dwellTarget) { dwellTarget = h; dwellStart = now; }
                dwellProg = Math.max(0f, (now - dwellStart) / 1300f);
                if (dwellProg >= 1f) { fire(h); dwellStart = now + 700; dwellProg = 0f; }
            } else {
                dwellTarget = -1;
                dwellProg = 0f;
            }
        }
        hover = h;
        if (clickReq) {
            clickReq = false;
            fire(h);
        }
    }

    private void processHands() {
        HandTracker.Frame f = HandTracker.latest;
        long now = SystemClock.uptimeMillis();
        boolean vis = f != null && f.n > 0 && now - f.t < 350;
        if (!vis) { handActive = false; handVis[0] = handVis[1] = false; return; }
        if (f.t != lastHandFrame) {
            boolean fresh = !handActive;
            lastHandFrame = f.t;
            float tH = (float) Math.tan(Math.toRadians(33)), tV = tH * f.h / Math.max(1f, f.w);
            int[] P = {0, 5, 9, 13, 17};
            for (int k = 0; k < 2; k++) {
                if (k >= f.n) { handVis[k] = false; continue; }
                float[] im = f.img[k], wl = f.world[k];
                float tcx = 0, tcy = 0, wcx = 0, wcy = 0, wcz = 0;
                for (int i : P) { tcx += (im[i * 2] - 0.5f) * 2 * tH; tcy += (im[i * 2 + 1] - 0.5f) * 2 * tV; wcx += wl[i * 3]; wcy += wl[i * 3 + 1]; wcz += wl[i * 3 + 2]; }
                tcx /= 5; tcy /= 5; wcx /= 5; wcy /= 5; wcz /= 5;
                float sw = 0, st2 = 0;
                for (int i = 0; i < 21; i++) {
                    float tx = (im[i * 2] - 0.5f) * 2 * tH - tcx, ty = (im[i * 2 + 1] - 0.5f) * 2 * tV - tcy;
                    st2 += (float) Math.hypot(tx, ty);
                    sw += (float) Math.hypot(wl[i * 3] - wcx, wl[i * 3 + 1] - wcy);
                }
                float d = clamp(sw / Math.max(st2, 1e-4f), 0.15f, 1.0f);
                float cx = tcx * d, cy = -tcy * d, cz = -d;
                for (int i = 0; i < 21; i++) {
                    handTarget[k][i * 3] = cx + (wl[i * 3] - wcx);
                    handTarget[k][i * 3 + 1] = cy - (wl[i * 3 + 1] - wcy);
                    handTarget[k][i * 3 + 2] = cz - (wl[i * 3 + 2] - wcz);
                }
                if (fresh || !handVis[k]) System.arraycopy(handTarget[k], 0, handHead[k], 0, 63);
                handVis[k] = true;
            }
            float dx = f.world[0][12] - f.world[0][24], dy = f.world[0][13] - f.world[0][25], dz = f.world[0][14] - f.world[0][26];
            pinchD = (float) Math.sqrt(dx * dx + dy * dy + dz * dz);
        }
        handActive = handVis[0];
        float[] v4 = new float[4], o4 = new float[4];
        for (int k = 0; k < 2; k++) {
            if (!handVis[k]) continue;
            for (int i = 0; i < 63; i++) handHead[k][i] += (handTarget[k][i] - handHead[k][i]) * 0.55f;
            for (int i = 0; i < 21; i++) {
                v4[0] = handHead[k][i * 3]; v4[1] = handHead[k][i * 3 + 1]; v4[2] = handHead[k][i * 3 + 2]; v4[3] = 0f;
                Matrix.multiplyMV(o4, 0, invView, 0, v4, 0);
                handWorld[k][i * 3] = o4[0]; handWorld[k][i * 3 + 1] = o4[1]; handWorld[k][i * 3 + 2] = o4[2];
            }
        }
    }

    private void fire(int h) {
        if (h == -2) {
            float u = hitX / tvWE + 0.5f, v = hitY / tvH + 0.5f;
            float sx = u * dispW, sy = (1f - v) * dispH;
            svc.tap(sx, sy);
            svc.vibrate(15);
        } else if (h >= 0 && h < btns.size()) {
            svc.vibrate(25);
            btns.get(h).act.run();
        }
    }

    private float swipeX() {
        if (hover == -2) return (hitX / tvWE + 0.5f) * dispW;
        return dispW / 2f;
    }

    // ===================== buttons =====================
    private void addBtn(String label, int color, Runnable act) {
        Btn b = new Btn();
        b.label = label; b.color = color; b.act = act;
        btns.add(b);
    }

    private void buildButtons() {
        btns.clear();
        int blue = Color.rgb(31, 143, 255), dark = Color.rgb(40, 48, 94), teal = Color.rgb(15, 118, 110), red = Color.rgb(140, 40, 60), violet = Color.rgb(124, 58, 237);
        addBtn("◀ Назад", blue, () -> svc.global(AccessibilityService.GLOBAL_ACTION_BACK));
        addBtn("Домой", blue, () -> svc.global(AccessibilityService.GLOBAL_ACTION_HOME));
        addBtn("▦ Приложения", Color.rgb(219, 39, 119), svc::showLauncher);
        addBtn("▲ Листать", dark, () -> svc.swipe(swipeX(), dispH * 0.3f, swipeX(), dispH * 0.75f));
        addBtn("▼ Листать", dark, () -> svc.swipe(swipeX(), dispH * 0.75f, swipeX(), dispH * 0.3f));
        addBtn("◎ Центр", teal, this::recenter);
        addBtn("− Меньше", dark, () -> { tvW = Math.max(0.8f, tvW * 0.88f); save(); });
        addBtn("+ Больше", dark, () -> { tvW = Math.min(5f, tvW * 1.12f); save(); });
        addBtn("Линзы", violet, () -> { lens = lens > 0 ? 0f : 0.22f; save(); });
        addBtn("↻ Повернуть", violet, () -> { rotFix = (rotFix + 1) % 4; save(); });
        addBtn("✕ Выход", red, svc::stopAll);
        for (Btn b : btns) b.tex = labelTexture(b.label, b.color);
    }

    private void layoutButtons() {
        int n1 = 5, n2 = btns.size() - n1;
        float w = 0.3f, h = 0.13f, gap = 0.035f;
        float y1 = -tvH / 2f - 0.13f, y2 = y1 - h - gap;
        for (int i = 0; i < btns.size(); i++) {
            Btn b = btns.get(i);
            int row = i < n1 ? 0 : 1, idx = row == 0 ? i : i - n1, n = row == 0 ? n1 : n2;
            float total = n * w + (n - 1) * gap;
            b.w = w; b.h = h;
            b.x = -total / 2f + w / 2f + idx * (w + gap);
            b.y = row == 0 ? y1 : y2;
        }
    }

    private int labelTexture(String label, int color) {
        Bitmap bmp = Bitmap.createBitmap(384, 168, Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(bmp);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setColor(color);
        cv.drawRoundRect(new RectF(4, 4, 380, 164), 40, 40, p);
        p.setColor(Color.argb(90, 255, 255, 255));
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeWidth(4);
        cv.drawRoundRect(new RectF(4, 4, 380, 164), 40, 40, p);
        p.setStyle(Paint.Style.FILL);
        p.setColor(Color.WHITE);
        p.setTypeface(Typeface.DEFAULT_BOLD);
        p.setTextAlign(Paint.Align.CENTER);
        float size = 64;
        p.setTextSize(size);
        while (p.measureText(label) > 340 && size > 20) { size -= 2; p.setTextSize(size); }
        Paint.FontMetrics fm = p.getFontMetrics();
        cv.drawText(label, 192, 84 - (fm.ascent + fm.descent) / 2f, p);
        int[] t = new int[1];
        GLES20.glGenTextures(1, t, 0);
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, t[0]);
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MIN_FILTER, GLES20.GL_LINEAR);
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR);
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE);
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE);
        // Android bitmaps are top-down; our quad has v=1 at the top, so flip the bitmap
        android.graphics.Matrix flip = new android.graphics.Matrix();
        flip.preScale(1f, -1f);
        Bitmap flipped = Bitmap.createBitmap(bmp, 0, 0, bmp.getWidth(), bmp.getHeight(), flip, false);
        GLUtils.texImage2D(GLES20.GL_TEXTURE_2D, 0, flipped, 0);
        bmp.recycle();
        flipped.recycle();
        return t[0];
    }

    void setMessage(String text) {
        if (msgTex != 0) GLES20.glDeleteTextures(1, new int[]{msgTex}, 0);
        msgTex = labelTextureWide(text, Color.rgb(110, 30, 60));
        msgUntil = SystemClock.uptimeMillis() + 7000;
    }

    private int labelTextureWide(String label, int color) {
        Bitmap bmp = Bitmap.createBitmap(1400, 98, Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(bmp);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setColor(color);
        cv.drawRoundRect(new RectF(2, 2, 1398, 96), 40, 40, p);
        p.setColor(Color.WHITE);
        p.setTypeface(Typeface.DEFAULT_BOLD);
        p.setTextAlign(Paint.Align.CENTER);
        float size = 44;
        p.setTextSize(size);
        while (p.measureText(label) > 1340 && size > 16) { size -= 1; p.setTextSize(size); }
        Paint.FontMetrics fm = p.getFontMetrics();
        android.graphics.Matrix flip = new android.graphics.Matrix();
        cv.drawText(label, 700, 49 - (fm.ascent + fm.descent) / 2f, p);
        flip.preScale(1f, -1f);
        Bitmap flipped = Bitmap.createBitmap(bmp, 0, 0, bmp.getWidth(), bmp.getHeight(), flip, false);
        int[] t = new int[1];
        GLES20.glGenTextures(1, t, 0);
        GLES20.glBindTexture(GLES20.GL_TEXTURE_2D, t[0]);
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MIN_FILTER, GLES20.GL_LINEAR);
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR);
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE);
        GLES20.glTexParameteri(GLES20.GL_TEXTURE_2D, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE);
        GLUtils.texImage2D(GLES20.GL_TEXTURE_2D, 0, flipped, 0);
        bmp.recycle();
        flipped.recycle();
        return t[0];
    }

    private void save() {
        prefs.edit().putFloat("tvW", tvW).putFloat("tvDist", tvDist).putFloat("lens", lens)
                .putFloat("ipd", ipdMm).putInt("rotFix", rotFix).apply();
    }

    // ===================== helpers =====================
    private static float yawOf(float[] v) {
        float fx = -v[2], fz = -v[10];
        return (float) Math.toDegrees(Math.atan2(-fx, -fz));
    }

    private static float clamp(float v, float a, float b) { return Math.max(a, Math.min(b, v)); }

    private static FloatBuffer floats(float[] a) {
        FloatBuffer fb = ByteBuffer.allocateDirect(a.length * 4).order(ByteOrder.nativeOrder()).asFloatBuffer();
        fb.put(a).position(0);
        return fb;
    }

    private static int shader(int type, String src) {
        int s = GLES20.glCreateShader(type);
        GLES20.glShaderSource(s, src);
        GLES20.glCompileShader(s);
        return s;
    }

    private static int program(String vs, String fs) {
        int p = GLES20.glCreateProgram();
        GLES20.glAttachShader(p, shader(GLES20.GL_VERTEX_SHADER, vs));
        GLES20.glAttachShader(p, shader(GLES20.GL_FRAGMENT_SHADER, fs));
        GLES20.glLinkProgram(p);
        return p;
    }
}
