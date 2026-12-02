(() => {
  "use strict";

  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".navbar-links");
  const mobile = window.matchMedia("(max-width: 600px)");

  const setMenuOpen = (open) => {
    const expanded = mobile.matches && open;
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-label", expanded ? "Menyuni yopish" : "Menyuni ochish");
    menu.classList.toggle("is-open", expanded);
  };

  const syncMenu = () => {
    toggle.hidden = !mobile.matches;
    setMenuOpen(false);
  };

  toggle.addEventListener("click", () => {
    setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target)) setMenuOpen(false);
  });
  mobile.addEventListener("change", syncMenu);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll("a[href^=\"#\"]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const hash = link.getAttribute("href");
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      setMenuOpen(false);
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - padding - margin);
      window.scrollTo({ top, behavior: reducedMotion.matches ? "auto" : "smooth" });
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  const form = document.querySelector(".contact-form");
  const status = document.getElementById("form-status");
  const submitButton = form.querySelector("button[type=submit]");
  const fields = [...form.querySelectorAll("input, textarea")];

  form.addEventListener("input", (event) => {
    if (fields.includes(event.target)) event.target.setCustomValidity("");
    status.hidden = true;
    status.textContent = "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    fields.forEach((field) => {
      field.setCustomValidity(field.value.trim() ? "" : "Iltimos, bu maydonni to‘ldiring.");
    });
    if (!form.reportValidity()) return;
    form.reset();
    status.textContent = "Rahmat! Bu demo forma — xabar serverga yuborilmadi.";
    status.hidden = false;
    status.focus({ preventScroll: true });
  });
  // Yuborish faqat handler ulanganidan keyin yoqiladi; ma‘lumotlar saqlanmaydi.
  submitButton.disabled = false;

  document.documentElement.classList.add("js-ready");
  syncMenu();
})();
