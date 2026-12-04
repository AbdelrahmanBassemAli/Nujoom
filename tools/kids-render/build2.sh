cd /tmp/cs; cat head2.txt mid_common2.txt rbk_icons.txt mid_rbk.txt tail2.txt > rk.html
sed -n '/^<script>/,/^<\/script>/p' rk.html | sed '1d;$d' > chk.js; node --check chk.js 2>&1 | head -5
