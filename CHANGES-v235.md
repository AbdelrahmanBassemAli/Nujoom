# v235 changes

- najm.js: tour buttons were Arabic in English mode ("Next (n/8)", "Back", "Let's study"); now translated. Closing bubble auto-hides after 9 s.
- launch.js, hub.js: video count now comes from `NJVIDEOS` (138 bilingual lessons). The hero used a hard-coded 66 while the stats band showed 138.
- index.src.html, index.html, README.md: meta descriptions and README said 66 videos; now 138 (276 files).
- fixes.css v2: back-to-top arrow hidden while the Najm bubble is open; 44 px tap height on ls-chip buttons (touch devices).
- sw.js: precache listed bundle.js?v=233 while the page loads 234; both are now v235, cache name lab-v235.
- build.py: new. Rebuilds bundle.js from the script list in index.src.html (needs esbuild).

Not changed: DOM size (about 23.5k nodes). Content-visibility on lessons was tested and gave no gain. Real reduction needs the progress, search and certificate modules to read from data instead of the DOM.
