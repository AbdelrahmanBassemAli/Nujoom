// Nujoom Mission Lab: the rover page.
//
// The simulation lives in rover-sim.js (compiled from the same source the lab
// uses). This file owns the copy in both languages, the sound engine and the
// controls. Sound is built from five clips in audio/ and only ever starts from
// a real gesture: no audio context exists until someone presses a control.

import { createSim, drawScene, stepSim, surface } from './sim.js';

const copy = {
    en: {
        siteBack: '← Nujoom Mission Lab',
        kicker: 'Nujoom Mission Lab · Interactive',
        title: 'Six wheels, no springs',
        sub: 'JPL published a Mars rover you can build yourself: six wheels, no springs, and a suspension that walks over rocks. Drive it here, then take the suspension away.',
        heroAlt: 'A JPL Open Source Rover standing on a stone beach at night, lit by green and blue LED strips',
        heroCredit: 'Photo: NASA/JPL-Caltech',
        controls: {
            heading: 'Drive it over the rocks',
            hint: 'Hold an arrow to drive, or use the arrow keys. The counter tells you how many wheels are still on the ground. Sound follows the motors and the rock under the wheels, and the button on the stage mutes it.',
        },
        chips: { contacts: 'Wheels down', tilt: 'Body tilt' },
        sound: { on: 'Sound on', off: 'Muted', turnOn: 'Turn sound on', turnOff: 'Turn sound off' },
        back: 'Back',
        forward: 'Forward',
        reset: 'Reset',
        suspension: 'Suspension',
        modes: { rocker: 'Rocker-bogie', rigid: 'Rigid frame' },
        machine: {
            heading: 'What the arms do',
            alt: 'Side view of a JPL Open Source Rover on a driveway, showing the rocker arm and the bogie',
            caption: 'One rocker runs from the body down to the front wheel; its other end carries the bogie, which holds the middle and rear wheels. Photo: NASA/JPL-Caltech',
        },
        bullets: [
            'The rocker pivots on the body. Its front end holds the front wheel, its rear end holds the bogie, and the bogie carries the middle and rear wheels.',
            'Each side moves on its own, so a wheel can drop into a hollow without tipping the chassis.',
            'No springs and no shocks. The joints do the work, which is how the Mars rovers crawl over rocks without losing their footing.',
        ],
        rockGroup: {
            heading: 'Why six wheels',
            alt: 'A JPL Open Source Rover climbing a pile of rocks in a park',
            caption: 'Six wheels, three points of contact at the worst of times, and the body stays level. Photo: NASA/JPL-Caltech',
        },
        realGroup: { heading: 'The rover JPL gives away' },
        facts: [
            { label: 'Based on', value: 'JPL Open Source Rover, a scaled-down copy of the six-wheel Mars design' },
            { label: 'Parts', value: 'About $1,600 in off-the-shelf parts' },
            { label: 'Drive', value: '10 motors, top speed about 1.6 m/s' },
            { label: 'Code', value: 'ROS 2 and Python, with a Gazebo simulation' },
        ],
        link: 'JPL Open Source Rover on GitHub',
        closing: 'The design is JPL\u2019s Open Source Rover. Photos: NASA/JPL-Caltech. Built by Nujoom Space Engineers.',
    },
    ar: {
        siteBack: '→ مختبر مهمة نجوم',
        kicker: 'مختبر مهمة نجوم · تفاعلي',
        title: 'ست عجلات، بلا سوست',
        sub: 'نشرت JPL تصميم روفر للمريخ يمكنك بناؤه بنفسك: ست عجلات، بلا سوست، وتعليق يمشي فوق الصخور. سُقه هنا، ثم انزع نظام التعليق وشاهد ما يحدث.',
        heroAlt: 'روفر JPL على شاطئ حصى ليلًا، مضاء بشرائط LED خضراء وزرقاء',
        heroCredit: 'الصورة: NASA/JPL-Caltech',
        controls: {
            heading: 'سُقه فوق الصخور',
            hint: 'اضغط مع الاستمرار على السهم للتحرك، أو استخدم أسهم لوحة المفاتيح. العدّاد يخبرك بعدد العجلات التي ما زالت على الأرض. الصوت يتبع المحركات والصخر تحت العجلات، والزر على الشاشة يسمح لك بإسكاته.',
        },
        chips: { contacts: 'عجلات على الأرض', tilt: 'ميل الجسم' },
        sound: { on: 'الصوت مفعّل', off: 'صامت', turnOn: 'تشغيل الصوت', turnOff: 'إسكات الصوت' },
        back: 'للخلف',
        forward: 'للأمام',
        reset: 'إعادة',
        suspension: 'التعليق',
        modes: { rocker: 'روكر-بوجي', rigid: 'هيكل ثابت' },
        machine: {
            heading: 'ماذا تفعل الأذرع',
            alt: 'منظر جانبي لروفر JPL على ممر، يظهر ذراع الروكر وذراع البوجي',
            caption: 'ذراع الروكر تمتد من الجسم إلى العجلة الأمامية، وطرفها الآخر يحمل البوجي الذي يحمل العجلتين الوسطى والخلفية. الصورة: NASA/JPL-Caltech',
        },
        bullets: [
            'ذراع الروكر تدور عند الجسم. طرفها الأمامي يحمل العجلة الأمامية، وطرفها الخلفي يحمل البوجي، والبوجي يحمل العجلتين الوسطى والخلفية.',
            'كل جانب يتحرك بمفرده، فتهبط عجلة في حفرة دون أن يميل الجسم.',
            'لا سوست ولا ممتصات صدمات. المفاصل هي التي تعمل، ولهذا تزحف روفرات المريخ فوق الصخور دون أن تفقد توازنها.',
        ],
        rockGroup: {
            heading: 'لماذا ست عجلات',
            alt: 'روفر JPL يصعد كومة صخور في حديقة',
            caption: 'ست عجلات، وثلاث نقاط تلامس في أسوأ الحالات، والجسم يبقى أفقيًا. الصورة: NASA/JPL-Caltech',
        },
        realGroup: { heading: 'الروفر الذي تنشره JPL' },
        facts: [
            { label: 'مبني على', value: 'JPL Open Source Rover، نسخة مصغرة من تصميم روفر المريخ ذي العجلات الست' },
            { label: 'القطع', value: 'حوالي ١٦٠٠ دولار من قطع متاحة في السوق' },
            { label: 'الحركة', value: '١٠ محركات، وأقصى سرعة نحو ١.٦ م/ث' },
            { label: 'الكود', value: 'ROS 2 وPython، مع محاكاة Gazebo' },
        ],
        link: 'مشروع JPL على GitHub',
        closing: 'التصميم من JPL Open Source Rover. الصور: NASA/JPL-Caltech. من بناء مهندسي الفضاء نجوم.',
    },
};

