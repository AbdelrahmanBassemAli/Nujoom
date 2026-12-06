#!/bin/bash
cd /tmp/sdata-render
mkdir -p /tmp/Nujoom/media /tmp/sdlog
run(){ v=$1; L=$2
  P=$((8600+RANDOM%300)); DP=$((9700+RANDOM%300))
  python3 -m http.server $P >/dev/null 2>&1 & SP=$!
  google-chrome --headless=new --no-sandbox --disable-gpu --remote-debugging-port=$DP --user-data-dir=/tmp/sdchk_$v$L about:blank >/dev/null 2>&1 & CP=$!
  sleep 3
  F=/tmp/sdf_${v}_$L; rm -rf $F
  node frames.js $P $DP $v $L $F > /tmp/sdlog/$v-$L.log 2>&1
  kill $CP $SP 2>/dev/null
  W=$(python3 -c "import json;print(json.load(open('data.json'))['$v']['$L']['wav'])")
  T=$(python3 -c "import json;print(json.load(open('data.json'))['$v']['$L']['dur'])")
  ffmpeg -y -loglevel error -framerate 24 -i $F/%05d.jpg -i /downloads/$W -af "adelay=150|150,aresample=44100,apad=whole_dur=$T" -t $T -c:v libx264 -pix_fmt yuv420p -crf 22 -c:a aac -b:a 96k -movflags +faststart /tmp/Nujoom/media/$v-msa-$L.mp4 >> /tmp/sdlog/$v-$L.log 2>&1
  ffmpeg -y -loglevel error -i $F/00150.jpg -frames:v 1 /tmp/Nujoom/media/$v-msa-$L.jpg >> /tmp/sdlog/$v-$L.log 2>&1
  rm -rf $F; echo done $v $L >> /tmp/sdlog/done.txt
}
for grp in "d01 d02 d03 d04" "d05 d06 d07 d08"; do
  for v in $grp; do ( run $v en; run $v ar ) & done; wait
done
echo ALL >> /tmp/sdlog/done.txt
