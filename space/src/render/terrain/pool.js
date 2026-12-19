// Пул воркеров с приоритетной очередью заданий
export class WorkerPool {
  constructor(url, n) {
    this.workers = [];
    this.queue = [];
    this.callbacks = new Map();
    this.nextId = 1;
    this.busy = [];
    for (let i = 0; i < n; i++) {
      const w = new Worker(url);
      w.onmessage = (e) => this._done(i, e.data);
      w.onerror = (e) => { console.error('worker error', e.message); this.busy[i] = Math.max(0, this.busy[i] - 1); };
      this.workers.push(w);
      this.busy.push(0);
    }
    this.maxPerWorker = 2;
  }
  // job: {msg, transfer?, priority (меньше — раньше), valid()?: bool, cb}
  submit(msg, priority, cb, valid) {
    const id = this.nextId++;
    msg.id = id;
    this.queue.push({ id, msg, priority, cb, valid });
    this._pump();
    return id;
  }
  cancelWhere(pred) {
    this.queue = this.queue.filter((j) => !pred(j));
  }
  _pump() {
    if (!this.queue.length) return;
    let sorted = false;
    for (let i = 0; i < this.workers.length; i++) {
      while (this.busy[i] < this.maxPerWorker && this.queue.length) {
        if (!sorted) { this.queue.sort((a, b) => a.priority - b.priority); sorted = true; }
        const job = this.queue.shift();
        if (job.valid && !job.valid()) continue;
        this.callbacks.set(job.id, job.cb);
        this.busy[i]++;
        this.workers[i].postMessage(job.msg);
      }
    }
  }
  reprioritize() { this._pump(); }
  _done(i, data) {
    this.busy[i] = Math.max(0, this.busy[i] - 1);
    const cb = this.callbacks.get(data.id);
    this.callbacks.delete(data.id);
    if (cb) cb(data);
    this._pump();
  }
  get pending() { return this.queue.length + this.busy.reduce((a, b) => a + b, 0); }
}
