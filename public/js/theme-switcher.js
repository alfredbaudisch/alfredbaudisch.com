(function () {
  function init() {
    var menu = document.querySelector(".nav-theme-menu");
    if (!menu) return;
    var current = document.documentElement.getAttribute("data-theme");
    var toggle = menu.querySelector(".nav-theme-toggle");

    menu.querySelectorAll("[data-theme-choice]").forEach(function (a) {
      if (a.getAttribute("data-theme-choice") === current) a.setAttribute("aria-current", "true");
      a.addEventListener("click", function (e) {
        e.preventDefault();
        try { localStorage.setItem("theme", a.getAttribute("data-theme-choice")); } catch (err) {}
        var u = new URL(location.href);
        u.searchParams.delete("theme");
        location.href = u.toString();
      });
    });

    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      menu.classList.toggle("is-open");
    });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target)) menu.classList.remove("is-open");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
