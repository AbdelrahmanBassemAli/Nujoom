# Video renderer (v03 rocker-bogie)
Not part of the site. `render-v03.html?lang=en|ar` draws any time `t` via `draw(t)`; scene times are in the `TL` object.
`frames.js` is a Chrome DevTools script: serve the repo root over http, start headless Chrome with --remote-debugging-port=9334,
then `node frames.js en all out_dir` writes 24fps jpg frames (adjust the page URL path in the script).
Encode: `ffmpeg -framerate 24 -i out_dir/%05d.jpg -i audio.wav -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac out.mp4`.
