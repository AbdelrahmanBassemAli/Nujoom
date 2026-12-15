/* Code Lab engine. Runs Python inside a Web Worker so an endless loop can be stopped
   without freezing the page. The page never evals student code; the worker has no access to the page DOM.
   Two engines, best of both:
   1) Skulpt (pure JS, vendored same-origin as skulpt.min.js + skulpt-stdlib.js) loads instantly and
      works even when every public CDN is blocked; it covers all Code Lab challenges.
   2) Pyodide (real CPython, WebAssembly, ~10 MB from a public CDN) loads in the background from
      whichever mirror answers first; once ready it takes over for full Python/stdlib support.
   The Python snippet BOOT is also what the tests execute against real CPython, keep it plain Python 3. */
"use strict";
var py = null, pyBooting = false, skReady = false, skOut = "";

var BOOT = [
"import sys, io, json, math, builtins",
"def _nj_no_input(*a, **k):",
"    raise RuntimeError('input() does not work in Code Lab. Put the value in a variable instead.')",
"builtins.input = _nj_no_input",
"def _nj_run(code, tests_json):",
"    tests = json.loads(tests_json)",
"    ns = {'__name__': '__main__'}",
"    buf = io.StringIO()",
"    old = sys.stdout",
"    sys.stdout = buf",
"    err = None",
"    try:",
"        exec(compile(code, '<your code>', 'exec'), ns)",
"    except SystemExit:",
"        pass",
"    except BaseException as e:",
"        line = None",
"        tb = e.__traceback__",
"        while tb is not None:",
"            if tb.tb_frame.f_code.co_filename == '<your code>':",
"                line = tb.tb_lineno",
"            tb = tb.tb_next",
"        msg = str(e)",
"        if isinstance(e, SyntaxError):",
"            line = e.lineno",
"            msg = e.msg or msg",
"        err = {'type': type(e).__name__, 'msg': msg, 'line': line}",
"    finally:",
"        sys.stdout = old",
"    out = buf.getvalue()",
"    res = []",
"    if err is None:",
"        for t in tests:",
"            try:",
"                res.append(bool(eval(t['expr'], ns, {'out': out, 'math': math})))",
"            except BaseException:",
"                res.append(False)",
"    return json.dumps({'out': out[:20000], 'err': err, 'res': res})"
].join("\n");

function post(m) { self.postMessage(m); }

/* ---------- Skulpt (same-origin, instant) ---------- */
var SK_PRELUDE = [
"import math as _nj_math",
"_nj_buf=[]",
"_nj_real_print=print",
"def print(*_a,**_k):",
"    _s=_k.get('sep',' ').join(str(_x) for _x in _a)+_k.get('end','\\n')",
"    _nj_buf.append(_s)",
"    _nj_real_print(_s,end='')",
"def input(*_a,**_k):",
"    raise RuntimeError('input() does not work in Code Lab. Put the value in a variable instead.')",
"math=_nj_math",
""].join("\n");
var SK_PRE_LINES = SK_PRELUDE.split("\n").length - 1;

function bootSkulpt() {
  if (skReady) return;
  try {
    importScripts("skulpt.min.js?v=1", "skulpt-stdlib.js?v=1");
    Sk.configure({
      output: function (t) { skOut += t; },
      read: function (x) {
        if (Sk.builtinFiles === undefined || Sk.builtinFiles.files[x] === undefined)
          throw "File not found: '" + x + "'";
        return Sk.builtinFiles.files[x];
      },
      __future__: Sk.python3
    });
    skReady = true;
    post({ t: "ready", engine: "skulpt" });
  } catch (e) {
    post({ t: "skfail", error: String(e && e.message || e) });
  }
}

function runSkulpt(m) {
  var tests = [];
  try { tests = JSON.parse(m.tests || "[]"); } catch (e) {}
  var harness = "\nout=''.join(_nj_buf)\n_nj_res=[]\n";
  tests.forEach(function (t) {
    harness += "try:\n    _nj_res.append(bool(" + t.expr + "))\nexcept BaseException:\n    _nj_res.append(False)\n";
  });
  harness += "_nj_real_print('\\n__NJRES__'+repr(_nj_res))\n";
  skOut = "";
  var prog = SK_PRELUDE + m.code + harness;
  Sk.misceval.asyncToPromise(function () {
    return Sk.importMainWithBody("<your code>", false, prog, true);
  }).then(function () {
    var mm = skOut.match(/\n__NJRES__(\[[^\]]*\])\n?$/);
    var res = [];
    if (mm) { try { res = JSON.parse(mm[1].replace(/True/g, "true").replace(/False/g, "false")); } catch (e) {} }
    var out = mm ? skOut.slice(0, mm.index) : skOut;
    post({ t: "result", id: m.id, data: JSON.stringify({ out: out.slice(0, 20000), err: null, res: res }) });
  }).catch(function (e) {
    var line = null;
    try {
      if (e && e.traceback && e.traceback.length)
        line = e.traceback[e.traceback.length - 1].lineno - SK_PRE_LINES;
    } catch (_) {}
    if (line !== null && line < 1) line = null;
    var msg = "";
    try { msg = (e && e.args && e.args.v && e.args.v[0]) ? String(e.args.v[0].v) : String(e); }
    catch (_) { msg = String(e); }
    var type = (e && e.tp$name) || "Error";
    /* Skulpt raises NotImplementedError for stdlib modules it lacks; say so plainly. */
    if (type === "NotImplementedError")
      msg = msg + " (this module needs the full Python engine, which is still loading or blocked; try Run again in a few seconds)";
    post({ t: "result", id: m.id, data: JSON.stringify({ out: skOut.slice(0, 20000), err: { type: type, msg: msg, line: line }, res: [] }) });
  });
}

/* ---------- Pyodide (CDN, background upgrade) ---------- */
function bootPyodide(base) {
  if (pyBooting || py) return;
  pyBooting = true;
  try {
    importScripts(base + "pyodide.js");
    loadPyodide({ indexURL: base }).then(function (p) {
      py = p;
      py.runPython(BOOT);
      pyBooting = false;
      post({ t: "pyready" });
    }).catch(function (e) {
      pyBooting = false;
      post({ t: "pyfail", error: String(e && e.message || e) });
    });
  } catch (e) {
    pyBooting = false;
    post({ t: "pyfail", error: String(e && e.message || e) });
  }
}

self.onmessage = function (ev) {
  var m = ev.data || {};
  if (m.t === "init") { bootSkulpt(); return; }
  if (m.t === "pyinit") { bootPyodide(m.base); return; }
  if (m.t === "run") {
    if (!py && !skReady) { post({ t: "fail", error: "engine not ready" }); return; }
    post({ t: "started", id: m.id });
    if (py) {
      try {
        py.globals.set("_nj_code", m.code);
        py.globals.set("_nj_tests", m.tests);
        var r = py.runPython("_nj_run(_nj_code, _nj_tests)");
        post({ t: "result", id: m.id, data: r });
      } catch (e) {
        post({ t: "result", id: m.id, data: JSON.stringify({ out: "", err: { type: "Error", msg: String(e && e.message || e), line: null }, res: [] }) });
      }
    } else {
      runSkulpt(m);
    }
  }
};

if (typeof module !== "undefined") { module.exports = { BOOT: BOOT }; }
