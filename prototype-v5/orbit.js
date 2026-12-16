/* EUNOMATIX v5 — "inspection orbit" (2D canvas, no sound).
   Threat packets (magenta) drift in from the edge. At the inner inspection ring most are
   sanitised and continue to the core as glacier; some are blocked and burst.
   The seven products ride two rings (AI Defense inside, Threat Detection outside).
   The orbit is pinned beside the opening chapters; setMode() changes what it emphasises:
     hero     → everything, calm
     platform → both fronts, busier traffic
     ai       → AI Defense ring in focus, data being sanitised
     td       → Threat Detection ring in focus, more threats blocked
   Click empty stage space to send a ping: a ripple plus a burst of packets from that point. */
window.EXOrbit = (() => {
  const M = "209,63,144", G = "123,198,204", INK = "238,240,248";
  const TAGS = {
    ok: { ai: ["PII masked", "Secret redacted", "Docs filtered", "Prompt sanitised", "Alias restored"], td: ["Egress passed", "Login verified", "Download clean"] },
    bad: { ai: ["Injection blocked", "Jailbreak denied", "API key stopped"], td: ["Lookalike flagged", "T1059 contained", "C2 beacon cut", "Payload quarantined", "DNS tunnel cut"] }
  };
  const MODE = {
    hero: { ai: .35, td: .35, bad: .24, okTag: .3, every: .42, fam: null },
    platform: { ai: .75, td: .75, bad: .3, okTag: .35, every: .3, fam: null },
    ai: { ai: 1, td: 0, bad: .12, okTag: .55, every: .36, fam: "ai" },
    td: { ai: 0, td: 1, bad: .55, okTag: .15, every: .36, fam: "td" }
  };
  let cv, ctx, wrap, stage, W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = 1;
  let running = false, paused = false, visible = true, last = 0, t = 0, spawnAcc = 0, coreGlow = 0;
  let mode = MODE.hero, modeName = "hero";
  const em = { ai: .35, td: .35 };
  let packets = [], pings = [], tags = [], sparks = [], nodes = [], offs = [];

  const rings = () => ({ r1: R * .3, r2: R * .52, r3: R * .76, r4: R * .97 });
  const pick = a => a[(Math.random() * a.length) | 0];
  const famFor = () => mode.fam || (Math.random() < .5 ? "ai" : "td");

  function resize() {
    const b = wrap.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = b.width; H = b.height; cx = W / 2; cy = H / 2; R = Math.min(W, H) / 2;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!running) draw();
  }

  function spawn(fromR, a, n = 1, spread = 0) {
    for (let i = 0; i < n; i++) {
      packets.push({ r: fromR, a: a + (Math.random() - .5) * spread, v: R * (.09 + Math.random() * .07), curl: (Math.random() - .5) * .35,
        state: "in", bad: Math.random() < mode.bad, fam: famFor(), hist: [] });
    }
  }

  function step(dt) {
    t += dt;
    const { r1 } = rings();
    em.ai += (mode.ai - em.ai) * Math.min(1, dt * 3);
    em.td += (mode.td - em.td) * Math.min(1, dt * 3);
    spawnAcc += dt;
    if (spawnAcc > mode.every) { spawnAcc = 0; spawn(R * (1.02 + Math.random() * .2), Math.random() * Math.PI * 2); }

    for (let i = packets.length - 1; i >= 0; i--) {
      const p = packets[i];
      p.hist.unshift([p.r, p.a]); if (p.hist.length > 9) p.hist.pop();
      p.r -= p.v * dt * (p.state === "clean" ? 1.4 : 1);
      p.a += p.curl * dt;
      if (p.state === "in" && p.r <= r1) {
        const x = cx + Math.cos(p.a) * p.r, y = cy + Math.sin(p.a) * p.r;
        if (p.bad) {
          for (let k = 0; k < 7; k++) sparks.push({ x, y, vx: Math.cos(p.a + Math.PI + (k - 3) * .45) * (30 + Math.random() * 40), vy: Math.sin(p.a + Math.PI + (k - 3) * .45) * (30 + Math.random() * 40), life: 1 });
          tags.push({ x, y, txt: "× " + pick(TAGS.bad[mode.fam || p.fam]), c: M, life: 1.6 });
          packets.splice(i, 1); continue;
        }
        p.state = "clean";
        if (Math.random() < mode.okTag) tags.push({ x, y, txt: "✓ " + pick(TAGS.ok[mode.fam || p.fam]), c: G, life: 1.4 });
      }
      if (p.r < R * .1) { coreGlow = 1; packets.splice(i, 1); }
    }
    if (tags.length > 5) tags.splice(0, tags.length - 5);
    for (let i = pings.length - 1; i >= 0; i--) { pings[i].k += dt / 1.3; if (pings[i].k >= 1) pings.splice(i, 1); }
    for (let i = tags.length - 1; i >= 0; i--) { tags[i].life -= dt; tags[i].y -= 9 * dt; if (tags[i].life <= 0) tags.splice(i, 1); }
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 1.8; if (s.life <= 0) sparks.splice(i, 1); }
    coreGlow = Math.max(0, coreGlow - dt * 1.6);
  }

  function ring(r, rgb, a, w = 1) { ctx.strokeStyle = `rgba(${rgb},${a})`; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); }

  function draw() {
    if (!ctx) return;
    const { r1, r2, r3, r4 } = rings();
    ctx.clearRect(0, 0, W, H);

    /* family rings: brighter (and glacier) when that front is in focus */
    ring(r2, INK, .08); ring(r2, G, em.ai * .45, 1 + em.ai * .6);
    ring(r3, INK, .07); ring(r3, G, em.td * .45, 1 + em.td * .6);
    ring(r4, INK, .12);
    /* inspection ring — dashed glacier, rotating */
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * .25);
    ctx.setLineDash([3, 7]); ctx.strokeStyle = `rgba(${G},.55)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, 0, r1, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    /* outer ticks */
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-t * .02);
    for (let i = 0; i < 120; i++) {
      const a = i / 120 * Math.PI * 2, long = i % 10 === 0;
      ctx.strokeStyle = `rgba(${INK},${long ? .35 : .14})`;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * r4, Math.sin(a) * r4); ctx.lineTo(Math.cos(a) * (r4 - (long ? 10 : 4)), Math.sin(a) * (r4 - (long ? 10 : 4))); ctx.stroke();
    }
    ctx.restore();

    /* radar sweep */
    const sw = (t * Math.PI * 2 / 9) % (Math.PI * 2);
    if (ctx.createConicGradient) {
      const g = ctx.createConicGradient(sw - .9, cx, cy);
      g.addColorStop(0, `rgba(${G},0)`); g.addColorStop(.143, `rgba(${G},.13)`); g.addColorStop(.1435, `rgba(${G},0)`); g.addColorStop(1, `rgba(${G},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r4, sw - .9, sw); ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = `rgba(${G},.4)`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(sw) * r4, cy + Math.sin(sw) * r4); ctx.stroke();

    /* packets with trails */
    packets.forEach(p => {
      const c = p.state === "clean" ? G : M;
      for (let k = 1; k < p.hist.length; k++) {
        const [ra, aa] = p.hist[k - 1], [rb, ab] = p.hist[k];
        ctx.strokeStyle = `rgba(${c},${(1 - k / p.hist.length) * .5})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(aa) * ra, cy + Math.sin(aa) * ra); ctx.lineTo(cx + Math.cos(ab) * rb, cy + Math.sin(ab) * rb); ctx.stroke();
      }
      ctx.fillStyle = `rgb(${c})`; ctx.beginPath(); ctx.arc(cx + Math.cos(p.a) * p.r, cy + Math.sin(p.a) * p.r, 2.3, 0, Math.PI * 2); ctx.fill();
    });
    sparks.forEach(s => { ctx.fillStyle = `rgba(${M},${s.life})`; ctx.fillRect(s.x - 1, s.y - 1, 2, 2); });

    if (coreGlow > 0) ring(R * (.14 + (1 - coreGlow) * .08), G, coreGlow * .6, 1.5);

    pings.forEach(p => {
      const e = 1 - Math.pow(1 - p.k, 3);
      ctx.strokeStyle = `rgba(${G},${(1 - p.k) * .8})`; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(p.x, p.y, 6 + e * 110, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(p.x, p.y, 4 + e * 55, 0, Math.PI * 2); ctx.stroke();
    });

    ctx.font = '500 10.5px "JetBrains Mono", ui-monospace, monospace'; ctx.textBaseline = "middle";
    tags.forEach(g => {
      const txt = g.txt.toUpperCase(), right = g.x > cx, x = right ? g.x + 10 : g.x - 10;
      ctx.textAlign = right ? "left" : "right";
      ctx.fillStyle = `rgba(${g.c},${Math.min(1, g.life)})`; ctx.fillText(txt, x, g.y);
    });
    ctx.textAlign = "left";

    /* product nodes ride the rings; the sweep lights them */
    nodes.forEach(n => {
      const a = n.a0 + t * n.w, r = n.fam === "ai" ? r2 : r3;
      n.el.style.transform = `translate(${cx + Math.cos(a) * r}px, ${cy + Math.sin(a) * r}px)`;
      n.el.classList.toggle("left", Math.cos(a) < -.2);
      const d = Math.abs(((sw - a) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
      n.el.classList.toggle("hit", d < .35);
      n.el.classList.toggle("dim", !!mode.fam && mode.fam !== n.fam);
      n.el.classList.toggle("focus", mode.fam === n.fam);
    });
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, .05); last = now;
    step(dt); draw();
    requestAnimationFrame(loop);
  }
  function start() { if (running || paused || !visible || !ctx) return; running = true; last = performance.now(); requestAnimationFrame(loop); }
  function stop() { running = false; }

  function init() {
    wrap = document.getElementById("orbit"); cv = document.getElementById("orbit-canvas"); stage = document.getElementById("stage");
    if (!cv) return () => {};
    ctx = cv.getContext("2d");
    packets = []; pings = []; tags = []; sparks = []; t = 0;
    let ai = 0, td = 0;
    nodes = [...document.getElementById("orbit-nodes").children].map(el => {
      const fam = el.classList.contains("ai") ? "ai" : "td";
      const i = fam === "ai" ? ai++ : td++;
      return { el, fam, a0: fam === "ai" ? i * Math.PI / 2 + .4 : i * Math.PI * 2 / 3 + 1.1, w: fam === "ai" ? Math.PI * 2 / 160 : -Math.PI * 2 / 120 };
    });
    const ro = new ResizeObserver(resize); ro.observe(wrap); resize();
    for (let i = 0; i < 9; i++) spawn(R * (.45 + Math.random() * .6), Math.random() * Math.PI * 2);
    packets.forEach(p => { if (p.r < rings().r1 * 1.1) p.r = rings().r1 * 1.2; });
    step(0); draw();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
    io.observe(wrap);

    const onClick = e => {
      if (paused || e.target.closest("a, button")) return;
      const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
      if (x < -40 || y < -40 || x > W + 40 || y > H + 40) return;
      pings.push({ x, y, k: 0 });
      const dx = x - cx, dy = y - cy;
      spawn(Math.max(Math.hypot(dx, dy), rings().r1 + 20), Math.atan2(dy, dx), 5, .5);
      if (!running) { step(0); draw(); start(); }
    };
    stage.addEventListener("click", onClick);
    start();
    return () => { stop(); ro.disconnect(); io.disconnect(); stage.removeEventListener("click", onClick); ctx = null; };
  }

  function setMode(name) {
    if (!MODE[name] || name === modeName) return;
    modeName = name; mode = MODE[name];
    if (!running && ctx) { em.ai = mode.ai; em.td = mode.td; draw(); }
  }
  function pause(still) { paused = still; if (still) stop(); else start(); }
  return { init, pause, setMode };
})();
