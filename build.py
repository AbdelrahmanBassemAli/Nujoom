#!/usr/bin/env python3
"""Rebuild bundle.js from the <script> list in index.src.html (same order, minified per file).
Needs esbuild on PATH (npm i -g esbuild) or set ESBUILD=/path/to/esbuild.
Usage: python3 build.py   then bump ?v= for bundle.js in index.html and sw.js, and V in sw.js."""
import os, re, shutil, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
es = os.environ.get("ESBUILD") or shutil.which("esbuild")
if not es: sys.exit("esbuild not found: npm i -g esbuild, or set ESBUILD")
src = open(os.path.join(here, "index.src.html"), encoding="utf8").read()
order = re.findall(r'<script src="([^"?]+)(?:\?v=\d+)?" defer></script>', src)
outs = []
for f in order:
    r = subprocess.run([es, os.path.join(here, f), "--minify-whitespace", "--minify-syntax", "--charset=ascii", "--log-level=error"], capture_output=True, text=True)
    if r.returncode: sys.exit("esbuild failed on %s:\n%s" % (f, r.stderr))
    outs.append(r.stdout.rstrip("\n"))
open(os.path.join(here, "bundle.js"), "w", encoding="utf8").write("\n".join(outs) + "\n")
print("bundle.js built from", len(order), "files")
