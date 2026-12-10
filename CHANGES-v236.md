# v236: Code Lab

New: real Python in the browser, in a new full-screen "Code Lab".

- 12 challenges in 3 levels (first steps, functions and orbits, navigation and AI), each auto-checked, bilingual EN/AR, with hints, a reveal-solution button, friendly error messages, saved progress, a free-play editor.
- Examples tie to the lab's theme: orbital speed and period, GNSS pseudorange, rover sensors, a tiny rule-based rover brain.
- Runs in a Web Worker (pyworker.js): endless loops are stopped after 6 s. The site CSP is unchanged.
- Entry points: hero "Code Lab" button, banner in the Labs screen, link `#codelab`.
- Engine: Pyodide v0.26.4 from jsDelivr by default; self-hosting steps in README.
- Files: pylab.js (in the bundle), pylab.css, pyworker.js (separate, not bundled), hub.js and labs.js (entry points), index.html, index.src.html, sw.js, build.py output, bundle v236.

Carried over from v235: tour language fix, 138 video count, back-to-top overlap, tap targets, service worker sync.

## Not verified here
Pyodide itself could not be downloaded in the build environment, so the engine load was tested with a stub that runs the same Python on CPython. Open the lab once on the live site and press Run to confirm.
