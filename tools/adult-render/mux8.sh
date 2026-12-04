# mux8.sh idx v lang
i=$1; v=$2; L=$3
if [ "$L" = ar ]; then B=beats-ar.json; export LANG2=ar; pat="/downloads/$v-adultar-*.wav"; else B=beats.json; export LANG2=en; pat="/downloads/$v-adult-*.wav"; fi
export DSF=1
d=$(python3 -c "import json;print(json.load(open('/tmp/ad/$B'))['$v']['dur'])")
rm -rf /tmp/f8_${v}_$L; /tmp/ad/run8.sh $i $v all /tmp/f8_${v}_$L | tail -1 || exit 1
w=$(ls $pat | head -1)
ffmpeg -y -loglevel error -framerate 24 -i /tmp/f8_${v}_$L/%05d.jpg -i $w -af "aresample=44100,apad=whole_dur=$d" -t $d -c:v libx264 -pix_fmt yuv420p -crf 21 -c:a aac -b:a 96k -movflags +faststart /downloads/$v-adult-$L.mp4
ffmpeg -y -loglevel error -i /tmp/f8_${v}_$L/00168.jpg -frames:v 1 /downloads/$v-adult-$L-poster.jpg
rm -rf /tmp/f8_${v}_$L; ls -l /downloads/$v-adult-$L.mp4 | awk '{print $5,$9}'
