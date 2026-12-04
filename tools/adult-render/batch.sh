#!/bin/bash
# batch.sh id1 id2 ... (lang via LANGV env) - runs up to 5 parallel mux8
cd /tmp/ad || exit 1
L=${LANGV:-en}
slot=0
pids=""
for v in "$@"; do
  slot=$((slot+1))
  /tmp/ad/mux8.sh $slot "$v" "$L" > /tmp/r_${v}_${L}.log 2>&1 &
  pids="$pids $!"
done
rc=0
for p in $pids; do wait $p || rc=1; done
for v in "$@"; do tail -n 1 /tmp/r_${v}_${L}.log; done
exit $rc