const CLIPS = {
    motor: 'audio/sfx-motor.wav',
    gravel: 'audio/sfx-gravel.wav',
    servo: 'audio/sfx-servo.mp3',
    clunk: 'audio/sfx-clunk.mp3',
    click: 'audio/sfx-click.mp3',
};

const LOOPS = ['motor', 'gravel'];

class RoverSound {
    constructor() {
        this.ctx = null;
        this.master = null;
        this.loops = {};
        this.buffers = {};
        this.loading = null;
        this.muted = false;
        this.lastShot = 0;
    }

    unlock() {
        if (this.ctx) {
            if (!this.muted && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
            return this.loading || Promise.resolve();
        }
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return Promise.resolve();
        let ctx;
        try {
            ctx = new Ctor();
        } catch (err) {
            return Promise.resolve();
        }
        this.ctx = ctx;
        const master = ctx.createGain();
        master.gain.value = this.muted ? 0 : 1;
        master.connect(ctx.destination);
        this.master = master;

        this.loading = Promise.all(
            Object.keys(CLIPS).map((name) =>
                fetch(CLIPS[name])
                    .then((res) => {
                        if (!res.ok) throw new Error(`${name}: ${res.status}`);
                        return res.arrayBuffer();
                    })
                    .then((data) => new Promise((resolve, reject) => {
                        const maybe = ctx.decodeAudioData(data, resolve, reject);
                        if (maybe && typeof maybe.then === 'function') maybe.then(resolve, reject);
                    }))
                    .then((buffer) => {
                        this.buffers[name] = buffer;
                    })
                    .catch(() => {
                        // A clip that will not load stays silent; the rest still play.
                    }),
            ),
        ).then(() => {
            if (this.muted) return;
            LOOPS.forEach((name) => this.startLoop(name));
        });
        return this.loading;
    }

    startLoop(name) {
        const ctx = this.ctx;
        const buffer = this.buffers[name];
        if (!ctx || !this.master || !buffer || this.loops[name]) return;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const gain = ctx.createGain();
        gain.gain.value = 0;
        src.connect(gain);
        gain.connect(this.master);
        src.start();
        this.loops[name] = { src, gain };
    }

    setMuted(muted) {
        this.muted = muted;
        const ctx = this.ctx;
        if (!ctx || !this.master) return;
        const now = ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(muted ? 0 : 1, now, 0.03);
        if (muted) {
            LOOPS.forEach((name) => {
                const loop = this.loops[name];
                if (loop) loop.gain.gain.setTargetAtTime(0, now, 0.05);
            });
        } else {
            if (ctx.state === 'suspended') ctx.resume().catch(() => {});
            const ready = this.loading || Promise.resolve();
            ready.then(() => LOOPS.forEach((name) => this.startLoop(name)));
        }
    }

    setDrive(level, rough) {
        const ctx = this.ctx;
        if (!ctx || this.muted) return;
        const now = ctx.currentTime;
        const motor = this.loops.motor;
        if (motor) {
            motor.gain.gain.setTargetAtTime(Math.min(1, level * 1.1) * 0.34, now, 0.09);
            motor.src.playbackRate.setTargetAtTime(0.6 + level * 0.95, now, 0.14);
        }
        const gravel = this.loops.gravel;
        if (gravel) {
            const crunch = Math.min(1, level * 1.2) * (0.18 + 0.82 * rough);
            gravel.gain.gain.setTargetAtTime(crunch * 0.34, now, 0.1);
            gravel.src.playbackRate.setTargetAtTime(0.82 + level * 0.55, now, 0.14);
        }
    }

    shot(name, level, minGapMs = 0) {
        const ctx = this.ctx;
        const buffer = this.buffers[name];
        if (!ctx || !this.master || !buffer || this.muted) return;
        const now = ctx.currentTime;
        if (minGapMs && now * 1000 - this.lastShot < minGapMs) return;
        this.lastShot = now * 1000;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        const gain = ctx.createGain();
        gain.gain.value = level;
        src.connect(gain);
        gain.connect(this.master);
        src.start();
    }

    servo() { this.shot('servo', 0.5); }
    clunk() { this.shot('clunk', 0.45, 220); }
    click() { this.shot('click', 0.35); }
}

/* ---------------------------------------------------------------- language */

const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
const altNodes = Array.from(document.querySelectorAll('[data-i18n-alt]'));
const ariaNodes = Array.from(document.querySelectorAll('[data-i18n-aria]'));
const langButtons = Array.from(document.querySelectorAll('.lang button'));

function lookup(table, path) {
    return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), table);
}

