cd ~/nj/tools/uae-render
python3 build_data.py /downloads
for l in en ar; do for h in "u01 u02 u03 u04" "u05 u06 u07 u08"; do for v in $h; do ./render.sh $v $l ~/nj/media > /tmp/r_$v$l.log 2>&1 & done; wait; done; done
echo done > /tmp/all.done
