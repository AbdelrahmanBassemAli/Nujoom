# usage: mux7.sh idx v lang
i=$1; v=$2; L=$3
if [ "$L" = ar ]; then B=beats-ar.json; export LANG2=ar; else B=beats.json; export LANG2=en; fi
d=$(python3 -c "import json;print(json.load(open('/tmp/cs/$B'))['$v']['dur'])")
rm -rf /tmp/f7_${v}_$L; PAGE=rk.html /tmp/cs/run7.sh $i $v all /tmp/f7_${v}_$L | tail -1 || exit 1
if [ "$L" = ar ]; then w=$(ls /downloads/$v-kidsar-*.wav | head -1); else w=$(ls /downloads/$v-kids-*.wav | head -1); fi
ffmpeg -y -loglevel error -framerate 24 -i /tmp/f7_${v}_$L/%05d.jpg -i $w -af "aresample=44100,apad=whole_dur=$d" -t $d -c:v libx264 -pix_fmt yuv420p -crf 21 -c:a aac -b:a 96k -movflags +faststart /downloads/$v-kid-$L.mp4
ffmpeg -y -loglevel error -i /tmp/f7_${v}_$L/00168.jpg -frames:v 1 /downloads/$v-kid-$L-poster.jpg
rm -rf /tmp/f7_${v}_$L; ls -l /downloads/$v-kid-$L.mp4 | awk '{print $5,$9}'
