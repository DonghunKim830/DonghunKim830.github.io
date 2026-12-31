(function () {
  var lang = document.documentElement.lang === "ko" ? "ko" : "en";
  var base = document.body.getAttribute("data-base") || "";
  var L = {
    en: { all: "All", read: "Open ↗", open: "Open all", close: "Close all", months: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] },
    ko: { all: "전체", read: "보기 ↗", open: "모두 펼치기", close: "모두 접기", months: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] }
  }[lang];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmtDate(iso) {
    var p = iso.split("-");
    if (lang === "ko") return p[0] + "." + p[1] + "." + p[2];
    return (+p[2]) + " " + L.months[+p[1] - 1] + " " + p[0];
  }

  /* ---- index (ledger) ---- */
  var tbody = document.getElementById("ledger-body");
  var filters = document.getElementById("filters");
  if (tbody && filters && window.OUTPUTS) {
    var rows = OUTPUTS.map(function (o, i) {
      var t = o[lang];
      var tr = document.createElement("tr");
      tr.setAttribute("data-c", o.c);
      tr.innerHTML =
        '<td class="n">' + String(i + 1).padStart(2, "0") + "</td>" +
        '<td class="t">' + esc(t[0]) + "</td>" +
        '<td class="k">' + esc(CATS[o.c][lang]) + "</td>" +
        '<td class="r">' + esc(t[1]) + "</td>" +
        '<td class="l">' + (o.link ? '<a href="' + o.link + '" target="_blank" rel="noopener">' + L.read + "</a>" : "") + "</td>";
      tbody.appendChild(tr);
      return tr;
    });
    var keys = ["all"].concat(Object.keys(CATS));
    keys.forEach(function (k) {
      var count = k === "all" ? OUTPUTS.length : OUTPUTS.filter(function (o) { return o.c === k; }).length;
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", k === "all" ? "true" : "false");
      b.innerHTML = esc(k === "all" ? L.all : CATS[k][lang]) + "<sup>" + count + "</sup>";
      b.addEventListener("click", function () {
        filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        rows.forEach(function (r) { r.hidden = !(k === "all" || r.getAttribute("data-c") === k); });
      });
      filters.appendChild(b);
    });
  }

  /* ---- folded index: one group per category ---- */
  var folds = document.getElementById("folds");
  if (folds && window.OUTPUTS) {
    var num = 0;
    folds.innerHTML = Object.keys(CATS).map(function (k) {
      var list = OUTPUTS.filter(function (o) { return o.c === k; });
      return '<details class="fold"><summary>' + esc(CATS[k][lang]) + ' <span class="cnt">' + list.length + '</span></summary><ol class="out">' +
        list.map(function (o) {
          num += 1;
          return '<li><span class="n">' + String(num).padStart(2, "0") + '</span><span class="t">' + esc(o[lang][0]) + '</span><span class="r">' + esc(o[lang][1]) + "</span>" +
            (o.link ? '<a href="' + o.link + '" target="_blank" rel="noopener">' + L.read + "</a>" : "") + "</li>";
        }).join("") + "</ol></details>";
    }).join("");
    var foldAll = document.getElementById("fold-all");
    var isOpen = false;
    foldAll.addEventListener("click", function () {
      isOpen = !isOpen;
      folds.querySelectorAll("details").forEach(function (x) { x.open = isOpen; });
      foldAll.textContent = isOpen ? L.close : L.open;
    });
  }

  /* ---- events timeline ---- */
  var ev = document.getElementById("events-list");
  if (ev && window.EVENTS) {
    EVENTS.forEach(function (e, i) {
      var t = e[lang];
      var p = e.date.split("-");
      var d = lang === "ko"
        ? (+p[1]) + "." + (+p[2]) + (e.end ? "–" + e.end : "")
        : L.months[+p[1] - 1].toUpperCase() + " " + (+p[2]) + (e.end ? "–" + e.end : "");
      var li = document.createElement("li");
      li.innerHTML = '<span class="ev-n">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<time datetime="' + e.date + '">' + d + "</time>" +
        '<b>' + esc(t[0]) + "</b><span class=\"ev-role\">" + esc(t[1]) + "</span>";
      ev.appendChild(li);
    });
  }

  /* ---- field notes strip ---- */
  var strip = document.getElementById("strip");
  if (strip && window.NOTES) {
    NOTES.forEach(function (n) {
      var t = n[lang];
      var f = document.createElement("figure");
      if (n.wide) f.className = "wide";
      f.innerHTML =
        '<img src="' + base + "assets/img/" + n.img + '" alt="' + esc(t[0]) + '" loading="lazy" draggable="false">' +
        '<time datetime="' + n.date + '">' + fmtDate(n.date) + "</time>" +
        "<h4>" + esc(t[0]) + "</h4><p>" + esc(t[1]) + "</p>";
      strip.appendChild(f);
    });
    var step = function () { var f = strip.querySelector("figure"); return f ? f.getBoundingClientRect().width + 22 : 300; };
    document.getElementById("strip-prev").addEventListener("click", function () { strip.scrollBy({ left: -step() * 2, behavior: "smooth" }); });
    document.getElementById("strip-next").addEventListener("click", function () { strip.scrollBy({ left: step() * 2, behavior: "smooth" }); });
    // drag to scroll with a mouse
    var down = false, sx = 0, sl = 0, moved = false;
    strip.addEventListener("mousedown", function (e) { down = true; moved = false; sx = e.pageX; sl = strip.scrollLeft; });
    window.addEventListener("mouseup", function () { if (down) { down = false; strip.classList.remove("dragging"); } });
    strip.addEventListener("mousemove", function (e) {
      if (!down) return;
      var dx = e.pageX - sx;
      if (Math.abs(dx) > 4) { moved = true; strip.classList.add("dragging"); }
      strip.scrollLeft = sl - dx;
    });
  }

  /* ---- header: border on scroll, active link, mobile menu ---- */
  var top = document.querySelector(".top");
  var totop = document.querySelector(".totop");
  if (totop) totop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  var onScroll = function () {
    top.classList.toggle("is-stuck", window.scrollY > 8);
    if (totop) totop.classList.toggle("show", window.scrollY > 900);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var nav = document.querySelector(".nav");
  var btn = document.querySelector(".menu-btn");
  if (btn) btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a[href^='#']").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("open"); if (btn) btn.setAttribute("aria-expanded", "false"); });
  });

  if ("IntersectionObserver" in window) {
    var links = {};
    nav.querySelectorAll("a[href^='#']").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("is-on"); });
          links[en.target.id].classList.add("is-on");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }
})();
