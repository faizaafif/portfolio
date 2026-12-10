/* Navigation, mobile menu and Recruiter mode (spec §4.1, §4.8) */
(function () {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menu-btn");
  const toggle = document.getElementById("recruiter-toggle");
  const RECRUITER_HASH = "#recruiter";

  /* ---------- Recruiter mode ---------- */

  function setRecruiter(on, opts) {
    opts = opts || {};
    body.classList.toggle("is-recruiter", on);
    root.classList.remove("pre-recruiter");
    toggle.setAttribute("aria-checked", String(on));

    if (opts.updateHash !== false) {
      const url = on ? RECRUITER_HASH : location.pathname + location.search;
      history.replaceState(null, "", url);
    }
    if (opts.scroll !== false) window.scrollTo({ top: 0, behavior: "auto" });

    document.dispatchEvent(new CustomEvent("recruitermode", { detail: { on: on } }));
  }

  toggle.addEventListener("click", function () {
    setRecruiter(!body.classList.contains("is-recruiter"));
  });

  document.querySelectorAll("[data-exit-recruiter]").forEach(function (el) {
    el.addEventListener("click", function () { setRecruiter(false); });
  });

  // Section links (#work etc.) should leave recruiter mode first, then scroll.
  document.addEventListener("click", function (e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (hash === RECRUITER_HASH || hash.length < 2) return;
    const target = document.querySelector(hash);
    if (!target) return;

    closeMenu();
    if (body.classList.contains("is-recruiter")) {
      e.preventDefault();
      setRecruiter(false, { scroll: false });
      requestAnimationFrame(function () {
        target.scrollIntoView();
        history.replaceState(null, "", hash);
      });
    }
  });

  window.addEventListener("hashchange", function () {
    const on = location.hash === RECRUITER_HASH;
    if (on !== body.classList.contains("is-recruiter")) setRecruiter(on, { updateHash: false });
  });

  if (location.hash === RECRUITER_HASH) setRecruiter(true, { updateHash: false, scroll: false });

  /* ---------- Mobile menu ---------- */

  function closeMenu() {
    nav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }

  menuBtn.addEventListener("click", function () {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      menuBtn.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (nav.classList.contains("is-open") && !nav.contains(e.target)) closeMenu();
  });
})();