function renderList(lang) {
    const t = copy[lang];
    const bullets = document.getElementById('bullets');
    if (bullets) {
        bullets.innerHTML = '';
        t.bullets.forEach((line) => {
            const li = document.createElement('li');
            li.textContent = line;
            bullets.appendChild(li);
        });
    }
    const facts = document.getElementById('facts');
    if (facts) {
        facts.innerHTML = '';
        t.facts.forEach((fact) => {
            const row = document.createElement('div');
            const dt = document.createElement('dt');
            dt.textContent = fact.label;
            const dd = document.createElement('dd');
            dd.textContent = fact.value;
            row.appendChild(dt);
            row.appendChild(dd);
            facts.appendChild(row);
        });
    }
}

let currentLang = 'en';
let soundMuted = false;

function applyLang(lang) {
    currentLang = lang;
    const t = copy[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    nodes.forEach((el) => {
        const value = lookup(t, el.dataset.i18n);
        if (typeof value === 'string') el.textContent = value;
    });
    altNodes.forEach((el) => {
        const value = lookup(t, el.dataset.i18nAlt);
        if (typeof value === 'string') el.alt = value;
    });
    ariaNodes.forEach((el) => {
        const value = lookup(t, el.dataset.i18nAria);
        if (typeof value === 'string') el.setAttribute('aria-label', value);
    });
    renderList(lang);
    langButtons.forEach((btn) => btn.classList.toggle('on', btn.dataset.lang === lang));
    updateSoundLabel();
    const title = document.getElementById('mode-label');
    if (title) title.textContent = t.suspension;
}

function rememberLang(lang) {
    try {
        localStorage.setItem('nj-rover-lang', lang);
    } catch (err) {
        // Private mode: the choice just does not stick.
    }
}

langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang === 'ar' ? 'ar' : 'en';
        applyLang(lang);
        rememberLang(lang);
    });
});

