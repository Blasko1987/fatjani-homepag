(function () {
  function init() {
    const yearEl = document.getElementById("y");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const navToggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".top nav");

    navToggle?.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Menü schliessen" : "Menü öffnen");
    });

    nav?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        navToggle?.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (document.getElementById("app")) {
    document.addEventListener("fatjani:rendered", init);
  } else {
    init();
  }
})();
