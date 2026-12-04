#!/bin/bash
# tstmany.sh lang id1 id2 ... (parallel contact sheets)
cd /tmp/ad; L=$1; shift; pkill -f chrome; rm -rf /tmp/chk8_*; n=0
for v in "$@"; do n=$((n+1)); ./tst.sh $n $v $L > /tmp/tt_$v.log 2>&1 & done; wait
for v in "$@"; do tail -n 1 /tmp/tt_$v.log | cut -c1-60; done
