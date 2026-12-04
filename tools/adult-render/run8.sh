# run8.sh idx v mode out  (env LANG2, DSF)
P=$((8300+$1)); D=$((9500+$1))
cd /tmp/ad; python3 -m http.server $P >/dev/null 2>&1 &
SP=$!
google-chrome --headless=new --no-sandbox --disable-gpu --remote-debugging-port=$D --user-data-dir=/tmp/chk8_$1 about:blank >/dev/null 2>&1 &
CP=$!
sleep 3
PORT=$P DBG=$D node /tmp/ad/frames7.js "${@:2}"
kill $CP $SP 2>/dev/null
