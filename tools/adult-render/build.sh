cd /tmp/ad && cat head.txt mid.txt mid_ai.txt mid_sp1.txt mid_sp2.txt mid_sp3.txt mid_rb1.txt mid_rb2.txt mid_rb3.txt mid_rb4.txt mid_rb5.txt mid_rb6.txt mid_rb7.txt mid_ro1.txt tr_ar.txt tr_sp.txt tr_rb.txt tr_ro.txt tail.txt > ad.html
sed -n "/^<script>/,/^<\/script>/p" ad.html | sed "1d;\$d" > /tmp/ad/chk.js; node --check /tmp/ad/chk.js 2>&1 | head -8
