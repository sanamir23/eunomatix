/* Motion & effects: hero prism canvas, decode text, spotlight, footer fit, advisory carousel */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPEC = ["#F194B9", "#D13F90", "#A24BB0", "#7B6FC4", "#4C3F88", "#7BC6CC"];

  /* ---------- HERO: prism light + perspective grid + data packets ----------
     Static layers are pre-rendered offscreen; each frame only composites them
     and draws a handful of cheap moving marks, capped at ~40fps. */
  function heroCanvas(hero) {
    const cv = document.createElement("canvas");
    cv.className = "hero-canvas";
    hero.prepend(cv);
    const ctx = cv.getContext("2d");
    const markEl = hero.querySelector(".hero-mark");
    let W = 0, H = 0, dpr = 1, mx = .5, my = .5, raf = 0, last = 0, visible = true;
    let cx = 0, cy = 0, horizon = 0, vx = 0, base = .32;
    const spread = .085, COLS = 26;
    let packets = [], dust = [], gridL, alive = true;

    const off = (w, h) => { const c = document.createElement("canvas"); c.width = w * dpr; c.height = h * dpr; const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, x]; };
    const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, a).toFixed(3)})`; };

    function measure() {
      if (markEl) {
        const r = markEl.getBoundingClientRect(), h = hero.getBoundingClientRect();
        cx = r.left - h.left + r.width / 2; cy = r.top - h.top + r.height / 2;
      } else { cx = W * .72; cy = H * .4; }
    }

    function build() {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measure();
      horizon = H * .56; vx = W * .5;

      // floor: converging lines (static)
      let g; [gridL, g] = off(W, H);
      const fade = g.createLinearGradient(0, horizon, 0, H);
      fade.addColorStop(0, "rgba(255,255,255,0)"); fade.addColorStop(1, "rgba(255,255,255,.09)");
      g.strokeStyle = fade; g.lineWidth = 1;
      for (let i = -COLS; i <= COLS; i++) { g.beginPath(); g.moveTo(vx, horizon); g.lineTo(vx + i * (W / COLS) * 2.2, H); g.stroke(); }

      dust = Array.from({ length: Math.round(W / 24) }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .3 + Math.random() * .9, s: Math.random() * 1.4 + .6 }));
    }

    function draw(now) {
      if (!alive) return;
      if (!reduce && visible) raf = requestAnimationFrame(draw);
      if (now - last < 24 && !reduce) return;          // ~40fps cap
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, W, H);

      ctx.drawImage(gridL, 0, 0, W, H);
      // horizontal floor lines scrolling toward the viewer
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 1;
      const o = (t * .35) % 1;
      for (let k = 0; k < 14; k++) {
        const pr = Math.pow((k + o) / 14, 2.4), y = horizon + pr * (H - horizon);
        ctx.globalAlpha = pr; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // packets along floor lines (solid strokes, no per-frame gradients)
      if (!reduce && Math.random() < .09 && packets.length < 22) packets.push({ i: Math.round((Math.random() - .5) * COLS * 1.2), p: 0, v: .0025 + Math.random() * .004, c: SPEC[(Math.random() * SPEC.length) | 0] });
      packets = packets.filter(k => k.p < 1);
      ctx.lineCap = "round";
      for (const k of packets) {
        k.p += k.v * (1 + k.p * 3);
        const e = Math.pow(k.p, 2.2), et = Math.pow(Math.max(0, k.p - .05), 2.2), dx = k.i * (W / COLS) * 2.2;
        ctx.strokeStyle = k.c; ctx.globalAlpha = .85; ctx.lineWidth = 1 + e * 2.5;
        ctx.beginPath(); ctx.moveTo(vx + dx * et, horizon + et * (H - horizon)); ctx.lineTo(vx + dx * e, horizon + e * (H - horizon)); ctx.stroke();
      }

      // dust with parallax; dots inside the fan take its colour
      for (const d of dust) {
        if (!reduce) { d.y -= d.z * .2; if (d.y < -4) { d.y = H + 4; d.x = Math.random() * W; } }
        const x = d.x + (mx - .5) * 30 * d.z, y = d.y + (my - .5) * 20 * d.z;
        ctx.fillStyle = "#fff"; ctx.globalAlpha = .3 * d.z;
        ctx.fillRect(x - d.s / 2, y - d.s / 2, d.s, d.s);
      }
      ctx.globalAlpha = 1;
    }

    const mv = e => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; };
    let rt; const onResize = () => { clearTimeout(rt); rt = setTimeout(build, 150); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } });
    build();
    // re-measure once the hero mark has settled into place
    const settle = setTimeout(build, 1200), settle2 = setTimeout(build, 2600);
    if (document.fonts) document.fonts.ready.then(() => alive && build());
    io.observe(hero); hero.addEventListener("pointermove", mv, { passive: true }); addEventListener("resize", onResize);
    raf = requestAnimationFrame(draw);
    return () => { alive = false; cancelAnimationFrame(raf); clearTimeout(settle); clearTimeout(settle2); clearTimeout(rt); io.disconnect(); hero.removeEventListener("pointermove", mv); removeEventListener("resize", onResize); };
  }

  /* ---------- decode / scramble text ---------- */
  function decode(el, delay = 0) {
    if (reduce || !el) return;
    const final = el.textContent, glyphs = "01<>/\\#$%&*+=?AIX▮░";
    el.setAttribute("aria-label", final);
    let frame = 0; const total = 34;
    setTimeout(function step() {
      frame++;
      el.textContent = final.split("").map((ch, i) => {
        if (ch === " ") return " ";
        return frame / total > i / final.length + .15 ? ch : glyphs[(Math.random() * glyphs.length) | 0];
      }).join("");
      if (frame < total) setTimeout(step, 32); else el.textContent = final;
    }, delay);
  }

  /* ---------- spotlight on cards ---------- */
  document.addEventListener("pointermove", e => {
    const el = e.target.closest(".spot"); if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", e.clientX - r.left + "px"); el.style.setProperty("--sy", e.clientY - r.top + "px");
  }, { passive: true });

  /* ---------- footer wordmark: fit to width, or remove ---------- */
  function fitWord() {
    const el = document.querySelector(".foot-word"); if (!el) return;
    const box = el.parentElement;
    el.style.display = ""; el.style.fontSize = "100px";
    const w = el.scrollWidth, size = 100 * box.clientWidth / w;
    if (!isFinite(size) || size < 36) { el.style.display = "none"; return; }
    el.style.fontSize = size.toFixed(2) + "px";
  }
  addEventListener("resize", fitWord);
  if (document.fonts) document.fonts.ready.then(fitWord);

  /* ---------- advisory board (oxnod "client stories" pattern) ---------- */
  function advisors(root) {
    if (!root) return () => {};
    const items = [...root.querySelectorAll(".adv-item")];
    let i = 0, timer;
    const wrap = root.parentElement, dots = [...wrap.querySelectorAll(".adv-dot")], count = wrap.querySelector(".adv-count b");
    const set = n => {
      i = (n + items.length) % items.length;
      items.forEach((it, k) => { it.classList.toggle("on", k === i); it.setAttribute("aria-expanded", k === i); });
      dots.forEach((d, k) => { d.classList.remove("on"); void d.offsetWidth; d.classList.toggle("on", k === i); });
      if (count) count.textContent = "0" + (i + 1);
    };
    dots.forEach(d => d.addEventListener("click", () => { set(+d.dataset.go); auto(); }));
    const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => set(i + 1), 7000); };
    items.forEach((it, k) => {
      it.addEventListener("click", () => { set(k); auto(); });
      it.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(k); auto(); } });
    });
    root.addEventListener("pointerenter", () => { clearInterval(timer); wrap.classList.add("paused"); });
    root.addEventListener("pointerleave", () => { wrap.classList.remove("paused"); dots.forEach(d => { d.classList.remove("on"); void d.offsetWidth; }); dots[i] && dots[i].classList.add("on"); auto(); });
    const nav = root.parentElement.querySelectorAll("[data-adv]");
    nav.forEach(b => b.addEventListener("click", () => { set(i + (+b.dataset.adv)); auto(); }));
    set(0); auto();
    return () => clearInterval(timer);
  }

  window.FX = { heroCanvas, decode, fitWord, advisors };
})();
