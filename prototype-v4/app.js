/* EUNOMATIX — v4 "Night Shift" prototype · front-end only.
   Same content model as v1–v3 (data.js) and the same home-page sections in the same order.
   Hero after the Finseo reference: full-bleed photo, nav over the photo, copy placed in the photo's empty
   window area (never over the people or objects), trusted-by strip underneath.
   UI patterns new to this version (2026 trends): liquid-glass "island" nav with scroll-spy, an annotated
   hotspot on the photo, odometer stats, pinned horizontal product scroll, an index accordion, stacking
   cards, expanding portrait panels, a list with a cursor-following preview, a magnetic CTA and a giant
   footer wordmark. Palette: indigo · navy · glacier from the logo. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = EX.products;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const fam = p => (p.family === "ai" ? "m" : "g");   // AI Defense = solid glacier, Threat Detection = glacier ring
  const famName = f => (f === "ai" ? "AI Defense" : "Threat Detection");
  const pad = n => String(n).padStart(2, "0");
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  const ARR = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ARR_UR = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5m0 0H5.5m6 0v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const CHEV = `<svg class="chev" width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="m2 3.5 3 3 3-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const TICK = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m2.5 8.5 3.5 3.5 7.5-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const PLUS = `<svg class="plus" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 2v14M2 9h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const btn = (txt, href, cls = "btn-primary") => `<a class="btn ${cls}" href="${href}"><span>${txt}</span>${ARR}</a>`;
  const MARK = `<img class="brand-mark" src="assets/logo/eunomatix-mark.png" alt="">`;
  const LOGO = `<a class="brand" href="#/" aria-label="EUNOMATIX home">${MARK}<img class="brand-word" src="assets/logo/eunomatix-wordmark-white.png" alt="EUNOMATIX"></a>`;
  const famMark = p => `<i class="dot ${fam(p)}"></i>`;
  /* section heads: a small index + label, then a two-tone headline; one serif-italic word for the editorial accent */
  const head = (idx, label, a, b, lead = "", extra = "") => `<header class="shead rv">
      <div class="shead-k"><span class="idx">${idx}</span><span>${label}</span></div>
      <h2 class="h2">${a}${b ? `<br><span class="tone">${b}</span>` : ""}</h2>${lead ? `<p class="sub">${lead}</p>` : ""}${extra}</header>`;

  /* ================= NAV: transparent bar over the photo + a liquid-glass island once you scroll ================= */
  function nav() {
    $("#announce").innerHTML = `<span class="an-dots" aria-hidden="true"></span><span class="an-t">New in v3.0: <b>LLMInspect SaaS</b> — the GenAI gateway, now fully managed.</span>
      <a href="#/products/llminspect">Learn more ${ARR}</a>`;
    const link = p => `<a class="dd-link" href="#/products/${p.id}">${famMark(p)}<span><b>${p.name}</b><span>${p.tag}</span></span></a>`;
    $("#nav").innerHTML = `
      ${LOGO}
      <nav class="nav-links" aria-label="Main">
        <div class="nav-item"><a class="nav-link" href="#/products">Products ${CHEV}</a>
          <div class="dd dd-wide glass">
            <div><h6>AI Defense</h6>${P.filter(p => p.family === "ai").map(link).join("")}</div>
            <div><h6>Threat Detection</h6>${P.filter(p => p.family === "td").map(link).join("")}</div>
          </div></div>
        <a class="nav-link" href="#/solutions">Solutions</a>
        <a class="nav-link" href="#/research">Research</a>
        <div class="nav-item"><a class="nav-link" href="#/company">Company ${CHEV}</a>
          <div class="dd glass">
            <a class="dd-link" href="#/company"><span><b>About us</b><span>Mission, team and values</span></span></a>
            <a class="dd-link" href="#/company"><span><b>Advisory board</b><span>The leaders guiding us</span></span></a>
            <a class="dd-link" href="https://docs.eunomatix.com/" target="_blank" rel="noopener"><span><b>Documentation ↗</b><span>Guides for every product</span></span></a>
            <a class="dd-link" href="#/contact"><span><b>Contact &amp; support</b><span>Sales, partners, tickets</span></span></a>
          </div></div>
      </nav>
      <div class="nav-cta">
        <a class="nav-link hide-sm" href="#/contact">Contact</a>
        <a class="btn btn-primary btn-sm hide-sm" href="#/contact"><span>Book a demo</span>${ARR}</a>
        <button class="burger" data-menu aria-label="Open menu" aria-expanded="false"><span></span></button>
      </div>`;

    /* the island: logo mark, the section you're in, page progress, and the main action */
    $("#island").innerHTML = `
      <a class="is-mark" href="#top" aria-label="Back to top">${MARK}</a>
      <span class="is-sec" aria-live="polite"><i class="is-ring"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><circle class="is-prog" cx="10" cy="10" r="8" pathLength="100"/></svg></i><span class="is-label">Overview</span></span>
      <a class="btn btn-primary btn-xs" href="#/contact"><span>Book a demo</span></a>
      <button class="is-menu" data-menu aria-label="Open menu" aria-expanded="false"><i></i><i></i></button>`;

    $("#drawer").innerHTML = `
      <a href="#/">Home</a><a href="#/products">Products</a>${P.map(p => `<a class="sub" href="#/products/${p.id}">${p.name}</a>`).join("")}
      <a href="#/solutions">Solutions</a><a href="#/research">Research</a><a href="#/company">Company</a><a href="#/contact">Contact</a>
      <div class="drawer-cta">${btn("Book a demo", "#/contact")}</div>`;

    const setOpen = open => {
      document.body.classList.toggle("drawer-open", open);
      $$("[data-menu]").forEach(b => { b.setAttribute("aria-expanded", open); b.setAttribute("aria-label", open ? "Close menu" : "Open menu"); });
    };
    $$("[data-menu]").forEach(b => b.addEventListener("click", () => setOpen(!document.body.classList.contains("drawer-open"))));
    $("#drawer").addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
    addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  }

  function island() {
    const isl = $("#island"), lab = $(".is-label", isl), prog = $(".is-prog", isl), hero = $("#hero");
    const secs = $$("[data-label]");
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = scrollY, vh = innerHeight;
      isl.classList.toggle("show", hero.getBoundingClientRect().bottom < 60);
      const max = document.documentElement.scrollHeight - vh;
      prog.style.strokeDashoffset = 100 - clamp(y / max, 0, 1) * 100;
      let cur = secs[0];
      secs.forEach(s => { if (s.getBoundingClientRect().top < vh * .45) cur = s; });
      if (cur && lab.textContent !== cur.dataset.label) {
        lab.classList.remove("swap"); void lab.offsetWidth; lab.classList.add("swap");
        lab.textContent = cur.dataset.label;
      }
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update);
    update();
  }

  /* ================= HERO ================= */
  const STEPS = P[0].steps;   // LLMInspect's own pipeline: Route → Inspect → Sanitise → Restore → Record
  const heroSection = () => `
    <section class="hero" id="hero" data-label="Overview">
      <div class="hero-photo">
        <img class="hero-img" src="assets/hero-night-desk.jpg" srcset="assets/hero-night-desk-1600.jpg 1600w, assets/hero-night-desk.jpg 2880w" sizes="100vw" alt="An analyst working late at her desk, speaking a prompt into her phone." fetchpriority="high">
        <div class="hotspot" id="hotspot" aria-hidden="true">
          <span class="hs-dot"><i></i></span><span class="hs-line"></span>
          <div class="hs-card glass"><span class="hs-k"><i class="dot m"></i>LLMInspect · <b class="hs-step">Step 1/5</b></span><b class="hs-t">${STEPS[0][0]}</b><span class="hs-d">${STEPS[0][1]}</span></div>
        </div>
      </div>
      <div class="hero-copy" id="heroCopy">
        <h1 class="display" data-lines="Security that|sees through AI.">Security that sees through AI.</h1>
        <p class="lead">From LLM gateways to log intelligence, EUNOMATIX builds defences for teams that can't afford a blind spot — so you can adopt AI fast and still sleep at night.</p>
        <div class="hero-actions">${btn("Book a demo", "#/contact")}<a class="btn btn-glass" href="#/products"><span class="play" aria-hidden="true"></span><span>Explore products</span></a></div>
        <ul class="hero-checks"><li>${TICK}AI Defense</li><li>${TICK}Threat Detection</li><li>${TICK}24/7 monitoring</li></ul>
      </div>
      <p class="hs-caption" id="hsCaption" aria-hidden="true"></p>
    </section>
    <div class="trust">
      <span class="trust-k">Trusted by teams at</span>
      <ul class="trust-logos" aria-label="Partners and clients">${EX.partners.map(p => `<li class="tl-${p.f.replace(".svg", "")}"><img src="assets/partners/${p.f}" alt="${p.n}" style="--h:${p.h}">${p.k ? `<em>${p.k}</em>` : ""}</li>`).join("")}</ul>
    </div>`;

  /* Place the copy inside the photo's empty window area, whatever the crop.
     Safe zone measured on the photo (fractions of its width/height): x .215–.505 (right of the lamp head,
     left of the phone), y up to .615 (clear of the laptop lid). If the zone is too small, the hero stacks. */
  const IW = 1344, IH = 756, POS_Y = .22;
  const ZONE = { x0: .215, x1: .505, y1: .615 };
  const DOT = { x: .548, y: .29 };
  function heroFit() {
    const hero = $("#hero"), copy = $("#heroCopy"), hs = $("#hotspot"), card = $(".hs-card", hs);
    const navH = $("#nav").offsetHeight;
    hero.classList.remove("stack", "compact");
    const w = hero.clientWidth, h = hero.clientHeight;
    const s = Math.max(w / IW, h / IH), dw = IW * s, dh = IH * s, ox = (w - dw) / 2, oy = (h - dh) * POS_Y;
    const X = f => ox + f * dw, Y = f => oy + f * dh;
    const left = Math.max(X(ZONE.x0), 24), right = X(ZONE.x1), top = navH + 18, bottom = Y(ZONE.y1) - 12;
    const zw = right - left, zh = bottom - top;
    if (zw < 340 || zh < 220 || w < 900) return stack(hero, hs);

    copy.style.left = left + "px"; copy.style.width = zw + "px";
    /* shrink the type until the copy fits; on short screens drop the check row first; stack only as a last resort */
    const fitType = () => {
      let fs = Math.min(zw / 6.9, 92);
      copy.style.setProperty("--fs", fs + "px");
      while (copy.offsetHeight > zh && fs > 34) { fs *= .95; copy.style.setProperty("--fs", fs + "px"); }
      return copy.offsetHeight <= zh;
    };
    if (!fitType()) { hero.classList.add("compact"); if (!fitType()) return stack(hero, hs); }
    copy.style.top = top + (zh - copy.offsetHeight) * .62 + "px";   // sit low in the zone, like the reference

    /* hotspot on the phone; its card floats in the dark gap above, below the nav */
    const dx = X(DOT.x), dy = Y(DOT.y);
    hs.style.left = dx + "px"; hs.style.top = dy + "px";
    /* the card must end before her hair/face (x ≈ .655 of the photo) and stay below the nav */
    const cw = Math.min(X(.655) - dx + 14, 270);
    card.style.width = cw + "px";
    const room = dy - 30 - (navH + 10);
    hs.classList.toggle("no-card", cw < 200 || room < card.offsetHeight);
    hs.style.setProperty("--line", Math.min(room - card.offsetHeight + 30, 46) + "px");
  }
  function stack(hero, hs) {
    hero.classList.remove("compact"); hero.classList.add("stack");
    const copy = $("#heroCopy");
    copy.style.left = copy.style.top = copy.style.width = ""; copy.style.removeProperty("--fs");
    hs.style.left = DOT.x * 100 + "%"; hs.style.top = DOT.y * 100 + "%";   // the photo is shown whole: plain percentages
    hs.classList.add("no-card");
  }

  /* the hotspot steps through LLMInspect's pipeline */
  function hotspot() {
    const hs = $("#hotspot"), card = $(".hs-card", hs), cap = $("#hsCaption");
    let i = 0;
    const show = () => {
      const [t, d] = STEPS[i];
      $(".hs-step", card).textContent = `Step ${i + 1}/${STEPS.length}`;
      $(".hs-t", card).textContent = t; $(".hs-d", card).textContent = d;
      cap.innerHTML = `<i class="dot m"></i><b>LLMInspect · ${t}</b> ${d}`;
      card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
    };
    show();
    if (reduce) return;
    setInterval(() => { if (document.hidden) return; i = (i + 1) % STEPS.length; show(); }, 3800);
  }

  /* ================= 1 · STATEMENT + ODOMETER STATS ================= */
  const STATS = [["1M+", "threats blocked"], ["7", "security products"], ["24/7", "monitoring & protection"], ["10+", "LLM providers secured"]];
  const odo = v => [...v].map(c => /\d/.test(c)
    ? `<span class="od-col" style="--d:${c}"><b class="od-w">${c}</b><span>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<i>${n}</i>`).join("")}</span></span>`
    : `<span class="od-ch">${c}</span>`).join("");
  const statementSection = () => `
    <section class="sec statement" data-label="One platform">
      <div class="wrap">
        <div class="shead-k rv"><span class="idx">01</span><span>One platform, two fronts</span></div>
        <p class="stmt rv">Generative AI created a new attack surface overnight. Classic threats didn't go away. EUNOMATIX covers <em class="ser">both</em> — with products built by the same engineers who research the attacks.</p>
        <dl class="odo rv">${STATS.map(([v, l], i) => `<div style="--k:${i}"><dt class="sr">${l}</dt><dd><b aria-label="${v}"><span aria-hidden="true">${odo(v)}</span></b><span>${l}</span></dd></div>`).join("")}</dl>
      </div>
    </section>`;

  /* ================= 2 · PLATFORM — pinned horizontal scroll through the seven products ================= */
  const PILLARS = {
    ai: ["AI Defense · 4 products", "Defend the AI you adopt.", "Adopt GenAI without leaking data", "Gateways, private models and permission-aware search that keep confidential data out of prompts, and out of the wrong answers."],
    td: ["Threat Detection · 3 products", "Detect the threats you can't see.", "Catch attacks before they spread", "Browser forensics, domain intelligence and self-tuning SIEM automation that find zero-days, phishing and lateral movement early."]
  };
  const pillarPanel = f => {
    const [k, big, t, d] = PILLARS[f];
    return `<article class="hp hp-pillar ${f}"><span class="hp-k"><i class="dot ${f === "ai" ? "m" : "g"}"></i>${k}</span>
      <h3 class="hp-big">${big}</h3><div class="hp-foot"><b>${t}</b><p>${d}</p></div></article>`;
  };
  const productPanel = (p, n) => `
    <article class="hp hp-prod ${fam(p)}">
      <div class="hp-top"><span class="hp-n">${pad(n)}<small>/07</small></span><span class="fam">${famMark(p)}${famName(p.family)}</span></div>
      <div class="hp-mid">
        <h3>${p.name}</h3><p class="hp-tag">${p.tag}</p><p class="hp-short">${p.short}</p>
        ${p.steps ? `<ol class="hp-flow" aria-label="How ${p.name} works">${p.steps.map(([s]) => `<li>${s}</li>`).join("")}</ol>` : ""}
      </div>
      <dl class="hp-kpis">${p.kpis.map(([b, l]) => `<div><dt>${l}</dt><dd>${b}</dd></div>`).join("")}</dl>
      <a class="hp-link" href="#/products/${p.id}">View ${p.name} ${ARR_UR}</a>
    </article>`;
  const platformSection = () => {
    let n = 0;
    const panels = pillarPanel("ai") + P.filter(p => p.family === "ai").map(p => productPanel(p, ++n)).join("")
      + pillarPanel("td") + P.filter(p => p.family === "td").map(p => productPanel(p, ++n)).join("");
    return `
    <section class="hscroll" id="hscroll" data-label="Products">
      <div class="hs-pin">
        <div class="wrap hs-head">
          ${head("02", "Flagship products", "Built for the", "AI-era attack surface.", "Seven products, each solving one problem exceptionally well. They share telemetry, so together they see more.")}
          <div class="hs-meter" aria-hidden="true"><span class="hs-count">01</span><span class="hs-bar"><i></i></span><span>09</span></div>
        </div>
        <div class="hs-viewport"><div class="hs-track" id="hsTrack">${panels}<div class="hp hp-end"><p>All seven share one telemetry layer.</p>${btn("See all 7 products", "#/products", "btn-glass")}</div></div></div>
      </div>
    </section>`;
  };

  function hscroll() {
    const sec = $("#hscroll"), pin = $(".hs-pin", sec), track = $("#hsTrack"), bar = $(".hs-bar i", sec), count = $(".hs-count", sec);
    const n = $$(".hp", track).length - 1;
    let dist = 0, on = false;
    const measure = () => {
      on = !reduce && innerWidth > 900;
      sec.classList.toggle("is-pinned", on);
      if (!on) { sec.style.height = ""; track.style.transform = ""; return; }
      dist = track.scrollWidth - track.parentElement.clientWidth;
      sec.style.height = pin.offsetHeight + dist + "px";
      update();
    };
    const update = () => {
      if (!on) return;
      const k = clamp(-sec.getBoundingClientRect().top / dist, 0, 1);
      track.style.transform = `translate3d(${-k * dist}px,0,0)`;
      bar.style.transform = `scaleX(${k})`;
      count.textContent = pad(Math.min(n, Math.floor(k * n) + 1));
    };
    addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    addEventListener("resize", measure);
    document.fonts && document.fonts.ready.then(measure);
    measure();
  }

  /* ================= 3 · SERVICES — index accordion ================= */
  const servicesSection = () => `
    <section class="sec" data-label="Services">
      <div class="wrap">
        ${head("03", "Solutions &amp; services", "Engineers on your side,", "not just software.", "When a product isn't enough, our security engineers design, build and run what you need — from AI red-teaming to a 24/7 SOC.",
          `<a class="link-arrow" href="#/solutions">All solutions ${ARR}</a>`)}
        <ul class="index rv">${EX.services.map((s, i) => `
          <li class="ix ${i ? "" : "open"}">
            <button class="ix-row" aria-expanded="${!i}" aria-controls="ix-${i}"><span class="ix-n">${s.n}</span><span class="ix-t">${s.t}</span><span class="ix-tags">${s.tags.join(" · ")}</span>${PLUS}</button>
            <div class="ix-body" id="ix-${i}"><div><p>${s.d}</p><ul>${s.tags.map(t => `<li>${TICK}${t}</li>`).join("")}</ul></div></div>
          </li>`).join("")}</ul>
      </div>
    </section>`;

  function accordion() {
    const items = $$(".ix");
    const open = li => items.forEach(x => { const on = x === li; x.classList.toggle("open", on); $(".ix-row", x).setAttribute("aria-expanded", on); });
    items.forEach(li => {
      $(".ix-row", li).addEventListener("click", () => open(li.classList.contains("open") ? null : li));
      if (fine) li.addEventListener("pointerenter", () => open(li));
    });
  }

  /* ================= 4 · WHY — stacking cards ================= */
  const COMPLIANCE = ["EU AI Act", "ISO 42001", "ISO 27001", "SOC 2", "GDPR", "NIST AI RMF", "NIST CSF", "MITRE ATT&CK", "PCI DSS", "HIPAA ready"];
  const WHY = [["AI & NLP research", "Research-led", "Defences grounded in our own AI and NLP research into how modern attacks work."],
    ["Automation", "Autopilot by default", "Products that act on their own, so analysts spend time on decisions, not toil."],
    ["24/7 protection", "Always on", "Continuous enforcement keeps you secure and compliant around the clock."],
    ["Deploy anywhere", "Your infrastructure", "On-prem, private cloud, SaaS or air-gapped — your data stays where you decide."]];
  /* each card's art is a small working model of the claim */
  const whyArt = [
    () => `<p class="art-tokens">${"Summarise|the|Q3|contract|for|client|ACME-4471|and|email|it|to|j.doe@acme.com".split("|").map((t, i) => `<span class="${[6, 11].includes(i) ? "pii" : ""}" style="--i:${i}">${t}</span>`).join(" ")}</p><span class="art-note">PII detected in 2 tokens</span>`,
    () => `<ul class="art-auto">${["Alert triaged", "Host isolated", "Ticket opened", "Analyst notified"].map((t, i) => `<li style="--i:${i}"><i>${TICK}</i>${t}</li>`).join("")}</ul>`,
    () => `<div class="art-clock"><svg viewBox="0 0 120 120" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<line x1="60" y1="8" x2="60" y2="${i % 6 ? 14 : 19}" transform="rotate(${i * 15} 60 60)"/>`).join("")}<line class="hand" x1="60" y1="60" x2="60" y2="22"/><circle cx="60" cy="60" r="3"/></svg><b>24/7</b></div>`,
    () => `<ul class="art-deploy">${["On-prem", "Private cloud", "SaaS", "Air-gapped"].map((t, i) => `<li style="--k:${i}"><i></i>${t}</li>`).join("")}</ul>`
  ];
  const whySection = () => `
    <section class="sec why" data-label="Why EUNOMATIX">
      <div class="wrap">
        ${head("04", "Why EUNOMATIX", "Built by researchers.", "Run like your own team.", "We exist to protect our customers' businesses while lowering what security costs them to run — without trading away effectiveness.")}
        <div class="stack-cards">
          ${WHY.map(([k, t, d], i) => `<article class="sc" style="--i:${i}">
            <div class="sc-copy"><span class="sc-n">${pad(i + 1)}</span><span class="sc-k">${k}</span><h3>${t}</h3><p>${d}</p></div>
            <div class="sc-art" aria-hidden="true">${whyArt[i]()}</div></article>`).join("")}
          <article class="sc sc-align" style="--i:4">
            <div class="sc-copy"><span class="sc-n">05</span><span class="sc-k">Compliance</span><h3>Built to align with</h3></div>
            <ul class="badges" aria-label="Frameworks">${COMPLIANCE.map(b => `<li>${b}</li>`).join("")}</ul></article>
        </div>
      </div>
    </section>`;

  /* ================= 5 · ADVISORS — expanding portrait panels ================= */
  const advisorsSection = () => `
    <section class="sec" data-label="Advisory board">
      <div class="wrap">
        ${head("05", "Advisory board", "Guided by people who've", "run security at scale.", "Leaders in cybersecurity, AI governance and enterprise risk who challenge our roadmap and keep it honest.")}
        <div class="panels rv">${EX.advisors.map((a, i) => `
          <article class="pn ${i ? "" : "on"}" tabindex="0">
            <img src="assets/advisors/advisor-${i + 1}.jpg" alt="${a.name}" loading="lazy">
            <span class="pn-v" aria-hidden="true">${a.name}</span>
            <div class="pn-body">
              <span class="pn-cred">${a.cred[1]}</span>
              <h3>${a.name}</h3><p class="pn-role">${a.role}</p>
              <p class="pn-bio">${a.bio}</p>
              <dl class="pn-stats">${a.stats.map(([b, l]) => `<div><dt>${l}</dt><dd>${b}</dd></div>`).join("")}</dl>
            </div>
          </article>`).join("")}</div>
      </div>
    </section>`;

  function panels() {
    const ps = $$(".pn");
    const pick = p => ps.forEach(x => x.classList.toggle("on", x === p));
    ps.forEach(p => {
      p.addEventListener("click", () => pick(p));
      p.addEventListener("focus", () => pick(p));
      if (fine) p.addEventListener("pointerenter", () => pick(p));
    });
  }

  /* ================= 6 · RESEARCH — list with a cursor-following preview ================= */
  const researchSection = () => `
    <section class="sec" data-label="Research">
      <div class="wrap">
        ${head("06", "Research", "Notes from", "the front line.", "What our engineers are learning about AI-era attacks, and how to stop them.",
          `<a class="link-arrow" href="#/research">All research ${ARR}</a>`)}
        <ol class="rlist rv" id="rlist">${EX.posts.map(p => `
          <li><a href="#/research/${p.id}" data-ex="${p.ex.replace(/"/g, "&quot;")}" data-cat="${p.cat}" data-read="${p.read}">
            <span class="rl-date">${p.date}</span><span class="rl-cat">${p.cat}</span><span class="rl-t">${p.title}</span><span class="rl-read">${p.read}</span>${ARR_UR}
            <span class="rl-ex">${p.ex}</span></a></li>`).join("")}</ol>
      </div>
      <div class="peek glass" id="peek" aria-hidden="true"><span class="pk-cat"></span><p class="pk-ex"></p><span class="pk-read"></span></div>
    </section>`;

  function peek() {
    if (!fine) return;
    const list = $("#rlist"), pk = $("#peek");
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => { x += (tx - x) * .18; y += (ty - y) * .18; pk.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(loop); };
    list.addEventListener("pointerenter", () => { pk.classList.add("on"); if (!raf) loop(); });
    list.addEventListener("pointerleave", () => { pk.classList.remove("on"); cancelAnimationFrame(raf); raf = 0; });
    list.addEventListener("pointermove", e => { tx = e.clientX + 22; ty = e.clientY + 22; if (!x) { x = tx; y = ty; } });
    $$("a", list).forEach(a => a.addEventListener("pointerenter", () => {
      $(".pk-cat", pk).textContent = a.dataset.cat; $(".pk-ex", pk).textContent = a.dataset.ex; $(".pk-read", pk).textContent = a.dataset.read + " read";
    }));
  }

  /* ================= 7 · CTA — magnetic button ================= */
  const ctaSection = () => `
    <section class="cta" id="cta" data-label="Get started">
      <div class="wrap cta-in">
        <div class="shead-k rv"><span class="idx">07</span><span>Get started</span></div>
        <h2 class="cta-title rv">Close the blind spots<br><em class="ser">AI just opened.</em></h2>
        <div class="cta-row rv">
          <p class="sub">See LLMInspect, Logster and the rest of the platform on your own use cases. A 30-minute walkthrough with a security engineer — not a sales script.</p>
          <div class="cta-acts">
            <a class="magnet" href="#/contact"><span>Book a demo</span>${ARR_UR}</a>
            <a class="btn btn-glass" href="#/contact"><span>Talk to sales</span>${ARR}</a>
          </div>
        </div>
      </div>
    </section>`;

  function magnet() {
    const m = $(".magnet");
    if (!fine || reduce) return;
    m.addEventListener("pointermove", e => {
      const r = m.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      m.style.transform = `translate(${dx * .25}px,${dy * .25}px)`;
      m.firstElementChild.style.transform = `translate(${dx * .1}px,${dy * .1}px)`;
    });
    m.addEventListener("pointerleave", () => { m.style.transform = ""; m.firstElementChild.style.transform = ""; });
  }

  /* ================= FOOTER — with the giant wordmark ================= */
  const ICONS = {
    LinkedIn: `<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>`,
    X: `<path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z"/>`,
    YouTube: `<path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/>`,
    Instagram: `<rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.6" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="17.65" cy="6.35" r="1.35"/>`,
    Facebook: `<path d="M9.1 23.69v-7.98H6.63v-3.67H9.1v-1.58c0-4.09 1.85-5.98 5.86-5.98.76 0 2.07.15 2.61.3v3.32c-.28-.03-.78-.05-1.39-.05-1.97 0-2.73.75-2.73 2.68v1.31h3.92l-.67 3.67h-3.25v8.24C19.4 23.24 24 18.18 24 12.04c0-6.63-5.37-12-12-12S0 5.41 0 12.04c0 5.63 3.87 10.35 9.1 11.65z"/>`
  };
  const SOC = [["LinkedIn", "https://www.linkedin.com/company/eunomatix/"], ["X", "https://x.com/EUNOMATIX1"], ["YouTube", "https://www.youtube.com/@eunomatix"], ["Instagram", "https://www.instagram.com/eunomatix/"], ["Facebook", "https://www.facebook.com/eunomatix"]];
  const footer = () => `<div class="wrap">
      <div class="foot-grid">
        <div class="foot-about">${LOGO}
          <p>AI-native cybersecurity for teams that can't afford a blind spot.</p>
          <div class="socials">${SOC.map(([t, h]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${t}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[t]}</svg></a>`).join("")}</div></div>
        <div><h6>AI Defense</h6><ul>${P.filter(p => p.family === "ai").map(p => `<li><a href="#/products/${p.id}">${p.name}</a></li>`).join("")}</ul></div>
        <div><h6>Threat Detection</h6><ul>${P.filter(p => p.family === "td").map(p => `<li><a href="#/products/${p.id}">${p.name}</a></li>`).join("")}</ul></div>
        <div><h6>Company</h6><ul><li><a href="#/company">About us</a></li><li><a href="#/solutions">Solutions</a></li><li><a href="#/research">Research</a></li><li><a href="#/contact">Contact</a></li><li><a href="mailto:partners@eunomatix.com">Become a partner</a></li></ul></div>
        <div><h6>Resources</h6><ul><li><a href="https://docs.eunomatix.com/" target="_blank" rel="noopener">Documentation</a></li><li><a href="#">Support portal</a></li><li><a href="#">Splunk apps</a></li><li><a href="#">Gift-as-a-Service</a></li><li><a href="#">Brand guidelines</a></li></ul></div>
      </div>
      <div class="foot-bottom"><span>© 2026 EUNOMATIX LLC · 2110 Ranch Road 620 S #341441, Lakeway, TX 78734 · +1 (512) 200-2018</span>
        <div><a href="#">Privacy</a><a href="#">Support policy</a><a href="#">EULA</a></div></div>
    </div>
    <div class="foot-giant" aria-hidden="true"><img src="assets/logo/eunomatix-wordmark-white.png" alt=""></div>`;

  /* ================= SHARED BEHAVIOUR ================= */
  function splitHero() {
    const h1 = $("h1[data-lines]"); let i = 0;
    h1.innerHTML = `<span class="sr">${h1.textContent}</span><span aria-hidden="true">${h1.dataset.lines.split("|").map(line =>
      `<span class="ln">${line.split(" ").map(w => `<span class="wd">${[...w].map(ch => `<span class="ch" style="--i:${i++}">${ch}</span>`).join("")}</span>`).join(" ")}</span>`).join("")}</span>`;
  }

  /* fade-up reveals: a plain scroll check (works everywhere, including embedded previews) */
  function reveals() {
    let els = $$(".rv, .sc");
    const check = () => {
      if (!els.length) return;
      const vh = innerHeight;
      els = els.filter(el => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * .9 && r.bottom > 0) { el.classList.add("in"); return false; }
        return true;
      });
    };
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    check();
  }

  /* ================= RENDER ================= */
  nav();
  $("#app").innerHTML = heroSection() + statementSection() + platformSection() + servicesSection() + whySection() + advisorsSection() + researchSection() + ctaSection();
  $("#footer").innerHTML = footer();
  splitHero();
  const fit = () => heroFit();
  let fitRaf = 0;
  addEventListener("resize", () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fit); });
  fit(); document.fonts && document.fonts.ready.then(fit);
  $(".hero-img").decode?.().then(() => document.body.classList.add("img-ready")).catch(() => document.body.classList.add("img-ready"));
  hotspot(); island(); hscroll(); accordion(); panels(); peek(); magnet(); reveals();
})();
