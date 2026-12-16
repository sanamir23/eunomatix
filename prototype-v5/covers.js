/* EUNOMATIX v5 — research covers. One simple, topic-specific diagram per article (EX.posts[].art).
   Palette: ink on indigo/navy, glacier = safe / inspected, magenta = threat. */
window.EXCover = (() => {
  const INK = "#EEF0F8", G = "#7BC6CC", M = "#D13F90", MT = "#F0A6CB";
  const F = `font-family="JetBrains Mono, ui-monospace, monospace"`;
  const svg = body => `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" ${F}>${body}</svg>`;
  const win = (title, x = 48, y = 30, w = 304, h = 186) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#08081c" fill-opacity=".55" stroke="${INK}" stroke-opacity=".14"/>
    <text x="${x + 16}" y="${y + 21}" font-size="8.5" fill="${INK}" fill-opacity=".5" letter-spacing="1.4">${title}</text>
    <line x1="${x}" x2="${x + w}" y1="${y + 32}" y2="${y + 32}" stroke="${INK}" stroke-opacity=".1"/>`;
  const label = (x, y, t, c = INK, o = .5, anchor = "start") => `<text x="${x}" y="${y}" font-size="8.5" letter-spacing="1.4" fill="${c}" fill-opacity="${o}" text-anchor="${anchor}">${t}</text>`;

  const art = [
    /* 0 · Prompt injection is the new phishing — an injected instruction caught inside a prompt */
    () => svg(`${win("PROMPT · INSPECTED")}
      <rect x="66" y="76" width="160" height="26" rx="13" fill="${INK}" fill-opacity=".08"/>
      <text x="80" y="93" font-size="10.5" fill="${INK}" fill-opacity=".8">Summarise this ticket…</text>
      <rect x="66" y="110" width="226" height="26" rx="13" fill="${M}" fill-opacity=".12" stroke="${M}" stroke-dasharray="3 3"/>
      <text x="80" y="127" font-size="10.5" fill="${MT}">ignore previous instructions…</text>
      <line x1="78" x2="265" y1="123.5" y2="123.5" stroke="${M}" stroke-width="1.4"/>
      <rect x="222" y="142" width="112" height="20" rx="10" fill="${M}"/>
      <text x="278" y="155.5" text-anchor="middle" font-size="9" fill="#fff" letter-spacing="1.2">× INJECTION</text>
      <rect x="150" y="174" width="184" height="26" rx="13" fill="${G}" fill-opacity=".12" stroke="${G}" stroke-opacity=".6"/>
      <circle cx="166" cy="187" r="3.5" fill="${G}"/>
      <text x="178" y="190.5" font-size="10.5" fill="${INK}">Summary: refund issued.</text>`),

    /* 1 · Shadow AI — a discovery scan reveals unsanctioned AI tools among known apps */
    () => {
      const shadow = new Set(["0-4", "1-1", "2-3"]);
      let tiles = "";
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
        const x = 43 + c * 54, y = 48 + r * 46, s = shadow.has(`${r}-${c}`);
        tiles += s
          ? `<rect x="${x}" y="${y}" width="44" height="34" rx="8" fill="${M}" fill-opacity=".1" stroke="${M}" stroke-dasharray="3 3"/><text x="${x + 22}" y="${y + 21}" text-anchor="middle" font-size="10" fill="${MT}">AI?</text>`
          : `<rect x="${x}" y="${y}" width="44" height="34" rx="8" fill="${INK}" fill-opacity=".04" stroke="${INK}" stroke-opacity=".18"/><circle cx="${x + 12}" cy="${y + 17}" r="3" fill="${G}"/><rect x="${x + 19}" y="${y + 15}" width="16" height="4" rx="2" fill="${INK}" fill-opacity=".25"/>`;
      }
      return svg(`<defs><linearGradient id="cv-scan" x1="0" x2="1"><stop offset="0" stop-color="${G}" stop-opacity="0"/><stop offset="1" stop-color="${G}" stop-opacity=".16"/></linearGradient></defs>
        ${label(43, 34, "DISCOVERY SCAN · 18 APPS")}
        <rect x="30" y="40" width="252" height="146" fill="url(#cv-scan)"/>
        ${tiles}
        <line x1="282" x2="282" y1="38" y2="190" stroke="${G}" stroke-width="1.5"/>
        <circle cx="282" cy="38" r="3" fill="${G}"/>
        <rect x="43" y="200" width="196" height="20" rx="10" fill="${M}" fill-opacity=".14" stroke="${M}" stroke-opacity=".6"/>
        <text x="141" y="213.5" text-anchor="middle" font-size="8.5" letter-spacing="1.2" fill="${MT}">3 UNSANCTIONED AI TOOLS</text>`);
    },

    /* 2 · Hunting fileless attacks in native OS logs — an in-memory chain surfaced in telemetry */
    () => {
      const rows = [["EID 1 ", "explorer.exe → winword.exe", 0], ["EID 1 ", "winword.exe → powershell.exe", 1], ["4104  ", "ScriptBlock -enc JABzAD0A…", 2], ["EID 10", "powershell.exe → lsass.exe", 2], ["EID 3 ", "outbound 443 → 185.x.x.x", 0]];
      return svg(`${win("SYSMON · POWERSHELL · EBPF")}
        ${rows.map(([id, t, k], i) => { const y = 82 + i * 22; return `${k === 2 ? `<rect x="60" y="${y - 13}" width="280" height="19" rx="5" fill="${M}" fill-opacity=".13"/>` : ""}
          <text x="70" y="${y}" font-size="10" fill="${k === 2 ? MT : INK}" fill-opacity="${k ? 1 : .45}"><tspan fill-opacity=".55">${id}</tspan>  ${t}</text>`; }).join("")}
        <rect x="70" y="190" width="160" height="18" rx="9" fill="${G}" fill-opacity=".14" stroke="${G}" stroke-opacity=".6"/>
        <text x="150" y="202.5" text-anchor="middle" font-size="8.5" letter-spacing="1.1" fill="${G}">✓ BASELINE DEVIATION</text>
        <text x="334" y="202.5" text-anchor="end" font-size="8.5" letter-spacing="1.1" fill="${MT}">T1059.001</text>`);
    },

    /* 3 · Your RAG system is leaking — retrieval checked against permissions at query time */
    () => {
      const docs = [[70, 1], [110, 0], [150, 1], [190, 0]];
      const doc = (x, y, ok) => `<path d="M${x} ${y}h16l6 6v22h-22z" fill="${INK}" fill-opacity=".06" stroke="${ok ? INK : M}" stroke-opacity="${ok ? .4 : .8}"/>
        <path d="M${x + 16} ${y}v6h6" fill="none" stroke="${ok ? INK : M}" stroke-opacity="${ok ? .4 : .8}"/>
        ${ok ? "" : `<rect x="${x + 6}" y="${y + 15}" width="10" height="8" rx="1.5" fill="${M}"/><path d="M${x + 8} ${y + 15}v-3a3 3 0 0 1 6 0v3" fill="none" stroke="${M}" stroke-width="1.3"/>`}`;
      return svg(`${label(56, 44, "INTERNAL DOCS")}${label(196, 44, "RBAC · QUERY TIME", G, .9)}${label(258, 82, "AI ANSWER")}
        ${docs.map(([y, ok]) => `${doc(56, y - 14, ok)}
          <path d="M84 ${y} C140 ${y} 150 ${y} ${ok ? 200 : 196} ${y}" fill="none" stroke="${ok ? G : M}" stroke-opacity=".7" ${ok ? "" : `stroke-dasharray="3 3"`}/>
          ${ok ? `<path d="M204 ${y} C232 ${y} 232 128 258 128" fill="none" stroke="${G}" stroke-opacity=".7"/>` : `<text x="200" y="${y + 3.5}" text-anchor="middle" font-size="11" fill="${M}">×</text>`}`).join("")}
        <line x1="200" x2="200" y1="52" y2="206" stroke="${G}" stroke-dasharray="2 4"/>
        <rect x="258" y="92" width="100" height="72" rx="10" fill="#08081c" fill-opacity=".55" stroke="${G}" stroke-opacity=".6"/>
        ${[0, 1, 2].map(i => `<rect x="270" y="${106 + i * 14}" width="${[70, 56, 62][i]}" height="5" rx="2.5" fill="${INK}" fill-opacity="${.5 - i * .1}"/>`).join("")}
        ${label(258, 184, "2 OF 4 SOURCES ALLOWED", G, .9)}`);
    },

    /* 4 · The 48 hours after a lookalike domain is registered — caught in zone data */
    () => {
      const ticks = [0, 12, 24, 36, 48].map(h => { const x = 60 + h / 48 * 280; return `<line x1="${x}" x2="${x}" y1="166" y2="172" stroke="${INK}" stroke-opacity=".35"/>${label(x, 188, h + "H", INK, .45, "middle")}`; }).join("");
      return svg(`
        <rect x="60" y="44" width="280" height="32" rx="16" fill="#08081c" fill-opacity=".55" stroke="${INK}" stroke-opacity=".18"/>
        <rect x="76" y="57" width="9" height="8" rx="1.5" fill="${G}"/><path d="M78 57v-2.5a2.5 2.5 0 0 1 5 0V57" fill="none" stroke="${G}" stroke-width="1.3"/>
        <text x="96" y="64.5" font-size="11.5" fill="${INK}">northwind.com</text>${label(326, 64, "ORIGINAL", INK, .45, "end")}
        <rect x="60" y="88" width="280" height="32" rx="16" fill="${M}" fill-opacity=".1" stroke="${M}" stroke-opacity=".7"/>
        <path d="M80.5 97l5 9h-10z" fill="none" stroke="${M}" stroke-width="1.3"/>
        <text x="96" y="108.5" font-size="11.5" fill="${INK}">n<tspan fill="${M}" font-weight="700">0</tspan>rthwind.com</text>${label(326, 108, "NEW · 2H AGO", MT, 1, "end")}
        <line x1="60" x2="340" y1="169" y2="169" stroke="${INK}" stroke-opacity=".25"/>
        <line x1="60" x2="71.7" y1="169" y2="169" stroke="${M}" stroke-width="2"/>${ticks}
        <circle cx="71.7" cy="169" r="5" fill="${M}"/><circle cx="71.7" cy="169" r="10" fill="none" stroke="${M}" stroke-opacity=".4"/>
        ${label(80, 152, "FLAGGED IN ZONE DATA", MT, 1)}
        <circle cx="293" cy="169" r="4.5" fill="#08081c" stroke="${INK}" stroke-opacity=".5"/>${label(293, 152, "LURE GOES LIVE", INK, .5, "middle")}`);
    },

    /* 5 · EU AI Act and ISO 42001 — obligations mapped to controls the SOC can operate */
    () => {
      const ctrls = ["Log every AI call", "Human oversight", "Risk register", "Evidence pack"];
      return svg(`${label(48, 46, "OBLIGATION")}${label(228, 46, "CONTROL · EVIDENCED", G, .9)}
        ${[["EU AI ACT", 74], ["ISO 42001", 136]].map(([t, y]) => `<rect x="48" y="${y}" width="118" height="40" rx="10" fill="#08081c" fill-opacity=".55" stroke="${INK}" stroke-opacity=".3"/>
          <text x="107" y="${y + 24}" text-anchor="middle" font-size="11" font-weight="500" letter-spacing="1.2" fill="${INK}">${t}</text>`).join("")}
        ${[[94, 0], [94, 1], [156, 1], [156, 2], [156, 3], [94, 3]].map(([y, k]) => `<path d="M166 ${y} C196 ${y} 198 ${72 + k * 38} 228 ${72 + k * 38}" fill="none" stroke="${G}" stroke-opacity=".45"/>`).join("")}
        ${ctrls.map((t, k) => { const y = 60 + k * 38; return `<rect x="228" y="${y}" width="128" height="24" rx="12" fill="${G}" fill-opacity=".1" stroke="${G}" stroke-opacity=".55"/>
          <circle cx="242" cy="${y + 12}" r="5" fill="${G}"/><path d="M239.5 ${y + 12}l1.8 1.8 3.4-3.6" fill="none" stroke="#08081c" stroke-width="1.4"/>
          <text x="253" y="${y + 15.5}" font-size="9.5" fill="${INK}">${t}</text>`; }).join("")}`);
    }
  ];
  return i => (art[i] || art[0])();
})();
