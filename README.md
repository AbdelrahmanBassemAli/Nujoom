# Nujoom Mission Lab


The first product of **Nujoom Space Engineers**: a bilingual (English and Arabic) learning lab for robotics, space and AI in Python.

- 208 bilingual lessons (198 in the adult catalogue, plus kids versions) that explain each topic simply, in English and Arabic
- 138 narrated video lessons, each in English and Arabic (276 videos, plus kids versions — about 410 video files in all)
- 16 adult labs (robotics, space, CubeSats, rovers, AI, UAE space, advanced orbital mechanics/control/satellite ML and more), 7 kids labs, 7 adult tracks and 4 kids tracks
- Interactive orbit and GNSS simulators, real Arduino and Raspberry Pi boards, quizzes
- Code Lab: real Python in the browser (12 auto-checked space and robotics challenges, free play), see below
- NOVA, an AI teacher that answers in English and Arabic
- Najm (نجم, "star"), the lab's mascot guide
- Installable as a phone app (PWA), works offline for lessons and photos

Live: https://abdelrahmanbassemali.github.io/Nujoom/

Plain HTML, CSS and JavaScript with no build step. To swap a video, overwrite `media/<name>-en.mp4` or `-ar.mp4` and its `.jpg` poster, then bump `VIDEO_V` in `videos.js`. When you change shell files, bump the `?v=` numbers in `index.html` and `sw.js` together.

## Code Lab (pylab.js, pylab.css, pyworker.js)

Runs Pyodide (Python in WebAssembly) in a Web Worker, so an endless loop is stopped after 6 s and the page never freezes. Student code never touches the page. Opens from the Home hero button, the Labs screen, or the link `#codelab`. Progress is saved in `localStorage` key `nj-pylab`.

By default the engine is downloaded once from the jsDelivr CDN (pinned to v0.26.4). The site CSP is not changed (a worker is not bound by the page CSP, checked in Chromium). To self-host, which is better for schools and for privacy: download `pyodide-0.26.4.tar.bz2` from the Pyodide GitHub releases, copy its `pyodide/` files to `pyodide/v0.26.4/full/` next to `index.html`, then set `PY_BASE="pyodide/v0.26.4/full/"` at the top of `pylab.js` and rebuild (`python3 build.py`).

To add a challenge, append an object to `CH` in `pylab.js`: `tests` are `[label EN, label AR, python expression]`, where `out` holds everything the program printed.

## Portfolio (root)

"Beyond Earth": space technology, AI and robotics projects, rover footage and the CubeSat power budget calculator.

## Credits

Earth texture: Solar System Scope. Photographs: Wikimedia Commons under their original licences (see the credits panel in the lab).


## Mission Capstone (v237)
`capstone.js` + `capstone.css`. The learner picks one of 4 missions (Storm Whisperer, Village Link, Earth Eyes, Mars Weather Watcher), sets the orbit altitude and 5 parts, and sees period, speed, eclipse, mass, power, data and lifetime update live. Each failing check has a teaching hint. When all checks pass the learner launches, progress is saved (`nj-capstone`) and a printable Mission Report (.html) is downloaded.
Model: circular orbit (period, speed), eclipse fraction asin(Re/r)/pi, ground-station contact from the Earth central angle at 10 deg elevation (x1.8 mid-latitude boost), data = kbps x contact time, lifetime = 0.4*exp((h-400)/60) years (classroom estimate). Tune parts and missions in the PARTS and MISSIONS tables at the top of capstone.js. Entry points: hero button, Labs banner, `#capstone`.
