# Phase 1 audit: scientific content accuracy (in progress)

Checked against standard references (orbital mechanics, GNSS, Arduino and Raspberry Pi specs, UAE space history). Scope so far: space.js, cubesat.js, rover.js, content.js, lab.js, diagrams.js English and the matching Arabic lines.

## Confirmed correct
GEO 35,786 km and one sidereal day; GPS 20,200 km, 55 degrees, 11 h 58 min; Galileo 23,200 km; GLONASS 19,100 km; ISS speed 7.66 km/s and about 93 min at 420 km; Kepler laws and T = 2 pi sqrt(a^3/mu) with mu 398,600; sun-synchronous about 98 degrees; Molniya 63.4 degrees and 12 h; LEO to GEO about 3.9 km/s; gravity about 90 percent at 400 km; debris 7 to 8 km/s; free space path loss example (205 dB at 12 GHz GEO); GPS L1 1575.42 MHz; LED resistor example (200 ohm computed, 220 ohm used); Arduino 5 V logic, Pi 3.3 V not 5 V tolerant; ATmega328P 16 MHz, 2 KB RAM, 32 KB flash; 10-bit ADC 0 to 1023; sound 343 m/s; Mars light time 3 to 22 min; Sputnik 1 about 83 kg and about three weeks; UAE Space Agency 2014, Nayif-1 2017, KhalifaSat 2018, Hope in Mars orbit February 2021; CubeSat 10 cm unit.

## Fixed (v133)
- GPS relativity error was "about 10 km per day" in one place and "about 11 km" in others. Now 11 km everywhere (EN and AR).
- LEO speed was "roughly 7.5 km/s" while other lines say 7.7. Now "roughly 7.5 to 7.8 km/s" (EN and AR).
- Mars sunlight "half as strong" is slightly high (about 43 percent). Now "less than half as strong" (EN and AR).

## Not yet checked
Articles in kid-content.js, glow-content.js, books and sources lists, the AI track (ai.js) quizzes, Rover simulation maths, video narration scripts (scripts/ folders are the spoken text). The "80%" string seen earlier is the CubeSat battery depth of discharge (80 percent DoD), which is correct and is not the stale "80%" claim; no "Naif" spelling remains (the code uses Nayif).
