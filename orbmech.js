/* Orbital Mechanics (adult advanced track, id "orbmech"): 10 lessons, the Transfer planner lab (Hohmann vs bi-elliptic), quiz, practice, sources. Adults only. */
(function(){
"use strict";
Object.assign(STR.en,{areaOrbmech:"Orbital Mechanics",areaDescOrbmech:"Advanced: conics, Kepler's equation, transfers, perturbations, rendezvous and interplanetary paths",
omLabTitle:"Try it: Transfer planner",omLabHint:"Pick a start orbit and a target orbit. The green path is a Hohmann transfer (two burns). The orange path is a bi-elliptic transfer (three burns) through a far apoapsis you choose. Watch where each one wins on fuel and what it costs in time.",
omStart:"Start altitude",omTarget:"Target altitude",omApo:"Bi-elliptic apoapsis",omFly:"Fly",omReset:"Reset",
omPGeo:"Geostationary",omPMeo:"GNSS orbit",omPMoon:"Moon's distance",
omHoh:"Hohmann",omBie:"Bi-elliptic",omDv:"total Δv",omT:"flight time",omBurns:"burns",
omWinH:"Hohmann is cheaper by",omWinB:"Bi-elliptic is cheaper by",omTimeCost:"but it takes",omLonger:"longer",omSame:"Both cost about the same",
omNote:"Both transfers start and end on circular, coplanar orbits and use instant burns, so they are ideal numbers, not a flight plan. Real burns last minutes, lose some efficiency to gravity, and bi-elliptic transfers also spend a long time far from Earth. The picture is to scale; the far part of a bi-elliptic path can leave the frame.",
omLessonsTitle:"Lessons",omVidNote:"Advanced text lessons — videos in production",subLabOrbmech:"Lab",
lvStrip:"Level",lvNeeds:"You should know",lvHours:"Time"});
Object.assign(STR.ar,{areaOrbmech:"ميكانيكا المدارات",areaDescOrbmech:"متقدم: المقاطع المخروطية ومعادلة كبلر والانتقالات والاضطرابات واللقاء والمسارات بين الكواكب",
omLabTitle:"جرّب: مخطِّط الانتقال",omLabHint:"اختر مدار البداية والمدار الهدف. المسار الأخضر انتقال هومان (حرقان). والمسار البرتقالي انتقال ثنائي الإهليلج (ثلاثة حروق) عبر أوج بعيد تختاره. راقب أين يربح كل واحد في الوقود وماذا يكلّفك في الزمن.",
omStart:"ارتفاع البداية",omTarget:"ارتفاع الهدف",omApo:"أوج الثنائي الإهليلج",omFly:"حلّق",omReset:"إعادة",
omPGeo:"مستقر مع الأرض",omPMeo:"مدار GNSS",omPMoon:"مسافة القمر",
omHoh:"هومان",omBie:"ثنائي الإهليلج",omDv:"مجموع Δv",omT:"زمن الرحلة",omBurns:"حروق",
omWinH:"هومان أرخص بمقدار",omWinB:"الثنائي الإهليلج أرخص بمقدار",omTimeCost:"لكنه يستغرق",omLonger:"أطول",omSame:"التكلفة متقاربة في الاثنين",
omNote:"يبدأ الانتقالان وينتهيان على مدارين دائريين في المستوى نفسه ويستخدمان حروقًا لحظية، فهذه أرقام مثالية وليست خطة طيران. الحروق الحقيقية تدوم دقائق وتفقد بعض كفاءتها بسبب الجاذبية، والانتقال الثنائي الإهليلج يقضي وقتًا طويلًا بعيدًا عن الأرض. الرسم بمقياس حقيقي، وقد يخرج الجزء البعيد من المسار الثنائي من الإطار.",
omLessonsTitle:"الدروس",omVidNote:"دروس نصية متقدمة — فيديوهات قيد الإنتاج",subLabOrbmech:"المعمل",
lvStrip:"المستوى",lvNeeds:"يجب أن تعرف",lvHours:"الوقت"});

const OML=[
{lv:"b",en:{title:"Two-body motion and conic orbits",tag:"one constant, four shapes",body:"Treat the satellite as a point moving in the gravity of one much heavier body. Everything then follows from one number, μ = GM, which for Earth is 398,600.4 km³/s². Two quantities stay constant: the specific angular momentum h = r × v, so the orbit lies in one plane and sweeps equal areas in equal times (Kepler's second law), and the specific energy ε = v²/2 − μ/r. The path is a conic section, r = p/(1 + e cos ν), with p = h²/μ, eccentricity e and true anomaly ν, the angle measured from perigee. e = 0 is a circle, 0 < e < 1 an ellipse, e = 1 a parabola, e > 1 a hyperbola. For an ellipse with semi-major axis a, ε = −μ/(2a). That gives the vis-viva equation v² = μ(2/r − 1/a) and the period T = 2π√(a³/μ). Neither depends on e, so two orbits with the same a have the same energy and the same period however stretched they are. At 400 km altitude a circular orbit moves at 7.67 km/s and takes 92.6 minutes. Run the code, then change the apogee and see what happens to perigee speed.",cap:"Energy sets the size of the orbit, angular momentum sets its shape.",},
 ar:{title:"حركة الجسمين والمقاطع المخروطية",tag:"ثابت واحد وأربعة أشكال",body:"نعامل القمر الصناعي كنقطة تتحرك في جاذبية جسم واحد أثقل منه بكثير. عندها يتبع كل شيء من رقم واحد هو μ = GM ، وقيمته للأرض 398,600.4 كم³/ث². وهناك كميتان تبقيان ثابتتين: الزخم الزاوي النوعي h = r × v، فيبقى المدار في مستوى واحد ويمسح مساحات متساوية في أزمنة متساوية (قانون كبلر الثاني)، والطاقة النوعية ε = v²/2 − μ/r. والمسار مقطع مخروطي r = p/(1 + e cos ν) حيث p = h²/μ وe هو اللامركزية وν هو الشذوذ الحقيقي، أي الزاوية المقاسة من الحضيض. القيمة e = 0 دائرة، و0 < e < 1 قطع ناقص، وe = 1 قطع مكافئ، وe > 1 قطع زائد. وفي القطع الناقص بنصف محور أكبر a تكون ε = −μ/(2a). وينتج عن ذلك معادلة vis-viva: v² = μ(2/r − 1/a)، والدور T = 2π√(a³/μ). وكلاهما لا يعتمد على e، فمداران لهما a نفسه لهما الطاقة نفسها والدور نفسه مهما اختلف استطالتهما. على ارتفاع 400 كم يتحرك المدار الدائري بسرعة 7.67 كم/ث ويستغرق 92.6 دقيقة. شغّل الكود ثم غيّر الأوج وراقب سرعة الحضيض.",cap:"الطاقة تحدد حجم المدار، والزخم الزاوي يحدد شكله."},
 code:`import math
MU = 398600.4418      # km^3/s^2, Earth
RE = 6378.137         # km, equatorial radius

def vis_viva(r, a):
    return math.sqrt(MU * (2 / r - 1 / a))

# A geostationary transfer orbit: perigee 300 km, apogee 35786 km
rp, ra = RE + 300, RE + 35786
a = (rp + ra) / 2
e = (ra - rp) / (ra + rp)
T = 2 * math.pi * math.sqrt(a**3 / MU)
print("a =", round(a), "km, e =", round(e, 3), ", period =", round(T / 3600, 2), "h")
print("speed at perigee:", round(vis_viva(rp, a), 3), "km/s")
print("speed at apogee :", round(vis_viva(ra, a), 3), "km/s")
# expected:
# a = 24421 km, e = 0.727 , period = 10.55 h
# speed at perigee: 10.151 km/s
# speed at apogee : 1.608 km/s
`},
{lv:"i",en:{title:"Orbital elements and state vectors",tag:"six numbers, two languages",body:"An orbit at one instant is fixed by six numbers. As a state vector they are position r and velocity v in an inertial frame such as ECI. As orbital elements they are a (size), e (shape), i (tilt of the plane to the equator), Ω (right ascension of the ascending node, where the plane is turned around the polar axis), ω (argument of perigee, where the ellipse points inside the plane) and ν or M (where the satellite is now). Elements are easier to read and to perturb, the state vector is easier to integrate, so you convert often. From r and v: h = r × v, the node vector n = k × h, and the eccentricity vector e = [(v² − μ/r)r − (r·v)v]/μ, which points at perigee. Then a from energy, i = acos(h_z/|h|), and Ω, ω, ν from angles between n, e and r, fixing the quadrant with the sign of n_y, e_z and r·v. Two cases break the formulas: a circular orbit has no perigee and an equatorial one has no node, so ω or Ω is undefined. Operators then use the argument of latitude or equinoctial elements. Frames matter too: ECEF turns with the Earth, and public TLE sets use a frame called TEME.",cap:"Same orbit, two descriptions. Pick the one that suits the job.",},
 ar:{title:"عناصر المدار ومتجهات الحالة",tag:"ستة أرقام ولغتان",body:"يتحدد المدار في لحظة معينة بستة أرقام. في صورة متجه حالة هي الموضع r والسرعة v في إطار قصوري مثل ECI. وفي صورة عناصر مدارية هي a (الحجم) وe (الشكل) وi (ميل المستوى عن خط الاستواء) وΩ (الصعود المستقيم للعقدة الصاعدة، أي مقدار دوران المستوى حول المحور القطبي) وω (حجة الحضيض، أي اتجاه القطع الناقص داخل المستوى) وν أو M (مكان القمر الآن). العناصر أسهل في القراءة وفي حساب الاضطرابات، ومتجه الحالة أسهل في التكامل العددي، ولذلك نحوّل بينهما كثيرًا. من r وv: h = r × v، ومتجه العقدة n = k × h، ومتجه اللامركزية e = [(v² − μ/r)r − (r·v)v]/μ الذي يشير إلى الحضيض. بعد ذلك نحسب a من الطاقة، وi = acos(h_z/|h|)، ونحسب Ω وω وν من الزوايا بين n وe وr مع تحديد الربع من إشارة n_y وe_z وr·v. وحالتان تعطّلان الصيغ: المدار الدائري بلا حضيض والاستوائي بلا عقدة، فتصبح ω أو Ω غير معرّفة. عندها يستخدم المشغلون وسيطة العرض أو العناصر المتساوية الأبعاد (equinoctial). والإطار مهم أيضًا: ECEF يدور مع الأرض، وملفات TLE العامة تستخدم إطارًا اسمه TEME.",cap:"المدار نفسه بوصفين. اختر الأنسب للمهمة."},
 code:`import math
MU = 398600.4418

def cross(a, b): return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
def dot(a, b): return sum(x*y for x, y in zip(a, b))
def norm(a): return math.sqrt(dot(a, a))

def rv_to_elements(r, v):
    rn, vn = norm(r), norm(v)
    h = cross(r, v)
    n = [-h[1], h[0], 0.0]                      # node vector = k x h
    ev = [((vn**2 - MU / rn) * r[i] - dot(r, v) * v[i]) / MU for i in range(3)]
    e = norm(ev)
    a = 1 / (2 / rn - vn**2 / MU)
    inc = math.acos(h[2] / norm(h))
    raan = math.acos(n[0] / norm(n))
    if n[1] < 0: raan = 2 * math.pi - raan
    argp = math.acos(dot(n, ev) / (norm(n) * e))
    if ev[2] < 0: argp = 2 * math.pi - argp
    nu = math.acos(dot(ev, r) / (e * rn))
    if dot(r, v) < 0: nu = 2 * math.pi - nu
    return a, e, *[math.degrees(x) for x in (inc, raan, argp, nu)]

r = [-6045.0, -3490.0, 2500.0]    # km
v = [-3.457, 6.618, 2.533]        # km/s
a, e, i, raan, argp, nu = rv_to_elements(r, v)
print(f"a={a:.0f} km  e={e:.4f}  i={i:.1f}  RAAN={raan:.1f}  argp={argp:.1f}  nu={nu:.1f}")
# expected: a=8788 km  e=0.1712  i=153.2  RAAN=255.3  argp=20.1  nu=28.4
`},
{lv:"a",en:{title:"Kepler's equation: where is the satellite at time t",tag:"the equation with no closed form",body:"Time enters through the mean anomaly M = n(t − t₀), where n = √(μ/a³) is the mean motion. M grows at a constant rate, but the satellite does not move at a constant angular rate, so M is not an angle you can see. The link is the eccentric anomaly E, the angle of an auxiliary circle around the ellipse: M = E − e sin E. This is Kepler's equation. It cannot be solved for E in closed form, so we iterate. Newton's method works well: E ← E − (E − e sin E − M)/(1 − e cos E), starting from E = M for moderate e and E = π for e above about 0.8. It converges in a handful of steps. Then tan(ν/2) = √((1 + e)/(1 − e)) tan(E/2) gives the true anomaly, and r = a(1 − e cos E). The effect of eccentricity is large. At e = 0.74, a Molniya-like orbit, a satellite one tenth of the way round in time (M = 36°) has already covered 75° of true anomaly, because it is near perigee and fast. Hyperbolic orbits use the same idea with sinh: M = e sinh F − F.",cap:"Time is easy, angle is hard: Kepler's equation converts one into the other.",},
 ar:{title:"معادلة كبلر: أين القمر الصناعي عند الزمن t",tag:"معادلة بلا حل مغلق",body:"يدخل الزمن عبر الشذوذ المتوسط M = n(t − t₀) حيث n = √(μ/a³) هو الحركة المتوسطة. ينمو M بمعدل ثابت، لكن القمر لا يتحرك بمعدل زاوي ثابت، فلا يمكنك رؤية M كزاوية حقيقية. حلقة الوصل هي الشذوذ اللامركزي E، وهو زاوية على دائرة مساعدة تحيط بالقطع الناقص: M = E − e sin E. هذه معادلة كبلر. لا يمكن حلها لإيجاد E بصيغة مغلقة، فنكرر الحساب. وطريقة نيوتن تعمل جيدًا: E ← E − (E − e sin E − M)/(1 − e cos E)، بدءًا من E = M للاختلاف المركزي المعتدل ومن E = π حين يزيد e على نحو 0.8. وتتقارب في خطوات قليلة. بعدها يعطي tan(ν/2) = √((1 + e)/(1 − e)) tan(E/2) الشذوذ الحقيقي، وr = a(1 − e cos E). وأثر اللامركزية كبير. عند e = 0.74، أي مدار شبيه بمولنيا، يكون القمر بعد عُشر الدور زمنيًا (M = 36°) قد قطع 75° من الشذوذ الحقيقي لأنه قرب الحضيض وسريع. والمدارات الزائدية تستخدم الفكرة نفسها مع sinh: M = e sinh F − F.",cap:"الزمن سهل والزاوية صعبة: معادلة كبلر تحوّل أحدهما إلى الآخر."},
 code:`import math

def solve_kepler(M, e, tol=1e-12):
    E = M if e < 0.8 else math.pi          # starting guess
    for k in range(50):
        d = (E - e * math.sin(E) - M) / (1 - e * math.cos(E))
        E -= d
        if abs(d) < tol:
            return E, k + 1
    raise RuntimeError("no convergence")

e = 0.3
M = math.radians(60)
E, steps = solve_kepler(M, e)
nu = 2 * math.atan2(math.sqrt(1 + e) * math.sin(E / 2), math.sqrt(1 - e) * math.cos(E / 2))
print("E  =", round(math.degrees(E), 2), "deg after", steps, "iterations")
print("nu =", round(math.degrees(nu) % 360, 2), "deg")
# Molniya-like orbit, e = 0.74: the true anomaly races ahead near perigee
e = 0.74
for Mdeg in (10, 30, 90, 180):
    E, _ = solve_kepler(math.radians(Mdeg), e)
    nu = 2 * math.atan2(math.sqrt(1 + e) * math.sin(E / 2), math.sqrt(1 - e) * math.cos(E / 2))
    print("M =", Mdeg, " nu =", round(math.degrees(nu) % 360, 1))
# expected:
# E  = 76.73 deg after 5 iterations
# nu = 94.34 deg
# M = 10  nu = 75.4
# M = 30  nu = 122.0
# M = 90  nu = 157.2
# M = 180  nu = 180.0
`},
{lv:"a",en:{title:"Manoeuvres: Hohmann, bi-elliptic and plane changes",tag:"every km/s is paid for in mass",body:"A burn changes velocity at one point, so the new orbit still passes through that point. A Hohmann transfer between two coplanar circular orbits uses two tangential burns on an ellipse whose perigee touches the inner orbit and whose apogee touches the outer one. From 300 km to geostationary radius the burns are 2.43 and 1.47 km/s, 3.89 km/s in all, over 5.28 hours. Hohmann is the cheapest two-burn transfer. A bi-elliptic transfer uses three burns through a far apoapsis. It costs less than Hohmann only when the radius ratio is above about 11.9, and it is cheaper for any high enough apoapsis once the ratio passes about 15.6, but it takes far longer. Plane changes are expensive: Δv = 2v sin(Δi/2). Changing inclination by 28.5° costs 3.80 km/s at 7.73 km/s in LEO but only 1.51 km/s at geostationary speed, so you do it where you are slow, and best of all inside the apogee burn: 1.83 km/s combined, against 2.98 km/s done separately. That is why geostationary launches carry the inclination change in the final burn. Finally the rocket equation, Δv = Isp g₀ ln(m₀/m₁), turns every km/s into propellant mass.",cap:"Change the plane where you are slowest, and merge it with another burn.",},
 ar:{title:"المناورات: هومان وثنائي الإهليلج وتغيير المستوى",tag:"كل كم/ث يُدفع ثمنه كتلة",body:"الحرق يغيّر السرعة عند نقطة واحدة، فيمر المدار الجديد بتلك النقطة نفسها. وانتقال هومان بين مدارين دائريين في المستوى نفسه يستخدم حرقين مماسّين على قطع ناقص يلامس حضيضه المدار الداخلي ويلامس أوجه المدار الخارجي. من ارتفاع 300 كم إلى نصف قطر المدار المستقر مع الأرض يكون الحرقان 2.43 و1.47 كم/ث، أي 3.89 كم/ث في المجموع خلال 5.28 ساعة. وهومان هو أرخص انتقال بحرقين. أما الانتقال ثنائي الإهليلج فيستخدم ثلاثة حروق عبر أوج بعيد. وهو أرخص من هومان فقط حين تزيد نسبة نصفي القطر على نحو 11.9، ويكون أرخص لأي أوج مرتفع بما يكفي حين تتجاوز النسبة 15.6 تقريبًا، لكنه يستغرق وقتًا أطول بكثير. وتغيير المستوى مكلف: Δv = 2v sin(Δi/2). تغيير الميل بمقدار 28.5° يكلّف 3.80 كم/ث عند سرعة 7.73 كم/ث في المدار المنخفض، ولا يكلف إلا 1.51 كم/ث عند سرعة المدار المستقر مع الأرض، فتفعله حيث تكون بطيئًا، والأفضل داخل حرق الأوج: 1.83 كم/ث مجتمعة مقابل 2.98 كم/ث منفصلة. ولهذا تحمل إطلاقات المدار المستقر تغيير الميل في الحرق الأخير. وأخيرًا تحوّل معادلة الصاروخ Δv = Isp g₀ ln(m₀/m₁) كل كم/ث إلى كتلة وقود.",cap:"غيّر المستوى حيث تكون أبطأ ما يمكن، ودمجه مع حرق آخر."},
 code:`import math
MU, RE = 398600.4418, 6378.137

def hohmann(r1, r2):
    a = (r1 + r2) / 2
    dv1 = math.sqrt(MU * (2 / r1 - 1 / a)) - math.sqrt(MU / r1)
    dv2 = math.sqrt(MU / r2) - math.sqrt(MU * (2 / r2 - 1 / a))
    t = math.pi * math.sqrt(a**3 / MU)
    return abs(dv1), abs(dv2), t

def bielliptic(r1, r2, rb):
    a1, a2 = (r1 + rb) / 2, (r2 + rb) / 2
    d1 = math.sqrt(MU * (2 / r1 - 1 / a1)) - math.sqrt(MU / r1)
    d2 = math.sqrt(MU * (2 / rb - 1 / a2)) - math.sqrt(MU * (2 / rb - 1 / a1))
    d3 = math.sqrt(MU * (2 / r2 - 1 / a2)) - math.sqrt(MU / r2)
    return abs(d1) + abs(d2) + abs(d3)

r1, r2 = RE + 300, 42164.17            # 300 km LEO to geostationary radius
d1, d2, t = hohmann(r1, r2)
print(f"Hohmann: {d1:.2f} + {d2:.2f} = {d1 + d2:.2f} km/s in {t / 3600:.2f} h")

# plane change of 28.5 deg done alone at GEO, or merged with the apogee burn
dv_circ = math.sqrt(MU / r2)
va = math.sqrt(MU * (2 / r2 - 2 / (r1 + r2)))
inc = math.radians(28.5)
print("separate plane change at GEO:", round(2 * dv_circ * math.sin(inc / 2), 2), "km/s")
merged = math.sqrt(va**2 + dv_circ**2 - 2 * va * dv_circ * math.cos(inc))
print(f"merged apogee burn: {merged:.2f} km/s instead of {d2 + 2 * dv_circ * math.sin(inc / 2):.2f}")

for ratio in (10, 20, 50):
    rr = r1 * ratio
    h = sum(hohmann(r1, rr)[:2])
    b = bielliptic(r1, rr, rr * 5)
    print(f"radius ratio {ratio:>2}: Hohmann {h:.2f}  bi-elliptic(rb=5 r2) {b:.2f} km/s")
# expected:
# Hohmann: 2.43 + 1.47 = 3.89 km/s in 5.28 h
# separate plane change at GEO: 1.51 km/s
# merged apogee burn: 1.83 km/s instead of 2.98
# radius ratio 10: Hohmann 4.09  bi-elliptic(rb=5 r2) 4.22 km/s
# radius ratio 20: Hohmann 4.13  bi-elliptic(rb=5 r2) 3.99 km/s
# radius ratio 50: Hohmann 3.97  bi-elliptic(rb=5 r2) 3.73 km/s
`},
{lv:"a",en:{title:"Perturbations: J2, drag and the orbits they make possible",tag:"real orbits are never quite Keplerian",body:"Earth is not a point mass. Its equatorial bulge, measured by J2 = 1.0826 × 10⁻³, pulls on an inclined orbit and makes the plane precess. The node drifts at dΩ/dt = −(3/2) J2 (R/p)² n cos i, westward for prograde orbits. The ISS, at 420 km and 51.64°, loses about 4.95° of node every day. The same bulge turns the perigee at (3/4) J2 (R/p)² n (5cos²i − 1), which is zero at the critical inclination of 63.4°. Molniya orbits (12-hour period, 63.4°, e about 0.74) use that to keep apogee over the northern hemisphere. If you pick the inclination so that the node drifts +0.9856° per day, one turn per year, the orbit plane keeps the same angle to the Sun: a sun-synchronous orbit. At 700 km that inclination is 98.19°. Imaging satellites use it to see the ground at the same local time every pass. Other forces matter too. Atmospheric drag lowers and circularises low orbits, with lifetime very sensitive to altitude and solar activity. Solar radiation pressure matters for light, large satellites. The Moon and Sun perturb high orbits. Operators spend real propellant countering them.",cap:"J2 turns a nuisance into a design tool: sun-synchronous and Molniya orbits.",},
 ar:{title:"الاضطرابات: J2 والسحب والمدارات التي تتيحها",tag:"المدارات الحقيقية ليست كبلرية تمامًا",body:"الأرض ليست كتلة نقطية. انتفاخها الاستوائي، الذي يقيسه J2 = 1.0826 × 10⁻³، يشدّ المدار المائل فيجعل مستواه يتمايل. وتنجرف العقدة بمعدل dΩ/dt = −(3/2) J2 (R/p)² n cos i، غربًا في المدارات المباشرة. محطة الفضاء الدولية عند 420 كم وميل 51.64° تفقد نحو 4.95° من عقدتها كل يوم. والانتفاخ نفسه يدير الحضيض بمعدل (3/4) J2 (R/p)² n (5cos²i − 1) الذي ينعدم عند الميل الحرج 63.4°. وتستخدم مدارات مولنيا (دور 12 ساعة وميل 63.4° وe نحو 0.74) ذلك لإبقاء الأوج فوق نصف الكرة الشمالي. وإذا اخترت الميل بحيث تنجرف العقدة +0.9856° في اليوم، أي دورة في السنة، يحتفظ مستوى المدار بالزاوية نفسها مع الشمس: مدار متزامن مع الشمس. عند 700 كم يكون الميل 98.19°. وتستخدمه أقمار التصوير لترى الأرض في التوقيت المحلي نفسه في كل عبور. وهناك قوى أخرى مهمة. سحب الغلاف الجوي يخفض المدارات المنخفضة ويجعلها دائرية، وعمرها شديد الحساسية للارتفاع وللنشاط الشمسي. وضغط الإشعاع الشمسي مهم للأقمار الخفيفة الكبيرة. والقمر والشمس يضطربان المدارات العالية. ويصرف المشغلون وقودًا حقيقيًا لمواجهتها.",cap:"J2 يحوّل مصدر الإزعاج إلى أداة تصميم: المدار المتزامن مع الشمس ومولنيا."},
 code:`import math
MU, RE, J2 = 398600.4418, 6378.137, 1.08262668e-3
SIDEREAL_RATE = 2 * math.pi / (365.2422 * 86400)     # rad/s, one turn per tropical year

def nodal_rate(a, e, i):
    n = math.sqrt(MU / a**3)
    p = a * (1 - e**2)
    return -1.5 * J2 * (RE / p)**2 * n * math.cos(i)   # rad/s

def sun_sync_inclination(alt_km):
    a = RE + alt_km
    n = math.sqrt(MU / a**3)
    c = -SIDEREAL_RATE / (1.5 * J2 * (RE / a)**2 * n)
    return math.degrees(math.acos(c))

# ISS: 420 km, 51.64 deg
rate = nodal_rate(RE + 420, 0.0, math.radians(51.64))
print("ISS node drift:", round(math.degrees(rate) * 86400, 2), "deg/day")
for alt in (500, 600, 700, 800):
    print(alt, "km sun-synchronous inclination:", round(sun_sync_inclination(alt), 2), "deg")
# expected:
# ISS node drift: -4.95 deg/day
# 500 km sun-synchronous inclination: 97.4 deg
# 600 km sun-synchronous inclination: 97.79 deg
# 700 km sun-synchronous inclination: 98.19 deg
# 800 km sun-synchronous inclination: 98.6 deg
`},
{lv:"a",en:{title:"Relative motion and rendezvous",tag:"why you speed up to fall behind",body:"To dock with another spacecraft you work in its frame. For a target on a circular orbit with mean motion n, with x radial (up), y along-track and z cross-track, small separations obey the Hill-Clohessy-Wiltshire equations: ẍ − 3n²x − 2nẏ = 0, ÿ + 2nẋ = 0, z̈ + n²z = 0. They have a closed-form solution, used in the code below. The motion is counter-intuitive because orbital speed and altitude are tied. A chaser that thrusts forward gains energy, rises into a higher and slower orbit, and ends up behind. To catch a target ahead of you, you drop into a lower orbit first, where you are faster. The out-of-plane motion is a simple oscillation at the orbital rate. In-plane motion can drift: a chaser 1 km above the target with no relative velocity slides about 37.7 km backwards along-track every orbit (−12π x₀), because its orbit has a different period. The drift vanishes when the along-track velocity is ẏ₀ = −2n x₀, which gives a closed 2:1 ellipse. Real rendezvous adds phasing orbits, safe approach corridors, and sensors, and the linear equations hold only while the separation is small compared with the orbit radius.",cap:"Faster means higher, and higher means slower. In orbit, catching up is a roundabout job.",},
 ar:{title:"الحركة النسبية واللقاء",tag:"لماذا تسرّع كي تتأخر",body:"للالتحام بمركبة أخرى تعمل في إطارها هي. بالنسبة لهدف على مدار دائري بحركة متوسطة n، ومع x شعاعي (لأعلى) وy على امتداد المسار وz عرضي، تخضع الفواصل الصغيرة لمعادلات هيل-كلوهيسي-ويلتشاير: ẍ − 3n²x − 2nẏ = 0، ÿ + 2nẋ = 0، z̈ + n²z = 0. ولها حل مغلق نستخدمه في الكود أدناه. الحركة غير بديهية لأن السرعة المدارية والارتفاع مرتبطان. المطارِد الذي يدفع إلى الأمام يكتسب طاقة، فيرتفع إلى مدار أعلى وأبطأ، وينتهي خلف الهدف. ولكي تلحق بهدف أمامك تنزل أولًا إلى مدار أخفض حيث تكون أسرع. أما الحركة خارج المستوى فتذبذب بسيط بمعدل الدوران المداري. والحركة داخل المستوى قد تنجرف: مطارِد على ارتفاع 1 كم فوق الهدف بلا سرعة نسبية ينزلق نحو 37.7 كم إلى الخلف على امتداد المسار كل دورة (−12π x₀) لأن دور مداره مختلف. ويختفي الانجراف حين تكون السرعة على امتداد المسار ẏ₀ = −2n x₀، فتنتج قطعًا ناقصًا مغلقًا بنسبة 2:1. واللقاء الحقيقي يضيف مدارات توقيت وممرات اقتراب آمنة ومستشعرات، والمعادلات الخطية صالحة ما دام الفاصل صغيرًا مقارنة بنصف قطر المدار.",cap:"الأسرع يعني الأعلى، والأعلى يعني الأبطأ. اللحاق في المدار عمل التفافي."},
 code:`import math

def hcw(state0, n, t):
    """Free relative motion. x radial, y along-track, z cross-track (km, km/s)."""
    x0, y0, z0, vx0, vy0, vz0 = state0
    s, c = math.sin(n * t), math.cos(n * t)
    x = (4 - 3 * c) * x0 + s / n * vx0 + 2 / n * (1 - c) * vy0
    y = 6 * (s - n * t) * x0 + y0 + 2 / n * (c - 1) * vx0 + (4 * s - 3 * n * t) / n * vy0
    z = z0 * c + vz0 / n * s
    return x, y, z

MU, RE = 398600.4418, 6378.137
n = math.sqrt(MU / (RE + 400)**3)       # mean motion of a 400 km circular orbit
T = 2 * math.pi / n

# chaser 1 km above the target, no relative velocity: it drifts backwards
x, y, z = hcw((1.0, 0, 0, 0, 0, 0), n, T)
print("after 1 orbit, 1 km radial offset drifts along-track by", round(y, 2), "km")
# choose the along-track speed that removes the drift: vy0 = -2 n x0
x, y, z = hcw((1.0, 0, 0, 0, -2 * n * 1.0, 0), n, T)
print("with vy0 = -2 n x0 the chaser returns to y =", round(y, 6), "km")
# expected:
# after 1 orbit, 1 km radial offset drifts along-track by -37.7 km
# with vy0 = -2 n x0 the chaser returns to y = 0.0 km
`},
{lv:"a",en:{title:"Interplanetary paths with patched conics",tag:"cut the journey into three two-body problems",body:"A trip to Mars is three two-body problems stitched together. Near Earth, only Earth's gravity counts. Beyond its sphere of influence (about 0.9 million km), only the Sun's does, and near Mars only Mars's does. At each joint the spacecraft's velocity relative to the planet, the hyperbolic excess speed v∞, matches the change between frames. For the cheapest Earth to Mars path, a Hohmann ellipse around the Sun, v∞ at Earth is 2.94 km/s and the flight takes about 259 days. Leaving a 300 km parking orbit, the burn is √(v∞² + 2μ/r) − √(μ/r) = 3.59 km/s, which is far smaller than the 2.94 km/s plus Earth's escape speed you might expect, thanks to the Oberth effect: a burn made deep in a gravity well, where you are already fast, adds more energy. Mission planners quote C3 = v∞², here 8.67 km²/s², to compare launch energy. Because Earth and Mars line up only every 26 months or so, launches come in windows. The UAE's Hope probe left in July 2020 and entered Mars orbit on 9 February 2021. At arrival the probe must brake: v∞ of about 2.65 km/s for this ideal path, and a capture burn into a chosen orbit. Real trajectories differ from the textbook ellipse because Mars's orbit is eccentric and inclined, and designers trade flight time against Δv.",cap:"Three small problems are easier than one impossible one.",},
 ar:{title:"المسارات بين الكواكب بالمخروطيات المتصلة",tag:"قسّم الرحلة إلى ثلاث مسائل جسمين",body:"الرحلة إلى المريخ ثلاث مسائل جسمين مخيطة معًا. قرب الأرض لا يهم إلا جاذبية الأرض. وخارج كرة تأثيرها (نحو 0.9 مليون كم) لا تهم إلا جاذبية الشمس، وقرب المريخ لا تهم إلا جاذبية المريخ. وعند كل وصلة تتطابق سرعة المركبة بالنسبة للكوكب، أي سرعة الفائض الزائدي v∞، مع التغير بين الإطارين. في أرخص مسار من الأرض إلى المريخ، وهو قطع ناقص هومان حول الشمس، تكون v∞ عند الأرض 2.94 كم/ث وتستغرق الرحلة نحو 259 يومًا. والحرق من مدار توقف على ارتفاع 300 كم هو √(v∞² + 2μ/r) − √(μ/r) = 3.59 كم/ث، وهذا أقل بكثير مما قد تتوقعه من 2.94 كم/ث مضافة إلى سرعة هروب الأرض، بفضل أثر أوبرث: الحرق في عمق بئر الجاذبية، حيث تكون سريعًا أصلًا، يضيف طاقة أكبر. ويذكر مخططو المهام C3 = v∞²، وهي هنا 8.67 كم²/ث²، للمقارنة بين طاقات الإطلاق. ولأن الأرض والمريخ يصطفّان كل 26 شهرًا تقريبًا فقط تأتي الإطلاقات في نوافذ. وانطلق مسبار الأمل الإماراتي في يوليو 2020 ودخل مدار المريخ في 9 فبراير 2021. وعند الوصول يجب أن يكبح المسبار: v∞ نحو 2.65 كم/ث لهذا المسار المثالي، مع حرق التقاط إلى مدار مختار. والمسارات الحقيقية تختلف عن القطع الناقص المدرسي لأن مدار المريخ لامركزي ومائل، ولأن المصممين يوازنون بين زمن الرحلة وΔv.",cap:"ثلاث مسائل صغيرة أسهل من مسألة واحدة مستحيلة."},
 code:`import math
MU = 398600.4418
MU_SUN = 1.32712440018e11          # km^3/s^2
AU = 149597870.7                   # km
RE = 6378.137

r_e, r_m = 1.0 * AU, 1.523679 * AU
a = (r_e + r_m) / 2
v_earth = math.sqrt(MU_SUN / r_e)
v_dep = math.sqrt(MU_SUN * (2 / r_e - 1 / a))
v_inf = v_dep - v_earth                       # hyperbolic excess speed at Earth
tof = math.pi * math.sqrt(a**3 / MU_SUN) / 86400

r_park = RE + 300                             # 300 km parking orbit
v_circ = math.sqrt(MU / r_park)
v_hyp = math.sqrt(v_inf**2 + 2 * MU / r_park) # speed at perigee of the escape hyperbola
print(f"v_inf = {v_inf:.2f} km/s, C3 = {v_inf**2:.2f} km2/s2, flight time = {tof:.0f} days")
print(f"departure burn from 300 km orbit = {v_hyp - v_circ:.2f} km/s")
# expected:
# v_inf = 2.94 km/s, C3 = 8.67 km2/s2, flight time = 259 days
# departure burn from 300 km orbit = 3.59 km/s
`},
{lv:"a",en:{title:"Orbit determination: from measurements to elements",tag:"never trust a single number",body:"You rarely know an orbit. You measure it. Radar and laser ranging give range and range rate, telescopes give angles, GNSS receivers on board give positions. Every measurement has noise, so determination is estimation. Initial orbit determination (Gauss, Laplace, or Lambert's method, which finds the orbit joining two positions in a given time) gives a rough orbit from a few observations. Then batch least squares or a filter refines it: predict the measurements from the current orbit, compare, and adjust the elements to shrink the residuals. The same idea appears in the Kalman filter track. Public catalogues distribute orbits as two-line element sets (TLEs), mean elements designed for the SGP4 propagator, in the TEME frame. They are good to roughly a kilometre near the epoch and degrade by about a kilometre or more per day in low orbit, so always check the epoch and never treat a TLE as a precise state. Space agencies and operators use their own, far more accurate, orbit solutions. The code below does the simplest possible determination: it fits an orbital rate to noisy angle measurements by least squares and converts it to a semi-major axis with Kepler's third law.",cap:"An orbit is an estimate with an error bar, not a fact.",},
 ar:{title:"تحديد المدار: من القياسات إلى العناصر",tag:"لا تثق برقم واحد",body:"نادرًا ما تعرف المدار. أنت تقيسه. الرادار والليزر يعطيان المدى ومعدل تغيره، والتلسكوبات تعطي الزوايا، ومستقبلات GNSS على متن القمر تعطي المواضع. وكل قياس فيه ضوضاء، فتحديد المدار تقدير. التحديد الأولي للمدار (غاوس أو لابلاس أو طريقة لامبرت التي تجد المدار الواصل بين موضعين في زمن معلوم) يعطي مدارًا تقريبيًا من عدة رصدات. بعدها يحسّنه المربعات الصغرى الدفعي أو مرشح: تتنبأ بالقياسات من المدار الحالي، وتقارن، وتعدّل العناصر لتقليل البواقي. والفكرة نفسها تظهر في مسار مرشح كالمان. وتوزّع الفهارس العامة المدارات في مجموعات عناصر من سطرين (TLE)، وهي عناصر متوسطة صُممت لمنتشِر SGP4 في إطار TEME. ودقتها نحو كيلومتر قرب لحظة الإصدار وتتدهور بنحو كيلومتر أو أكثر كل يوم في المدار المنخفض، فتحقق دائمًا من لحظة الإصدار ولا تعامل TLE كحالة دقيقة. وتستخدم الوكالات والمشغّلون حلولًا مداريةً خاصة أدق بكثير. والكود أدناه يجري أبسط تحديد ممكن: يلائم معدلًا مداريًا مع قياسات زوايا مشوشة بالمربعات الصغرى، ثم يحوّله إلى نصف محور أكبر بقانون كبلر الثالث.",cap:"المدار تقدير له هامش خطأ، وليس حقيقة."},
 code:`import math, random
random.seed(7)
# Satellite seen from the ground: noisy angle-along-orbit measurements every 60 s for 20 min.
n_true = 2 * math.pi / (92.6 * 60)           # rad/s, a ~400 km orbit
theta0 = 0.40
ts = [60 * k for k in range(21)]
meas = [theta0 + n_true * t + random.gauss(0, 0.002) for t in ts]

# batch least squares: fit theta = theta0 + n*t
N = len(ts)
st, sm = sum(ts), sum(meas)
stt = sum(t * t for t in ts)
stm = sum(t * m for t, m in zip(ts, meas))
n_est = (N * stm - st * sm) / (N * stt - st**2)
th_est = (sm - n_est * st) / N
a = (398600.4418 / n_est**2) ** (1 / 3)      # Kepler's third law
print("estimated period:", round(2 * math.pi / n_est / 60, 2), "min  (true 92.60)")
print("estimated semi-major axis:", round(a), "km")
# expected (random noise, so yours should be close but not identical):
# estimated period: 92.69 min  (true 92.60)
# estimated semi-major axis: 6785 km
`},
{lv:"a",en:{title:"Three bodies: Lagrange points and halo orbits",tag:"where two gravities cancel the spinning",body:"With two heavy bodies and a light one, there is no closed-form solution, but there are special places. In the frame that rotates with the two big bodies, the circular restricted three-body problem has five equilibrium points. L1, L2 and L3 lie on the line through the two masses. L4 and L5 sit 60° ahead of and behind the smaller body. The collinear points are unstable: a spacecraft left there drifts off exponentially, so it needs small station-keeping burns. L4 and L5 are stable when the mass ratio is below about 0.0385, which Sun-Earth and Earth-Moon both satisfy. Sun-Earth L1 and L2 are about 1.5 million km from Earth. L1 is used for solar observing (SOHO) and L2 for space telescopes like JWST, which flies a halo orbit around L2, a three-dimensional loop, so that it is never in Earth's shadow and its communications stay in view. A relay satellite, Queqiao, did the same around the Earth-Moon L2 to talk to the far side of the Moon. The unstable invariant manifolds of these orbits form natural low-energy pathways, used for cheap but slow transfers. Treat the code below as a first estimate: the exact points need the full three-body equations.",cap:"Lagrange points are parking spots, but only the ones on the line need steering.",},
 ar:{title:"ثلاثة أجسام: نقاط لاغرانج والمدارات الهالية",tag:"حيث تلغي جاذبيتان الدوران",body:"مع جسمين ثقيلين وجسم خفيف لا يوجد حل مغلق، لكن هناك أماكن خاصة. في الإطار الذي يدور مع الجسمين الكبيرين، تملك مسألة الأجسام الثلاثة الدائرية المقيّدة خمس نقاط توازن. النقاط L1 وL2 وL3 تقع على الخط المار بالكتلتين. والنقطتان L4 وL5 تقعان على بعد 60° أمام الجسم الأصغر وخلفه. والنقاط على الخط غير مستقرة: المركبة المتروكة هناك تنجرف أسيًّا، فتحتاج إلى حروق صغيرة للحفاظ على موقعها. أما L4 وL5 فمستقرتان حين تكون نسبة الكتلة أقل من نحو 0.0385، وهو ما يحققه نظاما الشمس والأرض والأرض والقمر. تبعد نقطتا L1 وL2 للشمس والأرض نحو 1.5 مليون كم عن الأرض. تُستخدم L1 لرصد الشمس (SOHO) وL2 للتلسكوبات الفضائية مثل JWST الذي يطير في مدار هالي حول L2، أي حلقة ثلاثية الأبعاد، كي لا يدخل ظل الأرض وتبقى اتصالاته في المتناول. وفعل قمر الترحيل «تشياوتشياو» (Queqiao) الشيء نفسه حول L2 للأرض والقمر ليتصل بالجانب البعيد من القمر. وتشكّل المنطويات الثابتة (invariant manifolds) غير المستقرة لهذه المدارات مسارات طبيعية منخفضة الطاقة تُستخدم لانتقالات رخيصة لكنها بطيئة. اعتبر الكود أدناه تقديرًا أوليًا: فالنقاط الدقيقة تحتاج إلى معادلات الأجسام الثلاثة الكاملة.",cap:"نقاط لاغرانج أماكن وقوف، لكن التي على الخط وحدها تحتاج إلى توجيه."},
 code:`import math
M_SUN, M_EARTH = 1.98847e30, 5.9722e24
AU = 149597870.7

# distance of Sun-Earth L1 / L2 from Earth (Hill-sphere approximation)
d = AU * (M_EARTH / (3 * M_SUN)) ** (1 / 3)
print("Sun-Earth L1/L2 are about", round(d / 1e6, 2), "million km from Earth")

# Routh criterion for stable L4/L5: mass ratio mu = m2/(m1+m2) < 0.03852
for name, m2, m1 in (("Sun-Earth", M_EARTH, M_SUN), ("Earth-Moon", 7.342e22, M_EARTH)):
    mu = m2 / (m1 + m2)
    print(name, "mass ratio", f"{mu:.2e}", "L4/L5 stable:", mu < 0.03852)
# expected:
# Sun-Earth L1/L2 are about 1.5 million km from Earth
# Sun-Earth mass ratio 3.00e-06 L4/L5 stable: True
# Earth-Moon mass ratio 1.21e-02 L4/L5 stable: True
`},
{lv:"a",en:{title:"Mini-project: a transfer budget for a real mission",tag:"end of course",body:"End-of-course mini-project. Size the propulsion for a satellite that must go from a 300 km parking orbit to geostationary orbit, then compare chemical and electric propulsion. Checklist: 1) Compute the Hohmann Δv and time with the code of the manoeuvres lesson. 2) Add the 28.5° plane change merged into the apogee burn. 3) Use the rocket equation to find the propellant fraction for a chemical engine with Isp 320 s. 4) For an electric thruster the transfer is a slow spiral whose Δv is about the difference of the circular speeds. Use Isp 1800 s and compare the propellant fraction and the trip time (months, not hours). 5) Write two sentences on which you would choose for a communications satellite and why, and name one thing your model ignores. You can now: size a transfer, convert Δv to propellant, and state the limits of an ideal calculation.",cap:"Chemical is fast and heavy, electric is slow and light.",},
 ar:{title:"مشروع مصغّر: ميزانية انتقال لمهمة حقيقية",tag:"نهاية الكورس",body:"مشروع نهاية الكورس. احسب الدفع اللازم لقمر صناعي ينتقل من مدار توقف على ارتفاع 300 كم إلى المدار المستقر مع الأرض، ثم قارن بين الدفع الكيميائي والكهربائي. الخطوات: 1) احسب Δv والزمن لانتقال هومان بكود درس المناورات. 2) أضف تغيير المستوى 28.5° مدمجًا في حرق الأوج. 3) استخدم معادلة الصاروخ لإيجاد نسبة الوقود لمحرك كيميائي بـ Isp يساوي 320 ثانية. 4) في الدافع الكهربائي يكون الانتقال لولبًا بطيئًا وΔv فيه تقريبًا فرق السرعتين الدائريتين. استخدم Isp يساوي 1800 ثانية وقارن نسبة الوقود وزمن الرحلة (أشهر لا ساعات). 5) اكتب جملتين عمّا تختاره لقمر اتصالات ولماذا، وسمِّ شيئًا واحدًا يتجاهله نموذجك. يمكنك الآن: حساب انتقال، وتحويل Δv إلى وقود، وذكر حدود الحساب المثالي.",cap:"الكيميائي سريع وثقيل، والكهربائي بطيء وخفيف."},
 code:`import math
MU, RE, G0 = 398600.4418, 6378.137, 9.80665

def prop_fraction(dv_kms, isp):
    return 1 - math.exp(-dv_kms * 1000 / (isp * G0))

r1, r2 = RE + 300, 42164.17
v1, v2 = math.sqrt(MU / r1), math.sqrt(MU / r2)

# chemical: Hohmann (3.89 km/s, plane change merged with apogee burn adds a bit)
a = (r1 + r2) / 2
dv1 = math.sqrt(MU * (2 / r1 - 1 / a)) - v1
va = math.sqrt(MU * (2 / r2 - 1 / a))
dv2 = math.sqrt(va**2 + v2**2 - 2 * va * v2 * math.cos(math.radians(28.5)))
dv_chem = dv1 + dv2
# electric: slow spiral, delta-v ~ difference of circular speeds (plane change adds more, ignored here)
dv_elec = v1 - v2
print(f"chemical: dv = {dv_chem:.2f} km/s, Isp 320 s -> propellant {prop_fraction(dv_chem, 320):.0%}")
print(f"electric: dv = {dv_elec:.2f} km/s, Isp 1800 s -> propellant {prop_fraction(dv_elec, 1800):.0%}")
# expected:
# chemical: dv = 4.26 km/s, Isp 320 s -> propellant 74%
# electric: dv = 4.65 km/s, Isp 1800 s -> propellant 23%
`}
];
window.OML=OML;

const OMQ=[
{l:"i",en:{q:"Two orbits have the same semi-major axis but different eccentricity. Their periods are…",o:["different, the more eccentric one is longer","the same","different, the more eccentric one is shorter","undefined"],a:1},
 ar:{q:"لمدارين نصف المحور الأكبر نفسه لكن اللامركزية مختلف. أدوارهما…",o:["مختلفة، والأكثر استطالة أطول","متساوية","مختلفة، والأكثر استطالة أقصر","غير معرّفة"],a:1}},
{l:"i",en:{q:"In the vis-viva equation v² = μ(2/r − 1/a), what happens to speed when r is smallest?",o:["It is lowest","It is highest, at perigee","It equals escape speed always","It does not change with r"],a:1},
 ar:{q:"في معادلة vis-viva ، v² = μ(2/r − 1/a)، ماذا يحدث للسرعة حين تكون r أصغر ما يمكن؟",o:["تكون أدنى ما يمكن","تكون أعلى ما يمكن عند الحضيض","تساوي سرعة الهروب دائمًا","لا تتغير مع r"],a:1}},
{l:"i",en:{q:"Which element says where the ellipse points inside its orbital plane?",o:["Ω, the node","i, the inclination","ω, the argument of perigee","a, the semi-major axis"],a:2},
 ar:{q:"أي عنصر يحدد اتجاه القطع الناقص داخل مستوى مداره؟",o:["Ω، العقدة","i، الميل","ω، حجة الحضيض","a، نصف المحور الأكبر"],a:2}},
{l:"a",en:{q:"Why is Kepler's equation solved by iteration?",o:["It has no closed-form solution for E","Computers cannot take sines","E is always zero","Because the orbit is circular"],a:0},
 ar:{q:"لماذا تُحل معادلة كبلر بالتكرار؟",o:["لأن E ليس له حل مغلق","لأن الحواسيب لا تحسب الجيب","لأن E صفر دائمًا","لأن المدار دائري"],a:0}},
{l:"a",en:{q:"A 28.5° plane change is cheapest to do…",o:["at low altitude, where speed is high","at apogee, where speed is low, ideally merged with another burn","at any point, the cost is the same","only at the nodes of a circular orbit"],a:1},
 ar:{q:"أرخص مكان لتغيير المستوى بمقدار 28.5° هو…",o:["على ارتفاع منخفض حيث السرعة عالية","عند الأوج حيث السرعة منخفضة، ويفضّل دمجه مع حرق آخر","أي نقطة، فالتكلفة نفسها","عند عقد المدار الدائري فقط"],a:1}},
{l:"a",en:{q:"A bi-elliptic transfer beats Hohmann on Δv only when…",o:["the radius ratio is very large and the apoapsis is high enough","the orbits are very close","the plane changes","the satellite is heavy"],a:0},
 ar:{q:"ينتصر الانتقال ثنائي الإهليلج على هومان في Δv فقط حين…",o:["تكون نسبة نصفي القطر كبيرة جدًا والأوج مرتفعًا بما يكفي","يكون المداران متقاربين جدًا","يتغير المستوى","يكون القمر ثقيلًا"],a:0}},
{l:"a",en:{q:"J2 makes the orbital plane precess. For a prograde orbit the node moves…",o:["eastward","westward","not at all","only at the poles"],a:1},
 ar:{q:"يجعل J2 مستوى المدار يتمايل. في المدار المباشر تتحرك العقدة…",o:["شرقًا","غربًا","لا تتحرك","عند القطبين فقط"],a:1}},
{l:"a",en:{q:"What is special about the sun-synchronous inclination at 700 km?",o:["It is about 98°, so the node drifts about one turn per year","It is exactly 90°","It is 0°","It is 63.4°"],a:0},
 ar:{q:"ما الخاص في ميل المدار المتزامن مع الشمس عند 700 كم؟",o:["نحو 98°، فتنجرف العقدة دورة واحدة تقريبًا في السنة","90° تمامًا","0°","63.4°"],a:0}},
{l:"a",en:{q:"To catch a target that is ahead of you on the same circular orbit, you should first…",o:["thrust forward to speed up in the same orbit","drop to a lower orbit, where you move faster","turn off the engine and wait","raise your orbit"],a:1},
 ar:{q:"لتلحق بهدف أمامك على المدار الدائري نفسه، يجب أولًا أن…",o:["تدفع إلى الأمام لتسرّع في المدار نفسه","تنزل إلى مدار أخفض حيث تتحرك أسرع","توقف المحرك وتنتظر","ترفع مدارك"],a:1}},
{l:"a",en:{q:"For Earth to Mars, the hyperbolic excess speed v∞ at departure for the cheapest path is about…",o:["0.3 km/s","2.9 km/s","11.2 km/s","30 km/s"],a:1},
 ar:{q:"من الأرض إلى المريخ، سرعة الفائض الزائدي v∞ عند المغادرة في أرخص مسار تساوي نحو…",o:["0.3 كم/ث","2.9 كم/ث","11.2 كم/ث","30 كم/ث"],a:1}},
{l:"a",en:{q:"A two-line element set gives an orbit that is typically…",o:["exact for years","good to about a kilometre near its epoch and worse each day","accurate to a millimetre","only valid in GEO"],a:1},
 ar:{q:"مجموعة العناصر من سطرين تعطي مدارًا يكون عادةً…",o:["دقيقًا لسنوات","جيدًا إلى نحو كيلومتر قرب لحظة إصداره وأسوأ كل يوم","دقيقًا إلى ملّيمتر","صالحًا في المدار المستقر فقط"],a:1}},
{l:"a",en:{q:"Which Lagrange points of the Sun-Earth system are unstable and need station-keeping?",o:["L4 and L5 only","L1, L2 and L3","none","all five"],a:1},
 ar:{q:"أي نقاط لاغرانج في نظام الشمس والأرض غير مستقرة وتحتاج إلى الحفاظ على الموقع؟",o:["L4 وL5 فقط","L1 وL2 وL3","لا شيء","الخمس كلها"],a:1}}
];
if(typeof QUIZ!=="undefined")QUIZ.orbmech=OMQ;

const SRC={
"Two-body motion and conic orbits":[["NASA: Basics of Space Flight, orbital mechanics","https://science.nasa.gov/learn/basics-of-space-flight/"],["Curtis, Orbital Mechanics for Engineering Students","https://www.educate.elsevier.com/book/details/9780128240250"]],
"Orbital elements and state vectors":[["Curtis, Orbital Mechanics for Engineering Students","https://www.educate.elsevier.com/book/details/9780128240250"],["CelesTrak: TLE format","https://celestrak.org/NORAD/documentation/tle-fmt.php"]],
"Kepler's equation: where is the satellite at time t":[["Curtis, Orbital Mechanics for Engineering Students","https://www.educate.elsevier.com/book/details/9780128240250"],["NASA: Basics of Space Flight, orbital mechanics","https://science.nasa.gov/learn/basics-of-space-flight/"]],
"Manoeuvres: Hohmann, bi-elliptic and plane changes":[["NASA: Basics of Space Flight, orbital maneuvers","https://science.nasa.gov/learn/basics-of-space-flight/"],["NASA Glenn: rocket thrust and the rocket equation","https://www.grc.nasa.gov/www/k-12/airplane/rktth1.html"]],
"Perturbations: J2, drag and the orbits they make possible":[["ESA: Polar and Sun-synchronous orbit","https://www.esa.int/media/polar-and-sun-synchronous-orbit"],["NASA: Basics of Space Flight, orbital perturbations","https://science.nasa.gov/learn/basics-of-space-flight/"]],
"Relative motion and rendezvous":[["MIT OpenCourseWare: The Clohessy-Wiltshire equations","https://ocw.mit.edu/courses/16-346-astrodynamics-fall-2008/resources/lec_26/"],["Curtis, Orbital Mechanics for Engineering Students","https://www.educate.elsevier.com/book/details/9780128240250"]],
"Interplanetary paths with patched conics":[["NASA: Basics of Space Flight, interplanetary trajectories","https://science.nasa.gov/learn/basics-of-space-flight/"],["Emirates Mars Mission (Wikipedia)","https://en.wikipedia.org/wiki/Emirates_Mars_Mission"]],
"Orbit determination: from measurements to elements":[["CelesTrak: TLE format","https://celestrak.org/NORAD/documentation/tle-fmt.php"],["JPL DESCANSO monograph series","https://descanso.jpl.nasa.gov/monograph/mono.html"]],
"Three bodies: Lagrange points and halo orbits":[["NASA JWST: orbit around L2","https://science.nasa.gov/mission/webb/"],["NASA: Basics of Space Flight, Lagrange points","https://science.nasa.gov/learn/basics-of-space-flight/"]]
};
if(typeof LESSON_SOURCES!=="undefined")Object.assign(LESSON_SOURCES,SRC);

if(window.PRACTICE)Object.assign(window.PRACTICE,{
"Two-body motion and conic orbits":[{q:"A satellite has perigee radius 7000 km and apogee radius 9000 km. What is its semi-major axis and eccentricity?",a:"a = (7000 + 9000)/2 = 8000 km. e = (9000 − 7000)/(9000 + 7000) = 0.125.",qa:"قمر نصف قطر حضيضه 7000 كم ونصف قطر أوجه 9000 كم. ما نصف محوره الأكبر واختلافه المركزي؟",aa:"a = (7000 + 9000)/2 = 8000 كم. وe = (9000 − 7000)/(9000 + 7000) = 0.125."}],
"Orbital elements and state vectors":[{q:"Why can't you define ω for a perfectly circular orbit?",a:"A circle has no perigee, so there is no direction in the plane for ω to measure. Use the argument of latitude instead.",qa:"لماذا لا يمكن تعريف ω في مدار دائري تمامًا؟",aa:"الدائرة بلا حضيض، فلا يوجد اتجاه في المستوى تقيسه ω. تُستخدم وسيطة العرض بدلًا منها."}],
"Kepler's equation: where is the satellite at time t":[{q:"With e = 0.1 and M = 90° (1.5708 rad), do one Newton step starting from E = M. What do you get?",a:"E₁ = 1.5708 − (1.5708 − 0.1·sin 1.5708 − 1.5708)/(1 − 0.1·cos 1.5708) = 1.5708 + 0.1 = 1.6708 rad (95.7°). The true solution is 1.6711, so one step is already close.",qa:"مع e = 0.1 وM = 90° (1.5708 راديان) نفّذ خطوة نيوتن واحدة بدءًا من E = M. ماذا تحصل؟",aa:"E₁ = 1.5708 − (1.5708 − 0.1·sin 1.5708 − 1.5708)/(1 − 0.1·cos 1.5708) = 1.5708 + 0.1 = 1.6708 راديان (95.7°). والحل الحقيقي 1.6711، فخطوة واحدة قريبة جدًا."}],
"Manoeuvres: Hohmann, bi-elliptic and plane changes":[{q:"Why do geostationary launches from Florida (28.5°) put the plane change into the apogee burn?",a:"At apogee the speed is only about 1.6 km/s, so rotating the velocity vector costs far less than at perigee, and merging it with the circularisation burn saves more than doing the two separately.",qa:"لماذا تضع إطلاقات المدار المستقر من فلوريدا (28.5°) تغيير المستوى داخل حرق الأوج؟",aa:"عند الأوج تكون السرعة نحو 1.6 كم/ث فقط، فتدوير متجه السرعة أرخص بكثير مما عند الحضيض، ودمجه مع حرق التدوير يوفّر أكثر من فعلهما منفصلين."}],
"Perturbations: J2, drag and the orbits they make possible":[{q:"A satellite at 700 km is in a sun-synchronous orbit. Would a 90° inclination do the same job?",a:"No. At 90° the node does not drift, so the plane keeps a fixed direction in space and the angle to the Sun changes through the year. You need about 98.19° for the node to follow the Sun.",qa:"قمر على 700 كم في مدار متزامن مع الشمس. هل يؤدي ميل 90° الغرض نفسه؟",aa:"لا. عند 90° لا تنجرف العقدة، فيحتفظ المستوى باتجاه ثابت في الفضاء وتتغير زاويته مع الشمس خلال السنة. تحتاج إلى نحو 98.19° لتتبع العقدة الشمس."}],
"Relative motion and rendezvous":[{q:"A chaser sits 2 km below its target with zero relative velocity. Which way does it drift along-track in each orbit, and by how much?",a:"x₀ = −2 km, so Δy = −12π x₀ = +75.4 km: it drifts forward, ahead of the target (a lower orbit is faster).",qa:"مطارِد على بعد 2 كم تحت هدفه بلا سرعة نسبية. في أي اتجاه ينجرف على امتداد المسار في كل دورة وبكم؟",aa:"x₀ = −2 كم، فΔy = −12π x₀ = +75.4 كم: ينجرف إلى الأمام متقدمًا على الهدف (المدار الأخفض أسرع)."}],
"Interplanetary paths with patched conics":[{q:"Why do Mars launches cluster in windows about 26 months apart?",a:"Earth and Mars return to the same relative positions every synodic period, about 780 days, and the cheap Hohmann path only works when Mars is in the right place when the spacecraft arrives.",qa:"لماذا تتجمع إطلاقات المريخ في نوافذ تفصل بينها نحو 26 شهرًا؟",aa:"تعود الأرض والمريخ إلى المواضع النسبية نفسها كل دور اقتراني، نحو 780 يومًا، ولا ينجح مسار هومان الرخيص إلا حين يكون المريخ في المكان الصحيح عند وصول المركبة."}],
"Orbit determination: from measurements to elements":[{q:"You fetch a TLE whose epoch is 10 days old. What do you do before using it to predict a pass?",a:"Download a fresh set. A 10-day-old TLE in low orbit can be off by many kilometres along-track, enough to miss a pass.",qa:"حمّلت TLE عمر لحظة إصداره 10 أيام. ماذا تفعل قبل استخدامه للتنبؤ بعبور؟",aa:"نزّل مجموعة حديثة. قد يخطئ TLE عمره 10 أيام في المدار المنخفض بعدة كيلومترات على امتداد المسار، وهذا يكفي لتفويت العبور."}],
"Three bodies: Lagrange points and halo orbits":[{q:"Why does a telescope at Sun-Earth L2 need small burns every few weeks?",a:"L2 is an unstable equilibrium: small errors grow exponentially, so the spacecraft needs periodic station-keeping to stay in its halo orbit.",qa:"لماذا يحتاج تلسكوب عند L2 للشمس والأرض إلى حروق صغيرة كل بضعة أسابيع؟",aa:"النقطة L2 توازن غير مستقر: الأخطاء الصغيرة تنمو أسيًّا، فتحتاج المركبة إلى حفاظ دوري على الموقع لتبقى في مدارها الهالي."}],
"Mini-project: a transfer budget for a real mission":[{q:"Which propulsion type needs more propellant for the same job, and which needs more time?",a:"Chemical needs far more propellant (about 74% of the launch mass in the example) but takes hours. Electric uses about 23% but takes months.",qa:"أي نوع دفع يحتاج وقودًا أكثر للمهمة نفسها، وأيهما يحتاج زمنًا أكثر؟",aa:"الكيميائي يحتاج وقودًا أكثر بكثير (نحو 74% من كتلة الإطلاق في المثال) لكنه يستغرق ساعات. والكهربائي يستخدم نحو 23% لكنه يستغرق أشهرًا."}]
});

/* Second practice question per lesson (2 per lesson, 20 in this lab). */
if(window.PRACTICE){const P2={"Two-body motion and conic orbits": {"q": "A satellite is in a circular orbit of radius 8000 km (μ = 398,600 km³/s²). Find its speed and period.", "a": "v = √(μ/r) = √(398600/8000) ≈ 7.06 km/s. T = 2π√(r³/μ) ≈ 7120 s ≈ 119 minutes.", "qa": "قمر في مدار دائري نصف قطره 8000 كم (μ = 398,600 كم³/ث²). أوجد سرعته وفترته.", "aa": "v = √(μ/r) = √(398600/8000) ≈ 7.06 كم/ث. و T = 2π√(r³/μ) ≈ 7120 ثانية ≈ 119 دقيقة."}, "Orbital elements and state vectors": {"q": "At one instant |r| = 7000 km and |v| = 7.5 km/s. Find the specific energy and semi-major axis.", "a": "ε = v²/2 − μ/r = 28.125 − 56.94 ≈ −28.8 km²/s². Negative means a bound orbit. a = −μ/(2ε) ≈ 6915 km.", "qa": "في لحظة ما |r| = 7000 كم و |v| = 7.5 كم/ث. أوجد الطاقة النوعية ونصف المحور الأكبر.", "aa": "ε = v²/2 − μ/r = 28.125 − 56.94 ≈ −28.8 كم²/ث². السالب يعني مدارًا مقيدًا. و a = −μ/(2ε) ≈ 6915 كم."}, "Kepler's equation: where is the satellite at time t": {"q": "An orbit has e = 0.5 and eccentric anomaly E = 60°. Find the mean anomaly M and true anomaly ν.", "a": "M = E − e·sinE = 1.047 − 0.5×0.866 ≈ 0.614 rad ≈ 35.2°. tan(ν/2) = √((1+e)/(1−e))·tan(E/2) = √3 × tan30° = 1, so ν = 90°. The satellite is angularly ahead of where uniform motion would put it.", "qa": "مدار انحرافه e = 0.5 وشذوذه اللامركزي E = 60°. أوجد الشذوذ المتوسط M والشذوذ الحقيقي ν.", "aa": "M = E − e·sinE = 1.047 − 0.5×0.866 ≈ 0.614 راديان ≈ 35.2°. و tan(ν/2) = √((1+e)/(1−e))·tan(E/2) = √3 × tan30° = 1، إذن ν = 90°. القمر متقدم زاويًا عما تعطيه الحركة المنتظمة."}, "Manoeuvres: Hohmann, bi-elliptic and plane changes": {"q": "Your target circular orbit has 20 times the radius of your start orbit. Can a bi-elliptic transfer beat Hohmann on Δv, and what do you pay?", "a": "Yes: once the radius ratio passes about 12, going far out and coming back can cost less Δv than Hohmann. You pay in time: the transfer takes far longer, and the spacecraft spends a long time far from Earth.", "qa": "مدارك الهدف الدائري نصف قطره 20 ضعف مدار البداية. هل يمكن للانتقال ثنائي الإهليلج أن يهزم هومان في Δv، وما الثمن؟", "aa": "نعم: عندما تتجاوز نسبة نصفي القطر نحو 12، قد يكلّف الابتعاد كثيرًا ثم العودة Δv أقل من هومان. والثمن هو الزمن: الانتقال أطول بكثير، وتبقى المركبة زمنًا طويلًا بعيدًا عن الأرض."}, "Perturbations: J2, drag and the orbits they make possible": {"q": "Drag slowly shrinks a satellite's orbit. Does it end up moving faster or slower, and why is that not a contradiction?", "a": "Faster. Drag removes total energy, so a shrinks and the period shortens; by vis-viva a smaller circular orbit has higher speed. The lost potential energy pays for the extra kinetic energy, and drag takes the difference.", "qa": "السحب يصغّر مدار قمر ببطء. هل ينتهي أسرع أم أبطأ، ولماذا ليس هذا تناقضًا؟", "aa": "أسرع. السحب ينقص الطاقة الكلية، فيصغر a وتقصر الفترة؛ وبمعادلة vis-viva المدار الدائري الأصغر سرعته أعلى. طاقة الوضع المفقودة تدفع ثمن الطاقة الحركية الزائدة، والسحب يأخذ الفرق."}, "Relative motion and rendezvous": {"q": "A chaser is 5 km behind its target on the same circular orbit. It burns forward, toward the target. What happens?", "a": "The burn raises its orbit, so its period gets longer and it drifts backward, away from the target. To catch up from behind you first drop to a lower, faster orbit, then raise back up at the right moment.", "qa": "مطارد خلف هدفه بـ 5 كم على المدار الدائري نفسه. حرق إلى الأمام نحو الهدف. ماذا يحدث؟", "aa": "الحرق يرفع مداره، فتطول فترته وينجرف إلى الخلف بعيدًا عن الهدف. لتلحق به من الخلف تنزل أولًا إلى مدار أخفض أسرع، ثم تصعد في اللحظة المناسبة."}, "Interplanetary paths with patched conics": {"q": "Estimate the Earth-to-Mars Hohmann transfer time (Mars at 1.52 AU).", "a": "Transfer semi-major axis a = (1 + 1.52)/2 = 1.26 AU. Full period = a^1.5 ≈ 1.41 years, so the one-way trip is half of that: about 0.71 years ≈ 258 days.", "qa": "قدّر زمن انتقال هومان من الأرض إلى المريخ (المريخ عند 1.52 وحدة فلكية).", "aa": "نصف محور مدار الانتقال a = (1 + 1.52)/2 = 1.26 وحدة فلكية. الفترة الكاملة = a^1.5 ≈ 1.41 سنة، فالرحلة في اتجاه واحد نصفها: نحو 0.71 سنة ≈ 258 يومًا."}, "Orbit determination: from measurements to elements": {"q": "Why must a TLE be propagated with SGP4 instead of plain Kepler motion?", "a": "TLE elements are mean elements fitted to the SGP4 model, which includes J2 and drag terms. Feeding them to a Kepler propagator ignores what the fit already absorbed, and the predicted position drifts off by kilometres.", "qa": "لماذا يجب نشر TLE بنموذج SGP4 لا بحركة كبلر البسيطة؟", "aa": "عناصر TLE عناصر متوسطة مُلاءمة لنموذج SGP4 الذي يشمل حدّي J2 والسحب. إدخالها في ناشر كبلر يتجاهل ما امتصته الملاءمة أصلًا، فينحرف الموضع المتوقع كيلومترات."}, "Three bodies: Lagrange points and halo orbits": {"q": "Which Lagrange points are stable, and what lives there in the Sun–Jupiter system?", "a": "L4 and L5, the triangular points, are stable when the mass ratio is small enough. Jupiter's Trojan asteroids cluster around its L4 and L5. L1, L2 and L3 are unstable and need station-keeping.", "qa": "أي نقاط لاغرانج مستقرة، وما الذي يعيش هناك في نظام الشمس والمشتري؟", "aa": "L4 و L5، النقطتان المثلثيتان، مستقرتان عندما تكون نسبة الكتل صغيرة بما يكفي. كويكبات طروادة الخاصة بالمشتري تتجمع حول L4 و L5 له. أما L1 و L2 و L3 فغير مستقرة وتحتاج حفظ موقع."}, "Mini-project: a transfer budget for a real mission": {"q": "A burn needs Δv = 2 km/s with Isp = 300 s (ve ≈ 2.94 km/s). What fraction of the starting mass is propellant?", "a": "Mass ratio = exp(Δv/ve) = exp(2/2.94) ≈ 1.97. Propellant fraction = 1 − 1/1.97 ≈ 49% of the mass you start the burn with.", "qa": "حرق يحتاج Δv = 2 كم/ث و Isp = 300 ثانية (ve ≈ 2.94 كم/ث). ما نسبة الوقود من كتلة البداية؟", "aa": "نسبة الكتل = exp(Δv/ve) = exp(2/2.94) ≈ 1.97. ونسبة الوقود = 1 − 1/1.97 ≈ 49% من الكتلة التي تبدأ بها الحرق."}};Object.keys(P2).forEach(k=>{if(window.PRACTICE[k])window.PRACTICE[k].push(P2[k])})}

/* ---------- Transfer planner lab ---------- */
const MU=398600.4418,RE=6378.137;
const S={alt1:300,logAlt2:4.554,k:6,run:null,t:0,timer:null};
const alt2=()=>Math.round(Math.pow(10,S.logAlt2));
function hoh(r1,r2){const a=(r1+r2)/2,v1=Math.sqrt(MU/r1),vp=Math.sqrt(MU*(2/r1-1/a)),va=Math.sqrt(MU*(2/r2-1/a)),v2=Math.sqrt(MU/r2);
  return{dv1:Math.abs(vp-v1),dv2:Math.abs(v2-va),t:Math.PI*Math.sqrt(a*a*a/MU)}}
function bie(r1,r2,rb){const a1=(r1+rb)/2,a2=(r2+rb)/2,v1=Math.sqrt(MU/r1),v2=Math.sqrt(MU/r2);
  const d1=Math.abs(Math.sqrt(MU*(2/r1-1/a1))-v1),d2=Math.abs(Math.sqrt(MU*(2/rb-1/a2))-Math.sqrt(MU*(2/rb-1/a1))),d3=Math.abs(Math.sqrt(MU*(2/r2-1/a2))-v2);
  return{dv:d1+d2+d3,t:Math.PI*(Math.sqrt(a1*a1*a1/MU)+Math.sqrt(a2*a2*a2/MU))}}
function calc(){
  const r1=RE+S.alt1,r2=RE+alt2(),rb=Math.max(r1,r2)*S.k;
  const lo=Math.min(r1,r2),hi=Math.max(r1,r2);
  const h=hoh(lo,hi),b=bie(lo,hi,rb);
  S.run={r1:lo,r2:hi,rb,h:{dv:h.dv1+h.dv2,dv1:h.dv1,dv2:h.dv2,t:h.t},b:{dv:b.dv,t:b.t}};
}
function fmtT(s){const h=s/3600;if(h<48)return h.toFixed(1)+" h";const d=h/24;return d<100?d.toFixed(1)+" "+(LANG==="ar"?"يوم":"d"):Math.round(d)+" "+(LANG==="ar"?"يوم":"d")}
function kepE(M,e){let E=e<0.8?M:Math.PI;for(let i=0;i<40;i++){const d=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));E-=d;if(Math.abs(d)<1e-12)break}return E}
function nuOf(M,e){const E=kepE(M,e);return 2*Math.atan2(Math.sqrt(1+e)*Math.sin(E/2),Math.sqrt(1-e)*Math.cos(E/2))}
function arcPoint(rpe,rap,f,phase){ /* f 0..1 along a half ellipse from perigee (phase 0) or from apogee (phase 1) */
  const a=(rpe+rap)/2,e=(rap-rpe)/(rap+rpe),p=a*(1-e*e);
  const M=Math.PI*(phase+f);const nu=nuOf(M,e);const r=p/(1+e*Math.cos(nu));return{r,nu}}
