# mux10.sh lang  (kv01 via old kids renderer)
L=$1; v=kv01
if [ $L = ar ]; then DIR=/tmp/kidar; w=$(ls /downloads/kv01-kidsar-*.wav|head -1); export LANG2=ar; else DIR=/tmp/kid2; w=$(ls /downloads/kv01-kids-*.wav|head -1); export LANG2=en; fi
d=$(python3 -c "import json;print(json.load(open('$DIR/beats.json'))['$v']['dur'])")
P=${PP:-8301}; D=${DD:-9501}; cd $DIR; python3 -m http.server $P >/dev/null 2>&1 &
SP=$!; google-chrome --headless=new --no-sandbox --disable-gpu --remote-debugging-port=$D --user-data-dir=/tmp/chk10_$L about:blank >/dev/null 2>&1 &
CP=$!; sleep 3
rm -rf /tmp/f10_$L; PAGE=kid2.html PORT=$P DBG=$D node /tmp/frames6.js $v all /tmp/f10_$L | tail -1
kill $CP $SP 2>/dev/null
ffmpeg -y -loglevel error -framerate 24 -i /tmp/f10_$L/%05d.jpg -i $w -af "aresample=44100,apad=whole_dur=$d" -t $d -c:v libx264 -pix_fmt yuv420p -crf 21 -c:a aac -b:a 96k -movflags +faststart /downloads/$v-kid-$L.mp4
ffmpeg -y -loglevel error -i /tmp/f10_$L/00168.jpg -frames:v 1 /downloads/$v-kid-$L-poster.jpg
rm -rf /tmp/f10_$L; ls -l /downloads/$v-kid-$L.mp4 | awk '{print $5,$9}'
