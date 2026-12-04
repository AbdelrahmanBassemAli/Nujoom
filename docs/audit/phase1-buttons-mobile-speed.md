# Phase 1 audit: buttons, mobile and tablet, load speed (v131)

Method: headless Chrome driven over the DevTools protocol (scripts in tools/tests/). Local copy of v131 for clicks and layout, the live site for speed.

## Button crawl
- Every visible button, tab, summary, anchor, checkbox, range and select was clicked in turn, closing dialogs between clicks (reset and delete controls skipped on purpose).
- Adult 412x915: 290 controls clicked, 0 JavaScript exceptions. Kids 412x915: 279 clicked, 0 exceptions. Kids 820x1180 tablet: 281 clicked, 0 exceptions.
- Limits: this proves nothing throws. It does not prove each button does the right thing, and it does not play the simulations through. The simulation maths is covered in the content accuracy step.

## Mobile and tablet layout
- All 20 top level tabs, adult at 412x915 and kids at 820x1180: no horizontal page overflow (page width never exceeds the window). Decorative orbs and scroll rails extend past the edge on purpose.
- Tap targets: on 412x915 some views show 9 to 10 controls under 32px high (most views 0). They are small icon or chip buttons. Suggest raising them to at least 40px in a later polish step. Tablet: 2 to 3 per view.
- No CSP errors on load at either size.

## Page load (live site, cache off)
- Slow phone profile (4x CPU slowdown, 1.6 Mbps, 150 ms latency): first paint 2.5 s, first contentful paint 2.7 s, largest contentful paint 4.8 s, load event 4.3 s, 759 KB over the wire, 250 requests, 47 script files (all deferred).
- Desktop: first contentful paint 0.28 s, largest 0.78 s, load 0.5 s.
- Biggest files: uno.jpg 77 KB, iss.jpg 66 KB, cubesat.jpg 50 KB, hub-bg.webp 30 KB, reels-data.js 28 KB, icon-192.png 28 KB. Videos are not loaded until played.
- Suggestions (not done): merge or lazy load the 47 scripts that are not needed on first screen, and give the first hero image a preload. Expected gain: LCP under 3 s on the slow profile.

## Fixes shipped (v132)
- touch.css (loaded last): at least 40px tap targets on phones and tablets for code copy buttons, text link buttons, source and credit links and range sliders. Diagram hotspots are sized by the photo and were not changed.
- One script instead of 44: tools/build-bundle.sh builds bundle.js from index.src.html (same order, whitespace minified only, no renaming). EDIT index.src.html and the source .js files, then run `bash tools/build-bundle.sh N` with a new N, and bump sw.js. index.html is generated.
- Checked after the change: same results as before (290 controls clicked, 0 exceptions; NOVA kids test identical).
