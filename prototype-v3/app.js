/* EUNOMATIX — v3 "Horizon" prototype · front-end only.
   Same content model as v1 and v2 (data.js), same home-page content and order as v2;
   new layout and motion, after the Cosmoq reference. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = EX.products;
  const C = { magenta: "#D13F90", glacier: "#7BC6CC" };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const byId = id => P.find(p => p.id === id);
  const fam = p => (p.family === "ai" ? "m" : "g");   // AI Defense = magenta, Threat Detection = glacier
  const famName = f => (f === "ai" ? "AI Defense" : "Threat Detection");
  const pad = n => String(n).padStart(2, "0");

  const ARR = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const CHEV = `<svg class="chev" width="8" height="8" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="m2 3.5 3 3 3-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const CHECK = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-opacity=".35"/><path d="m5 8.2 2 2 4-4.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const SPARK = `<svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c.6 4.2 3.8 7.4 8 8-4.2.6-7.4 3.8-8 8-.6-4.2-3.8-7.4-8-8 4.2-.6 7.4-3.8 8-8Z" fill="currentColor"/></svg>`;
  const btn = (txt, href, cls = "btn-primary") => `<a class="btn ${cls}" href="${href}"><span>${txt}</span>${ARR}</a>`;
  const MARK = `<img class="brand-mark" src="assets/logo/eunomatix-mark.png" alt="">`;
  const LOGO = `<a class="brand" href="#/" aria-label="EUNOMATIX home">${MARK}<img class="brand-word" src="assets/logo/eunomatix-wordmark-white.png" alt="EUNOMATIX"></a>`;
  const haloMarkup = (id, cls = "") => `<div class="halo ${cls}" id="${id}" aria-hidden="true">
      <div class="halo-stage"><canvas class="gl"></canvas><div class="halo-fallback"></div></div>
      <div class="halo-frost"></div><canvas class="stars"></canvas><div class="halo-grain"></div></div>`;

  const tag = t => `<span class="tag">${SPARK}${t}</span>`;
  const secHead = (t, a, b, lead, extra = "") => `<div class="sec-head rv">${t ? tag(t) : ""}
      <h2 class="h2">${a}${b ? `<br><span class="grad">${b}</span>` : ""}</h2>${lead ? `<p class="sub">${lead}</p>` : ""}${extra}</div>`;
  const famPill = p => `<span class="fam"><i class="dot ${fam(p)}"></i>${famName(p.family)}</span>`;

  /* ================= NAV ================= */
  function nav() {
    const link = p => `<a class="mega-link" href="#/products/${p.id}"><i class="dot ${fam(p)}"></i><span><b>${p.name}</b><span>${p.tag}</span></span></a>`;
    $("#nav").innerHTML = `
      <div class="pill-glass nav-logo">${LOGO}</div>
      <nav class="pill-glass nav-links" aria-label="Main">
        <div class="nav-item"><a class="nav-link" href="#/products">Products ${CHEV}</a>
          <div class="mega">
            <div><h6>AI Defense</h6>${P.filter(p => p.family === "ai").map(link).join("")}</div>
            <div><h6>Threat Detection</h6>${P.filter(p => p.family === "td").map(link).join("")}</div>
            <a class="mega-feature" href="#/products/llminspect"><span class="kicker">New in v3.0</span><h4>LLMInspect SaaS</h4><p>The GenAI gateway, now fully managed.</p><span class="link-arrow">Learn more ${ARR}</span></a>
          </div></div>
        <a class="nav-link" href="#/solutions">Solutions</a>
        <a class="nav-link" href="#/research">Research</a>
        <div class="nav-item"><a class="nav-link" href="#/company">Company ${CHEV}</a>
          <div class="mega small"><div>
            <a class="mega-link" href="#/company"><i class="dot m"></i><span><b>About us</b><span>Mission, team and values</span></span></a>
            <a class="mega-link" href="#/company"><i class="dot g"></i><span><b>Advisory board</b><span>The leaders guiding us</span></span></a>
            <a class="mega-link" href="https://docs.eunomatix.com/" target="_blank" rel="noopener"><i class="dot m"></i><span><b>Documentation ↗</b><span>Guides for every product</span></span></a>
            <a class="mega-link" href="#/contact"><i class="dot g"></i><span><b>Contact &amp; support</b><span>Sales, partners, tickets</span></span></a>
          </div></div></div>
      </nav>
      <div class="pill-glass nav-cta">
        <a class="nav-link hide-sm" href="#/contact">Contact</a>
        <a class="btn btn-primary btn-sm" href="#/contact"><span>Book a demo</span></a>
        <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span></button>
      </div>`;

    $("#drawer").innerHTML = `
      <a href="#/">Home</a><a href="#/products">Products</a>${P.map(p => `<a class="sub" href="#/products/${p.id}">${p.name}</a>`).join("")}
      <a href="#/solutions">Solutions</a><a href="#/research">Research</a><a href="#/company">Company</a><a href="#/contact">Contact</a>
      <div class="drawer-cta">${btn("Book a demo", "#/contact")}</div>`;

    const burger = $("#burger"), drawer = $("#drawer");
    const setOpen = open => { document.body.classList.toggle("drawer-open", open); burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); };
    burger.addEventListener("click", () => setOpen(!document.body.classList.contains("drawer-open")));
    drawer.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
    addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
    const onScroll = () => document.body.classList.toggle("scrolled", scrollY > 24);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* ================= HERO CONSOLE (v2's signal-feed dashboard) ================= */
  const EVENTS = [["Prompt injection blocked", "LLMInspect", "Blocked", "An instruction-override attempt was stopped at the gateway and logged to the SOC."],
    ["Lookalike domain flagged", "ZoneFeeds", "Flagged", "eunomat1x.com registered today; evidence pack ready for takedown."],
    ["T1059.001 contained", "Logster", "Contained", "Encoded PowerShell traced back through process lineage on one host."],
    ["8 docs withheld from AI answer", "InspectRAG", "Contained", "Answer generated only from documents the user can already open."],
    ["Phishing download quarantined", "BrowserMon", "Contained", "Payload fetched from a flagged URL; endpoint isolated."],
    ["C2 beacon correlated", "AutoSIEM", "Escalated", "Signals from three tenants merged into one high-fidelity alert."]];
  const evItem = ([t, p, st, d], i) => `<li><div class="dg-t"><b>${t}</b><span class="st st-${st.toLowerCase()}">${st}</span></div><p>${d}</p><span class="dg-meta">${p} · ${(i * 7 + 3) % 59 + 1} min ago</span></li>`;

  function consoleUI() {
    let r = 7; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    const cells = Array.from({ length: 7 * 26 }, () => { const v = rnd(); return v > .86 ? 4 : v > .64 ? 3 : v > .38 ? 2 : v > .15 ? 1 : 0; });
    return `<div class="console" id="console">
      <aside class="cs-side">
        <div class="cs-brand"><img src="assets/logo/eunomatix-mark.png" alt=""><img src="assets/logo/eunomatix-wordmark-white.png" alt="EUNOMATIX"></div>
        <span class="cs-label">Seven sensors</span>
        <ul class="cs-sensors">${P.map((p, i) => `<li class="${i ? "" : "on"}"><i class="dot ${fam(p)}"></i>${p.name}</li>`).join("")}</ul>
        <div class="cs-legend"><span><i class="dot m"></i>AI Defense</span><span><i class="dot g"></i>Threat Detection</span></div>
      </aside>
      <div class="cs-main">
        <div class="cs-top"><b>Signal feed</b><span class="live"><i></i>Live</span><span class="cs-chip">Seven sensors. One clear signal.</span></div>
        <div class="cs-grid">
          <div class="tile heat">
            <div class="tile-head">Prompts inspected by LLMInspect</div>
            <div class="nums"><div><b data-count="142029">142,029</b><span>prompts inspected</span></div><div><b data-count="3418">3,418</b><span>sanitised before leaving</span></div></div>
            <div class="heatmap"><div class="hm-days"><span>Mon</span><span>Thu</span><span>Sun</span></div><div class="hm-grid">${cells.map(v => `<i class="hm${v}"></i>`).join("")}</div></div>
            <div class="hm-foot"><div class="hm-months">${["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => `<span>${m}</span>`).join("")}</div><div class="hm-key"><span>Less</span><i class="hm1"></i><i class="hm2"></i><i class="hm3"></i><i class="hm4"></i><span>More</span></div></div>
          </div>
          <div class="tile flow">
            <div class="tile-head">Signal funnel · seven sensors</div>
            <svg class="funnel" viewBox="0 0 420 150" preserveAspectRatio="none" aria-hidden="true"><defs>
              <linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="${C.magenta}"/><stop offset=".55" stop-color="#ffffff"/><stop offset="1" stop-color="${C.glacier}"/></linearGradient></defs>
              <path d="M0 62 C60 62 70 20 140 20 C210 20 220 8 280 8 C340 8 360 50 420 60 L420 90 C360 100 340 142 280 142 C220 142 210 130 140 130 C70 130 60 88 0 88Z" fill="url(#fg)" opacity=".16"/>
              <path d="M0 68 C60 68 80 40 140 40 C210 40 220 30 280 30 C340 30 360 64 420 68 L420 82 C360 86 340 120 280 120 C220 120 210 110 140 110 C80 110 60 82 0 82Z" fill="url(#fg)" opacity=".38"/>
              <path d="M0 72 C70 72 90 58 140 58 C210 58 220 52 280 52 C340 52 360 72 420 73 L420 77 C360 78 340 98 280 98 C220 98 210 92 140 92 C90 92 70 78 0 78Z" fill="url(#fg)" opacity=".9"/>
              ${[140, 280].map(x => `<line x1="${x}" x2="${x}" y1="0" y2="150" stroke="rgba(255,255,255,.35)" stroke-width="1" stroke-dasharray="3 4"/>`).join("")}
            </svg>
            <div class="fl-pills"><span style="left:33.3%">100%</span><span style="left:66.6%">12%</span><span style="left:94%">1</span></div>
            <div class="fl-labels"><span>Detected</span><span>Correlated</span><span>Contained</span></div>
          </div>
          <div class="tile digest" id="digest">
            <div class="tile-head">Weekly threat digest <span class="muted">This week</span></div>
            <ul>${EVENTS.map(evItem).join("")}</ul>
          </div>
        </div>
      </div>
    </div>`;
  }

  const partnerStrip = () => {
    const tile = p => `<span class="plogo${["aramco.svg", "vodafone.svg"].includes(p.f) ? " keep" : ""}"><img src="assets/partners/${p.f}" alt="${p.n}" style="height:${Math.round(p.h * .82)}px" loading="lazy"></span>`;
    const set = EX.partners.map(tile).join("");
    return `<div class="trusted"><span class="kicker">Trusted by teams at</span>
      <div class="marquee" aria-label="Partners and clients"><div class="marquee-track">${set}${set}${set}${set}</div></div></div>`;
  };

  const heroSection = () => `
    <section class="hero" id="hero">
      ${haloMarkup("halo")}
      <div class="hero-inner">
        <p class="pill h-in" style="--d:.1s"><i></i>AI-native cybersecurity</p>
        <h1 class="display" data-lines="Security that|sees through AI.">Security that sees through AI.</h1>
        <p class="lead" data-words>From LLM gateways to log intelligence, EUNOMATIX builds defences for teams that can't afford a blind spot — so you can adopt AI fast and still sleep at night.</p>
        <div class="actions h-in" style="--d:1.45s">${btn("Book a demo", "#/contact")}${btn("Explore products", "#/products", "btn-ghost")}</div>
        <div class="console-wrap">${consoleUI()}</div>
        <p class="note-line h-in" style="--d:2s">Example console with illustrative figures.</p>
        <div class="hero-foot h-in" style="--d:2.1s">
          <div class="stats">
            <div class="stat"><b>1M+</b><span>threats blocked</span></div>
            <div class="stat"><b>7</b><span>security products</span></div>
            <div class="stat"><b>24/7</b><span>monitoring &amp; protection</span></div>
            <div class="stat"><b>10+</b><span>LLM providers secured</span></div>
          </div>
          ${partnerStrip()}
        </div>
      </div>
    </section>`;

  /* ================= 1 · ONE PLATFORM, TWO FRONTS ================= */
  const STATEMENT = "Generative AI created a new attack surface overnight. Classic threats didn't go away. EUNOMATIX covers both — with products built by the same engineers who research the attacks.";
  const PILLARS = [["ai", "AI Defense · 4 products", "Adopt GenAI without leaking data", "Gateways, private models and permission-aware search that keep confidential data out of prompts, and out of the wrong answers."],
    ["td", "Threat Detection · 3 products", "Catch attacks before they spread", "Browser forensics, domain intelligence and self-tuning SIEM automation that find zero-days, phishing and lateral movement early."]];

  const statementSection = () => `
    <section class="sec statement"><div class="wrap">
      <div class="rv">${tag("One platform, two fronts")}</div>
      <p class="stmt" id="stmt"><span class="sr">${STATEMENT}</span><span aria-hidden="true">${STATEMENT.split(" ").map(w =>
        w === "EUNOMATIX" ? `<span class="sw">${MARK}EUNOMATIX</span>` : `<span class="sw">${w}</span>`).join(" ")}</span></p>
    </div></section>`;

  /* the visual: a family's product features streaming through the EUNOMATIX node */
  const flowVisual = f => {
    const items = P.filter(p => p.family === f).flatMap(p => p.features.map(x => x[0]));
    const rows = [0, 1, 2].map(k => items.filter((_, i) => i % 3 === k));
    const chip = t => `<span class="fv-chip"><i class="dot ${f === "ai" ? "m" : "g"}"></i>${t}</span>`;
    return `<div class="flow-vis ${f}" aria-hidden="true">
      ${rows.map((r, k) => `<div class="fv-row ${k % 2 ? "rev" : ""}" style="--s:${34 + k * 8}s"><div class="fv-track">${r.map(chip).join("")}${r.map(chip).join("")}</div></div>`).join("")}
      <div class="fv-beam"></div>
      <div class="fv-node"><span class="fv-ring"></span>${MARK}</div>
    </div>`;
  };

  const pillarsSection = () => `
    <section class="sec pillars-sec"><div class="wrap">
      ${secHead("", "Defend the AI you adopt.", "Detect the threats you can't see.")}
      <div class="ptabs rv" role="tablist" aria-label="Product families">
        ${PILLARS.map(([f, l], i) => `<button class="ptab ${i ? "" : "on"}" role="tab" aria-selected="${!i}" data-pt="${i}"><i class="dot ${f === "ai" ? "m" : "g"}"></i>${l}</button>`).join("")}
      </div>
      <div class="pillar-stage rv">
        ${PILLARS.map(([f, l, t, d], i) => `
        <article class="pillar ${f} ${i ? "" : "on"}" role="tabpanel" data-pp="${i}">
          <div class="pl-copy">
            <span class="kicker">${l}</span><h3>${t}</h3><p>${d}</p>
            <ul class="pl-list">${P.filter(p => p.family === f).map(p => `<li><a href="#/products/${p.id}"><b>${p.name}</b><em>${p.tag}</em>${ARR}</a></li>`).join("")}</ul>
          </div>
          ${flowVisual(f)}
        </article>`).join("")}
      </div>
    </div></section>`;

  /* ================= 2 · FLAGSHIP PRODUCTS ================= */
  const FEATURED = ["llminspect", "logster", "browsermon", "inspectrag"];
  const productsSection = () => `
    <section class="sec"><div class="wrap">
      ${secHead("Flagship products", "Built for the", "AI-era attack surface.", "Four of our seven products, each solving one problem exceptionally well. They share telemetry, so together they see more.")}
      <div class="showcase rv" id="showcase">
        <aside class="sc-nav">
          <ol>${FEATURED.map(byId).map((p, i) => `<li><button data-sc="${i}" class="${i ? "" : "on"}" aria-pressed="${!i}"><span class="n">${pad(i + 1)}</span><span class="t"><b>${p.name}</b><em>${p.tag}</em></span><i class="bar"><i></i></i></button></li>`).join("")}</ol>
          <div class="sc-more"><p>Also in the platform: InspectGPT, ZoneFeeds and AutoSIEM.</p>${btn("See all 7 products", "#/products", "btn-ghost btn-sm")}</div>
        </aside>
        <div class="sc-stage">${FEATURED.map(byId).map((p, i) => `
          <article class="sc-panel ${fam(p)} ${i ? "" : "on"}" data-panel="${i}">
            <div class="sc-vis" aria-hidden="true">
              <div class="sc-arc"></div>
              <div class="sc-kpis">${p.kpis.map(([b, l]) => `<div><b>${b}</b><span>${l}</span></div>`).join("")}</div>
            </div>
            <div class="sc-body">
              <div class="sc-title"><h3>${p.name}</h3>${famPill(p)}</div>
              <p class="sc-tag">${p.tag}</p><p>${p.short}</p>
              <dl class="kv">${p.kv.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
              <div class="actions">${btn("View details", "#/products/" + p.id, "btn-primary btn-sm")}${btn("Request demo", "#/contact", "btn-ghost btn-sm")}</div>
            </div>
          </article>`).join("")}
        </div>
      </div>
    </div></section>`;

  /* ================= 3 · SOLUTIONS & SERVICES ================= */
  const servicesSection = () => `
    <section class="sec"><div class="wrap">
      ${secHead("Solutions &amp; services", "Engineers on your side,", "not just software.", "When a product isn't enough, our security engineers design, build and run what you need — from AI red-teaming to a 24/7 SOC.",
        `<div class="head-cta">${btn("All solutions", "#/solutions", "btn-ghost btn-sm")}</div>`)}
      <div class="svc-grid">${EX.services.map((s, i) => `
        <article class="svc rv" style="--d:${(i % 3) * .08}s"><span class="svc-n">${s.n}.</span><h3>${s.t}</h3><p>${s.d}</p>
          <ul class="checks">${s.tags.map(t => `<li>${CHECK}${t}</li>`).join("")}</ul></article>`).join("")}</div>
    </div></section>`;

  /* ================= 4 · WHY EUNOMATIX (bento) ================= */
  const COMPLIANCE = ["EU AI Act", "ISO 42001", "ISO 27001", "SOC 2", "GDPR", "NIST AI RMF", "NIST CSF", "MITRE ATT&CK", "PCI DSS", "HIPAA ready"];
  const WHY = [["AI & NLP research", "Research-led", "Defences grounded in our own AI and NLP research into how modern attacks work."],
    ["Automation", "Autopilot by default", "Products that act on their own, so analysts spend time on decisions, not toil."],
    ["24/7 protection", "Always on", "Continuous enforcement keeps you secure and compliant around the clock."],
    ["Deploy anywhere", "Your infrastructure", "On-prem, private cloud, SaaS or air-gapped — your data stays where you decide."]];
  const whyArt = [
    () => `<div class="art-scan">${[92, 64, 80, 48, 86, 70, 58].map((w, i) => `<span style="--w:${w}%"><i class="${[1, 4].includes(i) ? "hit" : ""}" style="--x:${(i * 23) % 60 + 10}%"></i></span>`).join("")}<b class="beam"></b></div>`,
    () => `<div class="art-speed">${Array.from({ length: 14 }, (_, i) => `<i style="--y:${6 + i * 6.6}%;--w:${18 + (i * 37) % 40}%;--l:${(i * 41) % 60}%;--t:${1.4 + (i * 7) % 10 / 5}s;--dl:-${(i * 3) % 9 / 4}s" class="${i % 3 ? "" : "m"} ${i % 4 === 1 ? "g" : ""}"></i>`).join("")}</div>`,
    () => `<div class="art-pulse"><i></i><i></i><i></i><b>24/7</b></div>`,
    () => `<div class="art-deploy">${["On-prem", "Private cloud", "SaaS", "Air-gapped"].map((t, i) => `<span style="--k:${i}">${t}</span>`).join("")}</div>`
  ];
  const whySection = () => `
    <section class="sec"><div class="wrap">
      ${secHead("Why EUNOMATIX", "Built by researchers.", "Run like your own team.", "We exist to protect our customers' businesses while lowering what security costs them to run — without trading away effectiveness.")}
      <div class="bento">
        ${WHY.map(([l, t, d], i) => `<article class="bc bc-${i} rv" style="--d:${i * .07}s"><div class="bc-art" aria-hidden="true">${whyArt[i]()}</div>
          <div class="bc-copy"><span class="kicker">${l}</span><h3>${t}</h3><p>${d}</p></div></article>`).join("")}
        <article class="bc bc-align rv" style="--d:.28s">
          <div class="bc-copy"><span class="kicker">Built to align with</span></div>
          <div class="badges" aria-label="Frameworks">${[0, 1, 2].map(k => { const row = COMPLIANCE.slice(k * 3).concat(COMPLIANCE.slice(0, k * 3));
            return `<div class="bd-row ${k % 2 ? "rev" : ""}"><div class="bd-track">${row.concat(row).map(b => `<span>${b}</span>`).join("")}</div></div>`; }).join("")}</div>
        </article>
      </div>
    </div></section>`;

  /* ================= 5 · ADVISORY BOARD ================= */
  const advisorsSection = () => `
    <section class="sec"><div class="wrap">
      ${secHead("Advisory board", "Guided by people who've", "run security at scale.", "Leaders in cybersecurity, AI governance and enterprise risk who challenge our roadmap and keep it honest.")}
      <div class="adv-grid">${EX.advisors.map((a, i) => `
        <article class="adv ${i % 2 ? "g" : "m"} rv" style="--d:${i * .08}s">
          <div class="adv-photo"><span class="adv-arc" aria-hidden="true"></span><img src="assets/advisors/cutout-${[2, 1, 3][i]}.webp" alt="${a.name}" loading="lazy"></div>
          <div class="adv-body">
            <div class="adv-cred"><i class="dot ${i % 2 ? "g" : "m"}"></i>${a.cred[1]}</div>
            <h3>${a.name}</h3><div class="adv-role">${a.role}</div>
            <p>${a.bio}</p>
            <div class="adv-stats">${a.stats.map(([b, l]) => `<div><b>${b}</b><span>${l}</span></div>`).join("")}</div>
          </div>
        </article>`).join("")}</div>
    </div></section>`;

  /* ================= 6 · RESEARCH ================= */
  const CAT = { "AI Defense": "m", "Threat Detection": "g", "Governance": "mg" };
  const researchSection = () => `
    <section class="sec"><div class="wrap">
      ${secHead("Research", "Notes from", "the front line.", "What our engineers are learning about AI-era attacks, and how to stop them.",
        `<div class="head-cta">${btn("All research", "#/research", "btn-ghost btn-sm")}</div>`)}
      <div class="posts">${EX.posts.slice(0, 3).map((p, i) => `
        <a class="post rv" style="--d:${i * .08}s" href="#/research/${p.id}">
          <div class="post-art ${CAT[p.cat]}" style="--x:${[30, 62, 46][i]}%" aria-hidden="true"><span class="pa-arc"></span><span class="pa-cat">${p.cat}</span></div>
          <div class="post-body"><div class="post-meta"><span class="cat"><i class="dot ${CAT[p.cat] === "g" ? "g" : "m"}"></i>${p.cat}</span><span>${p.date} · ${p.read}</span></div>
            <h3>${p.title}</h3><p>${p.ex}</p><span class="link-arrow">Read article ${ARR}</span></div>
        </a>`).join("")}</div>
    </div></section>`;

  /* ================= 7 · CTA (the halo again, as a closing horizon) ================= */
  const ctaSection = () => `
    <section class="cta" id="cta">
      ${haloMarkup("halo2", "halo--end")}
      <div class="cta-inner">
        <div class="rv">${tag("Get started")}</div>
        <h2 class="cta-title rv" data-cw="Close the blind spots|AI just opened.">Close the blind spots AI just opened.</h2>
        <p class="sub rv" style="--d:.2s">See LLMInspect, Logster and the rest of the platform on your own use cases. A 30-minute walkthrough with a security engineer — not a sales script.</p>
        <div class="actions rv" style="--d:.3s">${btn("Book a demo", "#/contact")}${btn("Talk to sales", "#/contact", "btn-ghost")}</div>
      </div>
    </section>`;

  /* ================= FOOTER (v2 content) ================= */
  const footer = () => `<div class="wrap">
      <div class="foot-grid">
        <div class="foot-about">${LOGO}
          <p>AI-native cybersecurity for teams that can't afford a blind spot.</p>
          <div class="socials">${[["LinkedIn", "https://www.linkedin.com/company/eunomatix/"], ["X", "https://x.com/EUNOMATIX1"], ["YouTube", "https://www.youtube.com/@eunomatix"], ["Instagram", "https://www.instagram.com/eunomatix/"], ["Facebook", "https://www.facebook.com/eunomatix"]].map(([t, h]) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`).join("")}</div></div>
        <div><h6>AI Defense</h6><ul>${P.filter(p => p.family === "ai").map(p => `<li><a href="#/products/${p.id}">${p.name}</a></li>`).join("")}</ul></div>
        <div><h6>Threat Detection</h6><ul>${P.filter(p => p.family === "td").map(p => `<li><a href="#/products/${p.id}">${p.name}</a></li>`).join("")}</ul></div>
        <div><h6>Company</h6><ul><li><a href="#/company">About us</a></li><li><a href="#/solutions">Solutions</a></li><li><a href="#/research">Research</a></li><li><a href="#/contact">Contact</a></li><li><a href="mailto:partners@eunomatix.com">Become a partner</a></li></ul></div>
        <div><h6>Resources</h6><ul><li><a href="https://docs.eunomatix.com/" target="_blank" rel="noopener">Documentation</a></li><li><a href="#">Support portal</a></li><li><a href="#">Splunk apps</a></li><li><a href="#">Gift-as-a-Service</a></li><li><a href="#">Brand guidelines</a></li></ul></div>
      </div>
      <div class="foot-bottom"><span>© 2026 EUNOMATIX LLC · 2110 Ranch Road 620 S #341441, Lakeway, TX 78734 · +1 (512) 200-2018</span>
        <div><a href="#">Privacy</a><a href="#">Support policy</a><a href="#">EULA</a></div></div>
    </div>`;

  /* ================= BEHAVIOUR ================= */
  /* headline letter by letter, lead word by word (each un-blurring as it lands) */
  function splitHero() {
    const h1 = $("h1[data-lines]");
    let i = 0;
    h1.innerHTML = `<span class="sr">${h1.textContent}</span><span aria-hidden="true">${h1.dataset.lines.split("|").map(line =>
      `<span class="ln">${line.split(" ").map(w => `<span class="wd">${[...w].map(ch => `<span class="ch" style="--i:${i++}">${ch}</span>`).join("")}</span>`).join(" ")}</span>`).join("")}</span>`;
    const lead = $("[data-words]");
    lead.innerHTML = `<span class="sr">${lead.textContent}</span><span aria-hidden="true">${lead.textContent.split(" ").map((w, j) => `<span class="lw" style="--i:${j}">${w}</span>`).join(" ")}</span>`;
    const cta = $("[data-cw]"); let k = 0;
    cta.innerHTML = `<span class="sr">${cta.textContent}</span><span aria-hidden="true">${cta.dataset.cw.split("|").map(line =>
      `<span class="ln">${line.split(" ").map(w => `<span class="cw" style="--i:${k++}">${w}</span>`).join(" ")}</span>`).join("")}</span>`;
  }

  function halos() {
    const h1 = Halo.mount($("#halo"), { warm: C.magenta, cool: C.glacier });
    const h2 = Halo.mount($("#halo2"), { warm: C.magenta, cool: C.glacier });
    const layout = () => {
      const hero = $("#hero"), cw = $(".console-wrap");
      const apex = Math.round(cw.getBoundingClientRect().top - hero.getBoundingClientRect().top - 64);
      $("#halo").style.height = apex + 440 + "px";
      h1.layout(apex);
      const cta = $("#cta");
      $("#halo2").style.height = cta.offsetHeight + "px";
      h2.layout(cta.offsetHeight - (innerWidth < 700 ? 90 : 130));
    };
    let pending = 0;
    addEventListener("resize", () => { cancelAnimationFrame(pending); pending = requestAnimationFrame(layout); });
    layout();
    document.fonts && document.fonts.ready.then(layout);
  }

  function countUp() {
    if (reduce) return;
    $$("[data-count]").forEach(el => {
      const end = +el.dataset.count, t0 = performance.now() + 1500, dur = 1600;
      el.textContent = "0";
      const tick = now => {
        const k = Math.min(Math.max((now - t0) / dur, 0), 1), e = 1 - Math.pow(1 - k, 4);
        el.textContent = Math.round(end * e).toLocaleString("en-US");
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* new detections slide into the top of the digest */
  function digestLoop() {
    if (reduce) return;
    const ul = $("#digest ul"); let paused = false;
    ul.addEventListener("pointerenter", () => paused = true);
    ul.addEventListener("pointerleave", () => paused = false);
    setInterval(() => {
      if (paused || document.hidden) return;
      const last = ul.lastElementChild;
      last.classList.remove("enter"); void last.offsetWidth;
      const meta = last.querySelector(".dg-meta"); meta.textContent = meta.textContent.replace(/· .*$/, "· just now");
      ul.prepend(last); last.classList.add("enter");
    }, 3600);
  }

  /* fade-up reveals as sections enter the screen */
  function reveals() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(el => io.observe(el));
  }

  /* the statement lights up word by word as you scroll through it */
  function statement() {
    const words = $$("#stmt .sw"), el = $("#stmt");
    if (reduce) { words.forEach(w => w.classList.add("on")); return; }
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const k = Math.min(Math.max((vh * .82 - r.top) / (r.height + vh * .3), 0), 1);
      const lit = Math.round(k * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < lit));
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  function pillarTabs() {
    $$(".ptab").forEach(b => b.addEventListener("click", () => {
      const i = b.dataset.pt;
      $$(".ptab").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      $$(".pillar").forEach(p => p.classList.toggle("on", p.dataset.pp === i));
    }));
  }

  /* flagship showcase: auto-advances every 7s, pauses on hover, click to jump */
  function showcase() {
    const root = $("#showcase"), tabs = $$("[data-sc]", root), panels = $$(".sc-panel", root), DUR = 7000;
    let cur = 0, elapsed = 0, paused = false, last = performance.now();
    const go = i => {
      cur = i; elapsed = 0;
      tabs.forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-pressed", k === i); t.querySelector(".bar i").style.transform = "scaleX(0)"; });
      panels.forEach((p, k) => p.classList.toggle("on", k === i));
    };
    tabs.forEach((t, i) => t.addEventListener("click", () => go(i)));
    root.addEventListener("pointerenter", () => paused = true);
    root.addEventListener("pointerleave", () => paused = false);
    if (reduce) return;
    let inView = false;
    new IntersectionObserver(([e]) => inView = e.isIntersecting).observe(root);
    const tick = now => {
      const dt = now - last; last = now;
      if (!paused && inView && !document.hidden) {
        elapsed += dt;
        tabs[cur].querySelector(".bar i").style.transform = `scaleX(${Math.min(elapsed / DUR, 1)})`;
        if (elapsed >= DUR) go((cur + 1) % tabs.length);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ================= RENDER ================= */
  nav();
  $("#app").innerHTML = heroSection() + statementSection() + pillarsSection() + productsSection() + servicesSection() + whySection() + advisorsSection() + researchSection() + ctaSection();
  $("#footer").innerHTML = footer();
  splitHero();
  halos();
  countUp(); digestLoop();
  reveals(); statement(); pillarTabs(); showcase();
})();
