/* Core NN v0.2 — شبكات عصبية صغيرة في المتصفح
 * حروف أو كلمات، تدريب حقيقي، حزمة core-nn/2، طوابير متوازية، جلب بيانات.
 * بدون أي اعتمادية. يعمل في المتصفح وNode.
 */
(function (global) {
  'use strict';

  var FORMAT = 'core-nn/2';

  /* ---------- عشوائية ---------- */
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function zeros(n) { return new Float32Array(n); }
  function fill(n, fn) { var a = new Float32Array(n); for (var i = 0; i < n; i++) a[i] = fn(i); return a; }

  function b64encode(bytes) {
    var s = '', i;
    for (i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return typeof btoa === 'function' ? btoa(s) : Buffer.from(bytes).toString('base64');
  }
  function b64decode(str) {
    var bin = typeof atob === 'function' ? atob(str) : Buffer.from(str, 'base64').toString('binary');
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function quantize(arr, bits) {
    var max = 0, i;
    for (i = 0; i < arr.length; i++) { var v = Math.abs(arr[i]); if (v > max) max = v; }
    if (bits === 4) {
      var sc4 = max / 7 || 1e-8;
      var out = new Uint8Array(Math.ceil(arr.length / 2));
      for (i = 0; i < arr.length; i++) {
        var qq = Math.max(0, Math.min(15, Math.round(arr[i] / sc4) + 8));
        if (i % 2 === 0) out[i >> 1] = qq; else out[i >> 1] |= (qq << 4);
      }
      return { q: out, scale: sc4, bits: 4 };
    }
    var scale = max / 127 || 1;
    var q = new Int8Array(arr.length);
    for (i = 0; i < arr.length; i++) q[i] = Math.max(-127, Math.min(127, Math.round(arr[i] / scale)));
    return { q: q, scale: scale, bits: 8 };
  }
  function dequantize(q, scale, n, bits) {
    if (bits === 4) {
      var o4 = new Float32Array(n);
      for (var k = 0; k < n; k++) {
        var byte = q[k >> 1];
        o4[k] = (((k % 2 === 0) ? (byte & 15) : (byte >> 4)) - 8) * scale;
      }
      return o4;
    }
    var a = new Float32Array(q.length);
    for (var i = 0; i < q.length; i++) a[i] = q[i] * scale;
    return a;
  }


  function packInt4(arr) {
    var mx = 0, i;
    for (i = 0; i < arr.length; i++) { var a = Math.abs(arr[i]); if (a > mx) mx = a; }
    var scale = mx / 7 || 1e-8;
    var out = new Uint8Array(Math.ceil(arr.length / 2));
    for (i = 0; i < arr.length; i++) {
      var q = Math.max(0, Math.min(15, Math.round(arr[i] / scale) + 8));
      if (i % 2 === 0) out[i >> 1] = q; else out[i >> 1] |= (q << 4);
    }
    return { d: new Uint8Array([scale, scale, scale, scale]), q: out, bits: 4 };
  }
  function unpackInt4(b64, scale, n) {
    var bin = atob(b64), out = new Float32Array(n), i;
    for (i = 0; i < n; i++) {
      var byte = bin.charCodeAt(i >> 1);
      var q = (i % 2 === 0) ? (byte & 15) : (byte >> 4);
      out[i] = (q - 8) * scale;
    }
    return out;
  }

  /* ---------- قياس الجهاز ---------- */
  var _bench = null;

  /* ميكرو بنشمارك: يشتغل لحد ~ms مللي ويرجع GFLOPS فعلية */
  function benchmarkDevice(ms) {
    ms = ms || 50;
    var N = 64, i;
    var A = fill(N * N, function () { return Math.random() - 0.5; });
    var B = fill(N * N, function () { return Math.random() - 0.5; });
    var C = zeros(N * N);
    var now = function () { return (global.performance && performance.now) ? performance.now() : Date.now(); };
    var t0 = now(), loops = 0;
    while (now() - t0 < ms) {
      for (var r = 0; r < N; r++) {
        for (var k = 0; k < N; k++) {
          var aik = A[r * N + k];
          if (aik === 0) continue;
          for (var c = 0; c < N; c++) C[r * N + c] += aik * B[k * N + c];
        }
      }
      loops++;
    }
    var el = (now() - t0) / 1000;
    var gflops = (2 * N * N * N * loops) / el / 1e9;
    _bench = { gflops: +gflops.toFixed(2), loops: loops, ms: Math.round(el * 1000) };
    return _bench;
  }

  function probeDevice() {
    var b = benchmarkDevice(50);
    var N = 96;
    var A = fill(N * N, function () { return Math.random() - 0.5; });
    var B = fill(N * N, function () { return Math.random() - 0.5; });
    var C = zeros(N * N);
    var now = function () { return (global.performance && performance.now) ? performance.now() : Date.now(); };
    var t0 = now();
    for (var r = 0; r < N; r++) {
      for (var k = 0; k < N; k++) {
        var aik = A[r * N + k];
        if (aik === 0) continue;
        for (var c = 0; c < N; c++) C[r * N + c] += aik * B[k * N + c];
      }
    }
    var ms = now() - t0;
    var gflops = Math.max(b.gflops, (2 * N * N * N) / (ms / 1000) / 1e9);

    var memGB = 2, cores = 4;
    if (typeof navigator !== 'undefined') {
      if (navigator.deviceMemory) memGB = Math.min(8, navigator.deviceMemory);
      if (navigator.hardwareConcurrency) cores = navigator.hardwareConcurrency;
    }
    var maxParams = Math.floor(Math.max(0.25, memGB * 0.45) * 1e9 / 16);
    // سقف المتصفح الحقيقي: الذاكرة ٢ لـ٤ جيجا، فالمعاملات العملية لا تتجاوز ١٢٠ مليون
    maxParams = Math.min(maxParams, 120000000);
    var queues = Math.max(1, Math.min(cores - 1, Math.floor(gflops * 1.5) + 1));

    return {
      gflops: +gflops.toFixed(2),
      cores: cores,
      memGB: memGB,
      maxParams: maxParams,
      suggestedQueues: queues,
      tier: gflops > 3 ? 'قوي' : (gflops > 0.8 ? 'متوسط' : 'خفيف'),
      note: 'سقف تقديري ' + (maxParams >= 1e6 ? Math.round(maxParams / 1e6) + ' مليون' : Math.round(maxParams / 1e3) + ' ألف') + ' معامل، و' + queues + ' طابور متوازٍ مع ترك فائض للجهاز.'
    };
  }

  /* ---------- طابور متوازٍ ---------- */
  function createQueue(opts) {
    opts = opts || {};
    var limit = opts.maxParallel || 1;
    var active = 0, pending = [];
    var stats = { done: 0, failed: 0, peak: 0 };

    function next() {
      if (active >= limit || !pending.length) return;
      var job = pending.shift();
      active++;
      if (active > stats.peak) stats.peak = active;
      Promise.resolve().then(job.fn).then(function (v) {
        stats.done++; active--; job.resolve(v); next();
      }).catch(function (e) {
        stats.failed++; active--; job.reject(e); next();
      });
    }

    return {
      push: function (fn) {
        return new Promise(function (resolve, reject) {
          pending.push({ fn: fn, resolve: resolve, reject: reject });
          next();
        });
      },
      setLimit: function (n) { limit = Math.max(1, n | 0); next(); },
      get limit() { return limit; },
      get active() { return active; },
      get waiting() { return pending.length; },
      stats: stats
    };
  }

  /* ---------- رموز ---------- */
  function tokenize(text, mode) {
    if (mode === 'word') return text.split(/\s+/).filter(function (t) { return t.length; });
    return Array.from(text);
  }

  function buildVocab(text, mode) {
    mode = mode || 'char';
    var toks = tokenize(text, mode);
    var seen = {}, list = [];
    for (var i = 0; i < toks.length; i++) {
      if (!seen[toks[i]]) { seen[toks[i]] = 1; list.push(toks[i]); }
    }
    if (mode === 'char') list.sort();
    var index = {};
    for (var j = 0; j < list.length; j++) index[list[j]] = j;
    return { tokens: list, index: index, mode: mode };
  }

  function encode(text, vocab) {
    var toks = tokenize(text, vocab.mode);
    var out = new Int32Array(toks.length);
    for (var i = 0; i < toks.length; i++) out[i] = vocab.index[toks[i]] || 0;
    return out;
  }

  /* ---------- النموذج ---------- */
  function Model(cfg) {
    cfg = cfg || {};
    this.mode = cfg.mode || 'char';
    this.ctx = cfg.ctx || 8;
    this.dim = cfg.dim || 16;
    this.hidden = cfg.hidden || 128;
    this.vocab = cfg.vocab || [];
    this.seed = cfg.seed || 42;
    this.rand = rng(this.seed);
    this.build();
  }

  Model.prototype.build = function () {
    var V = this.vocab.length || 1, D = this.dim, H = this.hidden, C = this.ctx, IN = C * D;
    var r = this.rand;
    this.emb = fill(V * D, function () { return (r() - 0.5) * 0.08; });
    this.W1 = fill(H * IN, function () { return (r() - 0.5) * Math.sqrt(2 / IN); });
    this.b1 = zeros(H);
    this.W2 = fill(V * H, function () { return (r() - 0.5) * Math.sqrt(2 / H); });
    this.b2 = zeros(V);
    this.params = ['emb', 'W1', 'b1', 'W2', 'b2'];
  };

  Model.prototype.numParams = function () {
    var V = this.vocab.length || 1;
    return V * this.dim + this.hidden * this.ctx * this.dim + this.hidden + V * this.hidden + V;
  };

  Model.prototype.forward = function (idx) {
    var D = this.dim, C = this.ctx, H = this.hidden, V = this.vocab.length, IN = C * D;
    var h = new Float32Array(IN), c, i, o;
    for (c = 0; c < C; c++) h.set(this.emb.subarray(idx[c] * D, idx[c] * D + D), c * D);
    var relu = new Float32Array(H);
    for (o = 0; o < H; o++) {
      var s = this.b1[o], base = o * IN;
      for (i = 0; i < IN; i++) s += this.W1[base + i] * h[i];
      relu[o] = s > 0 ? s : 0;
    }
    var logits = new Float32Array(V);
    for (var k = 0; k < V; k++) {
      var t = this.b2[k], kb = k * H;
      for (var m = 0; m < H; m++) t += this.W2[kb + m] * relu[m];
      logits[k] = t;
    }
    return { h: h, relu: relu, logits: logits, idx: idx };
  };

  Model.prototype.backward = function (cache, target) {
    var D = this.dim, C = this.ctx, H = this.hidden, V = this.vocab.length, IN = C * D;
    var logits = cache.logits, relu = cache.relu, h = cache.h, i;

    var max = -Infinity;
    for (i = 0; i < V; i++) if (logits[i] > max) max = logits[i];
    var probs = new Float32Array(V), sum = 0;
    for (i = 0; i < V; i++) { probs[i] = Math.exp(logits[i] - max); sum += probs[i]; }
    for (i = 0; i < V; i++) probs[i] /= sum;
    var loss = -Math.log(Math.max(1e-9, probs[target]));

    var dlogits = probs; dlogits[target] -= 1;
    var dW2 = zeros(V * H), db2 = zeros(V), drelu = zeros(H);
    for (var k = 0; k < V; k++) {
      var g = dlogits[k];
      if (g === 0) continue;
      db2[k] += g;
      var kb = k * H;
      for (var m = 0; m < H; m++) { dW2[kb + m] += g * relu[m]; drelu[m] += g * this.W2[kb + m]; }
    }
    var da = zeros(H);
    for (var q = 0; q < H; q++) da[q] = relu[q] > 0 ? drelu[q] : 0;

    var dW1 = zeros(H * IN), db1 = zeros(H), dh = zeros(IN);
    for (var o = 0; o < H; o++) {
      var go = da[o];
      if (go === 0) continue;
      db1[o] += go;
      var ob = o * IN;
      for (var p = 0; p < IN; p++) { dW1[ob + p] += go * h[p]; dh[p] += go * this.W1[ob + p]; }
    }
    var demb = zeros(this.emb.length);
    for (var c = 0; c < C; c++) {
      var eb = cache.idx[c] * D;
      for (var d = 0; d < D; d++) demb[eb + d] += dh[c * D + d];
    }
    return { loss: loss, grads: { emb: demb, W1: dW1, b1: db1, W2: dW2, b2: db2 } };
  };

  Model.prototype.generate = function (seedText, count, temperature) {
    temperature = temperature || 0.75;
    var C = this.ctx, V = this.vocab.length, sep = this.mode === 'word' ? ' ' : '';
    var toks = tokenize(seedText || '', this.mode);
    var idx = [], i;
    var seedIdx = toks.map(function (t) { return this.index(t); }, { index: function (t) { var p = this.v.indexOf(t); return p < 0 ? 0 : p; }, v: this.vocab });
    for (i = 0; i < C; i++) {
      idx.push(seedIdx.length >= C ? seedIdx[seedIdx.length - C + i] : (seedIdx[i] || 0));
    }
    var out = [];
    for (var t = 0; t < count; t++) {
      var logits = this.forward(idx).logits, max = -Infinity, j;
      for (j = 0; j < V; j++) if (logits[j] > max) max = logits[j];
      var probs = new Float32Array(V), s = 0;
      for (j = 0; j < V; j++) { probs[j] = Math.exp((logits[j] - max) / temperature); s += probs[j]; }
      var r = Math.random() * s, acc = 0, pick = 0;
      for (j = 0; j < V; j++) { acc += probs[j]; if (acc >= r) { pick = j; break; } }
      out.push(this.vocab[pick]);
      idx.shift(); idx.push(pick);
    }
    return out.join(sep);
  };

  /* ---------- محسّن ---------- */
  function Adam(model, lr) {
    this.lr = lr || 0.01; this.t = 0; this.b1 = 0.9; this.b2 = 0.999; this.eps = 1e-8;
    this.m = {}; this.v = {};
    for (var i = 0; i < model.params.length; i++) {
      var p = model.params[i];
      this.m[p] = zeros(model[p].length); this.v[p] = zeros(model[p].length);
    }
  }
  Adam.prototype.step = function (model, grads) {
    this.t++;
    var bc1 = 1 - Math.pow(this.b1, this.t), bc2 = 1 - Math.pow(this.b2, this.t);
    for (var i = 0; i < model.params.length; i++) {
      var p = model.params[i], w = model[p], g = grads[p], m = this.m[p], v = this.v[p];
      if (!g) continue;
      for (var j = 0; j < w.length; j++) {
        m[j] = this.b1 * m[j] + (1 - this.b1) * g[j];
        v[j] = this.b2 * v[j] + (1 - this.b2) * g[j] * g[j];
        w[j] -= this.lr * (m[j] / bc1) / (Math.sqrt(v[j] / bc2) + this.eps);
      }
    }
  };

  /* ---------- مدرّب ---------- */
  function Trainer(model, opts) {
    opts = opts || {};
    this.model = model;
    this.opt = new Adam(model, opts.lr || 0.01);
    this.step = 0;
    this.lossHistory = [];
    this.sessions = [];
  }

  Trainer.prototype.run = function (encoded, samples) {
    var C = this.model.ctx, losses = 0, n = 0, i;
    for (var s = 0; s < samples; s++) {
      i = C + Math.floor(Math.random() * Math.max(1, encoded.length - C - 1));
      if (i >= encoded.length) break;
      var idx = [];
      for (var c = 0; c < C; c++) idx.push(encoded[i - C + c]);
      var cache = this.model.forward(idx);
      var res = this.model.backward(cache, encoded[i]);
      this.opt.step(this.model, res.grads);
      losses += res.loss; n++; this.step++;
    }
    var avg = n ? losses / n : 0;
    this.lossHistory.push(avg);
    if (this.lossHistory.length > 800) this.lossHistory.shift();
    return avg;
  };

  /* ---------- حزمة ---------- */
  function textToB64(str) {
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 128) bytes.push(c);
      else if (c < 2048) bytes.push(192 | (c >> 6), 128 | (c & 63));
      else bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
    return b64encode(new Uint8Array(bytes));
  }
  function b64ToText(b64) {
    var bytes = b64decode(b64), out = '', i = 0;
    while (i < bytes.length) {
      var c = bytes[i++];
      if (c < 128) out += String.fromCharCode(c);
      else if (c < 224) out += String.fromCharCode(((c & 31) << 6) | (bytes[i++] & 63));
      else out += String.fromCharCode(((c & 15) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63));
    }
    return out;
  }

  Model.prototype.exportPackage = function (meta, opts) {
    opts = opts || {};
    var weights = {}, i;
    for (i = 0; i < this.params.length; i++) {
      var name = this.params[i], q = quantize(this[name], opts.bits);
      weights[name] = { d: b64encode(new Uint8Array(q.q.buffer)), s: q.scale, n: this[name].length, b: q.bits };
    }
    var manifest = {
      name: opts.name || 'نموذج بدون اسم',
      task: opts.task || (this.mode === 'word' ? 'توليد نص بالكلمات' : 'توليد نص بالحروف'),
      version: opts.version || '1.0.0',
      description: opts.description || '',
      notes: opts.notes || '',
      createdAt: new Date().toISOString(),
      params: this.numParams(),
      history: opts.history || []
    };
    var pkg = {
      format: FORMAT,
      mode: this.mode,
      manifest: manifest,
      config: { ctx: this.ctx, dim: this.dim, hidden: this.hidden, vocab: this.vocab, seed: this.seed, mode: this.mode },
      params: this.numParams(),
      weights: weights,
      meta: meta || {}
    };
    if (opts.withData && typeof opts.withData === 'string') {
      pkg.data = { encoding: 'utf8-base64', content: textToB64(opts.withData), chars: opts.withData.length };
    }
    return pkg;
  };

  /* تقدير الزمن والإحصاءات */
  function estimate(params, gflops, steps) {
    if (gflops === undefined || gflops === null) {
      gflops = (_bench || benchmarkDevice(30)).gflops;
    }
    var flopsPerStep = params * 12;                 // forward + backward تقريبًا
    var stepSec = flopsPerStep / Math.max(0.01, gflops * 1e9);
    var total = stepSec * (steps || 1);
    return {
      params: params,
      gflops: +gflops.toFixed(2),
      flopsPerStep: flopsPerStep,
      stepMs: +(stepSec * 1000).toFixed(2),
      stepsPerSec: +(1 / stepSec).toFixed(1),
      seconds: +total.toFixed(1),
      human: total < 60 ? Math.round(total) + ' ثانية' : (total < 3600 ? Math.round(total / 60) + ' دقيقة' : (total / 3600).toFixed(1) + ' ساعة')
    };
  }

  function packageBytes(pkg) { return JSON.stringify(pkg).length; }

  function loadPackage(pkg) {
    if (!pkg) throw new Error('حزمة فارغة');
    if (pkg.format !== FORMAT && pkg.format !== 'core-nn/1') throw new Error('صيغة غير مدعومة: ' + pkg.format);
    var cfg = pkg.config || {};
    var m = new Model({
      mode: cfg.mode || pkg.mode || 'char',
      ctx: cfg.ctx, dim: cfg.dim, hidden: cfg.hidden, vocab: cfg.vocab || cfg.tokens, seed: cfg.seed
    });
    for (var i = 0; i < m.params.length; i++) {
      var name = m.params[i], w = pkg.weights[name];
      if (!w) continue;
      var raw = b64decode(w.d);
      m[name] = (w.b === 4) ? dequantize(new Uint8Array(raw.buffer || raw), w.s, w.n, 4) : dequantize(new Int8Array(raw.buffer || raw), w.s, w.n, 8);
    }
    return m;
  }

  /* ---------- حفظ ---------- */
  function storage() {
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    return new Promise(function (res) {
      var req = indexedDB.open('core-nn', 2);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains('ckpt')) req.result.createObjectStore('ckpt');
      };
      req.onsuccess = function () { res(req.result); };
      req.onerror = function () { res(null); };
    });
  }
  function saveCheckpoint(key, pkg) {
    return storage().then(function (db) {
      if (!db) return false;
      return new Promise(function (res) {
        var tx = db.transaction('ckpt', 'readwrite').objectStore('ckpt').put(JSON.stringify(pkg), key);
        tx.onsuccess = function () { res(true); }; tx.onerror = function () { res(false); };
      });
    }).catch(function () { return false; });
  }
  function loadCheckpoint(key) {
    return storage().then(function (db) {
      if (!db) return null;
      return new Promise(function (res) {
        var tx = db.transaction('ckpt', 'readonly').objectStore('ckpt').get(key);
        tx.onsuccess = function () { res(tx.result ? JSON.parse(tx.result) : null); };
        tx.onerror = function () { res(null); };
      });
    }).catch(function () { return null; });
  }

  /* ---------- مصادر بيانات ---------- */
  var DATASETS = [
    { id: 'hf-medical', name: 'HuggingFace — أسئلة طبية', type: 'text', url: 'https://datasets-server.huggingface.co/rows?dataset=medalpaca%2Fmedical_meadow_medical_flashcards&config=default&split=train&offset=0&length=100', note: 'أسئلة وأجوبة طبية بالإنجليزية' },
    { id: 'hf-arabic', name: 'HuggingFace — نصوص عربية', type: 'text', url: 'https://datasets-server.huggingface.co/rows?dataset=arbml%2FAshaar&config=default&split=train&offset=0&length=100', note: 'أشعار عربية' },
    { id: 'hf-wiki-ar', name: 'ويكيبيديا العربية', type: 'text', url: 'https://ar.wikipedia.org/w/api.php?action=query&generator=random&grnnamespace=0&grnlimit=5&prop=extracts&explaintext=1&format=json&origin=*', note: 'مقتطفات عشوائية' },
    { id: 'wikidata', name: 'Wikidata SPARQL', type: 'json', url: 'https://query.wikidata.org/sparql?format=json&query=SELECT%20%3Fl%20%3Fd%20WHERE%20%7B%3Fl%20wdt%3AP31%20wd%3AQ5%3B%20schema%3Adescription%20%3Fd%7D%20LIMIT%2050', note: 'أوصاف كيانات' },
    { id: 'openalex', name: 'OpenAlex — أوراق', type: 'json', url: 'https://api.openalex.org/works?search=medicine&per-page=25', note: 'عناوين وملخصات بحثية' }
  ];

  function fetchDataset(id) {
    var src = DATASETS.filter(function (d) { return d.id === id; })[0];
    if (!src) return Promise.reject(new Error('مصدر غير معروف: ' + id));
    return fetch(src.url).then(function (r) { return r.json(); });
  }

  /* استخراج نص من ردود HuggingFace rows */
  function rowsToText(json) {
    var out = [];
    (json.rows || []).forEach(function (r) {
      var row = r.row || {};
      Object.keys(row).forEach(function (k) {
        var v = row[k];
        if (typeof v === 'string' && v.length > 3) out.push(v);
      });
    });
    return out.join('\n');
  }


  /* ================= محركات ومساعدات v0.3 ================= */

  /* محسّنات متعددة */
  function SGD(model, lr) { this.lr = lr || 0.05; }
  SGD.prototype.step = function (model, grads) {
    for (var i = 0; i < model.params.length; i++) {
      var p = model.params[i], w = model[p], g = grads[p];
      if (!g) continue;
      for (var j = 0; j < w.length; j++) w[j] -= this.lr * g[j];
    }
  };

  function RMSProp(model, lr) {
    this.lr = lr || 0.005; this.decay = 0.9; this.eps = 1e-8; this.c = {};
    for (var i = 0; i < model.params.length; i++) this.c[model.params[i]] = zeros(model[model.params[i]].length);
  }
  RMSProp.prototype.step = function (model, grads) {
    for (var i = 0; i < model.params.length; i++) {
      var p = model.params[i], w = model[p], g = grads[p], c = this.c[p];
      if (!g) continue;
      for (var j = 0; j < w.length; j++) {
        c[j] = this.decay * c[j] + (1 - this.decay) * g[j] * g[j];
        w[j] -= this.lr * g[j] / (Math.sqrt(c[j]) + this.eps);
      }
    }
  };

  function createOptimizer(name, model, lr) {
    if (name === 'sgd') return new SGD(model, lr || 0.05);
    if (name === 'rmsprop') return new RMSProp(model, lr || 0.005);
    return new Adam(model, lr || 0.01);
  }

  /* حارس المهام: يوقف التدريب لو تعدى وقت أو خطوات، ويشتغل في الخلفية */
  function createGuard(opts) {
    opts = opts || {};
    var maxMs = opts.maxMs || 60000;
    var t0 = Date.now();
    var stopped = false;
    return {
      shouldStop: function () {
        if (stopped) return true;
        if (Date.now() - t0 > maxMs) { stopped = true; return true; }
        return false;
      },
      stop: function () { stopped = true; },
      elapsed: function () { return Date.now() - t0; },
      /* ينفذ حلقات متقطعة بدون تجميد الواجهة */
      runChunked: function (total, chunk, fn) {
        return new Promise(function (resolve) {
          var done = 0;
          function tick() {
            if (stopped || done >= total) { resolve({ done: done, stopped: stopped }); return; }
            var end = Math.min(total, done + chunk);
            for (; done < end; done++) { if (fn(done) === false) { stopped = true; break; } }
            (typeof setTimeout === 'function') ? setTimeout(tick, 0) : tick();
          }
          tick();
        });
      }
    };
  }

  /* ================= محرك الترجمة ================= */

  function parsePairs(text) {
    var out = [];
    text.split('\n').forEach(function (line) {
      line = line.replace(/\r/g, '').trim();
      if (!line) return;
      var parts = line.split(/\t|\s*\|\|\s*|\s*=>\s*/);
      if (parts.length < 2) return;
      var src = parts[0].trim(), tgt = parts.slice(1).join(' ').trim();
      if (src && tgt) out.push({ src: src, tgt: tgt });
    });
    return out;
  }

  function words(s) {
    return String(s).toLowerCase().replace(/[.,!?؟،؛:"'()]/g, ' ').split(/\s+/).filter(function (w) { return w.length; });
  }

  function PhraseTranslator() {
    this.pairs = [];
    this.dict = {};
    this.df = {};
    this.N = 0;
    this.trained = false;
  }

  PhraseTranslator.prototype.addPairs = function (text) {
    var p = parsePairs(text);
    this.pairs = this.pairs.concat(p);
    return p.length;
  };

  PhraseTranslator.prototype.train = function () {
    var self = this, i;
    this.dict = {}; this.df = {}; this.N = this.pairs.length;
    this.inv = new Map();   // كلمة -> مجموعة أرقام الأزواج (فهرس معكوس للسرعة)
    this.pairs.forEach(function (pair) {
      var sw = words(pair.src), tw = words(pair.tgt), seen = {};
      sw.forEach(function (w) {
        if (!seen[w]) {
          seen[w] = 1;
          self.df[w] = (self.df[w] || 0) + 1;
          var bucket = self.inv.get(w);
          if (!bucket) { bucket = new Set(); self.inv.set(w, bucket); }
          bucket.add(self.pairs.indexOf(pair));
        }
      });
      /* قاموس كلمات: محاذاة بالترتيب عند تساوي الطول، وإلا كلمة مقابل جملة */
      if (sw.length === tw.length) {
        for (i = 0; i < sw.length; i++) {
          if (!self.dict[sw[i]]) self.dict[sw[i]] = {};
          self.dict[sw[i]][tw[i]] = (self.dict[sw[i]][tw[i]] || 0) + 1;
        }
      }
      pair._sw = sw; pair._set = seen;
    });
    this.trained = true;
    return { pairs: this.pairs.length, dictWords: Object.keys(this.dict).length };
  };

  PhraseTranslator.prototype._score = function (inputWords, pair) {
    var hit = 0, total = 0, self = this;
    inputWords.forEach(function (w) {
      var idf = Math.log(1 + self.N / (1 + (self.df[w] || 0)));
      total += idf;
      if (pair._set[w]) hit += idf;
    });
    if (!total) return 0;
    var base = hit / total;
    var lenPen = Math.abs(inputWords.length - pair._sw.length) / Math.max(inputWords.length, pair._sw.length);
    return base - 0.25 * lenPen;
  };

  PhraseTranslator.prototype.translate = function (input, beam) {
    beam = beam || 3;
    if (!this.trained) this.train();
    var iw = words(input);
    if (!iw.length) return { text: '', score: 0, candidates: [] };
    /* نرشح من الفهرس المعكوس بدل مسح كل الأزواج */
    var self0 = this, cand = new Set();
    iw.forEach(function (w) {
      var b = self0.inv.get(w);
      if (b) b.forEach(function (id) { cand.add(id); });
    });
    var pool = cand.size ? Array.from(cand).map(function (id) { return self0.pairs[id]; }) : this.pairs;
    var scored = pool.map(function (p) {
      return { tgt: p.tgt, score: this._score(iw, p) };
    }, this).sort(function (a, b) { return b.score - a.score; });

    var best = scored[0] || { tgt: '', score: 0 };
    var out = best.tgt;
    /* لو التشابه ضعيف، ترجمة كلمة بكلمة من القاموس */
    if (best.score < 0.55) {
      var self = this;
      var mapped = iw.map(function (w) {
        var cands = self.dict[w];
        if (!cands) return w;
        var bestW = '', bestC = -1;
        Object.keys(cands).forEach(function (k) { if (cands[k] > bestC) { bestC = cands[k]; bestW = k; } });
        return bestW;
      });
      out = mapped.join(' ');
    }
    return { text: out, score: +best.score.toFixed(3), candidates: scored.slice(0, beam) };
  };

  PhraseTranslator.prototype.exportPackage = function (opts) {
    opts = opts || {};
    return {
      format: 'core-nn/translate/1',
      kind: 'translator',
      manifest: {
        name: opts.name || 'مترجم',
        task: opts.task || 'ترجمة جمل قصيرة',
        version: opts.version || '1.0.0',
        description: opts.description || '',
        notes: opts.notes || '',
        createdAt: new Date().toISOString(),
        pairs: this.pairs.length,
        dictWords: Object.keys(this.dict).length
      },
      engine: 'phrase-hybrid',
      pairs: this.pairs.map(function (p) { return p.src + '\t' + p.tgt; }).join('\n'),
      count: this.pairs.length
    };
  };

  function loadTranslator(pkg) {
    if (!pkg || pkg.kind !== 'translator') throw new Error('حزمة ترجمة غير صحيحة');
    var t = new PhraseTranslator();
    var raw = pkg.pairs || [];
    if (typeof raw === 'string') {
      raw.split('\n').forEach(function (line) {
        var parts = line.split('\t');
        if (parts.length >= 2) t.pairs.push({ src: parts[0], tgt: parts.slice(1).join(' ') });
      });
    } else {
      raw.forEach(function (pr) { t.pairs.push({ src: pr[0], tgt: pr[1] }); });
    }
    t.train();
    return t;
  }


  /* ---------- 2) عامل تدريب في الخلفية ---------- */
  function trainingWorkerSource(coreSource) {
    return coreSource + '\n' + [
      'self.onmessage = function (e) {',
      '  var m = e.data;',
      '  if (m.type !== "train") return;',
      '  try {',
      '    var model = CoreNN.loadPackage(m.pkg);',
      '    var vocab = { tokens: m.pkg.config.vocab, index: {}, mode: m.pkg.mode };',
      '    m.pkg.config.vocab.forEach(function (c, i) { vocab.index[c] = i; });',
      '    var enc = CoreNN.encode(m.text, vocab);',
      '    var tr = new CoreNN.Trainer(model, { lr: m.lr });',
      '    var done = 0, chunk = Math.max(1, Math.floor(m.steps / 40));',
      '    function tick() {',
      '      if (done >= m.steps) {',
      '        self.postMessage({ type: "done", pkg: model.exportPackage({}, m.manifest || {}), steps: done });',
      '        return;',
      '      }',
      '      for (var i = 0; i < chunk && done < m.steps; i++) { tr.run(enc, 2); done++; }',
      '      self.postMessage({ type: "progress", done: done, total: m.steps, loss: tr.lossHistory[tr.lossHistory.length - 1] || 0 });',
      '      setTimeout(tick, 0);',
      '    }',
      '    tick();',
      '  } catch (err) {',
      '    self.postMessage({ type: "error", message: err.message });',
      '  }',
      '};'
    ].join('\n');
  }

  function createTrainingWorker(coreSource) {
    if (typeof Worker === 'undefined' || typeof Blob === 'undefined') return null;
    var url = URL.createObjectURL(new Blob([trainingWorkerSource(coreSource)], { type: 'application/javascript' }));
    var w = new Worker(url);
    return {
      start: function (job) { w.postMessage(Object.assign({ type: 'train' }, job)); },
      onProgress: function (fn) { w.onmessage = function (e) { if (e.data.type === 'progress') fn(e.data); else if (e.data.type === 'done') fn(e.data); else if (e.data.type === 'error') fn(e.data); }; },
      terminate: function () { w.terminate(); URL.revokeObjectURL(url); }
    };
  }


  /* ================= مترجم عصبي حقيقي =================
   * شبكة بأوزان فعلية وتدريب بـbackprop: تشفير مصدر + فك تشفير شرطي.
   * ليست بحثًا ولا جدول عبارات: كل ترجمة تخرج من حساب الشبكة.
   */
  function NeuralTranslator(cfg) {
    cfg = cfg || {};
    this.dim = cfg.dim || 32;
    this.hidden = cfg.hidden || 128;
    this.ctx = cfg.ctx || 3;
    this.srcCtx = cfg.srcCtx || 4;
    this.src = cfg.src || [];
    this.tgt = cfg.tgt || [];
    this.seed = cfg.seed || 7;
    this.rand = rng(this.seed);
    this.srcIndex = {}; this.tgtIndex = {};
    this.src.forEach(function (w, i) { this.srcIndex[w] = i; }, this);
    this.tgt.forEach(function (w, i) { this.tgtIndex[w] = i; }, this);
    this.build();
  }

  NeuralTranslator.prototype.build = function () {
    var D = this.dim, H = this.hidden, K = this.ctx, r = this.rand;
    var IN = (this.srcCtx + K) * D, VS = Math.max(1, this.src.length), VT = Math.max(1, this.tgt.length);
    this.srcEmb = fill(VS * D, function () { return (r() - 0.5) * 0.1; });
    this.tgtEmb = fill(VT * D, function () { return (r() - 0.5) * 0.1; });
    this.W1 = fill(H * IN, function () { return (r() - 0.5) * Math.sqrt(2 / IN); });
    this.b1 = zeros(H);
    this.W2 = fill(VT * H, function () { return (r() - 0.5) * Math.sqrt(2 / H); });
    this.b2 = zeros(VT);
    this.params = ['srcEmb', 'tgtEmb', 'W1', 'b1', 'W2', 'b2'];
  };

  NeuralTranslator.prototype.numParams = function () {
    var D = this.dim, H = this.hidden, K = this.ctx;
    return Math.max(1, this.src.length) * D + Math.max(1, this.tgt.length) * D +
           H * (this.srcCtx + K) * D + H + Math.max(1, this.tgt.length) * H + Math.max(1, this.tgt.length);
  };

  /* نافذة موضعية لكلمات المصدر: تحفظ هوية الكلمة وترتيبها */
  NeuralTranslator.prototype._srcVec = function (ids) {
    var D = this.dim, W = this.srcCtx, v = zeros(W * D), i, d;
    for (i = 0; i < W; i++) {
      if (i >= ids.length) break;
      var off = ids[i] * D;
      for (d = 0; d < D; d++) v[i * D + d] = this.srcEmb[off + d];
    }
    return v;
  };

  NeuralTranslator.prototype.forward = function (srcIds, prevIds) {
    var D = this.dim, H = this.hidden, K = this.ctx, VT = Math.max(1, this.tgt.length);
    var sv = this._srcVec(srcIds);
    var W = this.srcCtx;
    var c = new Float32Array((W + K) * D), d, i;
    c.set(sv, 0);
    for (i = 0; i < K; i++) {
      var wid = prevIds[i] === undefined ? 0 : prevIds[i];
      var off = wid * D;
      for (d = 0; d < D; d++) c[(W + i) * D + d] = this.tgtEmb[off + d];
    }
    var IN = (W + K) * D;
    var relu = new Float32Array(H);
    for (var o = 0; o < H; o++) {
      var acc = this.b1[o], base = o * IN;
      for (i = 0; i < IN; i++) acc += this.W1[base + i] * c[i];
      relu[o] = acc > 0 ? acc : 0;
    }
    var logits = new Float32Array(VT);
    for (var k = 0; k < VT; k++) {
      var t = this.b2[k], kb = k * H;
      for (var m = 0; m < H; m++) t += this.W2[kb + m] * relu[m];
      logits[k] = t;
    }
    return { c: c, relu: relu, logits: logits, srcIds: srcIds, prevIds: prevIds };
  };

  NeuralTranslator.prototype.backward = function (cache, target) {
    var D = this.dim, H = this.hidden, K = this.ctx, W = this.srcCtx, VT = Math.max(1, this.tgt.length), IN = (W + K) * D;
    var logits = cache.logits, relu = cache.relu, c = cache.c, i;

    var max = -Infinity;
    for (i = 0; i < VT; i++) if (logits[i] > max) max = logits[i];
    var probs = new Float32Array(VT), sum = 0;
    for (i = 0; i < VT; i++) { probs[i] = Math.exp(logits[i] - max); sum += probs[i]; }
    for (i = 0; i < VT; i++) probs[i] /= sum;
    var loss = -Math.log(Math.max(1e-9, probs[target]));

    var dlogits = probs; dlogits[target] -= 1;
    var dW2 = zeros(VT * H), db2 = zeros(VT), drelu = zeros(H);
    for (var k = 0; k < VT; k++) {
      var g = dlogits[k];
      if (g === 0) continue;
      db2[k] += g;
      var kb = k * H;
      for (var m = 0; m < H; m++) { dW2[kb + m] += g * relu[m]; drelu[m] += g * this.W2[kb + m]; }
    }
    var da = zeros(H);
    for (var q = 0; q < H; q++) da[q] = relu[q] > 0 ? drelu[q] : 0;

    var dW1 = zeros(H * IN), db1 = zeros(H), dc = zeros(IN);
    for (var o = 0; o < H; o++) {
      var go = da[o];
      if (go === 0) continue;
      db1[o] += go;
      var ob = o * IN;
      for (var p = 0; p < IN; p++) { dW1[ob + p] += go * c[p]; dc[p] += go * this.W1[ob + p]; }
    }
    var dSrc = zeros(this.srcEmb.length), dTgt = zeros(this.tgtEmb.length);
    for (var si = 0; si < Math.min(W, cache.srcIds.length); si++) {
      var soff = cache.srcIds[si] * D;
      for (var d1 = 0; d1 < D; d1++) dSrc[soff + d1] += dc[si * D + d1];
    }
    for (var ci = 0; ci < K; ci++) {
      var wid = cache.prevIds[ci] === undefined ? 0 : cache.prevIds[ci];
      var toff = wid * D;
      for (var d2 = 0; d2 < D; d2++) dTgt[toff + d2] += dc[(W + ci) * D + d2];
    }
    return { loss: loss, grads: { srcEmb: dSrc, tgtEmb: dTgt, W1: dW1, b1: db1, W2: dW2, b2: db2 } };
  };

  NeuralTranslator.prototype.toIds = function (sentence, isTarget) {
    var idx = isTarget ? this.tgtIndex : this.srcIndex;
    return words(sentence).map(function (w) { return idx[w] === undefined ? 0 : idx[w]; });
  };

  /* تدريب على أزواج حقيقية */
  NeuralTranslator.prototype.fit = function (pairs, opts) {
    opts = opts || {};
    var steps = opts.steps || 500, lr = opts.lr || 0.02;
    var opt = createOptimizer(opts.optimizer || 'adam', this, lr);
    var hist = [], i, k;
    var S = this.tgtIndex['<s>'], E = this.tgtIndex['</s>'];
    if (S === undefined || E === undefined) throw new Error('مفردات الهدف لازم تحتوي <s> و</s>');
    var prepared = [];
    pairs.forEach(function (p) {
      var srcIds = this.toIds(p.src, false), tgtIds = this.toIds(p.tgt, true);
      if (!srcIds.length || !tgtIds.length) return;
      prepared.push({ src: srcIds, seq: [S].concat(tgtIds).concat([E]) });
    }, this);
    if (!prepared.length) return { steps: 0, loss: 0, history: [] };

    for (var st = 0; st < steps; st++) {
      var pair = prepared[Math.floor(Math.random() * prepared.length)];
      var lossSum = 0, n = 0;
      for (i = 1; i < pair.seq.length; i++) {
        var prev = [];
        for (k = this.ctx - 1; k >= 0; k--) {
          var pi = i - 1 - k;
          prev.push(pi >= 0 ? pair.seq[pi] : S);
        }
        var cache = this.forward(pair.src, prev);
        var res = this.backward(cache, pair.seq[i]);
        opt.step(this, res.grads);
        lossSum += res.loss; n++;
      }
      if (st % 10 === 0) hist.push(lossSum / Math.max(1, n));
    }
    return { steps: steps, loss: hist[hist.length - 1] || 0, history: hist };
  };

  NeuralTranslator.prototype.translate = function (sentence, opts) {
    opts = opts || {};
    var maxLen = opts.maxLen || 20, temp = opts.temperature || 0.01;
    var S = this.tgtIndex['<s>'], E = this.tgtIndex['</s>'];
    var srcIds = this.toIds(sentence, false);
    if (!srcIds.length) return { text: '', tokens: [] };
    var out = [], prev = [], k;
    for (k = 0; k < this.ctx; k++) prev.push(S === undefined ? 0 : S);
    var VT = Math.max(1, this.tgt.length);
    for (var t = 0; t < maxLen; t++) {
      var logits = this.forward(srcIds, prev).logits;
      var max = -Infinity, i;
      for (i = 0; i < VT; i++) if (logits[i] > max) max = logits[i];
      var probs = new Float32Array(VT), sum = 0;
      for (i = 0; i < VT; i++) { probs[i] = Math.exp((logits[i] - max) / temp); sum += probs[i]; }
      var pick = 0;
      if (temp < 0.05) {
        for (i = 1; i < VT; i++) if (probs[i] > probs[pick]) pick = i;
      } else {
        var r = Math.random() * sum, acc = 0;
        for (i = 0; i < VT; i++) { acc += probs[i]; if (acc >= r) { pick = i; break; } }
      }
      if (pick === E) break;
      var word = this.tgt[pick];
      if (word && word !== '<s>' && word !== '</s>') out.push(word);
      prev.shift(); prev.push(pick);
    }
    return { text: out.join(' '), tokens: out };
  };

  NeuralTranslator.prototype.exportPackage = function (opts) {
    opts = opts || {};
    var weights = {}, i;
    for (i = 0; i < this.params.length; i++) {
      var name = this.params[i], q = quantize(this[name], opts.bits);
      weights[name] = { d: b64encode(new Uint8Array(q.q.buffer)), s: q.scale, n: this[name].length, b: q.bits };
    }
    return {
      format: 'core-nn/translate/2',
      kind: 'neural-translator',
      engine: 'neural',
      manifest: {
        name: opts.name || 'مترجم عصبي',
        task: opts.task || 'ترجمة عصبية',
        version: opts.version || '1.0.0',
        description: opts.description || '',
        notes: opts.notes || '',
        createdAt: new Date().toISOString(),
        params: this.numParams()
      },
      config: { dim: this.dim, hidden: this.hidden, ctx: this.ctx, srcCtx: this.srcCtx, src: this.src, tgt: this.tgt, seed: this.seed },
      params: this.numParams(),
      weights: weights
    };
  };

  function loadNeuralTranslator(pkg) {
    if (!pkg || pkg.kind !== 'neural-translator') throw new Error('حزمة مترجم عصبي غير صحيحة');
    var m = new NeuralTranslator(pkg.config);
    for (var i = 0; i < m.params.length; i++) {
      var name = m.params[i], w = pkg.weights[name];
      if (!w) continue;
      m[name] = dequantize(new Int8Array(b64decode(w.d).buffer), w.s);
    }
    return m;
  }

  function buildNeuralVocabs(pairs) {
    var src = ['<pad>'], tgt = ['<pad>', '<s>', '</s>'];
    var sSet = { '<pad>': 1 }, tSet = { '<pad>': 1, '<s>': 1, '</s>': 1 };
    pairs.forEach(function (p) {
      words(p.src).forEach(function (w) { if (!sSet[w]) { sSet[w] = 1; src.push(w); } });
      words(p.tgt).forEach(function (w) { if (!tSet[w]) { tSet[w] = 1; tgt.push(w); } });
    });
    return { src: src, tgt: tgt };
  }


  /* ===== مترجم عصبي v2: ترجمة كنموذج لغوي شرطي =====
   * الشبكة تتعلم تسلسل "المصدر > الهدف" بالكامل، والتوليد من الأوزان.
   */
  var NeuralTranslatorV1 = NeuralTranslator;

  NeuralTranslator = function (cfg) {
    cfg = cfg || {};
    this.ctx = cfg.ctx || 6;
    this.dim = cfg.dim || 24;
    this.hidden = cfg.hidden || 256;
    this.sep = cfg.sep || ' > ';
    this.model = null;
    this.vocab = null;
    this.loss = null;
  };

  NeuralTranslator.prototype.fit = function (pairs, opts) {
    opts = opts || {};
    var self = this;
    var lines = pairs.map(function (p) { return words(p.src).join(' ') + self.sep + words(p.tgt).join(' '); });
    var text = lines.join('\n');
    this.vocab = buildVocab(text, 'word');
    var enc = encode(text, this.vocab);
    this.model = new Model({ mode: 'word', ctx: this.ctx, dim: this.dim, hidden: this.hidden, vocab: this.vocab.tokens });
    var tr = new Trainer(this.model, { lr: opts.lr || 0.03 });
    var steps = opts.steps || 3000, hist = [];
    for (var i = 0; i < steps; i++) {
      var l = tr.run(enc, 2);
      if (i % 20 === 0) hist.push(l);
    }
    this.loss = hist[hist.length - 1];
    this._trainer = tr;
    return { steps: steps, loss: this.loss, history: hist, params: this.model.numParams() };
  };

  NeuralTranslator.prototype.numParams = function () {
    return this.model ? this.model.numParams() : 0;
  };

  NeuralTranslator.prototype.translate = function (sentence, opts) {
    opts = opts || {};
    if (!this.model) throw new Error('النموذج غير مدرّب');
    var temp = opts.temperature || 0.25;
    var out = this.model.generate(words(sentence).join(' ') + this.sep, opts.maxLen || 14, temp);
    var cut = out.split('\n')[0];
    var parts = cut.split('>');
    return { text: (parts[parts.length - 1] || '').trim(), raw: cut };
  };

  NeuralTranslator.prototype.exportPackage = function (opts) {
    opts = opts || {};
    if (!this.model) throw new Error('النموذج غير مدرّب');
    var pkg = this.model.exportPackage({}, {
      name: opts.name || 'مترجم عصبي',
      task: opts.task || 'ترجمة عصبية',
      version: opts.version || '1.0.0',
      description: opts.description || ''
    });
    pkg.kind = 'neural-translator';
    pkg.engine = 'neural-lm';
    pkg.sep = this.sep;
    return pkg;
  };

  function loadNeuralTranslator(pkg) {
    if (!pkg || (pkg.kind !== 'neural-translator' && pkg.kind !== 'neural-translator-v1')) throw new Error('حزمة غير صحيحة');
    if (pkg.kind === 'neural-translator-v1') {
      var old = new NeuralTranslatorV1(pkg.config);
      for (var i = 0; i < old.params.length; i++) {
        var nm = old.params[i], w = pkg.weights[nm];
        if (w) old[nm] = dequantize(new Int8Array(b64decode(w.d).buffer), w.s);
      }
      return old;
    }
    var t = new NeuralTranslator({ sep: pkg.sep || ' > ' });
    t.model = loadPackage(pkg);
    t.vocab = { tokens: t.model.vocab, index: {}, mode: 'word' };
    t.model.vocab.forEach(function (c, idx) { t.vocab.index[c] = idx; });
    return t;
  }

  function speedTest(opts) {
    opts = opts || {};
    var vocab = opts.vocab || 8000, dim = opts.dim || 32, hidden = opts.hidden || 1000, ctx = opts.ctx || 5;
    var toks = []; for (var i = 0; i < vocab; i++) toks.push('w' + i);
    var m = new Model({ mode: 'word', ctx: ctx, dim: dim, hidden: hidden, vocab: toks });
    var enc = new Int32Array(500); for (var j = 0; j < enc.length; j++) enc[j] = j % vocab;
    var tr = new Trainer(m, { lr: 0.01 });
    tr.run(enc, 1);
    var t0 = Date.now(); tr.run(enc, 1); var ms = Date.now() - t0;
    return { params: m.numParams(), stepMs: ms, stepsIn30Min: Math.round(1800000 / Math.max(1, ms)) };
  }

  global.CoreNN = {
    speedTest: speedTest,
    FORMAT: FORMAT,
    Model: Model,
    CharModel: Model,
    Trainer: Trainer,
    Adam: Adam,
    probeDevice: probeDevice,
    createQueue: createQueue,
    buildVocab: buildVocab,
    encode: encode,
    tokenize: tokenize,
    loadPackage: loadPackage,
    saveCheckpoint: saveCheckpoint,
    loadCheckpoint: loadCheckpoint,
    estimate: estimate,
    benchmarkDevice: benchmarkDevice,
    createTrainingWorker: createTrainingWorker,
    SGD: SGD,
    RMSProp: RMSProp,
    createOptimizer: createOptimizer,
    createGuard: createGuard,
    NeuralTranslator: NeuralTranslator,
    loadNeuralTranslator: loadNeuralTranslator,
    buildNeuralVocabs: buildNeuralVocabs,
    PhraseTranslator: PhraseTranslator,
    Translator: PhraseTranslator,
    loadTranslator: loadTranslator,
    parsePairs: parsePairs,
    packageBytes: packageBytes,
    textToB64: textToB64,
    b64ToText: b64ToText,
    datasets: DATASETS,
    fetchDataset: fetchDataset,
    rowsToText: rowsToText,
    rng: rng,
    version: '0.4.0'
  };
})(typeof window !== 'undefined' ? window : globalThis);
