# usage: run7.sh idx v mode out   (env LANG2, PAGE)
P=$((8200+$1)); D=$((9400+$1))
cd /tmp/cs; python3 -m http.server $P >/dev/null 2>&1 &
SP=$!
google-chrome --headless=new --no-sandbox --disable-gpu --remote-debugging-port=$D --user-data-dir=/tmp/chk7_$1 about:blank >/dev/null 2>&1 &
CP=$!
sleep 3
PORT=$P DBG=$D node /tmp/frames6.js "${@:2}"
kill $CP $SP 2>/dev/null
