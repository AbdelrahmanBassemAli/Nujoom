/* Code Lab engine. Runs Python (Pyodide, WebAssembly) inside a Web Worker so an endless loop can be stopped
   without freezing the page. The page never evals student code; the worker has no access to the page DOM.
   The Python snippet BOOT is also what the tests execute against real CPython, keep it plain Python 3. */
"use strict";
var py = null, booting = false;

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

function boot(base) {
  if (booting || py) return;
  booting = true;
  post({ t: "status", s: "loading" });
  try {
    importScripts(base + "pyodide.js");
    loadPyodide({ indexURL: base }).then(function (p) {
      py = p;
      py.runPython(BOOT);
      booting = false;
      post({ t: "ready" });
    }).catch(function (e) {
      booting = false;
      post({ t: "fail", error: String(e && e.message || e) });
    });
  } catch (e) {
    booting = false;
    post({ t: "fail", error: String(e && e.message || e) });
  }
}

self.onmessage = function (ev) {
  var m = ev.data || {};
  if (m.t === "init") { boot(m.base); return; }
  if (m.t === "run") {
    if (!py) { post({ t: "fail", error: "engine not ready" }); return; }
    post({ t: "started", id: m.id });
    try {
      py.globals.set("_nj_code", m.code);
      py.globals.set("_nj_tests", m.tests);
      var r = py.runPython("_nj_run(_nj_code, _nj_tests)");
      post({ t: "result", id: m.id, data: r });
    } catch (e) {
      post({ t: "result", id: m.id, data: JSON.stringify({ out: "", err: { type: "Error", msg: String(e && e.message || e), line: null }, res: [] }) });
    }
  }
};

if (typeof module !== "undefined") { module.exports = { BOOT: BOOT }; }
