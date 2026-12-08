(function () {
  function banner() {
    var about = document.querySelector(".index > .about-section");
    if (!about || document.querySelector(".pd90-banner")) return;
    var b = document.createElement("p");
    b.className = "pd90-banner";
    b.appendChild(document.createTextNode("Solo game studio:"));
    var a = document.createElement("a");
    a.href = "https://pardallgames.com/";
    a.textContent = "Pardall Games";
    b.appendChild(a);
    about.parentNode.insertBefore(b, about);
  }

  function box(title, links) {
    if (!links.length) return null;
    var sec = document.createElement("section");
    sec.className = "pd90-box";
    var h = document.createElement("h2");
    h.textContent = title;
    sec.appendChild(h);
    var ul = document.createElement("ul");
    links.forEach(function (l) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = l.href;
      a.textContent = l.text;
      if (l.current) a.setAttribute("aria-current", "page");
      if (l.external) { a.target = "_blank"; a.rel = "noopener"; }
      li.appendChild(a);
      ul.appendChild(li);
    });
    sec.appendChild(ul);
    return sec;
  }

  function collect(nodes) {
    var out = [], seen = {};
    Array.prototype.forEach.call(nodes, function (a) {
      var href = a.getAttribute("href");
      if (!href || seen[href]) return;
      seen[href] = 1;
      out.push({
        href: href,
        text: a.textContent.trim(),
        current: a.pathname === location.pathname && a.host === location.host,
        external: a.host !== location.host
      });
    });
    return out;
  }

  function sidebar() {
    var main = document.getElementById("main-content");
    if (!main || main.querySelector(".pd90-side")) return;
    var menu = collect(document.querySelectorAll(".site-header .nav-list > li:not(.nav-theme-menu) > a"));
    var projects = collect(document.querySelectorAll(".site-header .nav-item-dropdown:not(.nav-theme-menu) .nav-dropdown a"));

    var side = document.createElement("aside");
    side.className = "pd90-side";
    side.setAttribute("aria-label", "Site links");
    [box("Menu", menu), box("Projects", projects)].forEach(function (s) {
      if (s) side.appendChild(s);
    });
    main.insertBefore(side, main.firstChild);
    main.classList.add("pd90-has-side");
  }

  function footer() {
    var c = document.querySelector(".site-footer .container");
    if (!c || c.querySelector(".pd90-top")) return;
    var top = document.createElement("a");
    top.className = "pd90-top";
    top.href = "#";
    top.textContent = "▲ Back to top";
    top.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo(0, 0);
    });
    c.insertBefore(top, c.firstChild);
  }

  function emptyTypes() {
    Array.prototype.forEach.call(document.querySelectorAll(".post-item-type"), function (s) {
      if (/^\(\s*\)$/.test(s.textContent.trim())) s.classList.add("pd90-empty");
    });
  }

  function init() { banner(); sidebar(); footer(); emptyTypes(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
