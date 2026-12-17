/* EUNOMATIX v3 — the halo.
   Layer 1 (WebGL): a planet-horizon glow, no video. A thin rim of light, warm (magenta) on the left and
   cool (glacier) on the right, meets in a white hot-spot, with light rays rising off it.
   Layer 2 (2D canvas): a drifting, twinkling starfield with the odd shooting star. It sits above the
   frost so the stars stay sharp, and it never draws over the planet.
   CSS layers (frost, grain, fade) live in styles.css under "HALO". Used by the hero and the closing CTA. */
window.Halo = (() => {
  const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

  const FRAG = `
precision highp float;
uniform vec2  uRes;    // canvas size, device px
uniform float uDpr;
uniform float uTime;
uniform float uApex;   // y of the arc's top, CSS px from the top of the halo
uniform float uR;      // planet radius, CSS px
uniform vec3  uWarm;
uniform vec3  uCool;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 x){
  vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y);
}

void main(){
  float W = uRes.x / uDpr;
  vec2 p = vec2(gl_FragCoord.x / uDpr - W * .5, (uRes.y - gl_FragCoord.y) / uDpr);
  vec2 q = p - vec2(0., uApex + uR);

  float d    = length(q) - uR;              // > 0 above the horizon, < 0 inside the planet
  float arc  = atan(q.x, -q.y) * uR;        // distance along the rim from the apex, px
  float side = clamp(arc / (W * .5), -1.2, 1.2);
  float sky  = step(0., d);
  float up   = max(d, 0.);
  float t    = uTime;

  vec3  base    = mix(uWarm, uCool, smoothstep(-.3, .3, side));
  float hot     = exp(-arc * arc / (2. * pow(max(W * .06, 46.), 2.)));
  float breathe = .88 + .12 * sin(t * .7);

  // light rays: streaks along the rim, each with its own reach, drifting slowly
  float n1 = noise(vec2(arc / 7.,        t * .35));
  float n2 = noise(vec2(arc / 19. + 13., t * .22));
  float n3 = noise(vec2(arc / 53. + 71., t * .12));
  float streak = .45 * pow(n1, 4.) + .8 * pow(n2, 3.) + .7 * pow(n3, 2.);
  float reach  = 40. + 210. * noise(vec2(arc / 29. + 5., t * .15)) + 240. * hot;
  float high   = mix(.2, 1., smoothstep(uApex - 640., uApex - 160., p.y));   // keep the top of the page dark
  float rays   = streak * exp(-up / reach) * sky * high;

  float span  = mix(.25, 1., 1. - smoothstep(.35, 1.1, abs(side)));   // dimmer towards the far sides
  float rim   = exp(-abs(d) / 1.8);
  float glow  = (exp(-up / 28.) * .9 + exp(-up / 110.) * .22) * sky;
  float inner = exp(d / 14.) * (1. - sky) * .6;

  vec3 col = base * (rays * 1.25 + glow + inner + rim * 1.7) * span;
  col += vec3(1.) * hot * (rim * 2.2 + glow * 1.1 + rays * .9 + inner * .8) * breathe;
  col = 1. - exp(-col * 1.15);                                     // soft tone-map into white
  col += (hash(gl_FragCoord.xy + fract(t)) - .5) / 255.;           // dither against banding
  gl_FragColor = vec4(col, 1.);
}`;

  const rgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const rand = (a, b) => a + Math.random() * (b - a);
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener("pointermove", e => { pointer.tx = e.clientX / innerWidth * 2 - 1; pointer.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  /* ---------- the horizon (WebGL) ---------- */
  function horizon(canvas, warm, cool) {
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return null;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    const u = { res: U("uRes"), dpr: U("uDpr"), time: U("uTime"), apex: U("uApex"), R: U("uR") };
    gl.uniform3fv(U("uWarm"), rgb(warm));
    gl.uniform3fv(U("uCool"), rgb(cool));
    let dpr = 1;
    return {
      lose() { const ext = gl.getExtension("WEBGL_lose_context"); ext && ext.loseContext(); },
      size(w, h) { dpr = Math.min(devicePixelRatio || 1, 1.5); canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); gl.viewport(0, 0, canvas.width, canvas.height); },
      draw(t, apex, R) {
        gl.uniform2f(u.res, canvas.width, canvas.height); gl.uniform1f(u.dpr, dpr); gl.uniform1f(u.time, t);
        gl.uniform1f(u.apex, apex); gl.uniform1f(u.R, R); gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }

  /* ---------- the starfield (2D) ---------- */
  function starfield(canvas, warm, cool, still) {
    const ctx = canvas.getContext("2d");
    const toWhite = (hex, k) => `rgb(${rgb(hex).map(v => Math.round((v * k + (1 - k)) * 255)).join(",")})`;   // brand colour mixed with white
    const tint = [toWhite(warm, .55), toWhite(cool, .65)];
    let W = 0, H = 0, stars = [], shoot = null, nextShoot = rand(2, 5);
    const make = () => {
      const n = Math.round(Math.min(Math.max(W * H / 3600, 70), 480));
      stars = Array.from({ length: n }, () => {
        const z = Math.random();                 // depth: near stars are bigger, faster, and shift more with the pointer
        return { x: Math.random() * W, y: Math.random() * H, z, r: z > .93 ? rand(1, 1.6) : rand(.35, .95),
          a: rand(.25, .95), tw: rand(.4, 1.8), ph: Math.random() * 6.28, c: Math.random() < .16 ? 1 : 0 };
      });
    };
    return {
      size(w, h) { W = w; H = h; const dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); make(); },
      draw(t, dt, apex, R) {
        const sky = (x, y) => { const dx = x - W / 2, dy = y - (apex + R); return Math.sqrt(dx * dx + dy * dy) - R; };
        ctx.clearRect(0, 0, W, H);
        for (const s of stars) {
          if (!still) {                            // drift slowly up and to the left, wrapping round
            s.x -= (2 + 9 * s.z) * dt; s.y -= (.6 + 2.2 * s.z) * dt;
            if (s.x < -6) s.x += W + 12; if (s.y < -6) s.y += H + 12;
          }
          const x = s.x + pointer.x * s.z * 16, y = s.y + pointer.y * s.z * 10;
          const h = sky(x, y); if (h < 3) continue;          // never over the planet
          const a = s.a * (still ? .8 : .55 + .45 * Math.sin(t * s.tw + s.ph)) * Math.min(1, h / 140);
          ctx.globalAlpha = a; ctx.fillStyle = s.c ? tint[x < W / 2 ? 0 : 1] : "#fff";
          ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.2832); ctx.fill();
          if (s.r > 1.1) { ctx.globalAlpha = a * .2; ctx.beginPath(); ctx.arc(x, y, s.r * 3.2, 0, 6.2832); ctx.fill(); }
        }
        if (!still) {
          if (!shoot && t > nextShoot) shoot = { x: rand(W * .3, W * .98), y: rand(16, Math.max(40, apex - 300)), vx: -rand(420, 620), vy: rand(110, 190), life: 0, max: rand(.7, 1.1) };
          if (shoot) {
            shoot.life += dt;
            const k = shoot.life / shoot.max, x = shoot.x + shoot.vx * shoot.life, y = shoot.y + shoot.vy * shoot.life;
            const n = Math.hypot(shoot.vx, shoot.vy), tx = x - shoot.vx / n * 120, ty = y - shoot.vy / n * 120;
            const g = ctx.createLinearGradient(x, y, tx, ty), al = Math.sin(Math.PI * Math.min(k, 1));
            g.addColorStop(0, `rgba(255,255,255,${.85 * al})`); g.addColorStop(1, "rgba(255,255,255,0)");
            ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke();
            if (k >= 1 || sky(x, y) < 0) { shoot = null; nextShoot = t + rand(4, 9); }
          }
        }
        ctx.globalAlpha = 1;
      }
    };
  }

  /* ---------- one halo = horizon + stars, one animation loop ---------- */
  function mount(root, { warm, cool }) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hz = horizon(root.querySelector("canvas.gl"), warm, cool);
    const st = starfield(root.querySelector("canvas.stars"), warm, cool, reduce);
    if (!hz) root.classList.add("no-gl");     // CSS draws a static arc instead

    const state = { apex: 600, R: 1200 };
    const STILL = 14.0;                       // the frame shown when motion is reduced
    let raf = 0, visible = true, last = performance.now();
    const t0 = last;

    const render = now => {
      const t = (now - t0) / 1000 + STILL, dt = Math.min((now - last) / 1000, .05); last = now;
      pointer.x += (pointer.tx - pointer.x) * .04; pointer.y += (pointer.ty - pointer.y) * .04;
      hz && hz.draw(reduce ? STILL : t, state.apex, state.R);
      st.draw(reduce ? STILL : t, reduce ? 0 : dt, state.apex, state.R);
    };
    const frame = now => { render(now); raf = requestAnimationFrame(frame); };
    const start = () => { if (!raf && !reduce && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
    io.observe(root);

    return {
      destroy() { stop(); io.disconnect(); hz && hz.lose(); },
      layout(apex) {
        const w = root.clientWidth, h = root.clientHeight;
        state.apex = apex; state.R = Math.max(w, 640);
        root.style.setProperty("--apex", state.apex + "px");
        root.style.setProperty("--R", state.R + "px");
        hz && hz.size(w, h); st.size(w, h);
        render(performance.now()); start();
      }
    };
  }

  return { mount };
})();
