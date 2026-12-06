#!/bin/bash
# render.sh v lang outdir   (needs data.json from build_data.py)
v=$1; L=$2; OUT=${3:-/downloads}; D=$(cd "$(dirname "$0")"; pwd)
P=$((8600+RANDOM%300)); DP=$((9700+RANDOM%300))
cd $D; python3 -m http.server $P >/dev/null 2>&1 & SP=$!
google-chrome --headless=new --no-sandbox --disable-gpu --remote-debugging-port=$DP --user-data-dir=/tmp/uaechk_$v$L about:blank >/dev/null 2>&1 & CP=$!
sleep 2
rm -rf /tmp/uaef_${v}_$L; node frames.js $P $DP $v $L /tmp/uaef_${v}_$L | tail -1
kill $CP $SP 2>/dev/null
W=$(python3 -c "import json;print(json.load(open('$D/data.json'))['$v']['$L']['wav'])")
T=$(python3 -c "import json;print(json.load(open('$D/data.json'))['$v']['$L']['dur'])")
WP=$(ls ${WAVDIR:-/downloads}/$W | head -1)
ffmpeg -y -loglevel error -framerate 24 -i /tmp/uaef_${v}_$L/%05d.jpg -i $WP -af "adelay=150|150,aresample=44100,apad=whole_dur=$T" -t $T -c:v libx264 -pix_fmt yuv420p -crf 22 -c:a aac -b:a 96k -movflags +faststart $OUT/$v-msa-$L.mp4
ffmpeg -y -loglevel error -i /tmp/uaef_${v}_$L/00150.jpg -frames:v 1 $OUT/$v-msa-$L.jpg
rm -rf /tmp/uaef_${v}_$L; ls -l $OUT/$v-msa-$L.mp4 | awk '{print $5,$9}'
