# tst.sh idx v lang -> contact sheet
i=$1;v=$2;L=${3:-en}
if [ $L = ar ];then B=beats-ar.json;export LANG2=ar;else B=beats.json;export LANG2=en;fi
ts=$(python3 - <<PY
import json
c=json.load(open('/tmp/ad/$B'))['$v']['caps']
ts=[]
for a,b,_ in c:
    ts+= [round(a+(b-a)*.35,2),round(a+(b-a)*.85,2)] if b-a>3 else [round(a+(b-a)*.6,2)]
print(','.join(map(str,ts)))
PY
)
rm -rf /tmp/ad/t_$v; ./run8.sh $i $v $ts /tmp/ad/t_$v | tail -1
cd /tmp/ad/t_$v && montage *.jpg -tile 4x -geometry 480x270+4+4 -background '#222' ../sh_$v.png 2>&1 | head -2
echo $ts
