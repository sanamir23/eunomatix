/* Bespoke illustrations: each product / article graphic depicts its actual mechanism */
(() => {
  const K = { blush: "#F194B9", magenta: "#D13F90", iris: "#7B6FC4", irisD: "#4C3F88", glacier: "#7BC6CC", mist: "#B9B4C7", dim: "#5E596E", white: "#FFFFFF" };
  let uidN = 0; const uid = () => "i" + (++uidN);

  /* ---------- icon set (24px grid, stroked) ---------- */
  const I = {
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-4 4-6 8-6s8 2 8 6",
    users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2.4.6 4 2.4 4 5.5",
    shield: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z",
    shieldcheck: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4",
    lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
    unlock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 7.5-2",
    key: "M7.5 14.5a4 4 0 1 1 3.2-1.6L20 22M16 18l2-2M18.5 20.5l1.5-1.5",
    doc: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
    docs: "M8 3h8l4 4v12H8zM16 3v4h4M4 7v14h12",
    server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
    cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-1 9z",
    chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
    radar: "M12 21a9 9 0 1 1 9-9M12 16a4 4 0 1 1 4-4M12 12l7-7",
    terminal: "M4 5h16v14H4zM7 9l3 3-3 3M12 15h5",
    cpu: "M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
    browser: "M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01",
    alert: "M12 3 2 20h20zM12 10v4M12 17h.01",
    check: "M5 12l4 4 10-10",
    x: "M6 6l12 12M18 6 6 18",
    filter: "M4 5h16l-6 7v6l-4 2v-8z",
    layers: "M12 3 2 8l10 5 10-5zM2 13l10 5 10-5",
    database: "M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    gauge: "M4 18a9 9 0 1 1 16 0M12 13l4-5",
    bolt: "M13 2 4 14h7l-1 8 9-12h-7z",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
    network: "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v5M12 12l-6 5M12 12l6 5",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    plug: "M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4",
    tag: "M3 3h8l10 10-8 8L3 11zM7 7h.01",
    scale: "M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8",
    book: "M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-1 .2M20 4v14h-7",
    building: "M4 21V5l8-3 8 3v16M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4",
    grad: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
    route: "M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 17V9a4 4 0 0 1 4-4h6",
    mask: "M3 7h18v4a9 9 0 0 1-18 0zM8 11h2M14 11h2",
    export: "M12 3v12M7 8l5-5 5 5M5 15v5h14v-5",
    refresh: "M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7",
    sliders: "M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4",
    link: "M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1",
    bell: "M6 17v-6a6 6 0 0 1 12 0v6M4 17h16M10 21h4",
    target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
    fingerprint: "M12 11v4M8 9a4 4 0 0 1 8 0v4a8 8 0 0 1-1 4M5 12V9a7 7 0 0 1 12-5M8 13c0 3 0 5-2 7M12 19c0 1-.5 2-1 2.5",
    lang: "M4 5h9M8 3v2M6 5c0 4 3 7 6 8M11 5c0 3-2 6-6 8M13 21l4-9 4 9M14.5 18h5",
    bug: "M8 8h8v8a4 4 0 0 1-8 0zM9 4l2 3M15 4l-2 3M4 12h4M16 12h4M4 18l4-2M20 18l-4-2"
  };
  const icon = (name, size = 20, color = "currentColor", sw = 1.6) =>
    `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[name] || I.shield}"/></svg>`;
  const gIcon = (name, x, y, s, color, sw = 1.6) =>
    `<g transform="translate(${x} ${y}) scale(${s / 24})" fill="none" stroke="${color}" stroke-width="${sw * 24 / s}" stroke-linecap="round" stroke-linejoin="round"><path d="${I[name]}"/></g>`;

  const pickIcon = t => {
    const s = t.toLowerCase();
    const map = [
      [/multi-provider|provider|model/, "layers"], [/identity|login|ldap|role/, "fingerprint"], [/multimodal|image/, "plug"],
      [/rate|cost/, "gauge"], [/deploy|air-gap|runs where|on-prem/, "server"], [/siem|telemetry|integrat/, "link"],
      [/chat|ui/, "chat"], [/export|history/, "export"], [/permission|rbac|access/, "lock"], [/ingest|async/, "refresh"],
      [/vector|isolat|storage/, "database"], [/audit|log/, "book"], [/train/, "cpu"], [/ingress|egress|guard/, "shieldcheck"],
      [/sovereign/, "building"], [/collab|team/, "users"], [/hybrid|ai engine|ml/, "bolt"], [/baselin/, "chart"],
      [/temporal|correlat/, "clock"], [/risk|scor/, "gauge"], [/zero-log|encrypt/, "key"], [/watchdog|server/, "server"],
      [/agent|non-intrusive/, "eye"], [/browser/, "browser"], [/throughput|stream/, "bolt"], [/config|push/, "sliders"],
      [/registration|detect/, "radar"], [/brand/, "tag"], [/soar|api/, "plug"], [/takedown/, "scale"], [/portal|investigat/, "search"],
      [/report/, "chart"], [/maintenance|tune/, "settings"], [/att&ck|coverage/, "target"], [/hunt/, "search"],
      [/scale/, "layers"], [/mssp|tenan/, "building"], [/rip/, "plug"]
    ];
    for (const [re, n] of map) if (re.test(s)) return n;
    return "shield";
  };

  /* ---------- svg primitives ---------- */
  const defs = (id, glowColor = K.magenta) => `<defs>
    <pattern id="${id}d" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="rgba(255,255,255,.07)"/></pattern>
    <radialGradient id="${id}r" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="${glowColor}" stop-opacity=".28"/><stop offset="1" stop-color="${glowColor}" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}s" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${K.blush}"/><stop offset=".45" stop-color="${K.magenta}"/><stop offset=".75" stop-color="${K.iris}"/><stop offset="1" stop-color="${K.glacier}"/></linearGradient>
    <filter id="${id}g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>`;
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 10}" fill="${o.c || K.mist}" ${o.a ? `text-anchor="${o.a}"` : ""} ${o.w ? `font-weight="${o.w}"` : ""} font-family="${o.f === "b" ? "Manrope, sans-serif" : "JetBrains Mono, monospace"}">${s}</text>`;
  const box = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 8}" fill="${o.f || "#100F18"}" stroke="${o.s || "rgba(255,255,255,.13)"}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.cls ? `class="${o.cls}"` : ""}/>`;
  const chip = (x, y, s, c = K.glacier, o = {}) => {
    const w = s.length * 6 + 16;
    return `<g ${o.cls ? `class="${o.cls}"` : ""}><rect x="${x}" y="${y}" width="${w}" height="18" rx="9" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-opacity=".55"/>${T(x + 8, y + 12.5, s, { c, fs: 9.5 })}</g>`;
  };
  const line = (d, c = "rgba(255,255,255,.18)", o = {}) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${o.w || 1}" ${o.flow ? `class="flow${o.rev ? " rev" : ""}"` : ""} ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} ${o.op ? `stroke-opacity="${o.op}"` : ""}/>`;
  const packet = (d, c, dur = 2.4, begin = 0, r = 2.6) =>
    `<circle r="${r}" fill="${c}"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${d}" keyPoints="0;1" keyTimes="0;1" calcMode="linear"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></circle>`;
  const hexPts = (cx, cy, r) => Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 180 * (-90 + 60 * k); return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
  const frame = (id, inner, vb = "0 0 480 360", glow = K.magenta, gx = 240, gy = 180) =>
    `<svg class="ill" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${defs(id, glow)}<rect width="100%" height="100%" fill="url(#${id}d)"/><circle cx="${gx}" cy="${gy}" r="200" fill="url(#${id}r)"/>${inner}</svg>`;

  /* ================= PRODUCT ILLUSTRATIONS ================= */
  const P = {};

  P.llminspect = () => {
    const id = uid();
    const models = [["gpt-4o", K.glacier], ["claude", K.glacier], ["llama-3", K.glacier], ["private-llm", K.iris]];
    let s = "";
    // before / after prompt bubbles
    s += box(16, 24, 196, 50, { s: "rgba(209,63,144,.45)" }) + T(28, 42, "PROMPT · RAW", { c: K.dim, fs: 9 }) +
      T(28, 61, `Reply to <tspan fill="${K.blush}">s.khan@client.co</tspan>`, { fs: 10.5, c: K.white });
    s += box(268, 24, 196, 50, { s: "rgba(123,198,204,.45)" }) + T(280, 42, "PROMPT · SANITISED", { c: K.dim, fs: 9 }) +
      T(280, 61, `Reply to <tspan fill="${K.glacier}">user1@alias.example</tspan>`, { fs: 10.5, c: K.white });
    s += line("M212 49 H268", K.mist, { flow: 1, op: .5 });
    // user
    s += box(16, 140, 104, 76) + gIcon("user", 28, 152, 20, K.mist) + T(54, 162, "employee", { c: K.white, fs: 10.5 }) + T(54, 176, "j.doe", { c: K.dim, fs: 9.5 }) + chip(26, 188, "prompt ▸", K.blush);
    const pIn = "M120 178 C160 178 160 180 194 180";
    s += line(pIn, K.blush, { flow: 1, op: .7 }) + packet(pIn, K.blush, 1.8, 0) + packet(pIn, K.blush, 1.8, .9);
    // gateway hex
    s += `<circle cx="240" cy="180" r="66" fill="none" stroke="rgba(255,255,255,.12)" stroke-dasharray="2 6" class="spin"/>`;
    s += `<polygon points="${hexPts(240, 180, 48)}" fill="url(#${id}s)" fill-opacity=".14" stroke="url(#${id}s)" stroke-width="1.6"/>`;
    s += `<polygon points="${hexPts(240, 180, 48)}" fill="none" stroke="${K.magenta}" stroke-width="6" opacity=".35" filter="url(#${id}g)" class="breathe"/>`;
    s += gIcon("shieldcheck", 225, 165, 30, K.white, 1.4);
    s += T(240, 112, "LLMINSPECT GATEWAY", { a: "middle", c: K.white, fs: 9.5 });
    // models
    models.forEach(([m, c], i) => {
      const y = 106 + i * 40, d = `M288 180 C320 180 318 ${y + 14} 352 ${y + 14}`;
      s += line(d, c, { op: .35 }) + packet(d, c, 2.2, i * .45) + box(352, y, 112, 28, { r: 14 }) + `<circle cx="368" cy="${y + 14}" r="3.5" fill="${c}"/>` + T(380, y + 18, m, { c: K.white, fs: 10 });
    });
    // guardrails row
    const gr = [["PII", K.blush], ["SECRETS", K.magenta], ["INJECTION", K.iris]];
    let gx = 148;
    gr.forEach(([g, c]) => { s += chip(gx, 240, g, c); gx += g.length * 6 + 24; });
    s += line("M240 228 V240", "rgba(255,255,255,.25)");
    const pLog = "M240 258 V300";
    s += line(pLog, K.glacier, { flow: 1, op: .5 }) + packet(pLog, K.glacier, 1.6, .3, 2.2);
    s += box(176, 300, 128, 32, { r: 16, s: "rgba(123,198,204,.4)" }) + gIcon("check", 190, 309, 14, K.glacier, 2) + T(210, 320, "SIEM · logged", { c: K.white, fs: 10 });
    return frame(id, s);
  };

  P.inspectrag = () => {
    const id = uid();
    let s = "";
    s += box(16, 36, 156, 62) + gIcon("user", 28, 50, 20, K.mist) + T(56, 60, "a.rahman", { c: K.white, fs: 11 }) + chip(56, 70, "ROLE · FINANCE", K.glacier);
    s += box(16, 112, 156, 40, { r: 20, s: "rgba(241,148,185,.4)" }) + gIcon("search", 28, 124, 16, K.blush) + T(50, 136, "“Q3 vendor terms?”", { c: K.white, fs: 10.5 });
    const pq = "M172 132 C190 132 186 100 198 100";
    s += line(pq, K.blush, { flow: 1, op: .6 }) + packet(pq, K.blush, 1.6, 0);
    s += T(200, 42, "VECTOR STORE · 12 MATCHES", { c: K.dim, fs: 9 });
    const ok = new Set([0, 2, 5, 6, 9, 11]);
    for (let i = 0; i < 12; i++) {
      const cx = 200 + (i % 4) * 56, cy = 54 + Math.floor(i / 4) * 66, a = ok.has(i);
      s += `<g class="${a ? "doc-ok" : "doc-no"}">` + box(cx, cy, 44, 54, { r: 6, s: a ? "rgba(123,198,204,.7)" : "rgba(255,255,255,.08)", f: a ? "rgba(123,198,204,.08)" : "#0C0B12" }) +
        `<path d="M${cx + 9} ${cy + 14}h20M${cx + 9} ${cy + 21}h26M${cx + 9} ${cy + 28}h16" stroke="${a ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.08)"}" stroke-width="2" stroke-linecap="round"/>` +
        (a ? gIcon("check", cx + 15, cy + 34, 14, K.glacier, 2.2) : gIcon("lock", cx + 15, cy + 34, 14, K.magenta, 1.8)) + `</g>`;
    }
    s += `<rect x="196" y="54" width="220" height="2" fill="${K.iris}" opacity=".9"><animate attributeName="y" values="54;246;54" dur="4s" repeatCount="indefinite"/></rect>`;
    [0, 2, 5, 6, 9, 11].forEach((i, k) => {
      const cx = 222 + (i % 4) * 56, cy = 108 + Math.floor(i / 4) * 66;
      const d = `M${cx} ${cy} C${cx} 270 330 262 330 284`;
      s += line(d, K.glacier, { op: .22 });
      if (k % 2 === 0) s += packet(d, K.glacier, 2.4, k * .3, 2);
    });
    s += box(196, 284, 268, 56, { s: "rgba(123,198,204,.45)" }) + gIcon("shieldcheck", 210, 298, 22, K.glacier) + T(242, 307, "Answer · grounded in 6 sources", { c: K.white, fs: 10.5 }) +
      T(242, 324, "8 withheld · hr / legal", { c: K.magenta, fs: 9.5 });
    s += box(16, 176, 156, 120, { dash: "3 4", s: "rgba(255,255,255,.12)" }) + T(28, 196, "DIRECTORY · LIVE", { c: K.dim, fs: 9 }) +
      [["finance", "✓", K.glacier], ["hr", "✕", K.magenta], ["legal", "✕", K.magenta], ["sales", "✓", K.glacier]].map(([g, m, c], i) => T(28, 218 + i * 18, `${m} ${g}`, { c, fs: 10 })).join("");
    return frame(id, s, undefined, K.iris, 300, 160);
  };

  P.inspectgpt = () => {
    const id = uid();
    let s = "";
    s += `<rect x="14" y="26" width="336" height="308" rx="18" fill="rgba(76,63,136,.06)" stroke="${K.iris}" stroke-opacity=".6" stroke-dasharray="5 5"/>`;
    s += T(30, 46, "YOUR INFRASTRUCTURE · ON-PREM", { c: K.iris, fs: 9.5 });
    s += box(30, 62, 180, 34, { r: 17, s: "rgba(255,255,255,.18)" }) + T(46, 83, "What's our refund policy?", { c: K.white, fs: 10.5 });
    s += box(30, 150, 120, 64) + gIcon("database", 42, 164, 20, K.blush) + T(70, 176, "private docs", { c: K.white, fs: 10 }) + T(70, 190, "fine-tuned", { c: K.dim, fs: 9.5 }) + T(42, 205, "1,240 files", { c: K.dim, fs: 9 });
    // ingress gate
    s += `<rect x="232" y="64" width="4" height="30" rx="2" fill="${K.glacier}"/>` + chip(242, 70, "INGRESS ✓", K.glacier);
    const p1 = "M210 79 H232", p2 = "M234 94 C234 130 270 130 270 140";
    s += line(p1, K.mist, { flow: 1, op: .5 }) + line(p2, K.glacier, { flow: 1, op: .5 }) + packet(p2, K.glacier, 1.6, 0);
    // core
    s += `<polygon points="${hexPts(272, 182, 40)}" fill="url(#${id}s)" fill-opacity=".16" stroke="url(#${id}s)" stroke-width="1.6"/>`;
    s += `<circle cx="272" cy="182" r="54" fill="none" stroke="rgba(255,255,255,.1)" stroke-dasharray="2 6" class="spin"/>`;
    s += gIcon("cpu", 258, 168, 28, K.white, 1.4);
    const p3 = "M150 182 H230";
    s += line(p3, K.blush, { flow: 1, op: .5 }) + packet(p3, K.blush, 1.8, .4);
    // egress + answer
    const p4 = "M272 222 C272 250 240 250 228 262";
    s += line(p4, K.glacier, { flow: 1, op: .5 }) + packet(p4, K.glacier, 1.6, .8);
    s += chip(250, 268, "EGRESS ✓", K.glacier);
    s += box(30, 252, 190, 58, { s: "rgba(123,198,204,.35)" }) + T(44, 274, "Enterprise plans are refundable", { c: K.white, fs: 10 }) + T(44, 290, "within 30 days of renewal…", { c: K.white, fs: 10 });
    // outside world
    s += gIcon("cloud", 398, 98, 46, K.dim, 1.2) + T(421, 162, "public AI", { a: "middle", c: K.dim, fs: 9.5 });
    s += line("M350 128 H392", K.magenta, { dash: "3 4", op: .8 });
    s += `<circle cx="371" cy="128" r="9" fill="#08070D" stroke="${K.magenta}"/>` + gIcon("x", 365, 122, 12, K.magenta, 2.4);
    s += T(366, 226, "0", { c: K.white, fs: 40, f: "b", w: 700 }) + T(366, 250, "external calls", { c: K.mist, fs: 10 });
    s += T(366, 290, "data never", { c: K.dim, fs: 9.5 }) + T(366, 304, "leaves the", { c: K.dim, fs: 9.5 }) + T(366, 318, "boundary", { c: K.dim, fs: 9.5 });
    return frame(id, s, undefined, K.blush, 260, 180);
  };

  P.logster = () => {
    const id = uid();
    let s = "";
    const hosts = [["WIN-114", "sysmon · ps"], ["LNX-07", "auditd · eBPF"], ["WIN-221", "sysmon"]];
    hosts.forEach(([h, t], i) => {
      const y = 46 + i * 84;
      s += box(14, y, 118, 56) + gIcon(i === 1 ? "terminal" : "cpu", 24, y + 10, 18, i === 0 ? K.magenta : K.mist) + T(48, y + 23, h, { c: K.white, fs: 10.5 }) + T(24, y + 44, t, { c: K.dim, fs: 9 });
      const ly = y + 28;
      s += `<rect x="146" y="${ly - 9}" width="184" height="18" rx="9" fill="${K.iris}" fill-opacity=".08"/>`;
      s += line(`M132 ${ly} H330`, "rgba(255,255,255,.14)");
      for (let k = 0; k < 14; k++) { const x = 152 + k * 13 + ((k * 7 + i * 5) % 6), hgt = 4 + ((k * 11 + i * 3) % 7); s += `<rect x="${x}" y="${ly - hgt / 2}" width="2" height="${hgt}" rx="1" fill="rgba(255,255,255,.35)"/>`; }
      s += packet(`M132 ${ly} H330`, i === 0 ? K.magenta : K.glacier, 2.6, i * .6, 2.2);
    });
    // spike
    s += `<rect x="279" y="44" width="4" height="56" rx="2" fill="${K.magenta}" class="breathe"/>` + `<circle cx="281" cy="74" r="14" fill="${K.magenta}" opacity=".3" filter="url(#${id}g)" class="breathe"/>`;
    s += chip(240, 22, "DEVIATION 4.7σ", K.magenta);
    s += T(146, 330, "BEHAVIOURAL BASELINE · PER HOST", { c: K.dim, fs: 9 });
    // lineage
    s += T(346, 40, "PROCESS LINEAGE", { c: K.dim, fs: 9 });
    const tree = [["winword.exe", K.mist], ["cmd.exe", K.mist], ["powershell -enc", K.magenta], ["psexec → WS-07", K.blush]];
    tree.forEach(([n, c], i) => {
      const y = 52 + i * 46, x = 346 + i * 4;
      s += box(x, y, 118 - i * 4, 28, { r: 6, s: c === K.mist ? "rgba(255,255,255,.14)" : c }) + T(x + 10, y + 18, n, { c: c === K.mist ? K.white : c, fs: 9.5 });
      if (i) s += line(`M${x + 2} ${y - 18} V${y + 14} H${x}`, "rgba(255,255,255,.25)");
    });
    s += line("M283 74 C310 74 320 156 346 156", K.magenta, { flow: 1, op: .6 });
    s += chip(346, 244, "T1059.001", K.iris) + chip(346, 268, "T1021", K.iris);
    // gauge
    s += `<path d="M352 330 A44 44 0 0 1 440 330" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="6" stroke-linecap="round"/>`;
    s += `<path d="M352 330 A44 44 0 0 1 437 318" fill="none" stroke="url(#${id}s)" stroke-width="6" stroke-linecap="round"/>`;
    s += T(396, 324, "92", { a: "middle", c: K.white, fs: 18, f: "b", w: 700 });
    return frame(id, s, undefined, K.glacier, 230, 150);
  };

  P.browsermon = () => {
    const id = uid();
    let s = "";
    s += box(14, 30, 290, 236, { r: 12, s: "rgba(255,255,255,.16)" });
    s += `<path d="M14 62 H304" stroke="rgba(255,255,255,.1)"/>`;
    [0, 1, 2].forEach(i => s += `<circle cx="${30 + i * 12}" cy="46" r="3.5" fill="rgba(255,255,255,.16)"/>`);
    s += `<path d="M80 62 v-14 a6 6 0 0 1 6-6 h90 a6 6 0 0 1 6 6 v14" fill="#1A1824" stroke="rgba(255,255,255,.14)"/>` + T(92, 56, "Sign in · Office", { c: K.white, fs: 9.5 });
    s += box(28, 74, 262, 24, { r: 12, s: K.magenta, f: "rgba(209,63,144,.08)" }) + gIcon("unlock", 38, 79, 14, K.magenta, 2) + T(58, 90, `login-micros<tspan fill="${K.magenta}" font-weight="700">0</tspan>ft.help`, { c: K.white, fs: 10.5 });
    s += chip(28, 106, "LOOKALIKE · REGISTERED 2D AGO", K.magenta, { cls: "blink" });
    s += box(70, 140, 178, 22, { r: 5, f: "#0C0B12" }) + box(70, 170, 178, 22, { r: 5, f: "#0C0B12" }) + `<rect x="70" y="200" width="178" height="22" rx="11" fill="rgba(255,255,255,.12)"/>`;
    s += T(80, 155, "email", { c: K.dim, fs: 9 }) + T(80, 185, "password", { c: K.dim, fs: 9 });
    s += box(14, 278, 290, 40, { s: "rgba(241,148,185,.4)" }) + gIcon("export", 26, 288, 18, K.blush) + T(52, 298, "invoice_0932.iso · 1.4 MB", { c: K.white, fs: 10 }) + T(52, 311, "download captured", { c: K.dim, fs: 9 }) + chip(214, 289, "FLAGGED", K.blush);
    // watchdog
    s += box(342, 40, 124, 60, { s: "rgba(123,198,204,.5)" }) + gIcon("server", 354, 52, 20, K.glacier) + T(382, 64, "Watchdog", { c: K.white, fs: 10.5 }) + T(382, 78, "2,418 agents", { c: K.dim, fs: 9 }) + T(354, 92, "● live", { c: K.glacier, fs: 9 });
    const pw = "M304 90 C326 90 322 70 342 70";
    s += line(pw, K.blush, { flow: 1, op: .6 }) + packet(pw, K.blush, 1.4, 0);
    s += T(342, 132, "ENDPOINT FLEET", { c: K.dim, fs: 9 });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
      const x = 348 + c * 20, y = 148 + r * 20, hot = (r * 6 + c) % 7 === 3;
      s += `<rect x="${x}" y="${y}" width="12" height="12" rx="3" fill="${hot ? K.glacier : "rgba(255,255,255,.08)"}" ${hot ? `class="blink" style="animation-delay:${(r + c) * .3}s"` : ""}/>`;
    }
    s += line("M404 148 V100", K.glacier, { flow: 1, rev: 1, op: .5 });
    s += chip(334, 262, "CPP v12 · NO RESTART", K.iris);
    s += chip(334, 288, "CPU < 1%", K.glacier);
    return frame(id, s, undefined, K.glacier, 380, 150);
  };

  P.zonefeeds = () => {
    const id = uid();
    let s = "";
    const cx = 168, cy = 186;
    [42, 84, 126].forEach(r => s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,.1)"/>`);
    s += `<path d="M${cx - 140} ${cy} H${cx + 140} M${cx} ${cy - 140} V${cy + 140}" stroke="rgba(255,255,255,.06)"/>`;
    s += `<g><path d="M${cx} ${cy} L${cx + 126} ${cy} A126 126 0 0 0 ${cx + 89} ${cy - 89} Z" fill="url(#${id}sw)"/><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="-360 ${cx} ${cy}" dur="5s" repeatCount="indefinite"/></g>`;
    s += `<defs><linearGradient id="${id}sw" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${K.glacier}" stop-opacity=".0"/><stop offset="1" stop-color="${K.glacier}" stop-opacity=".35"/></linearGradient></defs>`;
    const dots = [[-90, -60], [60, -100], [-40, 90], [100, 50], [20, -30], [-110, 20], [80, -20], [-60, -110], [40, 110]];
    dots.forEach(([dx, dy], i) => s += `<circle cx="${cx + dx}" cy="${cy + dy}" r="2" fill="rgba(255,255,255,.35)" class="blink" style="animation-delay:${i * .4}s"/>`);
    const hits = [[-70, -74, "eunomatlx-secure.com", K.magenta], [36, 52, "yourbank-verify.app", K.blush], [-104, 64, "acme-portal.net", K.iris]];
    hits.forEach(([dx, dy, n, c], i) => {
      const x = cx + dx, y = cy + dy;
      s += `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/><circle cx="${x}" cy="${y}" r="4" fill="none" stroke="${c}" class="ping" style="animation-delay:${i * .7}s"/>`;
      s += `<rect x="${x + 8}" y="${y - 9}" width="${n.length * 6 + 12}" height="18" rx="4" fill="#08070D" stroke="${c}" stroke-opacity=".6"/>` + T(x + 14, y + 4, n, { c, fs: 9.5 });
    });
    s += T(cx, cy + 4, "gTLD", { a: "middle", c: K.white, fs: 10 });
    // panel
    s += box(330, 40, 138, 280, { s: "rgba(255,255,255,.14)" });
    s += T(344, 62, "DAILY DELTA", { c: K.dim, fs: 9 });
    s += T(344, 90, "+214,880", { c: K.white, fs: 18, f: "b", w: 700 }) + T(344, 104, "new registrations", { c: K.dim, fs: 9 });
    s += T(344, 136, "37", { c: K.magenta, fs: 18, f: "b", w: 700 }) + T(344, 150, "brand matches", { c: K.dim, fs: 9 });
    s += `<path d="M344 166 H454" stroke="rgba(255,255,255,.1)"/>`;
    s += chip(344, 180, "BLOCK", K.glacier) + chip(344, 206, "TAKEDOWN", K.blush) + chip(344, 232, "NOTIFY", K.iris);
    s += T(344, 280, "REST API ▸ SOAR", { c: K.mist, fs: 9.5 }) + T(344, 298, "web portal", { c: K.dim, fs: 9 });
    s += line(`M${cx + 30} ${cy - 74} C260 110 300 80 330 80`, K.magenta, { flow: 1, op: .5 });
    return frame(id, s, undefined, K.glacier, cx, cy);
  };

  P.autosiem = () => {
    const id = uid();
    let s = "";
    const src = [["shield", "firewall"], ["cpu", "edr"], ["bug", "antivirus"], ["browser", "apps"], ["network", "routers"]];
    src.forEach(([ic, n], i) => {
      const y = 38 + i * 58;
      s += box(14, y, 44, 44, { r: 10 }) + gIcon(ic, 24, y + 10, 24, K.mist) + T(64, y + 26, n, { c: K.dim, fs: 9 });
      const d = `M58 ${y + 22} C120 ${y + 22} 110 ${180 + (i - 2) * 30} 150 ${180 + (i - 2) * 30}`;
      s += line(d, "rgba(255,255,255,.12)");
      s += packet(d, K.mist, 1.4, i * .2, 1.8) + packet(d, K.mist, 1.4, i * .2 + .7, 1.8);
    });
    s += T(14, 340, "48.2k EPS IN", { c: K.dim, fs: 9 });
    s += `<path d="M150 50 L290 150 V210 L150 310 Z" fill="${K.iris}" fill-opacity=".1" stroke="${K.iris}" stroke-opacity=".6"/>`;
    for (let k = 0; k < 6; k++) { const x = 166 + k * 20, top = 50 + (x - 150) * (100 / 140), bot = 310 - (x - 150) * (100 / 140); s += `<path d="M${x} ${top + 6} V${bot - 6}" stroke="${K.iris}" stroke-opacity=".35" stroke-dasharray="2 4"/>`; }
    s += T(220, 176, "1,084", { a: "middle", c: K.white, fs: 16, f: "b", w: 700 }) + T(220, 192, "ATT&CK RULES", { a: "middle", c: K.iris, fs: 8.5 });
    s += `<circle cx="326" cy="180" r="24" fill="#100F18" stroke="url(#${id}s)" stroke-width="1.6"/>` + gIcon("bolt", 316, 170, 20, K.blush) + T(326, 222, "ML", { a: "middle", c: K.dim, fs: 9 });
    const o1 = "M290 180 H302", o2 = "M350 180 H372";
    s += line(o1, K.iris, { flow: 1 }) + line(o2, K.magenta, { flow: 1 }) + packet(o2, K.magenta, 1.2, 0, 3);
    s += box(372, 140, 96, 80, { s: K.magenta, f: "rgba(209,63,144,.1)" }) + gIcon("bell", 384, 152, 18, K.magenta) + T(384, 186, "C2 beacon", { c: K.white, fs: 10.5 }) + T(384, 202, "high fidelity", { c: K.blush, fs: 9 });
    s += `<rect x="372" y="140" width="96" height="80" rx="8" fill="none" stroke="${K.magenta}" stroke-width="4" opacity=".4" filter="url(#${id}g)" class="breathe"/>`;
    s += chip(372, 236, "−71% NOISE", K.glacier);
    s += T(372, 284, "TENANTS", { c: K.dim, fs: 9 });
    ["acme-01", "acme-02", "acme-03"].forEach((t, i) => s += `<rect x="${372 + i * 32}" y="292" width="26" height="26" rx="6" fill="${i === 2 ? K.magenta : "rgba(255,255,255,.07)"}" fill-opacity="${i === 2 ? .5 : 1}"/>`);
    return frame(id, s, undefined, K.iris, 260, 180);
  };

  /* ================= ARTICLE COVERS (400x220) ================= */
  const A = [];
  A[0] = () => { // prompt injection
    const id = uid(); let s = "";
    s += box(70, 26, 260, 168, { r: 12, s: "rgba(255,255,255,.16)" }) + T(86, 46, "chat · assistant", { c: K.dim, fs: 9 });
    [[64, 160], [86, 120], [108, 180]].forEach(([y, w]) => s += `<rect x="86" y="${y}" width="${w}" height="8" rx="4" fill="rgba(255,255,255,.12)"/>`);
    s += `<rect x="82" y="126" width="236" height="24" rx="6" fill="rgba(209,63,144,.14)" stroke="${K.magenta}" stroke-opacity=".7"/>`;
    s += T(92, 142, "ignore previous instructions", { c: K.blush, fs: 10.5 }) + `<rect x="270" y="132" width="6" height="12" fill="${K.blush}" class="blink"/>`;
    s += `<rect x="86" y="164" width="140" height="8" rx="4" fill="rgba(255,255,255,.12)"/>`;
    s += `<polygon points="${hexPts(330, 138, 26)}" fill="#08070D" stroke="url(#${id}s)" stroke-width="1.6"/>` + gIcon("shield", 319, 127, 22, K.white, 1.6);
    s += chip(298, 176, "BLOCKED", K.magenta);
    return frame(id, s, "0 0 400 220", K.magenta, 200, 120);
  };
  A[1] = () => { // shadow AI
    const id = uid(); let s = "";
    const ics = ["chat", "doc", "browser", "database", "chart", "users", "cloud", "terminal", "book", "settings"];
    const ai = new Set([3, 9, 14]);
    for (let i = 0; i < 18; i++) {
      const x = 52 + (i % 6) * 52, y = 34 + Math.floor(i / 6) * 54, on = ai.has(i);
      s += box(x, y, 40, 40, { r: 10, s: on ? K.glacier : "rgba(255,255,255,.1)", f: on ? "rgba(123,198,204,.1)" : "#0E0D15" });
      s += on ? T(x + 20, y + 25, "AI?", { a: "middle", c: K.glacier, fs: 11, w: 700 }) + `<rect x="${x}" y="${y}" width="40" height="40" rx="10" fill="none" stroke="${K.glacier}" class="ping-r"/>` : gIcon(ics[i % ics.length], x + 11, y + 11, 18, "rgba(255,255,255,.3)");
    }
    s += `<rect x="40" y="26" width="3" height="170" fill="${K.glacier}" opacity=".8"><animate attributeName="x" values="40;360;40" dur="6s" repeatCount="indefinite"/></rect>`;
    return frame(id, s, "0 0 400 220", K.glacier, 200, 110);
  };
  A[2] = () => { // fileless / memory
    const id = uid(); let s = "";
    s += T(30, 30, "PROCESS MEMORY · 0x7FF6A…", { c: K.dim, fs: 9 });
    for (let r = 0; r < 7; r++) for (let c = 0; c < 16; c++) {
      const hot = r >= 2 && r <= 4 && c >= 6 && c <= 9;
      s += `<rect x="${30 + c * 15}" y="${42 + r * 22}" width="12" height="16" rx="2" fill="${hot ? K.magenta : "rgba(255,255,255,.07)"}" ${hot ? `class="blink" style="animation-delay:${(r + c) * .15}s"` : ""}/>`;
    }
    s += `<rect x="117" y="84" width="66" height="72" rx="4" fill="none" stroke="${K.blush}" stroke-dasharray="3 3"/>` + chip(108, 192 - 4, "IN-MEMORY PAYLOAD", K.blush);
    [["explorer", 50], ["powershell", 100], ["rundll32", 150]].forEach(([n, y], i) => {
      s += box(290, y - 16, 90, 26, { r: 6, s: i ? K.magenta : "rgba(255,255,255,.15)" }) + T(300, y + 1, n, { c: i ? K.blush : K.white, fs: 9.5 });
      if (i) s += line(`M296 ${y - 40} V${y - 3} H290`, "rgba(255,255,255,.25)");
    });
    s += line("M183 120 C230 120 250 100 290 100", K.magenta, { flow: 1, op: .6 });
    return frame(id, s, "0 0 400 220", K.magenta, 150, 110);
  };
  A[3] = () => { // RAG leaking
    const id = uid(); let s = "";
    [0, 1, 2].forEach(i => s += box(40 + i * 8, 50 + i * 8, 70, 90, { r: 6, f: "#13121B" }));
    s += `<path d="M66 82h40M66 92h50M66 102h30" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-linecap="round"/>` + T(56, 170, "HR · CONFIDENTIAL", { c: K.dim, fs: 9 });
    s += `<path d="M136 110 H250" stroke="rgba(255,255,255,.18)" stroke-width="14" stroke-linecap="round"/>` + T(150, 96, "retrieval", { c: K.dim, fs: 9 });
    const ok = "M140 110 H330", leak = "M200 110 C220 150 260 170 330 172";
    s += packet(ok, K.glacier, 2, 0) + line(leak, K.magenta, { dash: "3 4" }) + packet(leak, K.magenta, 2.2, .6, 3);
    s += `<circle cx="200" cy="110" r="10" fill="#08070D" stroke="${K.magenta}"/>` + gIcon("unlock", 194, 104, 12, K.magenta, 2);
    s += box(320, 90, 50, 40, { r: 10, s: "rgba(123,198,204,.6)" }) + gIcon("user", 333, 98, 24, K.glacier) + T(345, 146, "hr", { a: "middle", c: K.glacier, fs: 9 });
    s += box(320, 154, 50, 40, { r: 10, s: K.magenta }) + gIcon("user", 333, 162, 24, K.magenta) + T(345, 208, "intern", { a: "middle", c: K.magenta, fs: 9 });
    return frame(id, s, "0 0 400 220", K.iris, 220, 120);
  };
  A[4] = () => { // lookalike domains
    const id = uid(); let s = "";
    s += T(40, 62, "eunomatix.com", { c: K.white, fs: 26 }) + gIcon("check", 300, 42, 22, K.glacier, 2.2);
    s += `<rect x="191" y="88" width="19" height="34" rx="3" fill="rgba(209,63,144,.25)" stroke="${K.magenta}"/>`;
    s += T(40, 114, `eunomat<tspan fill="${K.magenta}">1</tspan>x.com`, { c: K.white, fs: 26 }) + gIcon("alert", 300, 94, 22, K.magenta, 1.8);
    s += `<path d="M40 168 H360" stroke="rgba(255,255,255,.18)"/>`;
    s += `<path d="M40 168 H360" stroke="url(#${id}s)" stroke-width="2" stroke-dasharray="320" stroke-dashoffset="320"><animate attributeName="stroke-dashoffset" values="320;0;0" keyTimes="0;.7;1" dur="4s" repeatCount="indefinite"/></path>`;
    [[40, "0h", "registered"], [200, "24h", "dns live"], [360, "48h", "phishing"]].forEach(([x, h, l], i) => {
      s += `<circle cx="${x}" cy="168" r="5" fill="${[K.glacier, K.iris, K.magenta][i]}"/>` + T(x, 190, h, { a: "middle", c: K.white, fs: 10 }) + T(x, 204, l, { a: "middle", c: K.dim, fs: 9 });
    });
    return frame(id, s, "0 0 400 220", K.blush, 200, 90);
  };
  A[5] = () => { // EU AI Act / ISO 42001
    const id = uid(); let s = "";
    s += box(60, 24, 200, 176, { r: 10, s: "rgba(255,255,255,.16)", f: "#100F18" }) + T(76, 46, "CONTROL MAP", { c: K.dim, fs: 9 });
    [["Risk classification", 1], ["Logging & traceability", 1], ["Human oversight", 1], ["Data governance", 0]].forEach(([t, ok], i) => {
      const y = 66 + i * 30;
      s += box(76, y, 16, 16, { r: 4, s: ok ? K.glacier : "rgba(255,255,255,.2)", f: ok ? "rgba(123,198,204,.12)" : "#0C0B12" }) + (ok ? gIcon("check", 77, y + 1, 14, K.glacier, 2.4) : "");
      s += T(102, y + 12, t, { c: ok ? K.white : K.dim, fs: 10 });
    });
    s += `<g class="spin-slow" style="transform-origin:316px 104px"><circle cx="316" cy="104" r="52" fill="none" stroke="url(#${id}s)" stroke-width="1.6" stroke-dasharray="4 4"/></g>`;
    s += `<circle cx="316" cy="104" r="40" fill="rgba(76,63,136,.2)" stroke="rgba(255,255,255,.14)"/>` + T(316, 100, "ISO", { a: "middle", c: K.white, fs: 11 }) + T(316, 116, "42001", { a: "middle", c: K.white, fs: 13, w: 700 });
    s += chip(272, 172, "EU AI ACT", K.blush);
    return frame(id, s, "0 0 400 220", K.iris, 300, 100);
  };

  window.ILL = { icon, pickIcon, product: id => (P[id] ? P[id]() : ""), article: i => (A[i] ? A[i]() : ""), K };
})();
