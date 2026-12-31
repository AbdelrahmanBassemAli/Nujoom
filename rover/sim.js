const WHEEL_R = 17;
const FRONT_X = -56;
const MID_X = 12;
const REAR_X = 62;
const RP_FLAT = { x: -14, y: 34 };
const BP_FLAT = { x: 37, y: 34 };
const ROCKER_FRONT_ARM = Math.hypot(FRONT_X - RP_FLAT.x, WHEEL_R - RP_FLAT.y);
const ROCKER_REAR_ARM = BP_FLAT.x - RP_FLAT.x;
const BOGIE_ARM = Math.hypot(MID_X - BP_FLAT.x, WHEEL_R - BP_FLAT.y);
const BODY_OFFSET = { x: 8, y: 24 };
const ROCKER_REST = Math.atan2(WHEEL_R - RP_FLAT.y, FRONT_X - RP_FLAT.x);
const RIGID_WHEELS = [
  { x: FRONT_X - RP_FLAT.x, y: WHEEL_R - RP_FLAT.y },
  { x: MID_X - RP_FLAT.x, y: WHEEL_R - RP_FLAT.y },
  { x: REAR_X - RP_FLAT.x, y: WHEEL_R - RP_FLAT.y }
];
const ROCKS = [];
function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}
(function buildRocks() {
  const hand = [[125, 14], [300, 20], [470, 15], [640, 22]];
  for (const [x, r] of hand) ROCKS.push({ x, r, tone: hash(x) });
  for (let i = 0; i < 34; i += 1) {
    const x = 800 + i * 210 + hash(i * 3.1) * 110;
    const r = 8 + hash(i * 5.7) * 12;
    ROCKS.push({ x, r, tone: hash(i * 9.3) });
  }
})();
function hBase(x) {
  return 3.4 * Math.sin(x / 165) + 2.2 * Math.sin(x / 71 + 1.7) + 1 * Math.sin(x / 29 + 0.4);
}
function rockAmp(rock, x) {
  const ax = rock.r * 1.7;
  const t = (x - rock.x) / ax;
  const at = Math.abs(t);
  if (at >= 1) return 0;
  const dome = Math.sqrt(1 - t * t);
  const taper = at < 0.72 ? 1 : Math.cos((at - 0.72) / 0.28 * (Math.PI / 2));
  return rock.r * 0.98 * dome * taper;
}
function surface(x) {
  let amp = 0;
  for (let i = 0; i < ROCKS.length; i += 1) {
    const a = rockAmp(ROCKS[i], x);
    if (a > amp) amp = a;
  }
  return hBase(x) + amp;
}
function createSim() {
  return { x: 20, v: 0, spin: 0, mode: "rocker", input: 0, dust: [], emit: 0, prev: { rocker: null, pitch: 0 }, view: null };
}
function stepSim(sim, dt) {
  const target = sim.input * 62;
  sim.v += (target - sim.v) * Math.min(1, dt * 5);
  sim.x += sim.v * dt;
  if (sim.x < -240) {
    sim.x = -240;
    sim.v = 0;
  }
  if (sim.x > 5900) {
    sim.x = 5900;
    sim.v = 0;
  }
  sim.spin += sim.v * dt / WHEEL_R;
  sim.emit += dt;
  if (Math.abs(sim.v) > 14 && sim.emit > 0.05) {
    sim.emit = 0;
    const bx = sim.x + REAR_X;
    sim.dust.push({
      x: bx,
      y: surface(bx) + 2,
      vx: -sim.v * 0.25 - 6,
      vy: 10 + Math.random() * 16,
      life: 1,
      size: 1.5 + Math.random() * 2.5
    });
    if (sim.dust.length > 60) sim.dust.shift();
  }
  for (const d of sim.dust) {
    d.x += d.vx * dt;
    d.y += d.vy * dt;
    d.vy -= 22 * dt;
    d.life -= dt * 0.85;
  }
  sim.dust = sim.dust.filter((d) => d.life > 0);
}
function rot(p, a) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c };
}
function circleHits(a, ra, b, rb) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy);
  if (d > ra + rb || d < Math.abs(ra - rb) || d === 0) return [];
  const along = (ra * ra - rb * rb + d * d) / (2 * d);
  const h2 = ra * ra - along * along;
  if (h2 < 0) return [];
  const h = Math.sqrt(h2);
  const mx = a.x + dx * along / d;
  const my = a.y + dy * along / d;
  return [
    { x: mx + h * -dy / d, y: my + h * dx / d },
    { x: mx - h * -dy / d, y: my - h * dx / d }
  ];
}
function poseRocker(x, prevRocker) {
  const front = { x: x + FRONT_X, y: surface(x + FRONT_X) + WHEEL_R };
  const mid = { x: x + MID_X, y: surface(x + MID_X) + WHEEL_R };
  const rear = { x: x + REAR_X, y: surface(x + REAR_X) + WHEEL_R };
  const dx = rear.x - mid.x;
  const dy = rear.y - mid.y;
  const d = Math.hypot(dx, dy) || 1;
  const half = Math.min(d / 2, BOGIE_ARM - 0.01);
  const lift = Math.sqrt(Math.max(0, BOGIE_ARM * BOGIE_ARM - half * half));
  let nx = -dy / d;
  let ny = dx / d;
  if (ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  const bogie = { x: (mid.x + rear.x) / 2 + nx * lift, y: (mid.y + rear.y) / 2 + ny * lift };
  const hits = circleHits(front, ROCKER_FRONT_ARM, bogie, ROCKER_REAR_ARM);
  let rocker;
  if (hits.length === 0) {
    const dx2 = bogie.x - front.x;
    const dy2 = bogie.y - front.y;
    const d2 = Math.hypot(dx2, dy2) || 1;
    const t = Math.min(1, ROCKER_FRONT_ARM / d2);
    rocker = { x: front.x + dx2 * t, y: front.y + dy2 * t };
  } else {
    rocker = hits[0].y > hits[1].y ? hits[0] : hits[1];
  }
  const armX = front.x - rocker.x;
  const armY = front.y - rocker.y;
  const restX = FRONT_X - RP_FLAT.x;
  const restY = WHEEL_R - RP_FLAT.y;
  const pitch = Math.atan2(restX * armY - restY * armX, restX * armX + restY * armY);
  const body = { x: rocker.x + rot(BODY_OFFSET, pitch).x, y: rocker.y + rot(BODY_OFFSET, pitch).y };
  return { front, mid, rear, rocker, bogie, body, pitch, contacts: 3, maxGap: 0 };
}
function poseRigid(x, prevPitch) {
  const pivotX = x + RP_FLAT.x;
  const candidates = [];
  let lowest = 1e9;
  for (let i = 0; i <= 48; i += 1) {
    const pitch = -0.55 + 1.1 * i / 48;
    let need = -1e9;
    const wheels2 = [];
    for (const w of RIGID_WHEELS) {
      const r = rot(w, pitch);
      const wx = pivotX + r.x;
      const wy = r.y;
      wheels2.push({ x: wx, y: wy });
      need = Math.max(need, surface(wx) + WHEEL_R - wy);
    }
    candidates.push({ rp: { x: pivotX, y: need }, pitch, wheels: wheels2 });
    lowest = Math.min(lowest, need);
  }
  let chosen = candidates[0];
  let bestScore = Infinity;
  for (const c of candidates) {
    if (c.rp.y > lowest + 0.8) continue;
    const score = Math.abs(c.pitch - prevPitch);
    if (score < bestScore) {
      bestScore = score;
      chosen = c;
    }
  }
  const rp = chosen.rp;
  const wheels = chosen.wheels.map((w) => ({ x: w.x, y: w.y + rp.y }));
  let contacts = 0;
  let maxGap = 0;
  for (const w of wheels) {
    const gap = w.y - WHEEL_R - surface(w.x);
    if (Math.abs(gap) < 2.5) contacts += 1;
    maxGap = Math.max(maxGap, gap);
  }
  const off = rot(BODY_OFFSET, chosen.pitch);
  return {
    front: wheels[0],
    mid: wheels[1],
    rear: wheels[2],
    rocker: rp,
    bogie: { x: rp.x + rot({ x: BP_FLAT.x - RP_FLAT.x, y: BP_FLAT.y - RP_FLAT.y }, chosen.pitch).x, y: rp.y + rot({ x: BP_FLAT.x - RP_FLAT.x, y: BP_FLAT.y - RP_FLAT.y }, chosen.pitch).y },
    body: { x: rp.x + off.x, y: rp.y + off.y },
    pitch: chosen.pitch,
    contacts,
    maxGap: Math.max(0, maxGap)
  };
}
function poseOf(sim) {
  const pose = sim.mode === "rocker" ? poseRocker(sim.x, sim.prev.rocker) : poseRigid(sim.x, sim.prev.pitch);
  sim.prev.rocker = pose.rocker;
  sim.prev.pitch = pose.pitch;
  return pose;
}
const STARS = [];
for (let i = 0; i < 110; i += 1) {
  STARS.push({ x: hash(i * 1.7), y: hash(i * 2.3) * 0.78, r: 0.4 + hash(i * 3.9) * 1.1, a: 0.25 + hash(i * 5.1) * 0.7 });
}
function drawScene(ctx, W, H, sim, dt = 1 / 60) {
  const S = Math.min(2.3, Math.max(0.95, Math.min(W / 340, H / 170)));
  const groundY = H * 0.8;
  const camX = sim.x;
  const toX = (wx) => (wx - camX) * S + W * 0.42;
  const toY = (wy) => groundY - wy * S;
  const pose = poseOf(sim);
  const k = Math.min(1, dt * 22);
  if (!sim.view) sim.view = { x: pose.body.x, y: pose.body.y, pitch: pose.pitch };
  sim.view.x += (pose.body.x - sim.view.x) * k;
  sim.view.y += (pose.body.y - sim.view.y) * k;
  sim.view.pitch += (pose.pitch - sim.view.pitch) * k;
  const sky = ctx.createLinearGradient(0, 0, 0, groundY + 20);
  sky.addColorStop(0, "#03060f");
  sky.addColorStop(0.5, "#0a1430");
  sky.addColorStop(0.86, "#1d2036");
  sky.addColorStop(1, "#3a2a33");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  for (const s of STARS) {
    const sx = ((s.x * W * 1.4 - camX * 0.06) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * 0.2;
    const sy = s.y * groundY * 0.9;
    ctx.globalAlpha = s.a;
    ctx.fillStyle = "#dbe9ff";
    ctx.beginPath();
    ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const ex = W * 0.8;
  const ey = groundY * 0.26;
  const er = Math.max(6, 9.5 * S);
  const glow = ctx.createRadialGradient(ex, ey, er * 0.4, ex, ey, er * 3.6);
  glow.addColorStop(0, "rgba(120,180,255,0.2)");
  glow.addColorStop(1, "rgba(120,180,255,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(ex, ey, er * 3.6, 0, Math.PI * 2);
  ctx.fill();
  const earth = ctx.createRadialGradient(ex - er * 0.35, ey - er * 0.4, er * 0.15, ex, ey, er);
  earth.addColorStop(0, "#cfe6ff");
  earth.addColorStop(0.55, "#4f8ed8");
  earth.addColorStop(1, "#17325e");
  ctx.fillStyle = earth;
  ctx.beginPath();
  ctx.arc(ex, ey, er, 0, Math.PI * 2);
  ctx.fill();
  const haze = ctx.createLinearGradient(0, groundY - 70 * S, 0, groundY + 8);
  haze.addColorStop(0, "rgba(196,120,74,0)");
  haze.addColorStop(0.62, "rgba(196,120,74,0.16)");
  haze.addColorStop(1, "rgba(226,150,96,0.3)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, groundY - 70 * S, W, 70 * S + 8);
  for (const layer of [
    { lift: 1, alpha: 0.34, tint: "92,74,86", speed: 0.16 },
    { lift: 0.52, alpha: 0.55, tint: "86,48,38", speed: 0.34 }
  ]) {
    ctx.beginPath();
    ctx.moveTo(-4, groundY + 30);
    for (let sx = -4; sx <= W + 6; sx += 8) {
      const wx = camX * layer.speed + (sx - W * 0.42) / S;
      const ry = groundY - (18 + 11 * Math.sin(wx / 210 + 1.2) + 6 * Math.sin(wx / 63 + 0.4) + 3 * Math.sin(wx / 29)) * S * 0.62 * layer.lift;
      ctx.lineTo(sx, ry);
    }
    ctx.lineTo(W + 6, groundY + 30);
    ctx.closePath();
    ctx.fillStyle = `rgba(${layer.tint},${layer.alpha})`;
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(-4, H + 4);
  for (let sx = -4; sx <= W + 6; sx += 4) {
    const wx = camX + (sx - W * 0.42) / S;
    ctx.lineTo(sx, toY(surface(wx)));
  }
  ctx.lineTo(W + 6, H + 4);
  ctx.closePath();
  const soil = ctx.createLinearGradient(0, groundY - 40 * S, 0, H);
  soil.addColorStop(0, "#a04d2a");
  soil.addColorStop(0.3, "#6d2e1a");
  soil.addColorStop(1, "#210a05");
  ctx.fillStyle = soil;
  ctx.fill();
  ctx.beginPath();
  for (let sx = -4; sx <= W + 6; sx += 4) {
    const wx = camX + (sx - W * 0.42) / S;
    const y = toY(surface(wx));
    if (sx === -4) ctx.moveTo(sx, y);
    else ctx.lineTo(sx, y);
  }
  ctx.strokeStyle = "rgba(255,196,140,0.7)";
  ctx.lineWidth = Math.max(1.2, 1.6 * S);
  ctx.stroke();
  for (let i = 0; i < 240; i += 1) {
    const wx = Math.floor(camX / 34) * 34 - 60 + i * 3.4 + hash(i * 2.1) * 3;
    const sx = toX(wx);
    if (sx < -6 || sx > W + 6) continue;
    const gy = toY(surface(wx));
    const r = (0.5 + hash(i * 4.3) * 1.5) * S;
    ctx.globalAlpha = 0.25 + hash(i * 7.7) * 0.4;
    ctx.fillStyle = hash(i * 3.3) > 0.6 ? "rgba(255,206,160,0.9)" : "rgba(48,17,8,0.9)";
    ctx.beginPath();
    ctx.ellipse(sx, gy + (2 + hash(i * 5.9) * 16) * S, r * 1.4, r * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (let band = 1; band <= 3; band += 1) {
    const drop = 9 + band * 11;
    ctx.beginPath();
    for (let sx = -4; sx <= W + 6; sx += 6) {
      const wx = camX + (sx - W * 0.42) / S;
      const y = toY(surface(wx) - drop - 3 * Math.sin(wx / 55 + band));
      if (sx === -4) ctx.moveTo(sx, y);
      else ctx.lineTo(sx, y);
    }
    ctx.strokeStyle = `rgba(40,14,6,${0.16 - band * 0.03})`;
    ctx.lineWidth = 2 + band;
    ctx.stroke();
  }
  if (sim.x > 26) {
    const from = 20;
    const to = sim.x - 6;
    if (to > from) {
      ctx.beginPath();
      for (let wx = from; wx <= to; wx += 3) {
        const y = toY(surface(wx)) + 1;
        if (wx === from) ctx.moveTo(toX(wx), y);
        else ctx.lineTo(toX(wx), y);
      }
      ctx.strokeStyle = "rgba(28,9,3,0.34)";
      ctx.lineWidth = Math.max(4, WHEEL_R * 1.5 * S);
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,186,132,0.1)";
      ctx.lineWidth = Math.max(1, 1.6 * S);
      ctx.stroke();
    }
  }
  for (const rock of ROCKS) {
    const ax = rock.r * 1.7 * S;
    const sx = toX(rock.x);
    if (sx + ax < -20 || sx - ax > W + 20) continue;
    const light = 40 + rock.tone * 14;
    ctx.beginPath();
    let first = true;
    for (let i = 0; i <= 22; i += 1) {
      const wx = rock.x - rock.r * 1.7 + rock.r * 3.4 * i / 22;
      const y = toY(hBase(wx) + rockAmp(rock, wx)) + Math.sin(wx * 1.9 + rock.tone * 12) * 0.7 * S;
      if (first) {
        ctx.moveTo(toX(wx), y);
        first = false;
      } else {
        ctx.lineTo(toX(wx), y);
      }
    }
    for (let i = 22; i >= 0; i -= 1) {
      const wx = rock.x - rock.r * 1.7 + rock.r * 3.4 * i / 22;
      ctx.lineTo(toX(wx), toY(hBase(wx)));
    }
    ctx.closePath();
    const g = ctx.createLinearGradient(sx - ax, toY(hBase(rock.x) + rock.r), sx + ax, toY(hBase(rock.x)));
    g.addColorStop(0, `hsl(20 46% ${light + 6}%)`);
    g.addColorStop(0.55, `hsl(16 44% ${light}%)`);
    g.addColorStop(1, `hsl(12 42% ${light - 12}%)`);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "rgba(28,10,4,0.22)";
    for (let k2 = 0; k2 < 5; k2 += 1) {
      const fx2 = rock.x - rock.r + (rock.tone * 13 + k2 * 3.7) % 1 * rock.r * 2;
      const fy2 = hBase(rock.x) + rockAmp(rock, fx2) * (0.15 + (rock.tone * 7 + k2) % 1 * 0.6);
      ctx.beginPath();
      ctx.ellipse(toX(fx2), toY(fy2), Math.max(1, rock.r * 0.16 * S), Math.max(0.8, rock.r * 0.11 * S), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(34,12,6,0.45)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let i = 0; i <= 22; i += 1) {
      const wx = rock.x - rock.r * 1.7 + rock.r * 3.4 * i / 22;
      const y = toY(hBase(wx) + rockAmp(rock, wx));
      if (i === 0) ctx.moveTo(toX(wx), y);
      else ctx.lineTo(toX(wx), y);
    }
    ctx.stroke();
  }
  for (const d of sim.dust) {
    ctx.globalAlpha = Math.max(0, d.life) * 0.5;
    ctx.fillStyle = "#e0b48c";
    ctx.beginPath();
    ctx.arc(toX(d.x), toY(d.y), d.size * S, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const p = pose;
  const px = (pt) => toX(pt.x);
  const py = (pt) => toY(pt.y);
  const fx = (pt) => px(pt) - 5.5 * S;
  const fy = (pt) => py(pt) - 6.5 * S;
  const farR = WHEEL_R * 0.9 * S;
  const farArms = () => {
    ctx.beginPath();
    ctx.moveTo(fx(p.rocker), fy(p.rocker));
    ctx.lineTo(fx(p.front), fy(p.front));
    ctx.moveTo(fx(p.rocker), fy(p.rocker));
    ctx.lineTo(fx(p.bogie), fy(p.bogie));
    ctx.moveTo(fx(p.bogie), fy(p.bogie));
    ctx.lineTo(fx(p.mid), fy(p.mid));
    ctx.moveTo(fx(p.bogie), fy(p.bogie));
    ctx.lineTo(fx(p.rear), fy(p.rear));
  };
  ctx.lineCap = "round";
  farArms();
  ctx.strokeStyle = "#06090f";
  ctx.lineWidth = Math.max(6, 8.6 * S);
  ctx.stroke();
  farArms();
  ctx.strokeStyle = "#3f4857";
  ctx.lineWidth = Math.max(3, 4 * S);
  ctx.stroke();
  for (const w of [p.front, p.mid, p.rear]) {
    const cx = fx(w);
    const cy = fy(w);
    const g = ctx.createRadialGradient(cx - farR * 0.3, cy - farR * 0.35, farR * 0.15, cx, cy, farR);
    g.addColorStop(0, "#242b3a");
    g.addColorStop(1, "#090d15");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, farR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(5,8,13,0.9)";
    ctx.lineWidth = Math.max(1, 1.3 * S);
    ctx.stroke();
    ctx.strokeStyle = "rgba(118,134,158,0.3)";
    ctx.beginPath();
    ctx.arc(cx, cy, farR * 0.6, 0, Math.PI * 2);
    ctx.stroke();
  }
  const shX = px(p.body);
  const shY = toY(surface(p.body.x)) + 2;
  const shR = 52 * S;
  const sh = ctx.createRadialGradient(shX, shY, 1, shX, shY, shR);
  sh.addColorStop(0, "rgba(12,5,2,0.45)");
  sh.addColorStop(1, "rgba(12,5,2,0)");
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(shX, shY, shR, shR * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();
  const arms = () => {
    ctx.beginPath();
    ctx.moveTo(px(p.rocker), py(p.rocker));
    ctx.lineTo(px(p.front), py(p.front));
    ctx.moveTo(px(p.rocker), py(p.rocker));
    ctx.lineTo(px(p.bogie), py(p.bogie));
    ctx.moveTo(px(p.bogie), py(p.bogie));
    ctx.lineTo(px(p.mid), py(p.mid));
    ctx.moveTo(px(p.bogie), py(p.bogie));
    ctx.lineTo(px(p.rear), py(p.rear));
  };
  ctx.lineCap = "round";
  arms();
  ctx.strokeStyle = "#0b0f18";
  ctx.lineWidth = Math.max(7, 9.5 * S);
  ctx.stroke();
  arms();
  const metal = ctx.createLinearGradient(0, py(p.rocker) - 8, 0, py(p.rocker) + 8);
  metal.addColorStop(0, "#c3cedd");
  metal.addColorStop(1, "#7e8b9e");
  ctx.strokeStyle = metal;
  ctx.lineWidth = Math.max(4, 5.5 * S);
  ctx.stroke();
  for (const w of [p.front, p.mid, p.rear]) {
    const gap = w.y - WHEEL_R - surface(w.x);
    if (gap > 4) continue;
    ctx.fillStyle = "rgba(20,8,4,0.32)";
    ctx.beginPath();
    ctx.ellipse(px(w), toY(surface(w.x)) + 1, WHEEL_R * 1.05 * S, WHEEL_R * 0.26 * S, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const w of [p.front, p.mid, p.rear]) {
    const cx = px(w);
    const cy = py(w);
    const r = WHEEL_R * S;
    const wheelG = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.15, cx, cy, r);
    wheelG.addColorStop(0, "#333c4e");
    wheelG.addColorStop(1, "#141a26");
    ctx.fillStyle = wheelG;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#080c14";
    ctx.lineWidth = Math.max(1.4, 1.8 * S);
    ctx.stroke();
    ctx.strokeStyle = "#5b6880";
    ctx.lineWidth = Math.max(1.2, 1.5 * S);
    for (let i = 0; i < 14; i += 1) {
      const a = sim.spin + i * Math.PI / 7;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * 0.87, cy + Math.sin(a) * r * 0.87);
      ctx.lineTo(cx + Math.cos(a) * r * 0.99, cy + Math.sin(a) * r * 0.99);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,198,152,0.45)";
    ctx.lineWidth = Math.max(1, 1.3 * S);
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.95, Math.PI * 1.04, Math.PI * 1.52);
    ctx.stroke();
    ctx.strokeStyle = "rgba(150,168,192,0.55)";
    ctx.lineWidth = Math.max(1, 1.1 * S);
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(126,142,166,0.55)";
    for (let i = 0; i < 6; i += 1) {
      const a = sim.spin + i * Math.PI / 3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
      ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
      ctx.stroke();
    }
    ctx.fillStyle = "#9aa7bb";
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#56e4ff";
    ctx.lineWidth = Math.max(1.6, 2 * S);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(sim.spin) * r * 0.3, cy + Math.sin(sim.spin) * r * 0.3);
    ctx.lineTo(cx + Math.cos(sim.spin) * r * 0.66, cy + Math.sin(sim.spin) * r * 0.66);
    ctx.stroke();
  }
  if (sim.mode === "rigid") {
    for (const w of [p.front, p.mid, p.rear]) {
      const gap = w.y - WHEEL_R - surface(w.x);
      if (gap > 3) {
        ctx.strokeStyle = "rgba(255,212,121,0.9)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(px(w), py(w) + WHEEL_R * S);
        ctx.lineTo(px(w), toY(surface(w.x)));
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }
  ctx.save();
  const view = sim.view;
  ctx.translate(toX(view.x), toY(view.y));
  ctx.rotate(-view.pitch);
  const bw = 84 * S;
  const bh = 32 * S;
  const bodyG = ctx.createLinearGradient(0, -bh * 0.5, 0, bh * 0.5);
  bodyG.addColorStop(0, "#eef2f8");
  bodyG.addColorStop(0.35, "#c8d1de");
  bodyG.addColorStop(0.75, "#96a1b2");
  bodyG.addColorStop(1, "#6b7484");
  ctx.fillStyle = bodyG;
  ctx.strokeStyle = "#080c13";
  ctx.lineWidth = Math.max(1.4, 1.7 * S);
  roundRect(ctx, -bw * 0.5, -bh * 0.5, bw, bh, 3.5 * S);
  ctx.fill();
  ctx.stroke();
  ctx.save();
  roundRect(ctx, -bw * 0.5, -bh * 0.5, bw, bh, 3.5 * S);
  ctx.clip();
  ctx.fillStyle = "#0d121b";
  ctx.fillRect(-bw * 0.5, -bh * 0.06, bw, bh * 0.34);
  ctx.fillStyle = "#1b2331";
  ctx.fillRect(-bw * 0.43, bh * 0.01, bw * 0.27, bh * 0.19);
  ctx.fillStyle = "#33240f";
  ctx.fillRect(bw * 0.01, -bh * 0.01, bw * 0.31, bh * 0.21);
  ctx.fillStyle = "#ffd479";
  ctx.fillRect(-bw * 0.4, bh * 0.06, 1.7 * S, 1.7 * S);
  ctx.fillStyle = "#56e4ff";
  ctx.fillRect(bw * 0.26, bh * 0.04, 1.7 * S, 1.7 * S);
  const foil = ctx.createLinearGradient(-bw * 0.5, bh * 0.28, bw * 0.5, bh * 0.5);
  foil.addColorStop(0, "#a8761f");
  foil.addColorStop(0.3, "#e2b558");
  foil.addColorStop(0.62, "#9c6b1b");
  foil.addColorStop(1, "#cfa040");
  ctx.fillStyle = foil;
  ctx.fillRect(-bw * 0.5, bh * 0.28, bw, bh * 0.24);
  ctx.strokeStyle = "rgba(74,48,8,0.34)";
  ctx.lineWidth = Math.max(0.6, 0.7 * S);
  for (let i = 0; i < 9; i += 1) {
    const x = -bw * 0.48 + bw * 0.96 * i / 9;
    ctx.beginPath();
    ctx.moveTo(x, bh * 0.29);
    ctx.lineTo(x + 2.6 * S, bh * 0.5);
    ctx.stroke();
  }
  ctx.fillStyle = "#0d1938";
  ctx.fillRect(-bw * 0.46, -bh * 0.46, bw * 0.92, bh * 0.4);
  ctx.strokeStyle = "rgba(120,160,215,0.22)";
  ctx.lineWidth = Math.max(0.6, 0.7 * S);
  for (let i = 1; i < 6; i += 1) {
    const gx = -bw * 0.46 + bw * 0.92 * i / 6;
    ctx.beginPath();
    ctx.moveTo(gx, -bh * 0.46);
    ctx.lineTo(gx, -bh * 0.06);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-bw * 0.46, -bh * 0.26);
  ctx.lineTo(bw * 0.46, -bh * 0.26);
  ctx.stroke();
  ctx.strokeStyle = "rgba(176,205,240,0.4)";
  ctx.lineWidth = Math.max(0.8, 1 * S);
  ctx.strokeRect(-bw * 0.46, -bh * 0.46, bw * 0.92, bh * 0.4);
  ctx.restore();
  ctx.strokeStyle = "rgba(255,214,172,0.55)";
  ctx.lineWidth = Math.max(1, 1.3 * S);
  ctx.beginPath();
  ctx.moveTo(-bw * 0.45, -bh * 0.5 + 1.2 * S);
  ctx.lineTo(bw * 0.45, -bh * 0.5 + 1.2 * S);
  ctx.stroke();
  ctx.strokeStyle = "#cfd8e3";
  ctx.lineWidth = Math.max(2, 2.4 * S);
  ctx.beginPath();
  ctx.moveTo(bw * 0.26, -bh * 0.5);
  ctx.lineTo(bw * 0.26, -bh * 1.15);
  ctx.stroke();
  ctx.fillStyle = "#dfe7f2";
  ctx.strokeStyle = "#0f1420";
  ctx.lineWidth = 1.2;
  roundRect(ctx, bw * 0.26 - 7 * S, -bh * 1.15 - 6 * S, 14 * S, 8 * S, 2 * S);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#56e4ff";
  ctx.beginPath();
  ctx.arc(bw * 0.26 - 2.6 * S, -bh * 1.15 - 2 * S, 1.5 * S, 0, Math.PI * 2);
  ctx.arc(bw * 0.26 + 2.6 * S, -bh * 1.15 - 2 * S, 1.5 * S, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#cfd8e3";
  ctx.lineWidth = Math.max(1, 1.3 * S);
  ctx.beginPath();
  ctx.moveTo(-bw * 0.3, -bh * 0.5);
  ctx.lineTo(-bw * 0.34, -bh * 1.35);
  ctx.stroke();
  ctx.fillStyle = "#ac8bff";
  ctx.beginPath();
  ctx.arc(-bw * 0.34, -bh * 1.35, 2.4 * S, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  for (const j of [p.rocker, p.bogie]) {
    ctx.fillStyle = "#0f1420";
    ctx.beginPath();
    ctx.arc(px(j), py(j), Math.max(2.6, 3.4 * S), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffd479";
    ctx.beginPath();
    ctx.arc(px(j), py(j), Math.max(1, 1.4 * S), 0, Math.PI * 2);
    ctx.fill();
  }
  const vig = ctx.createRadialGradient(W * 0.5, H * 0.48, Math.min(W, H) * 0.28, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(2,4,10,0.6)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
  const grain = grainPattern(ctx);
  if (grain) {
    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = 0.07;
    ctx.fillStyle = grain;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
  return {
    contacts: pose.contacts,
    pitchDeg: -pose.pitch * 180 / Math.PI,
    // nose up is positive
    maxGap: pose.maxGap
  };
}
let grainTile = null;
function grainPattern(ctx) {
  if (!grainTile) {
    const tile = document.createElement("canvas");
    tile.width = 64;
    tile.height = 64;
    const g = tile.getContext("2d");
    if (!g) return null;
    const img = g.createImageData(64, 64);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 128 + (Math.random() * 2 - 1) * 52;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    grainTile = tile;
  }
  return ctx.createPattern(grainTile, "repeat");
}
function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}
export {
  createSim,
  drawScene,
  poseOf,
  stepSim,
  surface
};
