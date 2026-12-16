/* EUNOMATIX v2 — isometric line-art illustration engine.
   Each scene depicts a real EUNOMATIX product or mechanism with its own visual vocabulary:
   portals, cylinders, a globe, a funnel, standing documents, browser windows, charts, a dome, shields and graphs.
   Colours come straight from the logo. */
(() => {
  const B = {
    blush: "#F194B9", magenta: "#D13F90", iris: "#4C3F88", glacier: "#7BC6CC", mauve: "#955B95",
    lavender: "#625E99", navy: "#1E3465", indigo: "#191246", plum: "#781B53", crimson: "#BA1F5A"
  };
  const C30 = 0.866, S30 = 0.5, KX = 1.2247, KY = 0.7071;
  let uidN = 0; const uid = () => "x" + (++uidN);
  const f = n => (+n).toFixed(1);

  const THEMES = {
    light: { ink: "#2A2360", line: "rgba(42,35,96,.55)", soft: "rgba(42,35,96,.2)", top: "#FFFFFF", left: "#F1EEF8", right: "#E4DFF1", panel: "rgba(255,255,255,.94)", text: "rgba(42,35,96,.55)", dot: "rgba(76,63,136,.35)" },
    dark: { ink: "#FFFFFF", line: "rgba(255,255,255,.62)", soft: "rgba(255,255,255,.24)", top: "rgba(255,255,255,.09)", left: "rgba(255,255,255,.04)", right: "rgba(255,255,255,.02)", panel: "rgba(255,255,255,.07)", text: "rgba(255,255,255,.7)", dot: "rgba(255,255,255,.5)" }
  };

  function Scene(theme = "light", ox = 180, oy = 60) {
    const T = THEMES[theme];
    let out = "", defs = "";
    const bb = [1e9, 1e9, -1e9, -1e9];
    const grow = (x, y) => { bb[0] = Math.min(bb[0], x); bb[1] = Math.min(bb[1], y); bb[2] = Math.max(bb[2], x); bb[3] = Math.max(bb[3], y); };
    const P = (x, y, z = 0) => { const q = [ox + (x - y) * C30, oy + (x + y) * S30 - z]; grow(q[0], q[1]); return q; };
    const pts = a => a.map(p => f(p[0]) + "," + f(p[1])).join(" ");
    const attrs = (o, dflt) => `stroke="${o.stroke || dflt || T.line}" stroke-width="${o.sw || 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}${o.op != null ? ` opacity="${o.op}"` : ""}${o.cls ? ` class="${o.cls}"` : ""}${o.pl ? ` pathLength="1"` : ""}`;
    const poly = (a, fill, o = {}) => `<polygon points="${pts(a)}" fill="${fill}" stroke-linejoin="round" ${attrs(o)}/>`;
    const dOf = list => "M" + list.map(p => f(p[0]) + "," + f(p[1])).join("L");
    const api = {
      T, P,
      add(s) { out += s; return api; },
      grow,
      grad(c1, c2, o1 = 1, o2 = 1, dir = "0 0 1 1") {
        const g = uid(), [x1, y1, x2, y2] = dir.split(" ");
        defs += `<linearGradient id="${g}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c1}" stop-opacity="${o1}"/><stop offset="1" stop-color="${c2}" stop-opacity="${o2}"/></linearGradient>`;
        return `url(#${g})`;
      },
      rgrad(c, o = .5) {
        const g = uid();
        defs += `<radialGradient id="${g}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
        return `url(#${g})`;
      },
      box(x, y, z, w, d, h, o = {}) {
        const A = P(x, y, z + h), Bp = P(x + w, y, z + h), Cp = P(x + w, y + d, z + h), D = P(x, y + d, z + h);
        const E = P(x + w, y + d, z), F = P(x, y + d, z), G = P(x + w, y, z);
        let s = "";
        if (h > 0) { s += poly([D, Cp, E, F], o.left || T.left, o); s += poly([Cp, Bp, G, E], o.right || T.right, o); }
        s += poly([A, Bp, Cp, D], o.top || T.top, o);
        out += s; return api;
      },
      plane(x, y, z, w, d, o = {}) { out += poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], o.fill || "none", { ...o, stroke: o.stroke || T.soft }); return api; },
      /* standing rectangle: axis "x" spans x (faces front-left), axis "y" spans y (faces front-right) */
      vpanel(x, y, z, len, h, axis = "x", o = {}) {
        const a = axis === "x" ? [P(x, y, z), P(x + len, y, z), P(x + len, y, z + h), P(x, y, z + h)] : [P(x, y, z), P(x, y + len, z), P(x, y + len, z + h), P(x, y, z + h)];
        out += poly(a, o.fill || T.panel, o); return api;
      },
      pp(x, y, z, axis, t, v) { return axis === "x" ? [x + t, y, z + v] : [x, y + t, z + v]; },
      line(a, b, o = {}) { const p = P(...a), q = P(...b); out += `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke-linecap="round" ${attrs(o)}/>`; return api; },
      path(list, o = {}) { const d = dOf(list.map(p => P(...p))); out += `<path d="${d}" fill="${o.fill || "none"}" stroke-linejoin="round" stroke-linecap="round" ${attrs(o)}/>`; return d; },
      packet(route, o = {}) {
        const d = typeof route === "string" ? route : dOf(route.map(p => P(...p)));
        const dur = o.dur || 3, begin = o.begin || 0;
        const col = o.colors ? `<animate attributeName="fill" values="${o.colors.join(";")}" keyTimes="${o.keys || "0;.5;1"}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>` : "";
        out += `<circle r="${o.r || 3}" fill="${o.fill || B.magenta}" class="pk">${col}<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${d}"/></circle>`;
        return api;
      },
      dot(x, y, z, o = {}) { const p = P(x, y, z); out += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${o.r || 2.4}" fill="${o.fill || T.ink}"${o.cls ? ` class="${o.cls}"` : ""}${o.op != null ? ` opacity="${o.op}"` : ""}/>`; return api; },
      dots(x, y, z, w, d, step = 8, o = {}) {
        let s = "";
        for (let i = step / 2; i < w; i += step) for (let j = step / 2; j < d; j += step) {
          const p = P(x + i, y + j, z);
          s += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${o.r || .9}" fill="${o.fill || T.dot}"/>`;
        }
        out += `<g>${s}</g>`; return api;
      },
      /* circle lying on the floor (iso ellipse) */
      ell(cx, cy, z, r, o = {}) {
        const c = P(cx, cy, z), rx = r * KX, ry = r * KY;
        grow(c[0] - rx, c[1] - ry); grow(c[0] + rx, c[1] + ry);
        out += `<ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="${f(rx)}" ry="${f(ry)}" fill="${o.fill || "none"}" ${attrs(o, T.soft)}/>`;
        return api;
      },
      ellD(cx, cy, z, r) {
        const c = P(cx, cy, z), rx = r * KX, ry = r * KY;
        return `M${f(c[0] - rx)},${f(c[1])}A${f(rx)},${f(ry)} 0 1 0 ${f(c[0] + rx)},${f(c[1])}A${f(rx)},${f(ry)} 0 1 0 ${f(c[0] - rx)},${f(c[1])}`;
      },
      /* standing circle (portal) */
      vcirc(x, y, z, r, axis = "y", o = {}) {
        const list = [];
        for (let k = 0; k <= 40; k++) { const t = Math.PI * 2 * k / 40; list.push(axis === "y" ? [x, y + r * Math.cos(t), z + r * Math.sin(t)] : [x + r * Math.cos(t), y, z + r * Math.sin(t)]); }
        api.path(list, o); return api;
      },
      cyl(cx, cy, z, r, h, o = {}) {
        const b = P(cx, cy, z), t = P(cx, cy, z + h), rx = r * KX, ry = r * KY;
        grow(b[0] - rx, b[1] + ry); grow(b[0] + rx, t[1] - ry);
        const st = attrs(o);
        out += `<path d="M${f(b[0] - rx)},${f(t[1])}L${f(b[0] - rx)},${f(b[1])}A${f(rx)},${f(ry)} 0 0 0 ${f(b[0] + rx)},${f(b[1])}L${f(b[0] + rx)},${f(t[1])}Z" fill="${o.side || T.left}" ${st}/>`;
        (o.bands || []).forEach(v => { const m = P(cx, cy, z + v); out += `<path d="M${f(m[0] - rx)},${f(m[1])}A${f(rx)},${f(ry)} 0 0 0 ${f(m[0] + rx)},${f(m[1])}" fill="none" stroke="${T.soft}"/>`; });
        out += `<ellipse cx="${f(t[0])}" cy="${f(t[1])}" rx="${f(rx)}" ry="${f(ry)}" fill="${o.top || T.top}" ${st}/>`;
        return api;
      },
      funnel(cx, cy, zTop, rTop, zBot, rBot, o = {}) {
        const t = P(cx, cy, zTop), b = P(cx, cy, zBot);
        out += `<path d="M${f(t[0] - rTop * KX)},${f(t[1])}L${f(b[0] - rBot * KX)},${f(b[1])}A${f(rBot * KX)},${f(rBot * KY)} 0 0 0 ${f(b[0] + rBot * KX)},${f(b[1])}L${f(t[0] + rTop * KX)},${f(t[1])}A${f(rTop * KX)},${f(rTop * KY)} 0 0 0 ${f(t[0] - rTop * KX)},${f(t[1])}Z" fill="${o.fill || T.panel}" ${attrs(o)}/>`;
        for (let k = 1; k < 4; k++) { const z = zTop + (zBot - zTop) * k / 4, r = rTop + (rBot - rTop) * k / 4; api.ell(cx, cy, z, r, { stroke: T.soft, dash: "2 3" }); }
        api.ell(cx, cy, zTop, rTop, { stroke: o.stroke || T.line, fill: o.topFill || "none" });
        return api;
      },
      /* wireframe globe (screen space) centred on an iso point */
      globe(cx, cy, z, R, o = {}) {
        const c = P(cx, cy, z); grow(c[0] - R, c[1] - R); grow(c[0] + R, c[1] + R);
        const st = `stroke="${o.stroke || T.line}" fill="none"`;
        let s = `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${R}" fill="${o.fill || T.panel}" stroke="${o.stroke || T.line}"/>`;
        [-.6, -.3, 0, .3, .6].forEach(k => { const rr = R * Math.sqrt(1 - k * k); s += `<ellipse cx="${f(c[0])}" cy="${f(c[1] + R * k)}" rx="${f(rr)}" ry="${f(rr * .28)}" ${st} opacity=".5"/>`; });
        s += [.22, .55, .85].map(k => `<ellipse cx="${f(c[0])}" cy="${f(c[1])}" rx="${f(R * k)}" ry="${R}" ${st} opacity=".5"/>`).join("");
        out += s; return c;
      },
      text(x, y, z, str, o = {}) {
        const p = P(x, y, z);
        const m = { "top-x": [C30, S30, -C30, S30], "top-y": [C30, -S30, C30, S30], left: [C30, S30, 0, 1], right: [C30, -S30, 0, 1] }[o.plane || "top-x"];
        const L = String(str).replace(/<[^>]+>/g, "").length * (o.fs || 7) * .68;
        grow(p[0] + m[0] * L, p[1] + m[1] * L); grow(p[0] - m[2] * (o.fs || 7), p[1] - m[3] * (o.fs || 7));
        out += `<text transform="matrix(${m.join(",")},${f(p[0])},${f(p[1])})" font-family="JetBrains Mono, ui-monospace, monospace" font-size="${o.fs || 7}" letter-spacing=".08em" fill="${o.fill || T.text}" font-weight="${o.fw || 500}">${str}</text>`;
        return api;
      },
      hex(cx, cy, z, r, o = {}) {
        const a = []; for (let k = 0; k < 6; k++) { const t = Math.PI / 3 * k + Math.PI / 6; a.push(P(cx + r * Math.cos(t), cy + r * Math.sin(t), z)); }
        out += poly(a, o.fill || "none", o); return api;
      },
      shield(x, y, z, s = 20, o = {}) {
        const p = P(x, y, z); grow(p[0] - s, p[1] - s * 1.1); grow(p[0] + s, p[1] + s * 1.1);
        out += `<g transform="translate(${f(p[0])},${f(p[1])})"><g${o.cls ? ` class="${o.cls}"` : ""}><g transform="scale(${s})"><path d="M0,-1 L.82,-.66 V.02 C.82,.6 .42,.9 0,1.06 C-.42,.9 -.82,.6 -.82,.02 V-.66Z" fill="${o.fill || "#fff"}" stroke="${o.stroke || T.line}" stroke-width="${1.2 / s}"/>${o.x ? `<path d="M-.3,-.3 L.3,.3 M.3,-.3 L-.3,.3" stroke="${o.mark || B.crimson}" stroke-width="${2.2 / s}" stroke-linecap="round"/>` : `<path d="M-.32,.02 L-.08,.26 L.34,-.2" fill="none" stroke="${o.mark || B.magenta}" stroke-width="${2.2 / s}" stroke-linecap="round" stroke-linejoin="round"/>`}</g></g></g>`;
        return api;
      },
      lock(x, y, z, s = 1, color = B.crimson) {
        const p = P(x, y, z); grow(p[0] - 8 * s, p[1] - 12 * s); grow(p[0] + 8 * s, p[1] + 8 * s);
        out += `<g transform="translate(${f(p[0])},${f(p[1])}) scale(${s})"><rect x="-6" y="-3" width="12" height="9" rx="2" fill="${color}"/><path d="M-3.5,-3V-5.5a3.5,3.5 0 0 1 7,0V-3" fill="none" stroke="${color}" stroke-width="1.6"/></g>`;
        return api;
      },
      eye(x, y, z, s = 1) {
        const p = P(x, y, z); grow(p[0] - 16 * s, p[1] - 10 * s); grow(p[0] + 16 * s, p[1] + 10 * s);
        out += `<g transform="translate(${f(p[0])},${f(p[1])}) scale(${s})"><path d="M-15,0 C-8,-10 8,-10 15,0 C8,10 -8,10 -15,0Z" fill="${T.panel}" stroke="${T.line}"/><circle r="5" fill="${B.glacier}"/><circle r="2" fill="${B.indigo}"/></g>`;
        return api;
      },
      cloud(x, y, z, s = 1, o = {}) {
        const p = P(x, y, z); grow(p[0] - 26 * s, p[1] - 20 * s); grow(p[0] + 26 * s, p[1] + 10 * s);
        out += `<path transform="translate(${f(p[0])},${f(p[1])}) scale(${s})" d="M-18,8 A9,9 0 0 1 -16,-9 A12,12 0 0 1 6,-14 A10,10 0 0 1 22,-2 A8,8 0 0 1 18,8Z" fill="${o.fill || T.panel}" stroke="${o.stroke || T.line}" stroke-dasharray="${o.dash || "none"}"/>`;
        return api;
      },
      lens(x, y, z, r = 18) {
        const p = P(x, y, z); grow(p[0] - r, p[1] - r); grow(p[0] + r * 1.8, p[1] + r * 1.8);
        out += `<g transform="translate(${f(p[0])},${f(p[1])})"><g class="bob"><circle r="${r}" fill="${T.panel}" stroke="${T.ink}" stroke-width="1.4"/><circle r="${r - 4}" fill="none" stroke="${B.glacier}" stroke-dasharray="2 3"/><path d="M${f(r * .72)},${f(r * .72)} L${f(r * 1.6)},${f(r * 1.6)}" stroke="${T.ink}" stroke-width="4" stroke-linecap="round"/></g></g>`;
        return api;
      },
      pin(x, y, z, color = B.magenta) {
        const p = P(x, y, z); grow(p[0] - 8, p[1] - 24); grow(p[0] + 8, p[1]);
        out += `<g transform="translate(${f(p[0])},${f(p[1])})"><g class="bob"><path d="M0,0 C-2,-6 -8,-10 -8,-15 A8,8 0 1 1 8,-15 C8,-10 2,-6 0,0Z" fill="${color}"/><circle cy="-15" r="3" fill="#fff"/></g></g>`;
        return api;
      },
      gem(x, y, z, s = 16) {
        const p = P(x, y, z); grow(p[0] - s, p[1] - s * 1.8); grow(p[0] + s, p[1] + s * .3);
        const g = api.grad(B.blush, B.magenta, 1, 1), g2 = api.grad(B.magenta, B.plum, 1, 1, "0 0 0 1");
        out += `<g transform="translate(${f(p[0])},${f(p[1] - s * .8)})"><g class="bob"><path d="M0,${-s} L${s * .9},0 L0,${s * .9} Z" fill="${g2}"/><path d="M0,${-s} L${-s * .9},0 L0,${s * .9} Z" fill="${g}"/><path d="M0,${-s} L${s * .9},0 L0,${s * .9} L${-s * .9},0Z" fill="none" stroke="rgba(255,255,255,.7)"/></g></g>`;
        return api;
      },
      bubble(x, y, z, len, h, axis, o = {}) {
        api.vpanel(x, y, z, len, h, axis, { fill: o.fill, stroke: o.stroke });
        api.path([api.pp(x, y, z, axis, 8, 0), api.pp(x, y, z, axis, 6, -9), api.pp(x, y, z, axis, 18, 0)], { fill: o.fill || T.panel, stroke: o.stroke });
        (o.lines || [1, .7, .85]).forEach((w, k) => api.line(api.pp(x, y, z, axis, 8, h - 10 - k * 9), api.pp(x, y, z, axis, 8 + (len - 16) * w, h - 10 - k * 9), { stroke: (o.hl === k ? (o.hlc || B.crimson) : T.soft), sw: 2.4 }));
        return api;
      },
      doc(x, y, z, len, h, axis, o = {}) {
        const c = Math.min(10, len * .25);
        const q = [[0, 0], [len, 0], [len, h - c], [len - c, h], [0, h]].map(([t, v]) => P(...api.pp(x, y, z, axis, t, v)));
        out += poly(q, o.fill || T.panel, { stroke: o.stroke, op: o.op });
        api.path([api.pp(x, y, z, axis, len - c, h), api.pp(x, y, z, axis, len - c, h - c), api.pp(x, y, z, axis, len, h - c)], { stroke: T.soft, op: o.op });
        if (o.lineC !== "none") [0, 1, 2, 3].forEach(k => api.line(api.pp(x, y, z, axis, 6, h - 16 - k * 8), api.pp(x, y, z, axis, len - 8 - (k % 2) * 8, h - 16 - k * 8), { stroke: o.lineC || T.soft, sw: 1.6, op: o.op }));
        return api;
      },
      browser(x, y, z, len, h, axis, o = {}) {
        api.vpanel(x, y, z, len, h, axis, { fill: o.fill, stroke: o.stroke });
        api.line(api.pp(x, y, z, axis, 0, h - 9), api.pp(x, y, z, axis, len, h - 9), { stroke: T.soft });
        [0, 1, 2].forEach(k => api.dot(...api.pp(x, y, z, axis, 5 + k * 5, h - 4.5), { r: 1.2, fill: [B.blush, B.mauve, B.glacier][k] }));
        [0, 1, 2].forEach(k => api.line(api.pp(x, y, z, axis, 6, h - 18 - k * 8), api.pp(x, y, z, axis, 6 + (len - 12) * [1, .6, .8][k], h - 18 - k * 8), { stroke: T.soft, sw: 2 }));
        return api;
      },
      svg(cls = "", pad = 12) {
        const x = bb[0] - pad, y = bb[1] - pad - 4, w = bb[2] - bb[0] + pad * 2, h = bb[3] - bb[1] + pad * 2 + 4;
        return `<svg viewBox="${f(x)} ${f(y)} ${f(w)} ${f(h)}" class="iso ${cls}" aria-hidden="true" fill="none"><defs>${defs}</defs>${out}</svg>`;
      }
    };
    return api;
  }

  /* ================= HERO: the EUNOMATIX platform builds itself on load ================= */
  function hero() {
    const s = Scene("dark", 330, 120);
    const g = (cls, d, inner) => { s.add(`<g class="${cls}" style="--d:${d}s">`); inner(); s.add(`</g>`); };
    g("bld-fade", 0, () => {
      s.plane(-44, -44, 0, 308, 308, { stroke: "rgba(255,255,255,.22)", cls: "draw", pl: 1 });
      s.ell(110, 110, 0, 178, { stroke: "rgba(255,255,255,.1)", dash: "2 6" });
    });
    g("bld-fade", 1, () => {
      s.text(-30, 250, 0, "AI DEFENSE", { plane: "top-x", fs: 7.5 });
      s.text(250, 250, 0, "THREAT DETECTION", { plane: "top-y", fs: 7.5 });
    });
    g("bld-up", .15, () => {
      s.box(0, 0, 0, 220, 220, 26, { top: s.grad(B.magenta, B.iris, .55, .7), left: s.grad(B.iris, B.indigo, .75, .9, "0 0 0 1"), right: s.grad(B.lavender, B.indigo, .6, .9, "0 0 0 1"), stroke: "rgba(255,255,255,.55)" });
      s.text(18, 220, 8, "EUNOMATIX PLATFORM", { plane: "left", fs: 8.5, fill: "rgba(255,255,255,.85)" });
      s.dots(0, 0, 26, 220, 220, 11, { fill: "rgba(255,255,255,.28)" });
    });
    const ai = [["LLMINSPECT", B.magenta], ["INSPECTRAG", B.mauve], ["INSPECTGPT", B.blush], ["LOGSTER", B.lavender]];
    const td = [["BROWSERMON", B.glacier], ["ZONEFEEDS", B.blush], ["AUTOSIEM", B.lavender]];
    const mod = (x, y, w, d, h, n, c, k, delay) => g("bld-drop", delay, () => {
      s.add(`<g class="mod" style="animation-delay:${-k * .7}s">`);
      s.box(x, y, 26, w, d, h, { top: s.grad("#ffffff", c, .35, .9), left: s.grad(c, B.indigo, .6, .9, "0 0 0 1"), right: s.grad(c, B.indigo, .35, .9, "0 0 0 1"), stroke: "rgba(255,255,255,.7)" });
      s.text(x + 8, y + d * .6, 26 + h, n, { plane: "top-x", fs: 7, fill: "#fff", fw: 600 });
      s.add(`</g>`);
    });
    ai.forEach(([n, c], i) => mod(18, 16 + i * 50, 82, 40, 12 + (i % 2) * 6, n, c, i, .55 + i * .14));
    td.forEach(([n, c], i) => mod(122, 28 + i * 64, 80, 48, 14 + (i % 2) * 8, n, c, i + 4, .62 + i * .14 + .05));
    g("bld-fade", 1.45, () => [[0, 0], [220, 0], [220, 220], [0, 220]].forEach(([x, y]) => s.line([x, y, 26], [x, y, 150], { stroke: "rgba(255,255,255,.28)", dash: "2 4" })));
    g("bld-down", 1.55, () => {
      s.add(`<g class="float">`);
      s.plane(0, 0, 150, 220, 220, { stroke: "rgba(255,255,255,.75)", fill: "rgba(255,255,255,.035)" });
      s.hex(110, 110, 150, 46, { stroke: "rgba(255,255,255,.55)", dash: "3 4" });
      s.hex(110, 110, 150, 24, { stroke: B.blush, fill: "rgba(241,148,185,.18)" });
      s.text(150, 8, 150, "SIGNAL FEED", { plane: "top-x", fs: 8.5, fill: "#fff" });
      [[0, 0], [220, 0], [220, 220], [0, 220]].forEach(([x, y]) => s.dot(x, y, 150, { r: 2.2, fill: "#fff" }));
      s.add(`</g>`);
    });
    g("bld-fade", 2.1, () => {
      [[59, 36], [59, 136], [162, 52], [162, 180]].forEach(([x, y], i) => s.packet([[x, y, 44], [x, y, 150]], { dur: 2.6, begin: -i * .65, fill: [B.blush, B.glacier, B.magenta, B.glacier][i], r: 2.6 }));
      [[240, 100], [-30, 200], [140, 262], [262, 230]].forEach(([x, y]) => s.dot(x, y, 0, { r: 3, fill: "#fff", cls: "pulse" }));
    });
    return s.svg("hero-iso");
  }

  /* ================= PRODUCTS ================= */
  const P = {};

  /* LLMInspect: prompts pass through a scanning portal; PII leaves as aliases */
  P.llminspect = (theme = "light") => {
    const s = Scene(theme, 120, 80);
    s.plane(-10, 30, 0, 330, 60, { dash: "2 5" });
    s.bubble(20, 40, 30, 50, 36, "x", { hl: 0, lines: [.8, .6] });
    s.bubble(0, 70, 0, 64, 46, "x", { hl: 1 });
    const route = [[70, 60, 30], [300, 60, 30]];
    s.path(route, { dash: "3 3" });
    s.ell(150, 60, 0, 34, { stroke: B.magenta, dash: "2 3" });
    [130, 150, 170].forEach((x, k) => s.vcirc(x, 60, 30, 30 - k * 3, "y", { stroke: k === 1 ? B.magenta : s.T.line, sw: k === 1 ? 1.6 : 1, op: 1 - k * .15 }));
    s.shield(150, 60, 84, 13, { mark: B.magenta, cls: "bob" });
    s.packet(route, { colors: [B.crimson, B.crimson, B.glacier, B.glacier], keys: "0;.36;.42;1", dur: 3.4 });
    s.packet(route, { colors: [B.crimson, B.crimson, B.glacier, B.glacier], keys: "0;.36;.42;1", dur: 3.4, begin: -1.7 });
    s.cyl(300, 60, 0, 26, 58, { top: s.grad(B.blush, B.mauve, .7, .6), bands: [20, 40] });
    s.text(286, 96, 6, "LLM", { plane: "left", fs: 9, fill: s.T.ink });
    return s.svg();
  };

  /* InspectRAG: standing documents, some locked; the query lens only reaches permitted ones */
  P.inspectrag = (theme = "light") => {
    const s = Scene(theme, 170, 60);
    s.ell(90, 90, 0, 120, { stroke: s.T.soft, dash: "2 4", fill: theme === "light" ? "rgba(149,91,149,.05)" : "rgba(255,255,255,.03)" });
    const docs = [[160, 30], [120, 60], [80, 90], [40, 120], [0, 150]];
    const locked = [1, 3];
    docs.forEach(([x, y], i) => {
      const lk = locked.includes(i);
      s.doc(x, y, 0, 40, 56, "x", { op: lk ? .5 : 1, lineC: lk ? s.T.soft : B.mauve });
      if (lk) s.lock(x + 20, y, 30, 1.1);
    });
    [0, 2, 4].forEach(i => s.line([docs[i][0] + 20, docs[i][1], 58], [100, 40, 150], { stroke: B.glacier, dash: "2 3", cls: "beam" }));
    s.lens(100, 40, 160, 18);
    return s.svg();
  };

  /* InspectGPT: a private model inside a sealed dome; the outside cloud is cut off */
  P.inspectgpt = (theme = "light") => {
    const s = Scene(theme, 200, 50);
    const cx = 100, cy = 100, R = 100;
    s.ell(cx, cy, 0, R, { fill: theme === "light" ? "rgba(76,63,136,.05)" : "rgba(255,255,255,.04)", stroke: s.T.line });
    const c = s.P(cx, cy, 0), rx = R * KX;
    s.grow(c[0], c[1] - rx * .95);
    s.add(`<g stroke="${s.T.line}" fill="none" stroke-dasharray="3 4"><path d="M${f(c[0] - rx)},${f(c[1])}A${f(rx)},${f(rx * .95)} 0 0 1 ${f(c[0] + rx)},${f(c[1])}"/><ellipse cx="${f(c[0])}" cy="${f(c[1] - rx * .52)}" rx="${f(rx * .84)}" ry="${f(rx * .2)}" opacity=".5"/></g>`);
    s.bubble(170, 60, 10, 50, 34, "y", { hl: 0, hlc: B.glacier, lines: [.9, .6] });
    s.cyl(cx, cy, 0, 30, 54, { top: s.grad(B.blush, B.mauve, .8, .6), bands: [18, 36] });
    s.hex(cx, cy, 54, 14, { fill: "rgba(255,255,255,.7)" });
    s.bubble(10, 150, 10, 50, 34, "x", { hl: 0, hlc: B.magenta, lines: [.9, .6] });
    s.shield(62, 150, 46, 9, { mark: B.magenta });
    s.shield(170, 118, 46, 9, { mark: B.glacier });
    s.cloud(250, -60, 120, 1.1, { dash: "3 3" });
    s.line([205, -25, 108], [150, 50, 78], { stroke: B.crimson, dash: "3 3" });
    const m = s.P(178, 12, 93);
    s.add(`<g transform="translate(${f(m[0])},${f(m[1])})"><circle r="7" fill="#fff" stroke="${B.crimson}"/><path d="M-3,-3L3,3M3,-3L-3,3" stroke="${B.crimson}" stroke-width="1.6" stroke-linecap="round"/></g>`);
    return s.svg();
  };

  /* Logster: native OS log streams feed a per-host baseline chart that catches the spike */
  P.logster = (theme = "light") => {
    const s = Scene(theme, 120, 40);
    const streams = ["SYSMON", "POWERSHELL", "AUDITD", "EBPF"];
    s.plane(0, 0, 0, 200, 150, { dash: "2 5" });
    streams.forEach((n, i) => {
      const y = 18 + i * 34;
      s.plane(10, y, 0, 180, 14, { fill: theme === "light" ? "#fff" : "rgba(255,255,255,.05)", stroke: s.T.line });
      s.text(14, y + 10, 0, n, { fs: 6, fill: s.T.ink });
      for (let k = 0; k < 9; k++) s.line([80 + k * 12, y + 4, 0], [80 + k * 12, y + 10, 0], { stroke: (i === 1 && k === 5) ? B.magenta : s.T.soft, sw: 2 });
      s.packet([[10, y + 7, 0], [190, y + 7, 0], [214, 60, 20]], { r: 2.2, fill: i === 1 ? B.magenta : B.glacier, dur: 3, begin: -i * .7 });
    });
    const X = 214, Y = -10, len = 150, H = 90;
    s.vpanel(X, Y, 0, len, H, "y");
    s.vpanel(X, Y + 10, 26, len - 20, 22, "y", { fill: "rgba(123,198,204,.2)", stroke: "none" });
    const wave = []; for (let t = 0; t <= len - 20; t += 6) { const spike = Math.abs(t - 90) < 7; wave.push(s.pp(X, Y + 10, 0, "y", t, spike ? 78 - Math.abs(t - 90) * 2.4 : 36 + Math.sin(t / 9) * 7)); }
    s.path(wave, { stroke: B.iris, sw: 1.4 });
    s.dot(...s.pp(X, Y + 10, 0, "y", 90, 78), { r: 3.4, fill: B.magenta, cls: "pulse" });
    s.text(X, Y + len - 6, H - 10, "BASELINE", { plane: "right", fs: 6, fill: s.T.ink });
    return s.svg();
  };

  /* BrowserMon: browser windows across the fleet report to the Watchdog server */
  P.browsermon = (theme = "light") => {
    const s = Scene(theme, 160, 50);
    s.ell(120, 110, 0, 120, { stroke: s.T.soft, dash: "2 5" });
    s.ell(120, 110, 0, 80, { stroke: s.T.soft, dash: "2 5" });
    const win = [[120, 70], [60, 110], [0, 150]];
    win.forEach(([x, y], i) => {
      s.path([[x + 35, y, 0], [x + 35, y + 30, 0], [230, 160, 0]], { stroke: s.T.soft });
      s.packet([[x + 35, y, 0], [x + 35, y + 30, 0], [230, 160, 0]], { r: 2.2, fill: i === 1 ? B.magenta : B.glacier, dur: 2.6, begin: -i * .8 });
    });
    win.forEach(([x, y], i) => {
      s.browser(x, y, 0, 70, 52, "x", { stroke: i === 1 ? B.magenta : undefined });
      if (i === 1) {
        const p = s.P(x + 52, y, 16);
        s.add(`<g transform="translate(${f(p[0])},${f(p[1])})"><circle r="8" fill="${B.magenta}"/><path d="M0,-4V3M-3,0L0,3L3,0" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);
      }
    });
    s.cyl(240, 165, 0, 22, 74, { top: s.grad(B.glacier, B.iris, .7, .6), bands: [18, 36, 54] });
    s.text(226, 192, 6, "WATCHDOG", { plane: "left", fs: 6, fill: s.T.ink });
    s.eye(240, 165, 108, 1);
    return s.svg();
  };

  /* ZoneFeeds: global zone data on a globe; the lookalike gets pinned on day one */
  P.zonefeeds = (theme = "light") => {
    const s = Scene(theme, 200, 150);
    s.ell(0, 0, 0, 90, { fill: s.rgrad(B.mauve, .25), stroke: s.T.soft, dash: "2 4" });
    s.text(-60, 70, 0, "DAILY ZONE DATA", { fs: 6.5 });
    const c = s.globe(0, 0, 70, 62, { stroke: s.T.line });
    const orbit = `M${f(c[0] - 104)},${f(c[1] + 4)}A104,30 0 1 0 ${f(c[0] + 104)},${f(c[1] + 4)}A104,30 0 1 0 ${f(c[0] - 104)},${f(c[1] + 4)}`;
    s.grow(c[0] - 106, c[1] - 30); s.grow(c[0] + 106, c[1] + 36);
    s.add(`<path d="${orbit}" stroke="${B.glacier}" stroke-dasharray="2 4" fill="none"/>`);
    s.packet(orbit, { r: 2.6, fill: B.glacier, dur: 6 });
    s.packet(orbit, { r: 2.6, fill: B.blush, dur: 6, begin: -3 });
    s.add(`<g transform="translate(${f(c[0] + 18)},${f(c[1] - 12)})"><g class="bob"><path d="M0,0 C-2,-6 -8,-10 -8,-15 A8,8 0 1 1 8,-15 C8,-10 2,-6 0,0Z" fill="${B.magenta}"/><circle cy="-15" r="3" fill="#fff"/></g></g>`);
    s.vpanel(110, -40, 0, 60, 56, "y");
    ["{ domain:", "  risk: 0.94,", "  brand: true }"].forEach((t, k) => s.text(110, 14, 42 - k * 11, t, { plane: "right", fs: 5.6, fill: k === 1 ? B.magenta : s.T.ink }));
    return s.svg();
  };

  /* AutoSIEM: thousands of events fall into a self-tuning funnel; one alert comes out */
  P.autosiem = (theme = "light") => {
    const s = Scene(theme, 160, 30);
    const cx = 80, cy = 80;
    s.ell(cx, cy, 0, 70, { stroke: s.T.soft, dash: "2 5" });
    s.ell(cx, cy, 0, 40, { stroke: s.T.soft, dash: "2 5" });
    for (let k = 0; k < 26; k++) {
      const a = k * 2.39, r = 20 + (k * 37) % 70;
      s.dot(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 175 + (k * 13) % 34, { r: 2, fill: [B.blush, B.glacier, B.mauve, B.lavender][k % 4], op: .85 });
    }
    s.funnel(cx, cy, 160, 84, 56, 12, { fill: theme === "light" ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.06)", topFill: s.rgrad(B.mauve, .18) });
    for (let k = 0; k < 5; k++) { const a = k * 1.3; s.packet([[cx + Math.cos(a) * 70, cy + Math.sin(a) * 70, 190], [cx, cy, 120], [cx, cy, 56], [cx, cy, 30]], { r: 2.2, fill: [B.blush, B.glacier, B.mauve, B.lavender, B.blush][k], dur: 2.6, begin: -k * .52 }); }
    s.gem(cx, cy, 6, 15);
    return s.svg();
  };

  /* ================= WHY EUNOMATIX ================= */
  const W = [];
  W[0] = () => { // AI & NLP research: a neural network across layers
    const s = Scene("light", 110, 40);
    const layers = [0, 55, 110], nodes = [[20, 50, 80], [10, 40, 60, 90], [30, 70]];
    layers.forEach(x => s.vpanel(x, 0, 0, 110, 80, "y", { fill: "rgba(255,255,255,.55)", stroke: "rgba(42,35,96,.14)" }));
    const pos = (i, k) => [layers[i], nodes[i][k], i === 1 ? 14 + k * 17 : 22 + k * 22];
    for (let i = 0; i < 2; i++) nodes[i].forEach((_, a) => nodes[i + 1].forEach((__, b) => s.line(pos(i, a), pos(i + 1, b), { stroke: (a + b) % 3 === 0 ? B.mauve : "rgba(42,35,96,.18)", sw: (a + b) % 3 === 0 ? 1.2 : .8 })));
    layers.forEach((_, i) => nodes[i].forEach((__, k) => s.dot(...pos(i, k), { r: 3.4, fill: (i + k) % 3 === 0 ? B.magenta : B.iris })));
    return s.svg();
  };
  W[1] = () => { // Automation: a closed loop that runs itself
    const s = Scene("light", 110, 40);
    s.ell(60, 60, 0, 70, { stroke: B.iris, dash: "3 4" });
    const d = s.ellD(60, 60, 0, 70);
    [[0, B.glacier], [2.1, B.blush], [4.2, B.mauve]].forEach(([a, c]) => s.cyl(60 + Math.cos(a) * 70, 60 + Math.sin(a) * 70, 0, 12, 18, { top: c }));
    s.packet(d, { r: 3, fill: B.magenta, dur: 5 });
    s.packet(d, { r: 3, fill: B.glacier, dur: 5, begin: -2.5 });
    s.shield(60, 60, 30, 14, { mark: B.iris, cls: "bob" });
    return s.svg();
  };
  W[2] = () => { // 24/7: a dial that never stops
    const s = Scene("light", 110, 40);
    s.ell(60, 60, 0, 72, { fill: "#fff", stroke: "rgba(42,35,96,.35)" });
    for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2, r1 = 72, r2 = k % 6 ? 64 : 56; s.line([60 + Math.cos(a) * r1, 60 + Math.sin(a) * r1, 0], [60 + Math.cos(a) * r2, 60 + Math.sin(a) * r2, 0], { stroke: k % 6 ? "rgba(42,35,96,.3)" : B.iris, sw: k % 6 ? 1 : 1.6 }); }
    const c = s.P(60, 60, 0);
    s.add(`<g transform="translate(${f(c[0])},${f(c[1])}) scale(1,.577)"><g class="hand"><line x1="0" y1="0" x2="0" y2="-74" stroke="${B.magenta}" stroke-width="2.4" stroke-linecap="round"/></g></g>`);
    s.dot(60, 60, 0, { r: 4, fill: B.indigo });
    s.vcirc(60, 60, 52, 22, "x", { stroke: B.glacier, dash: "2 3" });
    return s.svg();
  };
  W[3] = () => { // Deploy anywhere: on-prem, cloud, air-gapped
    const s = Scene("light", 110, 60);
    s.path([[20, 80, 30], [100, 10, 60]], { stroke: B.iris, dash: "3 3" });
    s.line([20, 90, 20], [55, 102, 20], { stroke: B.iris, dash: "3 3" });
    s.line([75, 108, 20], [100, 115, 20], { stroke: B.iris, dash: "3 3" });
    s.cyl(0, 80, 0, 20, 46, { top: s.grad(B.glacier, B.iris, .6, .5), bands: [15, 30] });
    s.cloud(100, 0, 70, 1.15);
    s.box(100, 110, 0, 36, 36, 30, { top: s.grad(B.blush, B.mauve, .6, .5) });
    const g = s.P(65, 105, 20);
    s.add(`<path transform="translate(${f(g[0])},${f(g[1])})" d="M-4,-6L4,6M4,-6L-4,6" stroke="${B.crimson}" stroke-width="1.6" stroke-linecap="round"/>`);
    return s.svg();
  };

  /* ================= PILLARS ================= */
  const pillar = fam => {
    const s = Scene("light", 150, 40);
    if (fam === "ai") {
      s.ell(60, 60, 0, 64, { fill: s.rgrad(B.magenta, .2), stroke: "rgba(42,35,96,.25)" });
      s.ell(60, 60, 0, 44, { stroke: B.magenta, dash: "2 3" });
      s.bubble(110, 20, 0, 54, 36, "y", { hl: 0, hlc: B.glacier });
      s.shield(60, 60, 64, 26, { mark: B.magenta, cls: "bob" });
      s.bubble(0, 110, 0, 60, 40, "x", { hl: 1 });
    } else {
      [70, 50, 30].forEach((r, i) => s.ell(60, 60, 0, r, { stroke: i ? "rgba(42,35,96,.22)" : "rgba(42,35,96,.35)", dash: i ? "2 4" : "" }));
      const c = s.P(60, 60, 0), R = 70 * KX;
      s.add(`<g transform="translate(${f(c[0])},${f(c[1])}) scale(1,.577)"><g class="sweep"><path d="M0,0 L0,-${f(R)} A${f(R)},${f(R)} 0 0 1 ${f(R * .7)},-${f(R * .714)}Z" fill="${s.grad(B.glacier, B.glacier, .5, 0)}"/></g></g>`);
      [[20, 30], [90, 40], [40, 100], [100, 90]].forEach(([x, y]) => s.dot(x, y, 0, { r: 3, fill: B.iris, cls: "pulse" }));
      s.dot(80, 20, 0, { r: 4, fill: B.magenta });
      s.pin(80, 20, 0);
      s.globe(60, 60, 58, 16, { stroke: B.iris });
    }
    return s.svg();
  };

  /* ================= SERVICES ================= */
  const SV = [
    s => { const n = [[0, 0, 30], [40, 10, 46], [20, 40, 20], [60, 50, 34]]; s.ell(30, 25, 0, 40, { dash: "2 3" }); n.forEach((p, i) => n.slice(i + 1).forEach(q => s.line(p, q, { stroke: "rgba(42,35,96,.3)" }))); n.forEach((p, i) => s.dot(...p, { r: 4, fill: i === 1 ? B.magenta : B.iris })); },
    s => { s.path([[0, 30, 34], [20, 10, 60], [50, 0, 60], [70, 0, 48]], { stroke: B.iris, dash: "2 3" }); s.cyl(0, 30, 0, 14, 22); s.cyl(70, 0, 0, 14, 40, { top: s.grad(B.glacier, B.iris, .6, .6) }); },
    s => { [0, 20, 40].forEach((z, i) => s.cyl(20, 20, z, 24, 14, { top: i === 2 ? s.grad(B.lavender, B.iris, .6, .6) : undefined })); s.shield(20, 20, 84, 10, { mark: B.iris }); },
    s => { s.globe(0, 0, 30, 30, { stroke: "rgba(42,35,96,.5)" }); s.pin(10, -10, 52); },
    s => { s.ell(20, 20, 0, 34, { dash: "2 3" }); s.ell(20, 20, 0, 20); s.eye(20, 20, 34, 1.2); },
    s => { s.vpanel(0, 0, 0, 70, 46, "x"); [12, 28, 20, 36].forEach((h, k) => s.vpanel(10 + k * 14, 0, 6, 8, h, "x", { fill: [B.blush, B.mauve, B.glacier, B.magenta][k], stroke: "none" })); }
  ];
  const service = i => { const s = Scene("light", 80, 40); SV[i](s); return s.svg("", 10); };

  /* ================= ARTICLES ================= */
  const A = [];
  A[0] = () => { // prompt injection stopped at the portal
    const s = Scene("light", 100, 60);
    s.bubble(0, 60, 0, 70, 46, "x", { hl: 0, lines: [1, 1, .6] });
    const route = [[70, 50, 28], [150, 50, 28]];
    s.path(route, { stroke: B.crimson, dash: "3 3" });
    s.packet(route, { fill: B.crimson, dur: 2 });
    s.vcirc(160, 50, 28, 28, "y", { stroke: B.magenta, sw: 1.6 });
    s.shield(160, 50, 28, 14, { x: true });
    s.line([180, 50, 28], [230, 50, 28], { stroke: "rgba(42,35,96,.25)", dash: "2 5" });
    s.cyl(250, 50, 0, 22, 50, { bands: [18, 34], op: .5 });
    return s.svg("art");
  };
  A[1] = () => { // shadow AI discovery
    const s = Scene("light", 160, 30);
    [90, 64, 38].forEach((r, i) => s.ell(80, 80, 0, r, { stroke: "rgba(42,35,96,.25)", dash: i ? "2 4" : "" }));
    [[110, 30, 1], [30, 60, 0], [90, 80, 0], [140, 100, 1], [60, 130, 0]].forEach(([x, y, rogue]) => s.bubble(x, y, 0, 30, 22, "x", { lines: [.8, .5], stroke: rogue ? B.magenta : undefined, fill: rogue ? "rgba(241,148,185,.3)" : undefined }));
    s.lens(80, 80, 70, 16);
    return s.svg("art");
  };
  A[2] = () => P.logster("light");
  A[3] = () => { // RAG leaking: a document slips out of its permission ring
    const s = Scene("light", 150, 40);
    s.ell(60, 60, 0, 80, { stroke: B.iris, dash: "3 4" });
    [[80, 30], [40, 60], [0, 90]].forEach(([x, y]) => s.doc(x, y, 0, 36, 50, "x", { lineC: B.mauve }));
    s.path([[80, 90, 30], [150, 130, 40]], { stroke: B.crimson, dash: "3 3" });
    s.add(`<g class="bob">`); s.doc(150, 130, 20, 36, 50, "x", { stroke: B.crimson, lineC: B.crimson }); s.add(`</g>`);
    return s.svg("art");
  };
  A[4] = () => { // lookalike domain timeline
    const s = Scene("light", 60, 40);
    s.browser(0, 0, 40, 110, 40, "x");
    s.text(24, 0, 54, "eunomatix.com", { plane: "left", fs: 6.5, fill: "#2A2360" });
    s.browser(30, 60, 0, 110, 40, "x", { stroke: B.magenta });
    s.text(54, 60, 14, "eunomat<tspan fill='#D13F90'>1</tspan>x.com", { plane: "left", fs: 6.5, fill: "#2A2360" });
    const t = [[180, 40, 0], [360, 40, 0]];
    s.path(t, { stroke: "rgba(42,35,96,.5)" });
    [[180, "0h", B.glacier], [270, "24h", B.mauve], [360, "48h", B.magenta]].forEach(([x, l, c]) => { s.dot(x, 40, 0, { r: 3.4, fill: c }); s.text(x - 4, 48, 0, l, { fs: 6.5 }); });
    s.packet(t, { fill: B.magenta, dur: 4 });
    return s.svg("art");
  };
  A[5] = () => { // EU AI Act / ISO 42001 control checklist
    const s = Scene("light", 120, 40);
    s.doc(0, 40, 0, 110, 120, "x", { lineC: "none" });
    [0, 1, 2, 3].forEach(i => {
      const ok = i < 3, v = 94 - i * 22;
      s.vpanel(...s.pp(0, 40, 0, "x", 10, v), 10, 10, "x", { fill: ok ? B.glacier : "#fff", stroke: ok ? B.glacier : "rgba(42,35,96,.3)" });
      s.line(s.pp(0, 40, 0, "x", 28, v + 5), s.pp(0, 40, 0, "x", 28 + [60, 46, 54, 40][i], v + 5), { stroke: ok ? "rgba(42,35,96,.45)" : "rgba(42,35,96,.2)", sw: 2 });
    });
    s.shield(160, 30, 50, 24, { mark: B.iris, cls: "bob" });
    return s.svg("art");
  };

  /* ================= CTA: hex rings around the logo ================= */
  function ctaArt() {
    const s = Scene("dark", 160, 40);
    s.ell(0, 0, 0, 110, { stroke: "rgba(255,255,255,.18)", dash: "2 5" });
    for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k + Math.PI / 6; s.line([Math.cos(a) * 90, Math.sin(a) * 90, 0], [Math.cos(a) * 40, Math.sin(a) * 40, 80], { stroke: "rgba(255,255,255,.16)", dash: "2 4" }); }
    [[0, 90, B.glacier], [40, 64, B.mauve], [80, 40, B.blush]].forEach(([z, r, c], i) => {
      s.add(`<g class="ring" style="animation-delay:${-i * .8}s">`);
      s.hex(0, 0, z, r, { stroke: c, sw: 1.4, fill: s.grad(c, B.indigo, .2, 0) });
      s.add(`</g>`);
    });
    s.packet(s.ellD(0, 0, 0, 110), { r: 3, fill: B.blush, dur: 8 });
    s.packet(s.ellD(0, 0, 0, 110), { r: 3, fill: B.glacier, dur: 8, begin: -4 });
    return s.svg();
  }

  window.ISO = { B, hero, product: (id, theme) => (P[id] ? P[id](theme) : ""), why: i => W[i](), pillar, service, article: i => (A[i] ? A[i]() : ""), cta: ctaArt };
})();
