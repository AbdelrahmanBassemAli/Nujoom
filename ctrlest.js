/* Control & Estimation (adult advanced track, id "ctrlest"): 10 lessons, the Tune it lab (PID on a spacecraft axis), quiz, practice, sources. Adults only. */
(function(){
"use strict";
Object.assign(STR.en,{areaCtrlest:"Control & Estimation",areaDescCtrlest:"Advanced: feedback, PID, margins, LQR, digital control, Kalman filters and attitude estimation",
ceLabTitle:"Try it: Tune the pointing loop",ceLabHint:"A spacecraft axis must turn 1 radian and hold there. Change the three PID gains and watch overshoot, settling and the torque the actuator needs. Halfway through, a steady disturbance torque pushes on the craft: the integral term is what removes that error. Turn on the actuator limit and the integral windup shows up, then switch on anti-windup.",
ceKp:"Kp (proportional)",ceKi:"Ki (integral)",ceKd:"Kd (derivative)",ceLim:"Actuator limit ±1.2 N·m",ceNoise:"Sensor noise",ceAw:"Anti-windup",ceRun:"Run",ceReset:"Reset",
cePSoft:"Too soft",cePGood:"Balanced",cePWild:"Too aggressive",cePWind:"Windup demo",
ceAngle:"Angle",ceSet:"Target",ceTorque:"Torque",
ceOver:"Overshoot",ceSettle:"Settling (2%)",ceSteady:"Error before the push",ceDist:"Worst error after the push",ceRecov:"Error at the end",ceUnstable:"Unstable: the angle runs away. Lower Kp or add Kd.",ceNever:"never",
ceNote:"The plant is a rigid body, J = 2 kg·m², with light friction, so without control it never settles. The derivative acts on the measurement through a small filter, as real loops do, and the loop runs at 100 Hz. A real spacecraft adds flexible modes, wheel friction and delays, which this model leaves out.",
ceLessonsTitle:"Lessons",ceVidNote:"Advanced text lessons — videos in production",subLabCtrlest:"Lab"});
Object.assign(STR.ar,{areaCtrlest:"التحكم والتقدير",areaDescCtrlest:"متقدم: التغذية الراجعة و PID وهوامش الاستقرار و LQR والتحكم الرقمي ومرشحات كالمان وتقدير الاتجاه",
ceLabTitle:"جرّب: اضبط حلقة التوجيه",ceLabHint:"على محور مركبة فضائية أن يدور راديانًا واحدًا ويثبت عنده. غيّر معاملات PID الثلاثة وراقب التجاوز والاستقرار والعزم الذي يحتاجه المشغّل. في منتصف الزمن تدفع عزم اضطراب ثابت المركبة: والحد التكاملي هو ما يزيل ذلك الخطأ. شغّل حد المشغّل ثم راقب تراكم التكامل (windup)، ثم فعّل مانع التراكم.",
ceKp:"Kp (تناسبي)",ceKi:"Ki (تكاملي)",ceKd:"Kd (تفاضلي)",ceLim:"حد المشغّل ±1.2 نيوتن·متر",ceNoise:"ضوضاء الحساس",ceAw:"مانع التراكم",ceRun:"شغّل",ceReset:"إعادة",
cePSoft:"ناعم جدًا",cePGood:"متوازن",cePWild:"عنيف جدًا",cePWind:"عرض التراكم",
ceAngle:"الزاوية",ceSet:"الهدف",ceTorque:"العزم",
ceOver:"التجاوز",ceSettle:"الاستقرار (2%)",ceSteady:"الخطأ قبل الدفعة",ceDist:"أسوأ خطأ بعد الدفعة",ceRecov:"الخطأ في النهاية",ceUnstable:"غير مستقر: الزاوية تهرب. خفّض Kp أو أضف Kd.",ceNever:"لا يستقر",
ceNote:"النموذج جسم صلب J = 2 كجم·م² مع احتكاك خفيف، فبلا تحكم لا يستقر أبدًا. والتفاضل يعمل على القياس عبر مرشح صغير كما في الحلقات الحقيقية، وتعمل الحلقة بمعدل 100 هرتز. والمركبة الحقيقية تضيف أنماطًا مرنة واحتكاك عجلات وتأخيرات يتركها هذا النموذج.",
ceLessonsTitle:"الدروس",ceVidNote:"دروس نصية متقدمة — فيديوهات قيد الإنتاج",subLabCtrlest:"المعمل"});

const CEL=[
{lv:"b",en:{title:"Feedback, models and the double integrator",tag:"measure, compare, correct",body:"Open-loop control sends a command and hopes. Feedback measures the result, compares it with the target and corrects the difference, the error. It is what lets a satellite point to a fraction of a degree although its torques, inertia and disturbances are only roughly known. A loop has four parts: the plant (the thing you control), the sensor, the controller and the actuator. To design one you need a model. The simplest useful one for a spacecraft axis is Newton's law for rotation, J·θ̈ = τ, where J is the moment of inertia and τ the torque. Its transfer function from torque to angle is 1/(J s²), a double integrator: two integrations from torque to angle. In state-space form, with x = [θ, ω], ẋ = Ax + Bu, y = Cx. A double integrator has no friction to settle it. A constant torque makes the rate grow forever and the angle grow without bound, as the code shows. That is why pointing needs feedback with damping, which the next lessons build. Keep one distinction: a model is a tool, not the truth, and a good controller works even when the model is 20% wrong.",cap:"Feedback trades a perfect model for a good measurement.",},
 ar:{title:"التغذية الراجعة والنماذج والمكامل المزدوج",tag:"قِس وقارن وصحّح",body:"التحكم المفتوح يرسل أمرًا ويأمل. أما التغذية الراجعة فتقيس النتيجة وتقارنها بالهدف وتصحح الفرق، أي الخطأ. بها يستطيع القمر الصناعي أن يوجّه نفسه بدقة كسور الدرجة رغم أن عزومه وقصوره واضطراباته معروفة بشكل تقريبي فقط. وللحلقة أربعة أجزاء: المنظومة (ما تتحكم فيه) والحساس والمتحكم والمشغّل. ولتصميم حلقة تحتاج إلى نموذج. وأبسط نموذج مفيد لمحور مركبة هو قانون نيوتن للدوران J·θ̈ = τ حيث J عزم القصور وτ العزم. ودالة تحويله من العزم إلى الزاوية 1/(J s²)، أي مكامل مزدوج: تكاملان من العزم إلى الزاوية. وفي صيغة فضاء الحالة، مع x = [θ, ω]: ẋ = Ax + Bu وy = Cx. ليس في المكامل المزدوج احتكاك يهدّئه. العزم الثابت يجعل السرعة الزاوية تنمو بلا حد والزاوية تنمو بلا حد، كما يبيّن الكود. ولذلك يحتاج التوجيه إلى تغذية راجعة مع تخميد، وهذا ما تبنيه الدروس التالية. وتذكّر فرقًا واحدًا: النموذج أداة وليس الحقيقة، والمتحكم الجيد يعمل حتى لو أخطأ النموذج بنسبة 20%.",cap:"التغذية الراجعة تستبدل بالنموذج المثالي قياسًا جيدًا."},
 code:`# One axis of a satellite: J * theta_ddot = torque. Open loop, constant 0.01 N*m torque.
J = 2.0            # kg*m^2
dt = 0.1
theta, omega = 0.0, 0.0
for k in range(600):          # 60 s
    torque = 0.01
    omega += torque / J * dt
    theta += omega * dt
print("after 60 s: rate =", round(omega, 3), "rad/s, angle =", round(theta, 1), "rad")
print("without feedback the angle keeps growing: a double integrator never settles")
# expected:
# after 60 s: rate = 0.3 rad/s, angle = 9.0 rad
# without feedback the angle keeps growing: a double integrator never settles
`},
{lv:"i",en:{title:"Poles, stability and the second-order step response",tag:"where the roots sit decides everything",body:"A linear system's behaviour is set by its poles, the roots of the characteristic equation. A pole at s = σ + jω contributes a term e^(σt)(cos ωt + …). If every pole has a negative real part the system is stable: disturbances die out. One pole with positive real part and it grows exponentially. Poles on the imaginary axis oscillate forever. Many loops behave like a second-order system, s² + 2ζωₙ s + ωₙ², with natural frequency ωₙ and damping ratio ζ. The poles are −ζωₙ ± jωₙ√(1 − ζ²). For a unit step: overshoot = exp(−πζ/√(1 − ζ²)), settling time to 2% is about 4/(ζωₙ), and rise time is about 1.8/ωₙ when ζ is moderate. So ζ = 0.5 gives 16% overshoot, and ζ ≈ 0.7 gives about 4% and is a good default, fast without much ringing. Moving poles left makes the response faster, moving them away from the real axis makes it ring. Real designs trade this against noise and actuator limits, because a faster loop needs more torque and amplifies sensor noise more. These formulas are exact for a pure second-order system and rough guides when the loop has extra zeros or poles.",cap:"Poles to the left are fast, poles near the real axis are calm.",},
 ar:{title:"الأقطاب والاستقرار واستجابة الخطوة من الرتبة الثانية",tag:"موضع الجذور يحدد كل شيء",body:"سلوك المنظومة الخطية تحدده أقطابها، أي جذور المعادلة المميِّزة. القطب عند s = σ + jω يسهم بحد e^(σt)(cos ωt + …). فإذا كان الجزء الحقيقي سالبًا لكل الأقطاب فالمنظومة مستقرة: تموت الاضطرابات. وقطب واحد بجزء حقيقي موجب ينمو أسيًّا. والأقطاب على المحور التخيلي تتذبذب إلى الأبد. وتتصرف كثير من الحلقات كمنظومة من الرتبة الثانية s² + 2ζωₙ s + ωₙ² بتردد طبيعي ωₙ ونسبة تخميد ζ. وأقطابها −ζωₙ ± jωₙ√(1 − ζ²). وللخطوة الوحدوية: التجاوز = exp(−πζ/√(1 − ζ²))، وزمن الاستقرار إلى 2% نحو 4/(ζωₙ)، وزمن الصعود نحو 1.8/ωₙ عند ζ معتدلة. فتعطي ζ = 0.5 تجاوزًا 16%، وتعطي ζ ≈ 0.7 نحو 4% وهي قيمة افتراضية جيدة: سريعة بلا رنين كبير. وتحريك الأقطاب يسارًا يجعل الاستجابة أسرع، وإبعادها عن المحور الحقيقي يجعلها ترنّ. وفي التصميم الحقيقي توازن ذلك مع الضوضاء وحدود المشغّل، فالحلقة الأسرع تحتاج عزمًا أكبر وتضخّم ضوضاء الحساس أكثر. وهذه الصيغ دقيقة لمنظومة من الرتبة الثانية الخالصة وإرشاد تقريبي حين تحتوي الحلقة أصفارًا أو أقطابًا إضافية.",cap:"الأقطاب اليسرى سريعة، والقريبة من المحور الحقيقي هادئة."},
 code:`import math
def second_order(zeta, wn):
    overshoot = math.exp(-math.pi * zeta / math.sqrt(1 - zeta**2)) * 100
    settle = 4 / (zeta * wn)           # 2% criterion
    rise = (1 + 1.1 * zeta + 1.4 * zeta**2) / wn   # common approximation
    return overshoot, settle, rise
for z in (0.3, 0.5, 0.707, 1.0):
    if z < 1:
        o, s, r = second_order(z, 2.0)
        print(f"zeta={z}: overshoot {o:.1f}%  settling {s:.1f} s  rise {r:.2f} s")
    else:
        print("zeta=1.0: no overshoot (critically damped)")
# poles of s^2 + 2 zeta wn s + wn^2
z, wn = 0.5, 2.0
re, im = -z * wn, wn * math.sqrt(1 - z * z)
print("poles:", round(re, 2), "+/-", round(im, 3), "j")
# expected:
# zeta=0.3: overshoot 37.2%  settling 6.7 s  rise 0.73 s
# zeta=0.5: overshoot 16.3%  settling 4.0 s  rise 0.95 s
# zeta=0.707: overshoot 4.3%  settling 2.8 s  rise 1.24 s
# zeta=1.0: no overshoot (critically damped)
# poles: -1.0 +/- 1.732 j
`},
{lv:"i",en:{title:"PID control, tuning and windup",tag:"the loop that runs most of the world",body:"A PID controller computes u = Kp·e + Ki·∫e dt + Kd·de/dt. P pushes in proportion to the error: fast, but leaves a steady error against a constant disturbance. I accumulates the error, so it keeps pushing until the error is exactly zero, at the price of slower, more oscillatory behaviour. D reacts to the rate of change, adding damping, but amplifies noise, so it is applied to the measurement through a filter. On a double integrator such as a spacecraft axis, P alone gives an endless oscillation, because nothing damps it. A PD controller adds the damping. Adding I removes the error from a steady disturbance torque, such as gravity gradient or solar pressure. A classic way to start is Ziegler-Nichols: raise Kp until the loop oscillates steadily at gain Ku and period Tu, then set Kp = 0.6 Ku, Ti = Tu/2, Td = Tu/8. It gives a lively response that you then soften by hand. The big practical trap is integral windup. When the actuator saturates, the error stays large, the integrator keeps summing, and when the target is reached it is full and drives a big overshoot. Fix it by clamping or pausing the integrator while saturated (anti-windup). The code shows a speed loop where the unclamped version overshoots by about 6% only because of windup.",cap:"I removes steady error, D buys damping, and saturation breaks I unless you guard it.",},
 ar:{title:"تحكم PID والضبط وتراكم التكامل",tag:"الحلقة التي تدير معظم العالم",body:"يحسب متحكم PID الأمر u = Kp·e + Ki·∫e dt + Kd·de/dt. الجزء P يدفع بما يتناسب مع الخطأ: سريع لكنه يترك خطأً دائمًا أمام اضطراب ثابت. والجزء I يجمع الخطأ فيظل يدفع حتى يصير الخطأ صفرًا تمامًا، بثمن سلوك أبطأ وأكثر تذبذبًا. والجزء D يتفاعل مع معدل التغير فيضيف تخميدًا، لكنه يضخّم الضوضاء، ولذلك يُطبَّق على القياس عبر مرشح. وفي المكامل المزدوج كمحور مركبة فضائية يعطي P وحده تذبذبًا لا ينتهي لأن شيئًا لا يخمّده. ويضيف PD التخميد. وإضافة I تزيل الخطأ الناتج عن عزم اضطراب ثابت كتدرج الجاذبية أو ضغط الشمس. وطريقة كلاسيكية للبدء هي زيغلر-نيكولز: ارفع Kp حتى تتذبذب الحلقة بثبات عند الكسب Ku والدور Tu ، ثم اضبط Kp = 0.6 Ku و Ti = Tu/2 و Td = Tu/8. فتحصل على استجابة حيوية تلطّفها يدويًا. والفخ العملي الكبير هو تراكم التكامل. فحين يتشبع المشغّل يبقى الخطأ كبيرًا والمكامل يواصل الجمع، وعند بلوغ الهدف يكون ممتلئًا فيسبب تجاوزًا كبيرًا. وعلاجه بتثبيت المكامل أو إيقافه أثناء التشبع (مانع التراكم). ويبيّن الكود حلقة سرعة يتجاوز فيها الإصدار غير المقيّد بنحو 6% بسبب التراكم وحده.",cap:"I يزيل الخطأ الدائم، وD يشتري التخميد، والتشبع يكسر I ما لم تحرسه."},
 code:`# Speed control of a reaction wheel: plant  tau * dy/dt = -y + u + d,  PI controller with anti-windup
tau, dt = 1.0, 0.01
def run(kp, ki, antiwindup, limit=1.0):
    y = integ = 0.0
    out = []
    for k in range(int(20 / dt)):
        t = k * dt
        r = 1.0
        d = -0.3 if t > 10 else 0.0           # load disturbance at t = 10 s
        e = r - y
        u_raw = kp * e + ki * integ
        u = max(-limit, min(limit, u_raw))    # actuator saturation
        if not antiwindup or u == u_raw:      # clamp the integrator while saturated
            integ += e * dt
        y += dt * (-y + u + d) / tau
        out.append(y)
    peak = max(out[:1000])
    return peak, out[999], out[-1]
for aw in (False, True):
    peak, y10, y20 = run(kp=4.0, ki=3.0, antiwindup=aw, limit=1.5)
    print("anti-windup" if aw else "no anti-windup", "| peak before 10 s:", round(peak, 3), "| y(10 s):", round(y10, 3), "| y(20 s):", round(y20, 3))
# expected:
# no anti-windup | peak before 10 s: 1.059 | y(10 s): 1.0 | y(20 s): 1.0
# anti-windup | peak before 10 s: 1.0 | y(10 s): 1.0 | y(20 s): 1.0
`},
{lv:"a",en:{title:"Frequency response and stability margins",tag:"how close to the edge are you",body:"The frequency view asks how a loop treats sine waves of different frequencies. For the open loop L(s) = C(s)G(s), the closed loop is stable when L(jω) does not wrap around the point −1 (the Nyquist criterion). In practice we read two numbers off the Bode plot of L. The gain crossover frequency ω_c is where |L| = 1. The phase margin is 180° plus the phase of L at ω_c: how much extra lag the loop can take before it becomes unstable. The gain margin is how much the gain could rise before it does. A phase margin of 45° to 60° is a common target. Below 30° the response rings, and the loop is easy to destabilise with a small delay. Take L = K/(s(s + 1)). Raising K pushes the crossover higher where the phase is worse: K = 0.5 gives 65° of margin, K = 2 gives 39°, K = 10 only 18°, so a bigger gain means a more nervous loop. The phase margin also predicts damping, roughly ζ ≈ PM/100 for PM below about 60°. Frequency methods also show why delay matters: a delay T subtracts ω·T radians of phase, so the crossover frequency must stay well below 1/T.",cap:"Gain buys speed, phase margin pays for it.",},
 ar:{title:"الاستجابة الترددية وهوامش الاستقرار",tag:"كم أنت قريب من الحافة",body:"ينظر المنظور الترددي إلى كيفية معاملة الحلقة للموجات الجيبية بترددات مختلفة. بالنسبة للحلقة المفتوحة L(s) = C(s)G(s) تكون الحلقة المغلقة مستقرة إذا لم يلتف L(jω) حول النقطة −1 (معيار نايكويست). وعمليًا نقرأ رقمين من مخطط بود لـL. تردد تقاطع الكسب ω_c هو حيث |L| = 1. وهامش الطور هو 180° زائد طور L عند ω_c: أي مقدار التأخر الإضافي الذي تتحمله الحلقة قبل أن تصير غير مستقرة. وهامش الكسب هو مقدار ما يمكن أن يرتفع به الكسب قبل أن يحدث ذلك. وهامش طور بين 45° و60° هدف شائع. وتحت 30° ترنّ الاستجابة وتسهل زعزعة الحلقة بتأخير صغير. خذ L = K/(s(s + 1)). رفع K يدفع التقاطع إلى تردد أعلى حيث الطور أسوأ: K = 0.5 يعطي هامش 65°، وK = 2 يعطي 39°، وK = 10 يعطي 18° فقط، فالكسب الأكبر يعني حلقة أكثر توترًا. ويتنبأ هامش الطور أيضًا بالتخميد تقريبًا ζ ≈ PM/100 لهوامش أقل من نحو 60°. وتبيّن الطرق الترددية لماذا يهم التأخير: التأخير T يطرح ω·T راديان من الطور، فيجب أن يبقى تردد التقاطع أقل بكثير من 1/T.",cap:"الكسب يشتري السرعة، وهامش الطور يدفع الثمن."},
 code:`import math
def L(w, K):                    # open loop K / (s (s + 1))
    s = 1j * w
    return K / (s * (s + 1))
def margins(K):
    lo, hi = 1e-3, 100.0
    for _ in range(100):        # find gain crossover |L| = 1
        mid = (lo + hi) / 2
        if abs(L(mid, K)) > 1: lo = mid
        else: hi = mid
    wc = lo
    pm = 180 + math.degrees(math.atan2(L(wc, K).imag, L(wc, K).real))
    return wc, pm
for K in (0.5, 2, 10, 50):
    wc, pm = margins(K)
    print(f"K={K:>4}: crossover {wc:.2f} rad/s, phase margin {pm:.1f} deg")
# expected:
# K= 0.5: crossover 0.46 rad/s, phase margin 65.5 deg
# K=   2: crossover 1.25 rad/s, phase margin 38.7 deg
# K=  10: crossover 3.08 rad/s, phase margin 18.0 deg
# K=  50: crossover 7.04 rad/s, phase margin 8.1 deg
`},
{lv:"a",en:{title:"State feedback, pole placement and LQR",tag:"use every state, choose the cost",body:"PID sees only the error. When you can estimate the whole state x, state feedback u = −Kx uses all of it. If the pair (A, B) is controllable, which you check by testing that the matrix [B, AB, A²B, …] has full rank, you can place the closed-loop poles anywhere by choosing K. For the double integrator J θ̈ = τ with u = −kp θ − kd ω, the closed loop is J s² + kd s + kp. So ωₙ = √(kp/J) and ζ = kd/(2√(J kp)): pole placement is design by choosing ωₙ and ζ. Where do you put the poles? The linear-quadratic regulator (LQR) answers with a cost: minimise ∫(xᵀQx + uᵀRu) dt. Q says how much you mind state errors and R how much you mind effort. The optimal K = R⁻¹BᵀP, where P solves the algebraic Riccati equation. For a unit double integrator with Q = diag(1, 0) and R = 1, the answer is K = [1, √2] = [1, 1.414], which gives ωₙ = 1 and ζ = 0.707 with no hand tuning. Making R smaller buys speed with more torque. LQR comes with good stability margins on paper (at least 60° and infinite gain margin in the ideal case), but only when the model is right and the whole state is measured. That is why a state estimator, covered next, usually sits beside it.",cap:"LQR turns what you care about into gains.",},
 ar:{title:"التغذية الراجعة للحالة ووضع الأقطاب و LQR",tag:"استخدم كل الحالات واختر دالة الكلفة",body:"يرى PID الخطأ فقط. وحين تستطيع تقدير الحالة x كلها، فإن التغذية الراجعة للحالة u = −Kx تستخدمها كلها. إذا كان الزوج (A, B) قابلًا للتحكم، وتتحقق من ذلك باختبار أن للمصفوفة [B, AB, A²B, …] رتبة كاملة، فيمكنك وضع أقطاب الحلقة المغلقة في أي مكان باختيار K. وللمكامل المزدوج J θ̈ = τ مع u = −kp θ − kd ω تكون الحلقة المغلقة J s² + kd s + kp. فتكون ωₙ = √(kp/J) وζ = kd/(2√(J kp)): وضع الأقطاب تصميم باختيار ωₙ وζ. وأين تضع الأقطاب؟ يجيب المنظِّم الخطي التربيعي (LQR) بدالة كلفة: قلّل ∫(xᵀQx + uᵀRu) dt. يقول Q كم يزعجك خطأ الحالة، ويقول R كم يزعجك الجهد. والـK الأمثل = R⁻¹BᵀP حيث P حل معادلة ريكاتي الجبرية. وللمكامل المزدوج الوحدوي مع Q = diag(1, 0) وR = 1 يكون الجواب K = [1, √2] = [1, 1.414] فيعطي ωₙ = 1 وζ = 0.707 دون ضبط يدوي. وتصغير R يشتري السرعة بعزم أكبر. ويأتي LQR بهوامش استقرار جيدة نظريًا (60° على الأقل وهامش كسب لا نهائي في الحالة المثالية)، لكن فقط حين يكون النموذج صحيحًا وتُقاس الحالة كلها. ولهذا يرافقه عادة مقدِّر حالة، وهو موضوع ما يلي.",cap:"LQR يحوّل ما يهمك إلى كسوب."},
 code:`import math
# Double integrator x'' = u. LQR with Q = diag(1, 0), R = 1, by integrating the Riccati equation.
Q = [[1, 0], [0, 0]]; R = 1.0
P = [[0, 0], [0, 0]]
dt = 1e-3
for _ in range(40000):                  # integrate until P stops changing
    PB = [P[0][1], P[1][1]]             # P * B with B = [0, 1]
    ATP = [[0, 0], [P[0][0], P[0][1]]]  # A'P with A = [[0, 1], [0, 0]]
    PA = [[0, P[0][0]], [0, P[1][0]]]   # PA
    dP = [[ATP[i][j] + PA[i][j] - PB[i] * PB[j] / R + Q[i][j] for j in range(2)] for i in range(2)]
    P = [[P[i][j] + dt * dP[i][j] for j in range(2)] for i in range(2)]
K = [PB[0] / R, PB[1] / R]
print("LQR gain K =", [round(K[0], 3), round(K[1], 3)])
wn = math.sqrt(K[0]); zeta = K[1] / (2 * wn)
print("closed loop: wn =", round(wn, 3), "rad/s, zeta =", round(zeta, 3))
# expected:
# LQR gain K = [1.0, 1.414]
# closed loop: wn = 1.0 rad/s, zeta = 0.707
`},
{lv:"a",en:{title:"Digital control: sampling, delay and discretisation",tag:"the computer only looks now and then",body:"Flight software does not run continuously. It samples the sensors every T seconds, computes, and holds the command constant until the next sample (a zero-order hold). Two effects follow. First, the hold plus computation delay add about T/2 to T seconds of extra lag, which costs phase: ω_c·T/2 radians at crossover. Second, sampling can alias fast signals down into the loop's band, so sensors need analogue anti-alias filters. A useful rule is to sample 10 to 20 times faster than the closed-loop bandwidth. To design in discrete time, convert the model exactly. For the double integrator with piecewise-constant torque, x[k+1] = Φ x[k] + Γ u[k], with Φ = [[1, T], [0, 1]] and Γ = [T²/(2J), T/J]. The code runs a PD loop with ωₙ = 2 rad/s and damping about 0.7. It settles for sample times from 10 ms to 0.5 s, then goes unstable between 0.5 s and 0.8 s, because the lag from T eats the whole phase margin. Also remember quantisation: a 16-bit sensor and a fixed-point controller add small nonlinearities that show up as limit cycles around zero. Implement integrators with clamping and use the same time step in the controller and in your simulation.",cap:"Sample fast enough, or the delay will quietly spend your margin.",},
 ar:{title:"التحكم الرقمي: أخذ العينات والتأخير والتقطيع",tag:"الحاسوب ينظر من حين لآخر فقط",body:"لا تعمل برمجيات الطيران باستمرار. هي تأخذ عينات من الحساسات كل T ثانية، وتحسب، وتبقي الأمر ثابتًا حتى العينة التالية (ممسك من الرتبة صفر). وينتج عن ذلك أثران. الأول أن الإمساك مع تأخير الحساب يضيفان تأخرًا من T/2 إلى T ثانية، وهذا يكلّف طورًا مقداره ω_c·T/2 راديان عند التقاطع. والثاني أن أخذ العينات قد يطوي الإشارات السريعة إلى نطاق الحلقة (aliasing)، ولذلك تحتاج الحساسات إلى مرشحات تماثلية مانعة للطي. وقاعدة مفيدة أن تأخذ عينات بمعدل أسرع بـ10 إلى 20 مرة من عرض نطاق الحلقة المغلقة. وللتصميم في الزمن المتقطع حوّل النموذج بدقة. للمكامل المزدوج بعزم ثابت على قطع: x[k+1] = Φ x[k] + Γ u[k] مع Φ = [[1, T], [0, 1]] وΓ = [T²/(2J), T/J]. يشغّل الكود حلقة PD بـωₙ = 2 راد/ث وتخميد نحو 0.7. فتستقر لأزمنة أخذ عينات من 10 مللي ثانية إلى 0.5 ثانية، ثم تصير غير مستقرة بين 0.5 و0.8 ثانية لأن تأخر T يلتهم هامش الطور كله. وتذكّر التكميم أيضًا: حساس 16 بت ومتحكم بفاصلة ثابتة يضيفان لاخطية صغيرة تظهر كدورات حدية حول الصفر. ونفّذ المكاملات بالتثبيت واستعمل خطوة الزمن نفسها في المتحكم وفي محاكاتك.",cap:"خذ العينات بسرعة كافية، وإلا أنفق التأخير هامشك بصمت."},
 code:`# PD control of a double integrator, discretised with sample time T (zero-order hold).
def simulate(T, kp=4.0, kd=2.8, steps=None):
    steps = steps or int(20 / T)
    x, v = 1.0, 0.0                      # start 1 rad off target
    for _ in range(steps):
        u = -kp * x - kd * v
        x, v = x + v * T + 0.5 * u * T * T, v + u * T     # exact for constant u over T
    return abs(x)
for T in (0.01, 0.1, 0.5, 0.8, 1.0):
    print(f"sample time {T:>4} s -> |error| after 20 s = {simulate(T):.2e}")
# expected:
# sample time 0.01 s -> |error| after 20 s = 7.67e-13
# sample time  0.1 s -> |error| after 20 s = 2.99e-14
# sample time  0.5 s -> |error| after 20 s = 9.00e-21
# sample time  0.8 s -> |error| after 20 s = 3.89e+03
# sample time  1.0 s -> |error| after 20 s = 1.80e+08
`},
{lv:"i",en:{title:"Estimation: noise, averaging and the complementary filter",tag:"every sensor is wrong in its own way",body:"A controller is only as good as the state it is fed. Sensors disagree about how they are wrong. A gyroscope measures rate with low noise but has a bias, so integrating it gives an angle that drifts. An accelerometer or star tracker gives the angle directly, with no drift but with noise. Averaging N independent noisy readings cuts the random error by √N, but averaging cannot remove a bias. The complementary filter combines the two sensors by frequency: trust the gyro for fast changes and the angle sensor for slow ones. In its simplest form, angle ← α(angle + gyro·dt) + (1 − α)·measured, with α near 0.98. The gyro supplies the high-frequency part, the measurement slowly pulls the drift out. The code simulates a 3000-step run with a gyro bias of 0.05 rad/s and angle noise of 0.15 rad. The gyro alone ends up about 0.86 rad rms off, the angle sensor alone 0.15 rad, and the blend 0.035 rad, better than either. The complementary filter is cheap and robust, runs on any microcontroller, and is a good first design. Its weakness is that the weight α is fixed. The Kalman filter in the next lesson chooses the weight from the noise levels, and changes it in time.",cap:"Fuse a smooth-but-drifting sensor with a noisy-but-honest one.",},
 ar:{title:"التقدير: الضوضاء والمتوسط والمرشح المتتام",tag:"كل حساس يخطئ بطريقته",body:"المتحكم بجودة الحالة التي يتلقاها. والحساسات تختلف في طريقة خطئها. الجيروسكوب يقيس معدل الدوران بضوضاء قليلة لكن فيه انحياز، فتكامله يعطي زاوية تنجرف. ومقياس التسارع أو متتبع النجوم يعطي الزاوية مباشرة، بلا انجراف لكن بضوضاء. ومتوسط N قراءة مستقلة مشوشة يقلّل الخطأ العشوائي بمقدار √N، لكن المتوسط لا يزيل الانحياز. ويجمع المرشح المتتام بين الحساسين حسب التردد: ثق بالجيروسكوب للتغيرات السريعة وبحساس الزاوية للتغيرات البطيئة. وفي أبسط صوره: الزاوية ← α(الزاوية + جيرو·dt) + (1 − α)·المقاسة، مع α قرب 0.98. يقدّم الجيروسكوب الجزء عالي التردد، ويسحب القياس الانجراف ببطء. ويحاكي الكود تشغيلًا من 3000 خطوة بانحياز جيروسكوب 0.05 راد/ث وضوضاء زاوية 0.15 راد. فينتهي الجيروسكوب وحده بخطأ جذري تربيعي نحو 0.86 راد، وحساس الزاوية وحده 0.15 راد، والمزيج 0.035 راد، أفضل من كل منهما. والمرشح المتتام رخيص ومتين ويعمل على أي متحكم دقيق وهو تصميم أول جيد. وضعفه أن الوزن α ثابت. أما مرشح كالمان في الدرس التالي فيختار الوزن من مستويات الضوضاء ويغيّره مع الزمن.",cap:"ادمج حساسًا ناعمًا منجرفًا مع حساس مشوشًا لكنه صادق."},
 code:`import random
random.seed(3)
dt, alpha = 0.01, 0.98
true_angle = 0.0
bias = 0.05                              # rad/s gyro bias
angle_gyro = angle_cf = 0.0
err_g = err_a = err_c = 0.0
N = 3000
for k in range(N):
    true_rate = 0.2 if (k // 500) % 2 == 0 else -0.2
    true_angle += true_rate * dt
    gyro = true_rate + bias + random.gauss(0, 0.01)
    acc_angle = true_angle + random.gauss(0, 0.15)       # noisy but unbiased
    angle_gyro += gyro * dt                                # integrates the bias
    angle_cf = alpha * (angle_cf + gyro * dt) + (1 - alpha) * acc_angle
    err_g += (angle_gyro - true_angle) ** 2
    err_a += (acc_angle - true_angle) ** 2
    err_c += (angle_cf - true_angle) ** 2
rms = lambda s: (s / N) ** 0.5
print("gyro only      rms error:", round(rms(err_g), 3), "rad")
print("accelerometer  rms error:", round(rms(err_a), 3), "rad")
print("complementary  rms error:", round(rms(err_c), 3), "rad")
# expected:
# gyro only      rms error: 0.862 rad
# accelerometer  rms error: 0.152 rad
# complementary  rms error: 0.035 rad
`},
{lv:"a",en:{title:"The Kalman filter",tag:"the optimal blend of a model and a measurement",body:"The Kalman filter keeps two things: a state estimate x̂ and its uncertainty P, the covariance. Each cycle has two steps. Predict: push the estimate through the model, x̂⁻ = F x̂ + B u, and grow the uncertainty, P⁻ = F P Fᵀ + Q, where Q describes the process noise, how wrong the model can be per step. Update: compare the measurement z with the predicted measurement, the innovation y = z − H x̂⁻. Then compute the gain K = P⁻ Hᵀ (H P⁻ Hᵀ + R)⁻¹, where R is the measurement noise covariance, and correct: x̂ = x̂⁻ + K y, P = (I − K H) P⁻. K is large when the model is uncertain and the sensor is good, and small the other way round. For linear systems with white Gaussian noise it is the minimum-variance estimator. In practice Q and R are tuning knobs. If Q is too small the filter trusts the model and lags real changes. If it is too large the output is as noisy as the sensor. A health check is the innovation: it should look like zero-mean noise with the variance the filter predicts. The code tracks position and speed from position-only measurements with 3 m noise: measurements are 3.5 m rms off, the filter 1.3 m, and it recovers speed, which was never measured.",cap:"Trust each source in proportion to how certain it is.",},
 ar:{title:"مرشح كالمان",tag:"المزيج الأمثل بين نموذج وقياس",body:"يحتفظ مرشح كالمان بشيئين: تقدير للحالة x̂ وعدم يقينه P، أي المصفوفة التغايرية. وكل دورة لها خطوتان. التنبؤ: مرّر التقدير عبر النموذج x̂⁻ = F x̂ + B u، ونمِّ عدم اليقين P⁻ = F P Fᵀ + Q حيث Q يصف ضوضاء العملية، أي مقدار خطأ النموذج في الخطوة. التحديث: قارن القياس z بالقياس المتنبَّأ به، وهذا هو الابتكار y = z − H x̂⁻. ثم احسب الكسب K = P⁻ Hᵀ (H P⁻ Hᵀ + R)⁻¹ حيث R تغايرية ضوضاء القياس، ثم صحّح: x̂ = x̂⁻ + K y وP = (I − K H) P⁻. يكبر K حين يكون النموذج غير مؤكد والحساس جيدًا، ويصغر في العكس. وللمنظومات الخطية بضوضاء غاوسية بيضاء هو المقدِّر ذو أقل تباين. وعمليًا تكون Q وR مقابض ضبط. فإذا كانت Q صغيرة جدًا وثق المرشح بالنموذج وتأخر عن التغيرات الحقيقية. وإذا كانت كبيرة جدًا صار الخرج مشوشًا كالحساس. وفحص السلامة هو الابتكار: يجب أن يشبه ضوضاء متوسطها صفر بالتباين الذي يتنبأ به المرشح. ويتتبع الكود الموضع والسرعة من قياسات موضع فقط بضوضاء 3 م: القياسات تخطئ 3.5 م جذرًا تربيعيًا، والمرشح 1.3 م، ويستعيد السرعة التي لم تُقَس قط.",cap:"ثق بكل مصدر بقدر يقينه."},
 code:`import random
random.seed(5)
dt, N = 1.0, 60
sig_meas, sig_acc = 3.0, 0.05
# truth: constant velocity 2 m/s with small random accelerations
x_true, v_true = 0.0, 2.0
x = [0.0, 0.0]                           # estimate [pos, vel]
P = [[100.0, 0.0], [0.0, 25.0]]
q = sig_acc**2
F = [[1, dt], [0, 1]]
Q = [[q * dt**4 / 4, q * dt**3 / 2], [q * dt**3 / 2, q * dt**2]]
R = sig_meas**2
e_raw = e_kf = 0.0
for k in range(N):
    v_true += random.gauss(0, sig_acc) * dt
    x_true += v_true * dt
    z = x_true + random.gauss(0, sig_meas)
    # predict
    x = [x[0] + dt * x[1], x[1]]
    FP = [[F[0][0]*P[0][0] + F[0][1]*P[1][0], F[0][0]*P[0][1] + F[0][1]*P[1][1]], [P[1][0], P[1][1]]]
    P = [[FP[0][0] + FP[0][1]*dt + Q[0][0], FP[0][1] + Q[0][1]], [FP[1][0] + FP[1][1]*dt + Q[1][0], FP[1][1] + Q[1][1]]]
    # update with H = [1, 0]
    S = P[0][0] + R
    K = [P[0][0] / S, P[1][0] / S]
    y = z - x[0]
    x = [x[0] + K[0] * y, x[1] + K[1] * y]
    P = [[(1 - K[0]) * P[0][0], (1 - K[0]) * P[0][1]], [P[1][0] - K[1] * P[0][0], P[1][1] - K[1] * P[0][1]]]
    if k >= 10:
        e_raw += (z - x_true) ** 2
        e_kf += (x[0] - x_true) ** 2
n = N - 10
print("measurement rms error:", round((e_raw / n) ** 0.5, 2), "m")
print("Kalman rms error     :", round((e_kf / n) ** 0.5, 2), "m")
print("estimated speed:", round(x[1], 2), "m/s, true:", round(v_true, 2), "m/s")
# expected:
# measurement rms error: 3.53 m
# Kalman rms error     : 1.31 m
# estimated speed: 2.26 m/s, true: 2.37 m/s
`},
{lv:"a",en:{title:"Nonlinear estimation: the extended Kalman filter and observability",tag:"linearise, then trust it only nearby",body:"Real measurements are nonlinear: a range is √(x² + H²), attitude lives on a sphere, a star camera sees angles. The extended Kalman filter (EKF) handles this by linearising at the current estimate. Predict with the nonlinear model f, update with the nonlinear measurement function h, but use the Jacobians F = ∂f/∂x and H = ∂h/∂x to propagate and weight the covariance. The code tracks a satellite along its ground track from range-only measurements to a station 500 km below its path. Starting 30 km off, the filter ends 1.3 km from the truth and finds the speed to 7.02 km/s, and a range alone can only fix position along the track because it works through the slope x/r. The EKF can fail when the linearisation is poor: a bad initial guess, strong nonlinearity or too little process noise makes it diverge, and the covariance can look confidently wrong. The unscented filter and particle filters handle strong nonlinearity at higher cost. Before any filter, ask whether the state is observable: do the measurements, over time, determine it? One sun vector fixes attitude only up to a rotation about itself, so spacecraft combine at least two non-parallel references (Sun sensor with magnetometer or star tracker). Attitude filters usually estimate small error states around a quaternion, plus the gyro bias.",cap:"Linearise locally, check observability first, and watch the innovation.",},
 ar:{title:"التقدير غير الخطي: مرشح كالمان الممتد وإمكانية الرصد",tag:"خطِّط حول التقدير ولا تثق به إلا قريبًا",body:"القياسات الحقيقية غير خطية: المدى √(x² + H²)، والاتجاه يعيش على كرة، وكاميرا النجوم ترى زوايا. ويعالج مرشح كالمان الممتد (EKF) ذلك بالتخطيط حول التقدير الحالي. تتنبأ بالنموذج غير الخطي f وتحدّث بدالة القياس غير الخطية h، لكنك تستخدم المصفوفتين اليعقوبيتين F = ∂f/∂x وH = ∂h/∂x لنشر التغايرية وتوزينها. ويتتبع الكود قمرًا صناعيًا على مساره الأرضي من قياسات مدى فقط إلى محطة تبعد 500 كم تحت مساره. بدءًا من خطأ 30 كم ينتهي المرشح على بعد 1.3 كم من الحقيقة ويجد السرعة 7.02 كم/ث، والمدى وحده لا يثبّت إلا الموضع على امتداد المسار لأنه يعمل عبر الميل x/r. ويمكن أن يفشل EKF حين يكون التخطيط سيئًا: تخمين أولي سيئ أو لاخطية قوية أو ضوضاء عملية قليلة جدًا تجعله يتباعد، وقد تبدو التغايرية واثقة وهي مخطئة. ويعالج المرشح عديم العطر (UKF) ومرشحات الجسيمات اللاخطية القوية بتكلفة أعلى. وقبل أي مرشح اسأل: هل الحالة قابلة للرصد؟ أي هل تحدّدها القياسات مع الزمن؟ متجه شمس واحد يثبّت الاتجاه حتى دوران حول نفسه فقط، ولذلك تجمع المركبات مرجعين غير متوازيين على الأقل (حساس شمس مع مقياس مغنطيسي أو متتبع نجوم). وتقدّر مرشحات الاتجاه عادة حالات خطأ صغيرة حول رباعية، إضافة إلى انحياز الجيروسكوب.",cap:"خطِّط محليًا، وافحص إمكانية الرصد أولًا، وراقب الابتكار."},
 code:`import math, random
random.seed(11)
H = 500.0                                # km: station is 500 km below the satellite's track
dt, N = 1.0, 80
sig_r = 1.0                              # km range noise
v = 7.0                                  # km/s along-track
x_true = -280.0
x = -250.0; vel = 6.0                    # initial guess, 30 km off
P = [[900.0, 0.0], [0.0, 1.0]]
Q = [[1e-4, 0.0], [0.0, 1e-6]]
for k in range(N):
    x_true += v * dt
    r_meas = math.hypot(x_true, H) + random.gauss(0, sig_r)
    x += vel * dt                         # predict (constant velocity)
    P = [[P[0][0] + 2 * dt * P[0][1] + dt * dt * P[1][1] + Q[0][0], P[0][1] + dt * P[1][1]],
         [P[0][1] + dt * P[1][1], P[1][1] + Q[1][1]]]
    r_pred = math.hypot(x, H)
    h = x / r_pred                        # Jacobian d r / d x
    S = h * h * P[0][0] + sig_r**2
    K = [P[0][0] * h / S, P[1][0] * h / S]
    y = r_meas - r_pred
    x += K[0] * y; vel += K[1] * y
    P = [[P[0][0] - K[0] * h * P[0][0], P[0][1] - K[0] * h * P[0][1]],
         [P[1][0] - K[1] * h * P[0][0], P[1][1] - K[1] * h * P[0][1]]]
print("final position error:", round(abs(x - x_true), 2), "km")
print("final speed estimate:", round(vel, 2), "km/s (true 7.00)")
# expected:
# final position error: 1.28 km
# final speed estimate: 7.02 km/s (true 7.00)
`},
{lv:"a",en:{title:"Mini-project: point a satellite with a wheel and a star tracker",tag:"end of course",body:"End-of-course mini-project. Build the loop a real small satellite uses on one axis. The plant is a rigid body with J = 2 kg·m². A reaction wheel gives torque, limited to ±0.5 N·m. A gyro measures rate with a bias of 0.002 rad/s. A star tracker measures angle with 1 mrad noise. Checklist: 1) Run the code and read the numbers. 2) Change the gains kp and kd. Find the smallest settling time that keeps torque inside its limit. 3) Remove the bias estimate (set the Kalman gain for the bias to zero) and watch the pointing error grow. 4) Double the star-tracker noise and note what the filter does. 5) Write three sentences on what you would test next on hardware, for example a flexible solar array or a delayed star tracker. You can now: close a loop on a measured angle, estimate a gyro bias with a Kalman filter, and say honestly what the model leaves out.",cap:"Control from the estimate, not from the truth.",},
 ar:{title:"مشروع مصغّر: وجّه قمرًا صناعيًا بعجلة ومتتبع نجوم",tag:"نهاية الكورس",body:"مشروع نهاية الكورس. ابنِ الحلقة التي يستخدمها قمر صغير حقيقي على محور واحد. المنظومة جسم صلب J = 2 كجم·م². وعجلة رد فعل تعطي العزم محدودًا بـ±0.5 نيوتن·متر. وجيروسكوب يقيس المعدل بانحياز 0.002 راد/ث. ومتتبع نجوم يقيس الزاوية بضوضاء 1 ملي راديان. الخطوات: 1) شغّل الكود واقرأ الأرقام. 2) غيّر الكسبين kp و kd. وجد أصغر زمن استقرار يبقي العزم داخل حدّه. 3) أزل تقدير الانحياز (اجعل كسب كالمان للانحياز صفرًا) وراقب نمو خطأ التوجيه. 4) ضاعف ضوضاء متتبع النجوم ولاحظ ما يفعله المرشح. 5) اكتب ثلاث جمل عما ستختبره بعد ذلك على العتاد، مثل لوح شمسي مرن أو متتبع نجوم متأخر. يمكنك الآن: إغلاق حلقة على زاوية مقاسة، وتقدير انحياز الجيروسكوب بمرشح كالمان، وقول ما يتركه النموذج بصدق.",cap:"تحكّم من التقدير، لا من الحقيقة."},
 code:`import random
random.seed(2)
J, dt = 2.0, 0.02
kp, kd = 1.2, 3.0                         # PD gains, N*m/rad and N*m*s/rad
sig_star = 0.001                          # star tracker noise, rad (about 0.06 deg)
bias_true = 0.002                         # gyro bias, rad/s
theta, omega = 0.2, 0.0                   # start 0.2 rad (11 deg) off target
est = [0.0, 0.0, 0.0]                     # angle, rate, gyro bias
p00, p01, p11 = 1.0, 0.0, 0.01            # covariance of [theta, bias]
settled = None
for k in range(int(60 / dt)):
    # control from the ESTIMATE, not the truth
    tau = max(-0.5, min(0.5, -kp * est[0] - kd * est[1]))
    omega += tau / J * dt
    theta += omega * dt
    gyro = omega + bias_true + random.gauss(0, 0.0005)
    star = theta + random.gauss(0, sig_star)
    # Kalman filter on [theta, bias]; the gyro drives the prediction
    th, b = est[0] + (gyro - est[2]) * dt, est[2]
    p00 = p00 - 2 * dt * p01 + dt * dt * p11 + 1e-8
    p01 = p01 - dt * p11
    p11 = p11 + 1e-10
    S = p00 + sig_star**2
    k0, k1 = p00 / S, p01 / S
    y = star - th
    th += k0 * y; b += k1 * y
    p00, p01, p11 = (1 - k0) * p00, (1 - k0) * p01, p11 - k1 * p01
    est = [th, gyro - b, b]
    if settled is None and abs(theta) < 0.02 * 0.2:
        settled = round(k * dt, 1)
print("time to enter the 2% band:", settled, "s")
print("final pointing error:", round(abs(theta) * 1000, 2), "mrad")
print("estimated gyro bias:", round(est[2], 4), "rad/s (true", bias_true, ")")
# expected (random noise, yours may differ slightly):
# time to enter the 2% band: 7.0 s
# final pointing error: 0.15 mrad
# estimated gyro bias: 0.002 rad/s (true 0.002 )
`}
];
window.CEL=CEL;

const CEQ=[
{l:"i",en:{q:"A pure double integrator (a spacecraft axis with no friction) under proportional control only will…",o:["settle quickly","oscillate forever, because nothing damps it","drift away exponentially","stay still"],a:1},
 ar:{q:"مكامل مزدوج خالص (محور مركبة بلا احتكاك) تحت تحكم تناسبي فقط سوف…",o:["يستقر بسرعة","يتذبذب إلى الأبد لأن شيئًا لا يخمّده","ينجرف أسيًّا","يبقى ساكنًا"],a:1}},
{l:"i",en:{q:"For a second-order system, ζ = 0.5 gives roughly what overshoot?",o:["0%","16%","50%","100%"],a:1},
 ar:{q:"في منظومة من الرتبة الثانية، تعطي ζ = 0.5 تجاوزًا يقارب…",o:["0%","16%","50%","100%"],a:1}},
{l:"i",en:{q:"What is the main job of the integral term?",o:["Add damping","Remove steady-state error from a constant disturbance","Filter noise","Speed up the sensor"],a:1},
 ar:{q:"ما المهمة الأساسية للحد التكاملي؟",o:["إضافة تخميد","إزالة الخطأ الدائم الناتج عن اضطراب ثابت","ترشيح الضوضاء","تسريع الحساس"],a:1}},
{l:"a",en:{q:"Integral windup happens when…",o:["the sensor is noisy","the actuator saturates while the integrator keeps accumulating","Kd is too high","the sample time is long"],a:1},
 ar:{q:"يحدث تراكم التكامل (windup) حين…",o:["يكون الحساس مشوشًا","يتشبع المشغّل بينما يواصل المكامل التراكم","تكون Kd عالية جدًا","يكون زمن العينة طويلًا"],a:1}},
{l:"a",en:{q:"For L = K/(s(s+1)), raising K from 2 to 10 makes the phase margin…",o:["larger","smaller, so the loop rings more","unchanged","undefined"],a:1},
 ar:{q:"في L = K/(s(s+1))، رفع K من 2 إلى 10 يجعل هامش الطور…",o:["أكبر","أصغر، فترنّ الحلقة أكثر","دون تغيير","غير معرّف"],a:1}},
{l:"a",en:{q:"State feedback can place the closed-loop poles anywhere if the system is…",o:["stable","controllable","linear in the output","digital"],a:1},
 ar:{q:"تستطيع التغذية الراجعة للحالة وضع أقطاب الحلقة المغلقة في أي مكان إذا كانت المنظومة…",o:["مستقرة","قابلة للتحكم","خطية في الخرج","رقمية"],a:1}},
{l:"a",en:{q:"In LQR, making R smaller (cheaper control effort) typically gives…",o:["slower response, less torque","faster response, more torque","no change","an unstable loop always"],a:1},
 ar:{q:"في LQR ، تصغير R (جهد التحكم أرخص) يعطي عادةً…",o:["استجابة أبطأ وعزمًا أقل","استجابة أسرع وعزمًا أكثر","لا تغيير","حلقة غير مستقرة دائمًا"],a:1}},
{l:"a",en:{q:"A good rule for a sampled controller is to sample…",o:["at the closed-loop bandwidth","10 to 20 times faster than the closed-loop bandwidth","as slowly as possible","once per orbit"],a:1},
 ar:{q:"قاعدة جيدة للمتحكم المأخوذ بعينات هي أن تأخذ العينات…",o:["بمعدل عرض نطاق الحلقة المغلقة نفسه","أسرع بـ10 إلى 20 مرة من عرض نطاق الحلقة المغلقة","بأبطأ ما يمكن","مرة في كل مدار"],a:1}},
{l:"i",en:{q:"Why combine a gyro with a star tracker?",o:["the gyro is drift-free and the tracker is fast","the gyro is smooth but drifts, the tracker is noisy but unbiased","they measure different planets","only for redundancy"],a:1},
 ar:{q:"لماذا ندمج جيروسكوب مع متتبع نجوم؟",o:["الجيروسكوب بلا انجراف والمتتبع سريع","الجيروسكوب ناعم لكنه ينجرف، والمتتبع مشوش لكنه بلا انحياز","لأنهما يقيسان كواكب مختلفة","للاحتياط فقط"],a:1}},
{l:"a",en:{q:"In a Kalman filter, increasing the measurement noise R makes the filter…",o:["trust the measurements more","trust the measurements less and the model more","stop updating","become unstable"],a:1},
 ar:{q:"في مرشح كالمان، زيادة ضوضاء القياس R تجعل المرشح…",o:["يثق بالقياسات أكثر","يثق بالقياسات أقل وبالنموذج أكثر","يتوقف عن التحديث","يصير غير مستقر"],a:1}},
{l:"a",en:{q:"A healthy Kalman filter's innovations should look like…",o:["a steady ramp","zero-mean white noise with the predicted variance","always zero","large and correlated"],a:1},
 ar:{q:"يجب أن تشبه ابتكارات مرشح كالمان السليم…",o:["منحدرًا ثابتًا","ضوضاء بيضاء متوسطها صفر بالتباين المتنبَّأ به","صفرًا دائمًا","قيمًا كبيرة ومترابطة"],a:1}},
{l:"a",en:{q:"Why do spacecraft combine at least two non-parallel reference vectors to find attitude?",o:["one vector leaves a rotation about itself undetermined","vectors are heavy","one vector is always noisy","for the legal requirement"],a:0},
 ar:{q:"لماذا تجمع المركبات مرجعين غير متوازيين على الأقل لإيجاد الاتجاه؟",o:["لأن متجهًا واحدًا يترك دورانًا حول نفسه غير محدد","لأن المتجهات ثقيلة","لأن متجهًا واحدًا مشوش دائمًا","لمتطلب قانوني"],a:0}}
];
if(typeof QUIZ!=="undefined")QUIZ.ctrlest=CEQ;

const SRC={
"Feedback, models and the double integrator":[["NASA SmallSat Institute: guidance, navigation and control","https://www.nasa.gov/smallsat-institute/sst-soa/guidance-navigation-and-control/"],["MIT OpenCourseWare: Feedback control systems","https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/"]],
"Poles, stability and the second-order step response":[["MIT OpenCourseWare: Feedback control systems","https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/"],["Astrom and Murray, Feedback Systems","https://fbswiki.org/wiki/index.php/Main_Page"]],
"PID control, tuning and windup":[["MIT OpenCourseWare: Feedback control systems","https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/"],["Astrom and Murray, Feedback Systems","https://fbswiki.org/wiki/index.php/Main_Page"]],
"Frequency response and stability margins":[["MIT OpenCourseWare: Feedback control systems","https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/"],["Astrom and Murray, Feedback Systems","https://fbswiki.org/wiki/index.php/Main_Page"]],
"State feedback, pole placement and LQR":[["MIT OpenCourseWare: Feedback control systems","https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/"],["Astrom and Murray, Feedback Systems","https://fbswiki.org/wiki/index.php/Main_Page"]],
"Digital control: sampling, delay and discretisation":[["MIT OpenCourseWare: Feedback control systems","https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/"],["Astrom and Murray, Feedback Systems","https://fbswiki.org/wiki/index.php/Main_Page"]],
"Estimation: noise, averaging and the complementary filter":[["VectorNav: Inertial Navigation Primer","https://www.vectornav.com/resources/inertial-navigation-primer"],["Kalman Filter Explained Through Examples","https://www.kalmanfilter.net/"]],
"The Kalman filter":[["Kalman Filter Explained Through Examples","https://www.kalmanfilter.net/"],["Labbe, Kalman and Bayesian Filters in Python","https://github.com/rlabbe/Kalman-and-Bayesian-Filters-in-Python"]],
"Nonlinear estimation: the extended Kalman filter and observability":[["Labbe, Kalman and Bayesian Filters in Python","https://github.com/rlabbe/Kalman-and-Bayesian-Filters-in-Python"],["NASA SmallSat Institute: guidance, navigation and control","https://www.nasa.gov/smallsat-institute/sst-soa/guidance-navigation-and-control/"]]
};
if(typeof LESSON_SOURCES!=="undefined")Object.assign(LESSON_SOURCES,SRC);

if(window.PRACTICE)Object.assign(window.PRACTICE,{
"Feedback, models and the double integrator":[{q:"A satellite axis has J = 4 kg·m² and a constant disturbance torque of 0.002 N·m. How fast does the rate grow with no control?",a:"ω̇ = τ/J = 0.002/4 = 0.0005 rad/s per second, so 0.03 rad/s after one minute and 1.8 rad/s after an hour.",qa:"محور قمر J = 4 كجم·م² وعزم اضطراب ثابت 0.002 نيوتن·متر. بأي سرعة ينمو المعدل بلا تحكم؟",aa:"ω̇ = τ/J = 0.002/4 = 0.0005 راد/ث في كل ثانية، أي 0.03 راد/ث بعد دقيقة و1.8 راد/ث بعد ساعة."}],
"Poles, stability and the second-order step response":[{q:"You want 10% overshoot or less and a 2% settling time of 3 s. Pick ζ and ωₙ.",a:"10% overshoot needs ζ ≈ 0.6 (overshoot about 9.5%). Then ts = 4/(ζωₙ) ≤ 3 gives ωₙ ≥ 2.2 rad/s.",qa:"تريد تجاوزًا 10% أو أقل وزمن استقرار 2% قدره 3 ثوانٍ. اختر ζ وωₙ.",aa:"تجاوز 10% يحتاج ζ ≈ 0.6 (التجاوز نحو 9.5%). ثم ts = 4/(ζωₙ) ≤ 3 يعطي ωₙ ≥ 2.2 راد/ث."}],
"PID control, tuning and windup":[{q:"Your loop settles with a small steady error against a constant disturbance. Which term fixes it, and what must you guard against?",a:"The integral term. Guard against windup when the actuator saturates by clamping or pausing the integrator.",qa:"حلقتك تستقر بخطأ دائم صغير أمام اضطراب ثابت. أي حد يعالجه وماذا يجب أن تحذر منه؟",aa:"الحد التكاملي. احذر تراكم التكامل عند تشبع المشغّل بتثبيت المكامل أو إيقافه."}],
"Frequency response and stability margins":[{q:"A loop has a 20° phase margin. Is it safe to add 40 ms of delay if the crossover is 5 rad/s?",a:"No. The delay costs 5 × 0.04 = 0.2 rad = 11.5° of phase, leaving 8.5° of margin: the loop would ring badly and is close to unstable.",qa:"حلقة هامش طورها 20°. هل من الآمن إضافة تأخير 40 مللي ثانية إذا كان التقاطع 5 راد/ث؟",aa:"لا. التأخير يكلّف 5 × 0.04 = 0.2 راديان = 11.5° من الطور، فيبقى هامش 8.5°: ستترنّ الحلقة بشدة وتقترب من عدم الاستقرار."}],
"State feedback, pole placement and LQR":[{q:"For J = 2 kg·m² you want ωₙ = 1 rad/s and ζ = 0.7. Find kp and kd.",a:"kp = J ωₙ² = 2 N·m/rad. kd = 2 ζ ωₙ J = 2.8 N·m·s/rad.",qa:"عند J = 2 كجم·م² تريد ωₙ = 1 راد/ث وζ = 0.7. أوجد kp و kd.",aa:"kp = J ωₙ² = 2 نيوتن·متر/راد. و kd = 2 ζ ωₙ J = 2.8 نيوتن·متر·ث/راد."}],
"Digital control: sampling, delay and discretisation":[{q:"Your loop crossover is 3 rad/s. What sample rates would you consider?",a:"10 to 20 times the bandwidth in Hz: 3 rad/s is about 0.5 Hz, so 5 to 10 Hz at minimum. Flight software often uses far more, 50 to 100 Hz, to leave margin for delay and noise.",qa:"تقاطع حلقتك 3 راد/ث. أي معدلات أخذ عينات تفكر فيها؟",aa:"من 10 إلى 20 ضعف عرض النطاق بالهرتز: 3 راد/ث نحو 0.5 هرتز، فالحد الأدنى 5 إلى 10 هرتز. وكثيرًا ما تستخدم برمجيات الطيران أكثر بكثير، 50 إلى 100 هرتز، لترك هامش للتأخير والضوضاء."}],
"Estimation: noise, averaging and the complementary filter":[{q:"You average 100 readings with 0.3° random noise each. What random error remains? Does averaging fix a 0.5° bias?",a:"0.3/√100 = 0.03°. No: the 0.5° bias stays, because every reading carries it.",qa:"تأخذ متوسط 100 قراءة بضوضاء عشوائية 0.3° لكل منها. ما الخطأ العشوائي المتبقي؟ وهل يصلح المتوسط انحيازًا 0.5°؟",aa:"0.3/√100 = 0.03°. لا: يبقى الانحياز 0.5° لأن كل قراءة تحمله."}],
"The Kalman filter":[{q:"Your Kalman filter lags behind real manoeuvres. Do you raise or lower Q?",a:"Raise Q. A bigger process noise tells the filter the model is less reliable, so it gives the measurements more weight and follows changes faster.",qa:"مرشح كالمان لديك يتأخر عن المناورات الحقيقية. هل ترفع Q أم تخفضها؟",aa:"ارفع Q. ضوضاء عملية أكبر تخبر المرشح أن النموذج أقل وثوقًا، فيعطي القياسات وزنًا أكبر ويتبع التغيرات أسرع."}],
"Nonlinear estimation: the extended Kalman filter and observability":[{q:"A sun sensor alone measures one direction. What part of attitude can't it determine?",a:"The rotation about the Sun direction itself. You need a second, non-parallel reference such as a magnetometer or star tracker.",qa:"حساس شمس وحده يقيس اتجاهًا واحدًا. أي جزء من الاتجاه لا يستطيع تحديده؟",aa:"الدوران حول اتجاه الشمس نفسه. تحتاج إلى مرجع ثانٍ غير موازٍ مثل مقياس مغنطيسي أو متتبع نجوم."}],
"Mini-project: point a satellite with a wheel and a star tracker":[{q:"Why does the controller use the estimate instead of the raw star-tracker reading?",a:"The raw angle is noisy (and unavailable between samples on a real tracker), and the estimate also supplies a clean rate. Feeding noise into Kd would make the wheel torque jitter.",qa:"لماذا يستخدم المتحكم التقدير بدل قراءة متتبع النجوم الخام؟",aa:"الزاوية الخام مشوشة (وغير متاحة بين العينات في متتبع حقيقي)، والتقدير يعطي أيضًا معدلًا نظيفًا. تمرير الضوضاء إلى Kd يجعل عزم العجلة يهتز."}]
});

/* Second practice question per lesson (2 per lesson, 20 in this lab). */
if(window.PRACTICE){const P2={"Feedback, models and the double integrator": {"q": "A satellite axis has J = 2 kg·m². You want a bang-bang slew of 0.5 rad with angular acceleration 0.05 rad/s². What torque, how long, and what peak rate?", "a": "Torque = J·α = 2 × 0.05 = 0.1 N·m. Time t = 2√(θ/α) = 2√(0.5/0.05) ≈ 6.3 s (accelerate half, brake half). Peak rate = α·t/2 ≈ 0.16 rad/s.", "qa": "محور قمر عزمه J = 2 كجم·م². تريد دورانًا بأقصى دفع مقداره 0.5 راديان وتسارع زاوي 0.05 راديان/ث². ما العزم والزمن وأقصى معدل؟", "aa": "العزم = J·α = 2 × 0.05 = 0.1 نيوتن·م. والزمن t = 2√(θ/α) = 2√(0.5/0.05) ≈ 6.3 ثانية (تسارع نصف الزمن وكبح نصفه). وأقصى معدل = α·t/2 ≈ 0.16 راديان/ث."}, "Poles, stability and the second-order step response": {"q": "A loop has poles at −2 ± 3j. Find ωₙ, ζ, the overshoot and the 2% settling time.", "a": "ωₙ = √(2² + 3²) ≈ 3.61 rad/s. ζ = 2/3.61 ≈ 0.55. Overshoot = exp(−πζ/√(1−ζ²)) ≈ 12%. Settling ≈ 4/(ζωₙ) = 4/2 = 2 s.", "qa": "حلقة أقطابها عند −2 ± 3j. أوجد ωₙ و ζ والتجاوز وزمن الاستقرار 2%.", "aa": "ωₙ = √(2² + 3²) ≈ 3.61 راديان/ث. و ζ = 2/3.61 ≈ 0.55. والتجاوز = exp(−πζ/√(1−ζ²)) ≈ 12%. والاستقرار ≈ 4/(ζωₙ) = 4/2 = ثانيتان."}, "PID control, tuning and windup": {"q": "Why is the derivative term usually applied to the measurement instead of the error?", "a": "A step change in setpoint makes the error jump instantly, so derivative-on-error produces a huge torque spike (derivative kick). The measurement moves smoothly, so derivative-on-measurement gives the same damping without the spike.", "qa": "لماذا يُطبَّق حد الاشتقاق عادة على القياس لا على الخطأ؟", "aa": "التغير المفاجئ في الهدف يجعل الخطأ يقفز لحظيًا، فينتج الاشتقاق على الخطأ طفرة عزم ضخمة (ركلة الاشتقاق). أما القياس فيتحرك بسلاسة، فيعطي الاشتقاق عليه التخميد نفسه بلا طفرة."}, "Frequency response and stability margins": {"q": "Your loop has a gain margin of 6 dB. A hardware change triples the loop gain. Are you still stable?", "a": "No. 6 dB is a factor of 2 in gain. Tripling the gain uses up the margin and more, so the loop goes unstable. You would need to retune or add margin back.", "qa": "هامش كسب حلقتك 6 ديسيبل. تغيير في العتاد ضاعف كسب الحلقة ثلاث مرات. هل تبقى مستقرة؟", "aa": "لا. 6 ديسيبل تعني ضعف الكسب. مضاعفته ثلاث مرات تستهلك الهامش وأكثر، فتصبح الحلقة غير مستقرة. تحتاج إعادة ضبط أو استعادة هامش."}, "State feedback, pole placement and LQR": {"q": "In LQR you multiply R (the control-effort penalty) by 100. What changes in the closed loop?", "a": "The gains shrink: the controller uses less torque, responds more slowly and tolerates larger errors. Raising Q instead does the opposite: faster, more aggressive, more actuator effort and more noise sensitivity.", "qa": "في LQR ضربت R (عقوبة جهد التحكم) في 100. ما الذي يتغير في الحلقة المغلقة؟", "aa": "تصغر المكاسب: يستخدم المتحكم عزمًا أقل، ويستجيب أبطأ، ويتحمل أخطاء أكبر. ورفع Q يفعل العكس: أسرع وأعنف وجهد مشغّل أكبر وحساسية أعلى للضوضاء."}, "Digital control: sampling, delay and discretisation": {"q": "You sample at 10 Hz. Roughly how much phase does the zero-order hold cost you at a crossover of 10 rad/s?", "a": "A zero-order hold delays by about half a sample: 50 ms. Phase loss = ω × delay = 10 × 0.05 = 0.5 rad ≈ 29°. That comes straight out of your phase margin, before any computation delay.", "qa": "تأخذ عينات عند 10 هرتز. كم طورًا تقريبًا يكلفك المثبّت صفري الرتبة عند تردد عبور 10 راديان/ث؟", "aa": "المثبّت صفري الرتبة يؤخر نحو نصف عينة: 50 مللي ثانية. وفقد الطور = ω × التأخير = 10 × 0.05 = 0.5 راديان ≈ 29°. وهذا يُخصم مباشرة من هامش الطور، قبل أي تأخير حساب."}, "Estimation: noise, averaging and the complementary filter": {"q": "A complementary filter uses α = 0.98 on the gyro at 100 Hz. What is the approximate correction time constant?", "a": "τ ≈ Ts/(1 − α) = 0.01/0.02 = 0.5 s. Gyro drift is pulled back toward the accelerometer reference with about a half-second time constant; slower corrections trust the gyro longer.", "qa": "مرشح متتام يستخدم α = 0.98 على الجيروسكوب عند 100 هرتز. ما ثابت زمن التصحيح التقريبي؟", "aa": "τ ≈ Ts/(1 − α) = 0.01/0.02 = 0.5 ثانية. يُسحب انجراف الجيروسكوب نحو مرجع مقياس التسارع بثابت زمني نحو نصف ثانية؛ والتصحيح الأبطأ يثق بالجيروسكوب مدة أطول."}, "The Kalman filter": {"q": "Scalar Kalman update: predicted variance P = 4, measurement variance R = 1. Find the gain and the updated variance.", "a": "K = P/(P + R) = 4/5 = 0.8, so the estimate moves 80% of the way to the measurement. Updated P = (1 − K)P = 0.2 × 4 = 0.8.", "qa": "تحديث كالمان عددي: تباين التوقع P = 4 وتباين القياس R = 1. أوجد الكسب والتباين بعد التحديث.", "aa": "K = P/(P + R) = 4/5 = 0.8، فيتحرك التقدير 80% من الطريق نحو القياس. والتباين بعد التحديث P = (1 − K)P = 0.2 × 4 = 0.8."}, "Nonlinear estimation: the extended Kalman filter and observability": {"q": "Why can an EKF diverge even when the same filter works as a plain Kalman filter on a linear system?", "a": "The EKF linearises around its current estimate. If that estimate is far from the truth, the Jacobians describe the wrong operating point, corrections point the wrong way, and errors grow instead of shrinking. Better initialisation, enough process noise and iterated updates are the usual defences.", "qa": "لماذا قد يتباعد EKF حتى لو عمل المرشح نفسه كمرشح كالمان عادي على نظام خطي؟", "aa": "EKF يخطّط حول تقديره الحالي. فإذا كان التقدير بعيدًا عن الحقيقة، وصفت المصفوفات اليعقوبية نقطة تشغيل خاطئة، واتجهت التصحيحات اتجاهًا خاطئًا، وكبرت الأخطاء بدل أن تصغر. الدفاعات المعتادة: تهيئة أفضل وضوضاء عملية كافية وتحديثات مكررة."}, "Mini-project: point a satellite with a wheel and a star tracker": {"q": "A reaction wheel stores at most 0.1 N·m·s. A steady disturbance torque of 10⁻⁵ N·m acts on the satellite. How long until the wheel saturates, and then what?", "a": "t = 0.1 / 10⁻⁵ = 10,000 s ≈ 2.8 hours. Then the wheel can absorb no more momentum and pointing degrades unless you dump momentum, for example with magnetorquers pushing against Earth's field.", "qa": "عجلة رد فعل تخزن 0.1 نيوتن·م·ث كحد أقصى. عزم اضطراب ثابت 10⁻⁵ نيوتن·م يؤثر في القمر. كم حتى تتشبع العجلة، وماذا بعد؟", "aa": "t = 0.1 / 10⁻⁵ = 10,000 ثانية ≈ 2.8 ساعة. بعدها لا تستطيع العجلة امتصاص زخم أكثر ويتدهور التوجيه ما لم تفرّغ الزخم، مثلًا بعزوم مغناطيسية تدفع ضد مجال الأرض."}};Object.keys(P2).forEach(k=>{if(window.PRACTICE[k])window.PRACTICE[k].push(P2[k])})}

/* ---------- Tune it lab ---------- */
const S={kp:3,ki:0.3,kd:4,lim:false,noise:false,aw:true,run:null,k:0,timer:null};
const J=2,C=0.3,DT=0.01,TEND=30;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function simulate(){
  const rng=mulberry(77),randn=()=>(rng()+rng()+rng()+rng()-2)*1.732;
  const n=Math.round(TEND/DT),th=new Float32Array(n),tq=new Float32Array(n);
  let x=0,w=0,integ=0,df=0,prevm=0,unstable=false;
  const LIM=1.2,tf=0.05;
  for(let i=0;i<n;i++){
    const t=i*DT,r=t>=1?1:0,d=t>=15?-0.4:0;
    const meas=x+(S.noise?0.01*randn():0);
    const e=r-meas;
    const raw=(i===0?0:(meas-prevm)/DT);prevm=meas;
    df+=(raw-df)*DT/tf;
    const uRaw=S.kp*e+S.ki*integ-S.kd*df;
    const u=S.lim?Math.max(-LIM,Math.min(LIM,uRaw)):uRaw;
    if(!S.lim||!S.aw||u===uRaw)integ+=e*DT;
    w+=(u-C*w+d)/J*DT;x+=w*DT;
    th[i]=x;tq[i]=u;
    if(Math.abs(x)>20){unstable=true;for(let j=i+1;j<n;j++){th[j]=x;tq[j]=u}break}
  }
  /* metrics */
  let peak=0;for(let i=100;i<1500;i++)if(th[i]>peak)peak=th[i];
  let ts=null;for(let i=1499;i>=100;i--){if(Math.abs(th[i]-1)>0.02){ts=(i+1)*DT-1;break}if(i===100)ts=0}
  if(ts!==null&&ts>=14)ts=null;
  let worst=0;for(let i=1500;i<n;i++)worst=Math.max(worst,Math.abs(th[i]-1));
  return{th,tq,unstable,over:Math.max(0,(peak-1)*100),ts,ss:Math.abs(th[1499]-1),worst,end:Math.abs(th[n-1]-1)};
}
function drawLab(){
  const cv=document.getElementById("ceCv");if(!cv||!S.run)return;
  const W=640,H=360,g=fitCanvas(cv,W,H),R=S.run,n=R.th.length,k=Math.min(S.k,n-1);
  g.fillStyle="#050a1e";g.fillRect(0,0,W,H);
  const L=36,B=H-26,Tp=14,Hh=B-Tp,Ww=W-L-10;
  const ymin=-0.5,ymax=2.0;
  const X=i=>L+(i/(n-1))*Ww,Y=v=>B-((Math.max(ymin,Math.min(ymax,v))-ymin)/(ymax-ymin))*Hh;
  g.strokeStyle="rgba(255,255,255,.12)";g.lineWidth=1;g.fillStyle="rgba(207,238,255,.6)";g.font="11px sans-serif";
  for(const v of [0,0.5,1,1.5,2]){g.beginPath();g.moveTo(L,Y(v));g.lineTo(W-10,Y(v));g.stroke();g.fillText(String(v),4,Y(v)+4)}
  for(const s of [0,10,20,30]){g.fillText(s+" s",X(s/DT)-8,H-8)}
  g.strokeStyle="rgba(255,212,121,.5)";g.setLineDash([4,4]);g.beginPath();g.moveTo(X(1500),Tp);g.lineTo(X(1500),B);g.stroke();g.setLineDash([]);
  g.fillStyle="rgba(255,212,121,.8)";g.fillText(LANG==="ar"?"دفعة":"push",X(1500)+4,Tp+10);
  g.strokeStyle="rgba(207,238,255,.55)";g.setLineDash([5,5]);g.beginPath();g.moveTo(X(0),Y(0));g.lineTo(X(100),Y(0));g.lineTo(X(100),Y(1));g.lineTo(X(n-1),Y(1));g.stroke();g.setLineDash([]);
  const ts=(arr,sc,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let i=0;i<=k;i+=2){const y=sc(arr[i]);i?g.lineTo(X(i),y):g.moveTo(X(i),y)}g.stroke()};
  ts(R.tq,v=>Y(v/3*0.8+0.5*0)+0,"rgba(255,169,77,.8)",1.2);
  ts(R.th,v=>Y(v),"#5cf2a0",2.2);
  const row=(a,b,col)=>`<div><i>${a}</i><b style="color:${col||"#cfeeff"}">${b}</b></div>`;
  const rd=document.getElementById("ceRead"),vd=document.getElementById("ceVerdict");
  if(R.unstable){rd.innerHTML="";vd.textContent=t("ceUnstable");return}
  vd.textContent="";
  rd.innerHTML=row(t("ceOver"),R.over.toFixed(1)+" %")+row(t("ceSettle"),R.ts===null?t("ceNever"):R.ts.toFixed(1)+" s")+row(t("ceSteady"),R.ss.toFixed(3)+" rad")+row(t("ceDist"),R.worst.toFixed(2)+" rad","#ffa94d")+row(t("ceRecov"),R.end.toFixed(3)+" rad",R.end<0.02?"#5cf2a0":"#ff6e6e");
}
function ceStop(){if(S.timer){clearInterval(S.timer);S.timer=null}}
function ceSetup(show){S.run=simulate();S.k=show?S.run.th.length-1:0;ceStop();drawLab();
  const o=id=>document.getElementById(id);o("ceKpOut").textContent=S.kp.toFixed(1);o("ceKiOut").textContent=S.ki.toFixed(2);o("ceKdOut").textContent=S.kd.toFixed(1)}
function cePlay(){ceStop();S.run=simulate();S.k=0;const n=S.run.th.length,step=Math.round(n/180);
  S.timer=setInterval(()=>{if(!document.getElementById("ceCv")){ceStop();return}S.k=Math.min(n-1,S.k+step);drawLab();if(S.k>=n-1)ceStop()},33)}
const PRE={soft:{kp:0.6,ki:0,kd:1.5,lim:false,noise:false,aw:true},good:{kp:3,ki:0.3,kd:4,lim:false,noise:false,aw:true},wild:{kp:12,ki:0.3,kd:0.3,lim:false,noise:false,aw:true},wind:{kp:6,ki:2.5,kd:5,lim:true,noise:false,aw:false}};
function renderCe(){
  const root=document.getElementById("ctrlestRoot");if(!root)return;
  ceStop();
  root.innerHTML=`
  <section class="panel" id="ceLab">
    <h2>${t("ceLabTitle")}</h2><p class="hint">${t("ceLabHint")}</p>
    <div class="presets"><button type="button" data-p="soft">${t("cePSoft")}</button><button type="button" data-p="good">${t("cePGood")}</button><button type="button" data-p="wild">${t("cePWild")}</button><button type="button" data-p="wind">${t("cePWind")}</button></div>
    <div class="sliders">
      <label><span><b>${t("ceKp")}</b> <output id="ceKpOut"></output></span><input type="range" id="ceKp" min="0" max="15" step="0.1" value="${S.kp}"></label>
      <label><span><b>${t("ceKi")}</b> <output id="ceKiOut"></output></span><input type="range" id="ceKi" min="0" max="4" step="0.05" value="${S.ki}"></label>
      <label><span><b>${t("ceKd")}</b> <output id="ceKdOut"></output></span><input type="range" id="ceKd" min="0" max="12" step="0.1" value="${S.kd}"></label>
    </div>
    <div class="presets"><label class="ce-ck"><input type="checkbox" id="ceLim" ${S.lim?"checked":""}> ${t("ceLim")}</label><label class="ce-ck"><input type="checkbox" id="ceAw" ${S.aw?"checked":""}> ${t("ceAw")}</label><label class="ce-ck"><input type="checkbox" id="ceNoise" ${S.noise?"checked":""}> ${t("ceNoise")}</label></div>
    <canvas id="ceCv" style="width:100%;max-width:640px;aspect-ratio:16/9;display:block;margin:8px auto;border-radius:12px" role="img" aria-label="${t("ceLabTitle")}"></canvas>
    <div class="gn-legend"><span class="gn-lg" style="--c:#5cf2a0">${t("ceAngle")}</span><span class="gn-lg" style="--c:#cfeeff">${t("ceSet")}</span><span class="gn-lg" style="--c:#ffa94d">${t("ceTorque")}</span></div>
    <div class="mp-verdict" id="ceVerdict" aria-live="polite"></div>
    <div class="readouts" id="ceRead"></div>
    <div style="display:flex;gap:8px;justify-content:center;margin:8px 0"><button type="button" class="primary" id="ceGo">${t("ceRun")}</button><button type="button" id="ceReset">${t("ceReset")}</button></div>
    <p class="note">${t("ceNote")}</p>
  </section>
  <section class="panel"><h2>${t("ceLessonsTitle")}</h2><p class="note adv-vid-note">${t("ceVidNote")}</p><div class="lessons" id="ceLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-ctrlest"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="ctrlest"></div></section>`;
  mountAcc(document.getElementById("ceLessons"),CEL,-1);
  const $=id=>document.getElementById(id);
  const bind=(id,key)=>$(id).addEventListener("input",()=>{S[key]=+$(id).value;ceSetup(true)});
  bind("ceKp","kp");bind("ceKi","ki");bind("ceKd","kd");
  const ck=(id,key)=>$(id).addEventListener("change",()=>{S[key]=$(id).checked;ceSetup(true)});ck("ceLim","lim");ck("ceAw","aw");ck("ceNoise","noise");
  const apply=p=>{Object.assign(S,p);$("ceKp").value=S.kp;$("ceKi").value=S.ki;$("ceKd").value=S.kd;$("ceLim").checked=S.lim;$("ceAw").checked=S.aw;$("ceNoise").checked=S.noise;ceSetup(true)};
  root.querySelectorAll(".presets button").forEach(b=>b.addEventListener("click",()=>apply(PRE[b.dataset.p])));
  $("ceGo").addEventListener("click",cePlay);
  $("ceReset").addEventListener("click",()=>apply(PRE.good));
  ceSetup(true);
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderCe);
renderCe();
})();
