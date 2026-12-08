(function () {
  function perch() {
    var footer = document.querySelector(".site-footer");
    if (!footer || document.querySelector(".ps-perch")) return;
    var p = document.createElement("div");
    p.className = "ps-perch";
    p.setAttribute("aria-hidden", "true");
    footer.parentNode.insertBefore(p, footer);
  }
  function pills() {
    var list = document.querySelectorAll(".post-item-type");
    for (var i = 0; i < list.length; i++) {
      var t = list[i].textContent.replace(/^\s*\(\s*|\s*\)\s*$/g, "");
      if (t) list[i].textContent = t;
      else list[i].hidden = true;
    }
  }
  function run() { perch(); pills(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
