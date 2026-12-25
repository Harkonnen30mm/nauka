/* nauka.harkonnen — zakładka Matematyka: ściągi i zadania rozwiązane krok po kroku.
   Treść leży w data/matematyka/z1.js … z7.js i wczytuje się dopiero po wejściu w temat. */
(function () {
  "use strict";
  var TEMATY = window.NAUKA_MATEMATYKA_SPIS || [];
  var SID = "matematyka", app = null, route = null, current = null;
  var MACROS = { "\\tg": "\\operatorname{tg}", "\\ctg": "\\operatorname{ctg}", "\\arctg": "\\operatorname{arctg}" };

  function script(src) {
    return new Promise(function (ok, err) {
      var s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = function () { s.remove(); err(new Error(src)); };
      document.head.appendChild(s);
    });
  }
  var katexReady = null;
  function loadKatex() {
    if (!katexReady) {
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = "vendor/katex/katex.min.css";
      document.head.appendChild(l);
      katexReady = script("vendor/katex/katex.min.js").catch(function (e) { katexReady = null; throw e; });
    }
    return katexReady;
  }
  function loadTopic(nr) {
    var d = window.NAUKA_MATEMATYKA_DANE || {};
    return d[nr] ? Promise.resolve() : script("data/matematyka/z" + nr + ".js");
  }

  // $…$ = wzór w tekście, $$…$$ = wzór w osobnej linii
  function tex(s, block) {
    return window.katex.renderToString(block ? s : "\\displaystyle " + s, { displayMode: block, throwOnError: false, strict: "ignore", macros: Object.assign({}, MACROS) });
  }
  function eq(s) { return '<div class="eq" data-tex="' + s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;") + '">' + tex(s, true) + "</div>"; }

  // Za długie równanie łamiemy na linie przed znakami =, ≈, ≡, ⇒ i po przecinkach między osobnymi wzorami.
  function breakTex(s) {
    if (s.indexOf("\\begin") !== -1) return null;
    var out = [""], depth = 0, re = /\\left(?![a-zA-Z])|\\right(?![a-zA-Z])|\\q?quad\s*\\Rightarrow\s*\\q?quad|,\\q?quad|\\approx|\\equiv|\\[a-zA-Z]+|\\.|[\s\S]/g, m;
    while ((m = re.exec(s))) {
      var t = m[0];
      if (t === "{" || t === "\\left") depth++;
      if (t === "}" || t === "\\right") depth--;
      if (depth === 0 && t[0] === "," && t.length > 1) { out[out.length - 1] += ","; out.push(""); continue; }
      if (depth === 0 && (t === "=" || t === "\\approx" || t === "\\equiv") && out[out.length - 1].trim()) out.push("\\quad " + t);
      else if (depth === 0 && t.indexOf("Rightarrow") !== -1) out.push("\\Rightarrow\\ ");
      else out[out.length - 1] += t;
    }
    return out.length > 1 ? out : null;
  }
  function fit(root) {
    root.querySelectorAll(".eq").forEach(function (el) {
      if (!el.clientWidth || el.scrollWidth <= el.clientWidth + 2) return;
      var parts = breakTex(el.getAttribute("data-tex")), max = el.clientWidth;
      if (!parts) return;
      function draw(lines) { el.innerHTML = tex("\\begin{aligned}" + lines.map(function (l) { return "&" + l; }).join("\\\\[4pt]") + "\\end{aligned}", true); }
      // sklejamy z powrotem kawałki jednego równania, dopóki linia się mieści; osobne wzory zostają w osobnych liniach
      var lines = [parts[0]];
      for (var i = 1; i < parts.length; i++) {
        if (!/^\\quad (=|\\approx|\\equiv)/.test(parts[i])) { lines.push(parts[i]); continue; }
        var joined = lines[lines.length - 1] + " " + parts[i].replace(/^\\quad /, "");
        el.innerHTML = tex(joined, true);
        if (el.scrollWidth <= max + 2) lines[lines.length - 1] = joined; else lines.push(parts[i]);
      }
      draw(lines);
      if (el.scrollWidth > max + 2) el.style.fontSize = Math.max(0.72, max / el.scrollWidth) + "em";
    });
  }
  function md(html) {
    return String(html).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, function (_, b, i) {
      return b !== undefined ? eq(b) : tex(i, false);
    });
  }
  function show(html) { app.innerHTML = html; window.scrollTo(0, 0); }
  function go(h) { if (location.hash === "#" + h) render(h); else location.hash = h; }

  function viewList() {
    show('<h1>Matematyka</h1><p class="sub">Wybierz temat. W każdym jest ściąga i wszystkie zadania z zestawu, rozwiązane krok po kroku.</p><div class="grid">' +
      TEMATY.map(function (t) {
        return '<a class="card subject mtopic" href="#' + SID + "/" + t.nr + '"><div class="tag">Temat ' + t.nr + "</div><h3>" + t.tytul + '</h3><div class="meta">' + md(t.opis) + '</div><div class="meta cnt">' + t.ile + " przykładów</div></a>";
      }).join("") + '</div><button id="back">← Przedmioty</button>');
    document.getElementById("back").onclick = function () { location.hash = ""; };
  }

  function stepsHtml(p) {
    return '<ol class="steps">' + p.kroki.map(function (k) { return "<li><h4>" + md(k.t) + "</h4>" + md(k.h) + "</li>"; }).join("") + "</ol>" +
      '<div class="wynik"><b>Wynik</b>' + eq(p.wynik) + "</div>";
  }

  function viewTopic(nr, tab) {
    var d = window.NAUKA_MATEMATYKA_DANE[nr], base = SID + "/" + nr;
    var body;
    if (tab === "zadania") {
      body = '<nav class="jump">' + d.zadania.map(function (z) { return '<button data-z="' + z.nr + '">Zad. ' + z.nr + "</button>"; }).join("") + "</nav>" +
        d.zadania.map(function (z, zi) {
          return '<section id="zad' + z.nr + '"><h2>Zadanie ' + z.nr + '</h2><div class="tresc">' + md(z.tresc) + "</div>" + (z.wstep ? '<div class="wstep">' + md(z.wstep) + "</div>" : "") +
            z.podpunkty.map(function (p, pi) {
              return '<details class="card zad" data-p="' + zi + "," + pi + '"><summary><span class="lit">' + (p.id ? p.id + ")" : "▸") + '</span><span class="co">' + md(p.tresc) + '</span></summary><div class="rozw"></div></details>';
            }).join("") + "</section>";
        }).join("");
    } else {
      body = d.sciaga.map(function (s) { return '<section class="card sciaga"><h2>' + md(s.t) + "</h2>" + md(s.h) + "</section>"; }).join("");
    }
    var prev = TEMATY.filter(function (t) { return t.nr === nr - 1; })[0], next = TEMATY.filter(function (t) { return t.nr === nr + 1; })[0];
    show('<div class="qmeta"><a href="#' + SID + '">← Matematyka</a><span>Temat ' + nr + " z " + TEMATY.length + "</span></div><h1>" + d.tytul + '</h1><p class="sub">' + md(d.opis) + "</p>" +
      '<div class="tabs"><a href="#' + base + '"' + (tab ? "" : ' class="on"') + '>Ściąga</a><a href="#' + base + '/zadania"' + (tab ? ' class="on"' : "") + ">Zadania (" + TEMATY[nr - 1].ile + ")</a></div>" + body +
      '<div class="row" style="justify-content:space-between;margin-top:20px">' +
      (prev ? '<a class="btn" href="#' + SID + "/" + prev.nr + '">← ' + prev.tytul + "</a>" : "<span></span>") +
      (tab ? "" : '<a class="btn" href="#' + base + '/zadania">Przejdź do zadań</a>') +
      (next ? '<a class="btn" href="#' + SID + "/" + next.nr + '">' + next.tytul + " →</a>" : "<span></span>") + "</div>");
    app.querySelectorAll("details.zad").forEach(function (el) {
      el.addEventListener("toggle", function () {
        var box = el.querySelector(".rozw");
        if (!el.open || box.firstChild) return;
        var ix = el.getAttribute("data-p").split(","), p = d.zadania[ix[0]].podpunkty[ix[1]];
        box.innerHTML = (p.uwaga ? '<div class="uwaga"><b>Uwaga.</b> ' + md(p.uwaga) + "</div>" : "") + stepsHtml(p);
        fit(box);
      });
    });
    fit(app);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(app); });
    app.querySelectorAll(".jump button").forEach(function (b) {
      b.onclick = function () { document.getElementById("zad" + b.getAttribute("data-z")).scrollIntoView({ behavior: "smooth" }); };
    });
  }

  function render(h) {
    current = h;
    document.body.classList.add("mat");
    var part = h.split("/"), nr = +part[1], tab = part[2] === "zadania" ? "zadania" : "";
    var known = TEMATY.some(function (t) { return t.nr === nr; });
    show('<p class="sub">Wczytuję…</p>');
    loadKatex().then(function () { return known ? loadTopic(nr) : null; }).then(function () {
      if (current !== h) return;
      if (known) viewTopic(nr, tab); else viewList();
    }).catch(function () {
      if (current !== h) return;
      show('<p class="sub">Nie udało się wczytać tematu. Sprawdź internet i spróbuj jeszcze raz.</p><button class="primary" id="retry">Spróbuj ponownie</button>');
      document.getElementById("retry").onclick = function () { render(h); };
    });
  }
  function isMath(h) { return h === SID || h.indexOf(SID + "/") === 0; }

  window.NAUKA_MATEMATYKA = {
    meta: function () {
      return TEMATY.length + " tematów · " + TEMATY.reduce(function (s, t) { return s + t.ile; }, 0) + " rozwiązanych przykładów";
    },
    isMath: isMath,
    open: go,
    init: function (el, onRoute) {
      app = el; route = onRoute;
      window.addEventListener("hashchange", function () {
        var h = location.hash.replace("#", "");
        if (isMath(h)) render(h);
        else if (current !== null) { current = null; document.body.classList.remove("mat"); route(h); }
      });
    }
  };
})();
