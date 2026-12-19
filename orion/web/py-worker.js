// Python runner for «Орион Офлайн»: Pyodide in a worker, input() waits on a SharedArrayBuffer.
const PYODIDE = self.location.hostname === 'appassets.androidplatform.net'
  ? new URL('pyodide/', self.location.href).href          // built into the Android app: works offline
  : 'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/';
let py = null, ctrl = null, buf = null, ready = null;
const dec = new TextDecoder();

function init() {
  if (ready) return ready;
  ready = (async () => {
    importScripts(PYODIDE + 'pyodide.js');
    py = await loadPyodide({ indexURL: PYODIDE });
    const od = new TextDecoder(), ed = new TextDecoder();
    py.setStdout({ write: b => { postMessage({ t: 'out', s: od.decode(b, { stream: true }) }); return b.length; } });
    py.setStderr({ write: b => { postMessage({ t: 'err', s: ed.decode(b, { stream: true }) }); return b.length; } });
    py.setStdin({
      stdin: () => {
        Atomics.store(ctrl, 0, 0);
        postMessage({ t: 'in' });
        Atomics.wait(ctrl, 0, 0);
        const n = ctrl[1];
        if (n < 0) return null;
        return dec.decode(buf.slice(0, n));
      }
    });
    postMessage({ t: 'ready' });
  })();
  ready.catch(() => { ready = null; });
  return ready;
}

onmessage = async e => {
  const m = e.data;
  if (m.t === 'init') {
    ctrl = new Int32Array(m.sab, 0, 2);
    buf = new Uint8Array(m.sab, 8);
    init().catch(() => {});
  } else if (m.t === 'run') {
    try { await init(); } catch (err) { postMessage({ t: 'fail', s: String(err && err.message || err) }); return; }
    try {
      try { await py.loadPackagesFromImports(m.code); } catch (_) { /* unknown package: let Python report it */ }
      const g = py.globals.get('dict')();
      g.set('__name__', '__main__');
      try { await py.runPythonAsync(m.code, { globals: g }); }
      finally { g.destroy(); }
      postMessage({ t: 'done' });
    } catch (err) {
      postMessage({ t: 'exc', s: String(err && err.message || err) });
    }
  }
};
