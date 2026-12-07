// "Install app" buttons for the reader and the admin panel, and the service worker that makes them installable.
// Buttons with data-install show only when the browser offers installing; elements with data-ios-tip show on
// iPhone/iPad, where installing is done from the Share menu instead. A box with data-install-card shows when either
// is possible, unless "Not now" (data-install-later) was tapped in the last 7 days.
(function () {
  let offer = null;
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const buttons = () => document.querySelectorAll("[data-install]");
  const later = () => { try { return Date.now() - (+localStorage.getItem("chemophile-install-later") || 0) < 7 * 864e5; } catch (e) { return false; } };
  const cards = on => document.querySelectorAll("[data-install-card]").forEach(c => { c.hidden = !on || standalone || later(); });
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    offer = e;
    if (!standalone) buttons().forEach(b => { b.hidden = false; });
    cards(true);
  });
  addEventListener("appinstalled", () => { offer = null; buttons().forEach(b => { b.hidden = true; }); cards(false); });
  document.addEventListener("click", async e => {
    if (e.target.closest("[data-install-later]")) { try { localStorage.setItem("chemophile-install-later", Date.now()); } catch (x) {} cards(false); return; }
    const b = e.target.closest("[data-install]");
    if (!b || !offer) return;
    offer.prompt();
    await offer.userChoice.catch(() => {});
    offer = null;
    buttons().forEach(x => { x.hidden = true; });
    cards(false);
  });
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone;
  const tips = () => { document.querySelectorAll("[data-ios-tip]").forEach(t => { t.hidden = !ios; }); if (ios) cards(true); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tips); else tips();
  if ("serviceWorker" in navigator) addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
})();
