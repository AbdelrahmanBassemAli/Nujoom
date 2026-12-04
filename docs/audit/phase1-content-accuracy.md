# Phase 1 audit: scientific content accuracy (in progress)

Checked against standard references (orbital mechanics, GNSS, Arduino and Raspberry Pi specs, UAE space history). Scope so far: space.js, cubesat.js, rover.js, content.js, lab.js, diagrams.js English and the matching Arabic lines.

## Confirmed correct
GEO 35,786 km and one sidereal day; GPS 20,200 km, 55 degrees, 11 h 58 min; Galileo 23,200 km; GLONASS 19,100 km; ISS speed 7.66 km/s and about 93 min at 420 km; Kepler laws and T = 2 pi sqrt(a^3/mu) with mu 398,600; sun-synchronous about 98 degrees; Molniya 63.4 degrees and 12 h; LEO to GEO about 3.9 km/s; gravity about 90 percent at 400 km; debris 7 to 8 km/s; free space path loss example (205 dB at 12 GHz GEO); GPS L1 1575.42 MHz; LED resistor example (200 ohm computed, 220 ohm used); Arduino 5 V logic, Pi 3.3 V not 5 V tolerant; ATmega328P 16 MHz, 2 KB RAM, 32 KB flash; 10-bit ADC 0 to 1023; sound 343 m/s; Mars light time 3 to 22 min; Sputnik 1 about 83 kg and about three weeks; UAE Space Agency 2014, Nayif-1 2017, KhalifaSat 2018, Hope in Mars orbit February 2021; CubeSat 10 cm unit.

## Fixed (v133)
- GPS relativity error was "about 10 km per day" in one place and "about 11 km" in others. Now 11 km everywhere (EN and AR).
- LEO speed was "roughly 7.5 km/s" while other lines say 7.7. Now "roughly 7.5 to 7.8 km/s" (EN and AR).
- Mars sunlight "half as strong" is slightly high (about 43 percent). Now "less than half as strong" (EN and AR).

## Also checked (no change needed)
Transfer orbit example in elements.js (e = 0.73 for rp 6,578 km and ra 42,164 km), escape speed 11.2 km/s, vis-viva, the AI track text (k-NN, train/test split, overfitting, z-score), kid-content ISS 90 minutes and CubeSat decay lines. Simulation constants: MU 398,600.4418 and Earth radius 6,378.137 km in space.js; CubeSat designer uses correct eclipse geometry (asin(R/a)/pi), solar constant 1361 W/m2, 80 percent depth of discharge. The CubeSat power and lifetime numbers are a simplified teaching model (fixed 30 percent cell efficiency, 35 percent average illumination, a lifetime table interpolated between 300 and 800 km), not a mission-grade tool.

## Not checked
Every article body line by line (about 70 articles in two languages), the books list details and source links (links were not opened), the Rover sim maths, and the video narration beyond the numbers above. The "80%" seen earlier is the CubeSat battery depth of discharge, which is correct; no "Naif" spelling remains (the code uses Nayif).

## Fixed (v134)
- Rashid rover: text said it "flew to the Moon in 2022". It launched in December 2022 but the lander crashed in April 2023. Rover article (EN and AR) and the kids card (EN and AR, "sent it toward the Moon") now say so. The baked-in narration of the Rover videos (adult v01 and kids kv01) may still use the old wording; check their scripts when they are re-recorded.

## Fixed and checked (v148)
- Source links: all 104 URLs in books.js, sources.js and content.js were opened. 93 return 200. Five return 403 to scripts only (opencv docs, oreilly, hachette, mbrsc.ae, fireflyspace.com; bot blocks, the Rashid pages were verified by hand). The six "404" results came from the check cutting URLs at a closing bracket, not from the links.
- Rover sim: the distance readout used 0.1 m per pixel (4.2 m/s at full speed) while the speed readout used 0.6 cm per pixel (25 cm/s). Distance now uses 0.006 m per pixel, same scale. Battery, turning, rock avoidance and delay logic checked, no other change. Signal delay is a teaching scale (0 to 8 s), not real Mars light time (about 3 to 22 min).
- Rover videos (adult v01, kids kv01) were re-recorded with the corrected Rashid wording in v136 to v147.
