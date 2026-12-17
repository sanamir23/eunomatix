/* Smooth scrolling (Lenis, vendored in vendor/lenis.min.js).
   window.EXSmooth.to(target, {block, immediate}) — target: element, id string or y number
   window.EXSmooth.top(immediate)
   Falls back to native scrolling when Lenis is missing or the user prefers reduced motion. */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const style = document.createElement("style");
  style.textContent =
    "html.lenis,html.lenis body{height:auto}" +
    "html.lenis{scroll-behavior:auto!important}" +
    ".lenis:not(.lenis-autoToggle).lenis-stopped{overflow:clip}" +
    ".lenis [data-lenis-prevent]{overscroll-behavior:contain}" +
    ".lenis.lenis-smooth iframe{pointer-events:none}";
  document.head.appendChild(style);

  const lenis = !reduce && window.Lenis
    ? new Lenis({
        duration: 1.15,
        easing: t => 1 - Math.pow(1 - t, 4),
        autoRaf: true,
        allowNestedScroll: true,
        prevent: n => !!(n.closest && n.closest("#modal, .modal, #drawer, .drawer, .mobile-menu, [data-lenis-prevent]"))
      })
    : null;

  function resolve(target) {
    return typeof target === "string" ? document.getElementById(target.replace(/^#/, "")) : target;
  }

  function to(target, opts = {}) {
    const el = resolve(target);
    if (el == null) return;
    let y;
    if (typeof el === "number") y = el;
    else {
      const top = el.getBoundingClientRect().top + scrollY;
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
      y = opts.block === "center" ? top - (innerHeight - el.offsetHeight) / 2 : top - margin;
    }
    y = Math.max(0, y);
    if (lenis) lenis.scrollTo(y, { immediate: !!opts.immediate, force: true });
    else window.scrollTo({ top: y, behavior: opts.immediate || reduce ? "auto" : "smooth" });
  }

  function top(immediate) { to(0, { immediate }); }

  /* Pause smooth scrolling while an overlay locks the page (modal / drawer / menu). */
  if (lenis) {
    const locked = () => {
      const b = document.body;
      return b.style.overflow === "hidden" ||
        /\b(drawer-open|menu-open|modal-open|nav-open)\b/.test(b.className) ||
        !!document.querySelector("#drawer.open, #modal.open");
    };
    const sync = () => (locked() ? lenis.stop() : lenis.start());
    const mo = new MutationObserver(sync);
    const watch = () => [document.body, document.getElementById("drawer"), document.getElementById("modal")]
      .forEach(n => n && mo.observe(n, { attributes: true, attributeFilter: ["class", "style"] }));
    document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", watch) : watch();
  }

  window.EXSmooth = { lenis, to, top };
})();
