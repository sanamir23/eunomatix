/* Pressing the EUNOMATIX logo reloads the site at the hero, the default first-glance view,
   from any page and any scroll position. Shared by every prototype version (each has a copy).
   Runs in the capture phase so it acts before each version's own router or smooth-scroll code. */
(() => {
  const KEY = "ex-logo-home";

  // After a logo reload: start at the very top, whatever the browser remembered.
  if (sessionStorage.getItem(KEY)) {
    sessionStorage.removeItem(KEY);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const top = () => window.scrollTo(0, 0);
    top();
    addEventListener("DOMContentLoaded", top);
    addEventListener("load", () => { top(); setTimeout(top, 0); setTimeout(top, 120); });
  }

  document.addEventListener("click", e => {
    const logo = e.target.closest && e.target.closest("a.brand");
    if (!logo) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // let "open in new tab" work
    e.preventDefault();
    e.stopPropagation();
    sessionStorage.setItem(KEY, "1");
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    history.replaceState(null, "", location.pathname + location.search + "#/");
    location.reload();
  }, true);
})();
