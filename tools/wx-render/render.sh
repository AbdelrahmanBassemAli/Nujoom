#!/usr/bin/env bash
set -euo pipefail
NN=${1:?wNN}; L=${2:?en|ar}
WAV=$(ls /downloads/${NN}-${L}-*.wav)
cd ~/Nujoom
node tools/wx-render/make.js $L ${NN#w} $WAV /tmp/wxframes 24
T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $WAV)
ffmpeg -y -loglevel error -framerate 24 -i /tmp/wxframes/%05d.jpg -i $WAV -af "adelay=150|150,aresample=44100,apad=whole_dur=$T" -t $T -c:v libx264 -pix_fmt yuv420p -crf 22 -c:a aac -b:a 96k -movflags +faststart media/${NN}-msa-${L}.mp4
cp /tmp/wxframes.poster.jpg media/${NN}-msa-${L}.jpg
echo "done media/${NN}-msa-${L}.mp4"
