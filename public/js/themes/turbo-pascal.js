(function () {
  function fileName() {
    var parts = location.pathname.split("/").filter(Boolean);
    var slug = parts.length ? parts[parts.length - 1] : "index";
    slug = slug.replace(/\.html?$/i, "").replace(/[^a-z0-9]+/gi, "");
    if (!slug) slug = "index";
    return slug.slice(0, 8).toUpperCase() + ".PAS";
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function windowChrome() {
    var main = document.getElementById("main-content");
    if (!main || main.querySelector(".tp-wintitle")) return;

    var bar = el("div", "tp-wintitle");
    bar.setAttribute("aria-hidden", "true");
    var close = el("span", "tp-close");
    close.append("[", el("b", null, "■"), "]");
    bar.append(close, el("span", "tp-title", fileName()), el("span", "tp-winnum", "1"));
    main.insertBefore(bar, main.firstChild);

    var cursor = el("div", "tp-wincursor", " 1:1 ");
    cursor.setAttribute("aria-hidden", "true");
    main.appendChild(cursor);

    var resize = el("div", "tp-resize", "\u2500\u2518");
    resize.setAttribute("aria-hidden", "true");
    main.appendChild(resize);

    var sb = el("div", "tp-vscroll");
    sb.setAttribute("aria-hidden", "true");
    var up = el("span", "tp-vs-arrow", "\u25B2");
    var track = el("span", "tp-vs-track");
    var thumb = el("span", "tp-vs-thumb", "\u25A0");
    var down = el("span", "tp-vs-arrow", "\u25BC");
    track.appendChild(thumb);
    sb.append(up, track, down);
    document.body.appendChild(sb);
    up.addEventListener("click", function () { window.scrollBy({ top: -160, behavior: "smooth" }); });
    down.addEventListener("click", function () { window.scrollBy({ top: 160, behavior: "smooth" }); });
    track.addEventListener("click", function (e) {
      if (e.target === thumb) return;
      var r = track.getBoundingClientRect();
      var p = (e.clientY - r.top) / r.height;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: p * max, behavior: "smooth" });
    });

    var header = document.querySelector(".site-header");
    var ticking = false;
    function update() {
      ticking = false;
      var line = Math.max(1, Math.round(window.scrollY / 24) + 1);
      cursor.textContent = " " + line + ":1 ";

      var rect = main.getBoundingClientRect();
      var vh = window.innerHeight;
      var status = document.querySelector(".tp-statusbar");
      var topLimit = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
      var bottomLimit = vh - (status ? status.offsetHeight : 0);
      var top = Math.max(rect.top + 16, topLimit + 4);
      var bottom = Math.min(rect.bottom - 16, bottomLimit - 4);
      if (bottom - top < 64) {
        sb.style.display = "none";
        return;
      }
      var w = sb.offsetWidth || 16;
      sb.style.display = "";
      sb.style.top = top + "px";
      sb.style.height = (bottom - top) + "px";
      sb.style.left = Math.round(rect.right - w - 1) + "px";
      var max = document.documentElement.scrollHeight - vh;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      var th = thumb.offsetHeight || 16;
      thumb.style.top = Math.round(p * Math.max(0, track.clientHeight - th)) + "px";
    }
    function schedule() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    if (window.ResizeObserver) new ResizeObserver(schedule).observe(main);
    schedule();
  }

  function hotkeys() {
    var btns = document.querySelectorAll(".archive-filter");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.classList.contains("tp-hk-done")) continue;
      if (b.children.length) continue;
      var t = b.textContent;
      var m = /(^|\s)([A-Za-z\u00C0-\u017F])/.exec(t);
      if (!m) continue;
      var idx = m.index + m[1].length;
      var lead = t.slice(0, idx);
      b.textContent = "";
      b.append(lead.replace(/^\s+/, ""), el("span", "tp-hk", t.charAt(idx)), t.slice(idx + 1).replace(/\s+$/, ""));
      b.classList.add("tp-hk-done");
    }
  }

  var EXT = {
    javascript: "SCRIPT.JS", js: "SCRIPT.JS", jsx: "SCRIPT.JSX", typescript: "SCRIPT.TS", ts: "SCRIPT.TS",
    yaml: "CONFIG.YML", yml: "CONFIG.YML", toml: "CONFIG.TOM", ini: "CONFIG.INI",
    bash: "SHELL.SH", sh: "SHELL.SH", shell: "SHELL.SH", zsh: "SHELL.SH", powershell: "SHELL.PS1", ps1: "SHELL.PS1",
    batch: "RUN.BAT", bat: "RUN.BAT", cmd: "RUN.BAT",
    json: "DATA.JSN", xml: "DATA.XML", csv: "DATA.CSV",
    css: "STYLE.CSS", scss: "STYLE.SCS", html: "INDEX.HTM", markup: "INDEX.HTM", nunjucks: "LAYOUT.NJK", njk: "LAYOUT.NJK",
    liquid: "LAYOUT.LIQ", markdown: "README.MD", md: "README.MD",
    python: "SCRIPT.PY", py: "SCRIPT.PY", ruby: "SCRIPT.RB", lua: "SCRIPT.LUA", php: "INDEX.PHP",
    gdscript: "SCRIPT.GD", csharp: "PROGRAM.CS", cs: "PROGRAM.CS", cpp: "MAIN.CPP", c: "MAIN.C", h: "MAIN.H",
    java: "MAIN.JAV", go: "MAIN.GO", rust: "MAIN.RS", elixir: "MAIN.EX", sql: "QUERY.SQL",
    pascal: "PROGRAM.PAS", delphi: "PROGRAM.PAS", diff: "CHANGES.DIF", git: "GIT.CFG", gitignore: "GIT.IGN",
    plaintext: "NONAME00.TXT", text: "NONAME00.TXT", txt: "NONAME00.TXT", none: "NONAME00.PAS"
  };

  function codeWindows() {
    var langs = document.querySelectorAll(".code-block-language:not(.tp-named)");
    for (var i = 0; i < langs.length; i++) {
      var l = langs[i];
      var key = (l.textContent || "").trim().toLowerCase();
      var name = EXT[key] || (key ? "CODE." + key.replace(/[^a-z0-9]/g, "").slice(0, 3).toUpperCase() : "NONAME00.PAS");
      l.setAttribute("data-lang", key);
      l.textContent = name;
      l.classList.add("tp-named");
    }

    var n = 0;
    var pres = document.querySelectorAll(".post-content pre, .page-content pre");
    for (var j = 0; j < pres.length; j++) {
      var pre = pres[j];
      if (pre.closest(".code-block-wrapper, .tp-codewin")) continue;
      var code = pre.querySelector("code");
      var cls = (pre.className || "") + " " + (code ? code.className : "");
      if (/language-/.test(cls)) continue;
      var win = el("div", "tp-codewin");
      var head = el("div", "tp-codewin-title");
      head.setAttribute("aria-hidden", "true");
      var nm = "NONAME" + (n < 10 ? "0" : "") + n + ".PAS";
      n++;
      head.append(el("span", "tp-codewin-close", "[\u25A0]"), el("span", "tp-codewin-name", nm));
      pre.parentNode.insertBefore(win, pre);
      win.append(head, pre);
    }
  }

  function statusBar() {
    if (document.querySelector(".tp-statusbar")) return;
    var bar = el("nav", "tp-statusbar");
    bar.setAttribute("aria-label", "Shortcuts");

    var keys = [
      ["F1", "Help", "/about/", ""],
      ["F2", "Contact", "/contact/", "tp-key-extra"],
      ["F3", "Open", "/archive/", ""],
      ["F5", "Projects", "/projects/", "tp-key-extra"],
      ["F10", "Menu", "#", ""]
    ];
    keys.forEach(function (k) {
      var a = el("a", k[3] || null);
      a.href = k[2];
      a.append(el("kbd", null, k[0]), " " + k[1]);
      if (k[0] === "F10") {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          var first = document.querySelector(".site-logo");
          if (first) first.focus({ preventScroll: true });
        });
      }
      bar.appendChild(a);
    });

    var hint = el("span", "tp-hint");
    hint.setAttribute("aria-hidden", "true");
    var defaultHint = (document.title || "").split(" - ")[0];
    hint.textContent = defaultHint;
    bar.appendChild(hint);
    document.body.appendChild(bar);

    function show(target) {
      var a = target && target.closest ? target.closest("a[href]") : null;
      if (!a || bar.contains(a)) {
        hint.textContent = defaultHint;
        return;
      }
      var label = a.getAttribute("data-tip") || a.getAttribute("aria-label") || "";
      var href = a.getAttribute("href") || "";
      hint.textContent = (label ? label + "  " : "") + href;
    }
    document.addEventListener("mouseover", function (e) { show(e.target); });
    document.addEventListener("focusin", function (e) { show(e.target); });
  }

  function emptyTypeLabels() {
    var list = document.querySelectorAll(".post-item-type");
    for (var i = 0; i < list.length; i++) {
      if (/^\s*\(\s*\)\s*$/.test(list[i].textContent)) list[i].hidden = true;
    }
  }

  function run() {
    windowChrome();
    emptyTypeLabels();
    statusBar();
    hotkeys();
    codeWindows();
  }

  window.addEventListener("load", function () {
    hotkeys();
    codeWindows();
  });

  if (window.MutationObserver) {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () {
        pending = false;
        if (document.querySelector(".code-block-language:not(.tp-named)")) codeWindows();
      }, 30);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
