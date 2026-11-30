# Abdelrahman Bassem Ali: portfolio and Nujoom Mission Lab

This repository serves two things through GitHub Pages.

## Nujoom Mission Lab (`/lab`)

The first product of **Nujoom Space Engineers**: a bilingual (English and Arabic) learning lab for robotics, space and AI in Python.

- 58 written articles that explain each topic simply, in English and Arabic
- 39 narrated video lessons, each in English and Arabic (78 videos)
- Four tracks: Orbits and Space, Robotics, Python, AI in Python
- Interactive orbit and GNSS simulators, real Arduino and Raspberry Pi boards, quizzes
- NOVA, an AI teacher that answers in English and Arabic
- Najm (نجم, "star"), the lab's mascot guide
- Installable as a phone app (PWA), works offline for lessons and photos

Live: https://abdelrahmanbassemali.github.io/Nujoom/

Plain HTML, CSS and JavaScript with no build step. To swap a video, overwrite `media/<name>-en.mp4` or `-ar.mp4` and its `.jpg` poster, then bump `VIDEO_V` in `videos.js`. When you change shell files, bump the `?v=` numbers in `index.html` and `sw.js` together.

## Portfolio (root)

"Beyond Earth": space technology, AI and robotics projects, rover footage and the CubeSat power budget calculator.

## Credits

Earth texture: Solar System Scope. Photographs: Wikimedia Commons under their original licences (see the credits panel in the lab).