function initialLang() {
    const asked = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
    if (asked === 'ar' || asked === 'en') return asked;
    try {
        const saved = localStorage.getItem('nj-rover-lang');
        if (saved === 'ar' || saved === 'en') return saved;
    } catch (err) {
        // No storage: fall back to English.
    }
    return 'en';
}

/* ------------------------------------------------------------------- stage */

const stageEl = document.getElementById('stage');
const canvas = document.getElementById('rover-canvas');
const contactsEl = document.getElementById('contacts');
const tiltEl = document.getElementById('tilt');
const soundBtn = document.getElementById('sound');
const soundLabel = document.getElementById('sound-label');
const modeButtons = Array.from(document.querySelectorAll('.switch button'));

const sim = createSim();
const sound = new RoverSound();
let input = 0;
let lastPitch = 0;

function updateSoundLabel() {
    const t = copy[currentLang];
    if (soundLabel) soundLabel.textContent = soundMuted ? t.sound.off : t.sound.on;
    if (soundBtn) {
        soundBtn.setAttribute('aria-pressed', soundMuted ? 'false' : 'true');
        soundBtn.setAttribute('aria-label', soundMuted ? t.sound.turnOn : t.sound.turnOff);
    }
}

function wake() {
    sound.unlock();
}

function setInput(value) {
    input = value;
}

function groundRoughness(x) {
    const slope = Math.abs(surface(x + 26) - surface(x - 26)) / 52;
    const curve = Math.abs(surface(x + 9) - 2 * surface(x) + surface(x - 9)) / 9;
    return Math.min(1, slope * 1.4 + curve * 2.6);
}

function holdButton(el, dir) {
    el.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        wake();
        try {
            el.setPointerCapture(event.pointerId);
        } catch (err) {
            // Capture is a nicety; driving still works without it.
        }
        setInput(dir);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave'].forEach((name) => {
        el.addEventListener(name, () => setInput(0));
    });
}

holdButton(document.getElementById('back-btn'), -1);
holdButton(document.getElementById('fwd-btn'), 1);

document.getElementById('reset-btn').addEventListener('click', () => {
    wake();
    sound.servo();
    sim.x = 20;
    sim.v = 0;
    setInput(0);
});

modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        wake();
        sound.servo();
        const mode = btn.dataset.mode === 'rigid' ? 'rigid' : 'rocker';
        sim.mode = mode;
        modeButtons.forEach((other) => {
            const on = other === btn;
            other.classList.toggle('on', on);
            other.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
    });
});

soundBtn.addEventListener('click', () => {
    soundMuted = !soundMuted;
    sound.unlock();
    sound.setMuted(soundMuted);
    if (!soundMuted) sound.click();
    updateSoundLabel();
});

window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        event.preventDefault();
        wake();
        setInput(1);
    } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        event.preventDefault();
        wake();
        setInput(-1);
    } else if (key === 'r' || key === 'R') {
        sim.x = 20;
        sim.v = 0;
    }
});

window.addEventListener('keyup', (event) => {
    const key = event.key;
    if (key === 'ArrowRight' || key === 'ArrowLeft' || key === 'd' || key === 'D' || key === 'a' || key === 'A') {
        setInput(0);
    }
});

let cssW = 320;
let cssH = 240;

function fit() {
    const ctx = canvas.getContext('2d');
    if (!ctx || !stageEl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cssW = Math.max(240, stageEl.clientWidth);
    cssH = Math.max(180, stageEl.clientHeight);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

if (stageEl) {
    fit();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fit).observe(stageEl);
    else window.addEventListener('resize', fit);
}

let last = 0;
let acc = 0;

function frame(now) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (!last) last = now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    sim.input = input;
    stepSim(sim, dt);
    const telemetry = drawScene(ctx, cssW, cssH, sim, dt);

    sound.setDrive(Math.min(1, Math.abs(sim.v) / 62), groundRoughness(sim.x));
    if (Math.abs(telemetry.pitchDeg - lastPitch) > 1 && Math.abs(sim.v) > 8) sound.clunk();
    lastPitch = telemetry.pitchDeg;

    acc += dt;
    if (acc > 0.1) {
        acc = 0;
        if (contactsEl) {
            contactsEl.textContent = `${telemetry.contacts}/3`;
            contactsEl.classList.toggle('warn', telemetry.contacts < 3);
        }
        if (tiltEl) tiltEl.textContent = `${Math.round(telemetry.pitchDeg)}\u00b0`;
    }
    requestAnimationFrame(frame);
}

requestAnimationFrame(frame);

applyLang(initialLang());
