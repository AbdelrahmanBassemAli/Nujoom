cd /tmp/ad && cat head.txt mid.txt mid_ai.txt mid_sp1.txt mid_sp2.txt mid_sp3.txt tr_ar.txt tr_sp.txt tail.txt > ad.html
sed -n "/^<script>/,/^<\/script>/p" ad.html | sed "1d;\$d" > /tmp/ad/chk.js; node --check /tmp/ad/chk.js 2>&1 | head -8