function drawLab(){
  const cv=document.getElementById("omCv");if(!cv||!S.run)return;
  const W=640,H=420,g=fitCanvas(cv,W,H),R=S.run;
  g.fillStyle="#050a1e";g.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){g.fillStyle="rgba(255,255,255,"+(0.2+((i*37)%10)/22)+")";g.fillRect((i*97)%W,(i*53)%H,1.3,1.3)}
  const ext=Math.max(R.r2*1.1,Math.min(R.rb,R.r2*3));
  const sc=Math.min(W,H)/2*0.92/ext,cx=W/2,cy=H/2;
  const X=r=>cx+r*sc,Y=r=>cy-r*sc;
  g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
  g.fillStyle="#2a6fd6";g.beginPath();g.arc(cx,cy,Math.max(3,RE*sc),0,7);g.fill();
  const circ=(r,col)=>{g.strokeStyle=col;g.lineWidth=1.1;g.setLineDash([4,5]);g.beginPath();g.arc(cx,cy,r*sc,0,7);g.stroke();g.setLineDash([])};
  circ(R.r1,"rgba(207,238,255,.5)");circ(R.r2,"rgba(207,238,255,.5)");
  const half=(rpe,rap,col,w,sign,off,from)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();
    for(let i=0;i<=120;i++){const P=arcPoint(rpe,rap,i/120,from);const x=P.r*Math.cos(P.nu*sign+off),y=P.r*Math.sin(P.nu*sign+off);i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y))}g.stroke()};
  /* Hohmann: perigee r1 at angle 0, drawn in the lower half */
  half(R.r1,R.r2,"#5cf2a0",2.4,-1,0,0);
  /* bi-elliptic: arc 1 r1 -> rb through the upper half */
  half(R.r1,R.rb,"#ffa94d",2,1,0,0);
  /* arc 2: apoapsis rb at angle pi, perigee r2 at angle 0 (2 pi) through the lower half */
  g.strokeStyle="#ffa94d";g.lineWidth=2;g.beginPath();
  for(let i=0;i<=120;i++){const P=arcPoint(R.r2,R.rb,i/120,1);const x=P.r*Math.cos(P.nu),y=P.r*Math.sin(P.nu);i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y))}g.stroke();
  /* burn points */
  const dot=(x,y,c)=>{g.fillStyle=c;g.beginPath();g.arc(X(x),Y(y),3.6,0,7);g.fill()};
  dot(R.r1,0,"#ffd479");dot(-R.r2,0,"#5cf2a0");dot(R.r2,0,"#ffd479");
  if(R.rb*sc<W){dot(-R.rb,0,"#ffa94d")}
  /* marker */
  if(S.t>0){
    const tot=Math.max(R.h.t,R.b.t),tt=S.t*tot;
    if(tt<=R.h.t){const f=tt/R.h.t,P=arcPoint(R.r1,R.r2,f,0);dot(P.r*Math.cos(-P.nu),P.r*Math.sin(-P.nu),"#ffffff")}
    else dot(R.r2,0,"#5cf2a0");
    const s1=Math.pow((R.r1+R.rb)/2,1.5),s2=Math.pow((R.r2+R.rb)/2,1.5),t1=R.b.t*s1/(s1+s2);
    if(tt<=t1){const P=arcPoint(R.r1,R.rb,tt/t1,0);dot(P.r*Math.cos(P.nu),P.r*Math.sin(P.nu),"#ffffff")}
    else if(tt<=R.b.t){const f=(tt-t1)/(R.b.t-t1),P=arcPoint(R.r2,R.rb,f,1);dot(P.r*Math.cos(P.nu),P.r*Math.sin(P.nu),"#ffffff")}
    else dot(R.r2,0,"#ffa94d");
  }
  g.restore();
  const rd=document.getElementById("omRead"),row=(a,b,col)=>`<div><i>${a}</i><b style="color:${col}">${b}</b></div>`;
  rd.innerHTML=row(t("omHoh")+" · "+t("omDv"),R.h.dv.toFixed(2)+" km/s","#5cf2a0")+row(t("omHoh")+" · "+t("omT"),fmtT(R.h.t),"#5cf2a0")+row(t("omBie")+" · "+t("omDv"),R.b.dv.toFixed(2)+" km/s","#ffa94d")+row(t("omBie")+" · "+t("omT"),fmtT(R.b.t),"#ffa94d");
  const v=document.getElementById("omVerdict"),d=R.h.dv-R.b.dv;
  if(Math.abs(d)<0.02)v.textContent=t("omSame");
  else if(d<0)v.textContent=t("omWinH")+" "+(-d).toFixed(2)+" km/s";
  else v.textContent=t("omWinB")+" "+d.toFixed(2)+" km/s "+t("omTimeCost")+" "+fmtT(R.b.t-R.h.t)+" "+t("omLonger");
}
function omStop(){if(S.timer){clearInterval(S.timer);S.timer=null}}
function omSetup(){calc();S.t=0;omStop();drawLab();const o=id=>document.getElementById(id);
  if(o("omS1Out"))o("omS1Out").textContent=S.alt1+" km";if(o("omS2Out"))o("omS2Out").textContent=alt2().toLocaleString("en")+" km";if(o("omKOut"))o("omKOut").textContent="×"+S.k.toFixed(1)}
