#!/bin/bash
# Builds bundle.js from the deferred <script src> list in index.src.html (order kept).
# Usage: bash tools/build-bundle.sh   (run from repo root). index.html is generated from index.src.html.
set -e
ESB=/usr/lib/node_modules/tsx/node_modules/esbuild/bin/esbuild
SRC=index.src.html
files=$(grep -o '<script src="[^"]*" defer></script>' $SRC | sed 's/<script src="//; s/".*//; s/?.*//')
: > bundle.js
for f in $files; do
  [ -f "$f" ] || { echo "missing $f" >&2; exit 1; }
  $ESB --minify-whitespace --minify-syntax --target=es2019 < $f >> bundle.js
  printf ';\n' >> bundle.js
done
V=${1:-1}
python3 - "$V" <<'PY'
import re,sys
s=open('index.src.html').read()
n=[0]
def first(m):
    n[0]+=1
    return '<script src="bundle.js?v=%s" defer></script>'%sys.argv[1] if n[0]==1 else ''
s=re.sub(r'<script src="[^"]*" defer></script>\n?',first,s)
open('index.html','w').write(s)
PY
wc -c bundle.js
