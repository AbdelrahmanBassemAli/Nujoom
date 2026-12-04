#!/bin/bash
cd /tmp/ad; (cat ad.html; echo '<script>(async()=>{await window.load();document.title="MISS:"+[...MISS].join("|")})()</script>') > miss.html
python3 -m http.server 8399 >/dev/null 2>&1 & SP=$!; sleep 1
for v in "$@"; do google-chrome --headless=new --no-sandbox --disable-gpu --virtual-time-budget=4000 --dump-dom "http://127.0.0.1:8399/miss.html?v=$v&l=ar" 2>/dev/null | grep -o '<title>.*</title>' | sed 's/<[^>]*>//g'; done
kill $SP