function omPlay(){omStop();calc();S.t=0.001;const step=1/260;
  S.timer=setInterval(()=>{if(!document.getElementById("omCv")){omStop();return}S.t=Math.min(1,S.t+step);drawLab();if(S.t>=1)omStop()},33)}
function renderOm(){
  const root=document.getElementById("orbmechRoot");if(!root)return;
  omStop();
  root.innerHTML=`
  <section class="panel" id="omLab">
    <h2>${t("omLabTitle")}</h2><p class="hint">${t("omLabHint")}</p>
    <div class="presets"><button type="button" data-a="35786">${t("omPGeo")}</button><button type="button" data-a="20200">${t("omPMeo")}</button><button type="button" data-a="378022">${t("omPMoon")}</button></div>
    <div class="sliders">
      <label><span><b>${t("omStart")}</b> <output id="omS1Out"></output></span><input type="range" id="omS1" min="200" max="2000" step="10" value="${S.alt1}"></label>
      <label><span><b>${t("omTarget")}</b> <output id="omS2Out"></output></span><input type="range" id="omS2" min="2.7" max="5.6" step="0.01" value="${S.logAlt2}"></label>
      <label><span><b>${t("omApo")}</b> <output id="omKOut"></output></span><input type="range" id="omK" min="1.5" max="40" step="0.5" value="${S.k}"></label>
    </div>
    <canvas id="omCv" style="width:100%;max-width:640px;aspect-ratio:32/21;display:block;margin:8px auto;border-radius:12px" role="img" aria-label="${t("omLabTitle")}"></canvas>
    <div class="gn-legend"><span class="gn-lg" style="--c:#5cf2a0">${t("omHoh")}</span><span class="gn-lg" style="--c:#ffa94d">${t("omBie")}</span><span class="gn-lg" style="--c:#cfeeff">${LANG==="ar"?"المداران":"Start and target orbits"}</span></div>
    <div class="mp-verdict" id="omVerdict" aria-live="polite"></div>
    <div class="readouts" id="omRead"></div>
    <div style="display:flex;gap:8px;justify-content:center;margin:8px 0"><button type="button" class="primary" id="omGo">${t("omFly")}</button><button type="button" id="omReset">${t("omReset")}</button></div>
    <p class="note">${t("omNote")}</p>
  </section>
  <section class="panel"><h2>${t("omLessonsTitle")}</h2><p class="note adv-vid-note">${t("omVidNote")}</p><div class="lessons" id="omLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-orbmech"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="orbmech"></div></section>`;
  mountAcc(document.getElementById("omLessons"),OML,-1);
  const s1=document.getElementById("omS1"),s2=document.getElementById("omS2"),sk=document.getElementById("omK");
  s1.addEventListener("input",()=>{S.alt1=+s1.value;omSetup()});
  s2.addEventListener("input",()=>{S.logAlt2=+s2.value;omSetup()});
  sk.addEventListener("input",()=>{S.k=+sk.value;omSetup()});
  root.querySelectorAll(".presets button").forEach(b=>b.addEventListener("click",()=>{const a=+b.dataset.a;S.logAlt2=Math.log10(a);s2.value=S.logAlt2;omSetup()}));
  document.getElementById("omGo").addEventListener("click",omPlay);
  document.getElementById("omReset").addEventListener("click",()=>{S.alt1=300;S.logAlt2=4.554;S.k=6;s1.value=300;s2.value=4.554;sk.value=6;omSetup()});
  omSetup();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderOm);
renderOm();
})();
