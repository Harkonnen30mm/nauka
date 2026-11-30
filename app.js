/* nauka.harkonnen — prosty silnik quizów i fiszek (bez serwera, bez bazy danych) */
(function () {
  "use strict";
  var DATA = window.NAUKA_DATA || {};
  var SUBJECTS = window.NAUKA_PRZEDMIOTY || [];
  var app = document.getElementById("app");
  var TF = ["PRAWDA", "FAŁSZ"];

  // --- pamięć błędnych odpowiedzi (tylko w tej przeglądarce) ---
  function loadWrong(sid) {
    try { return JSON.parse(localStorage.getItem("nauka-bledy-" + sid) || "{}"); } catch (e) { return {}; }
  }
  function saveWrong(sid, obj) {
    try { localStorage.setItem("nauka-bledy-" + sid, JSON.stringify(obj)); } catch (e) {}
  }

  // --- narzędzia ---
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function h(html) { app.innerHTML = html; window.scrollTo(0, 0); }

  // pytanie w danych: [wykład, treść, [odpowiedzi], indeks poprawnej, wyjaśnienie]
  function prepare(subj) {
    return subj.pytania.map(function (q, i) {
      return { id: i, w: q[0], q: q[1], a: q[2], c: q[3], e: q[4] || "" };
    });
  }
  function shuffledOptions(q) {
    var isTF = q.a.length === 2 && q.a[0] === TF[0] && q.a[1] === TF[1];
    var idx = q.a.map(function (_, i) { return i; });
    return isTF ? idx : shuffle(idx);
  }

  // --- widok: lista przedmiotów ---
  function viewHome() {
    location.hash = "";
    var cards = SUBJECTS.map(function (s) {
      var d = DATA[s.id];
      var n = d ? d.pytania.length : 0;
      return '<div class="card subject" data-id="' + s.id + '"><h3>' + esc(s.nazwa) + '</h3><div class="meta">' +
        n + ' pytań · ' + (d ? d.wyklady.length : 0) + ' tematów</div></div>';
    }).join("");
    h('<h1>Nauka</h1><p class="sub">Wybierz przedmiot.</p><div class="grid">' + cards + "</div>");
    app.querySelectorAll(".subject").forEach(function (el) {
      el.onclick = function () { viewSubject(el.getAttribute("data-id")); };
    });
  }

  // --- widok: przedmiot (wybór działów i trybu) ---
  function viewSubject(sid) {
    var subj = DATA[sid]; if (!subj) return viewHome();
    location.hash = sid;
    var all = prepare(subj);
    var wrong = loadWrong(sid);
    var nWrong = Object.keys(wrong).length;
    var lec = subj.wyklady.map(function (w, i) {
      var cnt = all.filter(function (q) { return q.w === i + 1; }).length;
      return '<label><input type="checkbox" value="' + (i + 1) + '" checked> <span>' + esc(w) + ' <span class="tag">' + cnt + "</span></span></label>";
    }).join("");
    h('<h1>' + esc(subj.nazwa) + '</h1><p class="sub">' + all.length + ' pytań. Zaznacz, z czego chcesz się uczyć.</p>' +
      '<div class="card"><div class="row"><button id="all">Zaznacz wszystko</button><button id="none">Odznacz</button></div>' +
      '<div class="lectures">' + lec + '</div>' +
      '<div class="row">Liczba pytań: <select id="count"><option>10</option><option selected>20</option><option>30</option><option>50</option><option value="9999">wszystkie</option></select></div>' +
      '<div class="modes">' +
      '<button class="mode" data-m="quiz"><b>Quiz</b><span>wynik i wyjaśnienie po każdym pytaniu</span></button>' +
      '<button class="mode" data-m="exam"><b>Egzamin</b><span>bez podpowiedzi, wynik na końcu</span></button>' +
      '<button class="mode" data-m="flash"><b>Fiszki</b><span>pytanie, potem odkrywasz odpowiedź</span></button>' +
      '<button class="mode" data-m="wrong"' + (nWrong ? "" : " disabled") + '><b>Powtórz błędy</b><span>' + nWrong + ' pytań, w których się pomyliłeś</span></button>' +
      "</div></div>" +
      '<button id="back">← Przedmioty</button>');
    var boxes = app.querySelectorAll(".lectures input");
    document.getElementById("all").onclick = function () { boxes.forEach(function (b) { b.checked = true; }); };
    document.getElementById("none").onclick = function () { boxes.forEach(function (b) { b.checked = false; }); };
    document.getElementById("back").onclick = viewHome;
    app.querySelectorAll(".mode").forEach(function (btn) {
      btn.onclick = function () {
        var m = btn.getAttribute("data-m");
        var count = +document.getElementById("count").value;
        var pool;
        if (m === "wrong") {
          pool = all.filter(function (q) { return wrong[q.id]; });
        } else {
          var sel = [];
          boxes.forEach(function (b) { if (b.checked) sel.push(+b.value); });
          pool = all.filter(function (q) { return sel.indexOf(q.w) !== -1; });
        }
        if (!pool.length) { alert("Zaznacz przynajmniej jeden dział."); return; }
        pool = shuffle(pool).slice(0, count);
        if (m === "flash") runFlash(sid, pool); else runQuiz(sid, pool, m === "exam");
      };
    });
  }

  // --- quiz / egzamin ---
  function runQuiz(sid, pool, exam) {
    var subj = DATA[sid], i = 0, answers = [];
    var wrong = loadWrong(sid);
    function show() {
      var q = pool[i], order = shuffledOptions(q);
      var opts = order.map(function (oi) { return '<button class="opt" data-i="' + oi + '">' + esc(q.a[oi]) + "</button>"; }).join("");
      h('<div class="qmeta"><span>' + esc(subj.wyklady[q.w - 1]) + "</span><span>" + (i + 1) + " / " + pool.length + "</span></div>" +
        '<div class="progress"><div style="width:' + (100 * i / pool.length) + '%"></div></div>' +
        '<div class="card"><div class="question">' + esc(q.q) + '</div><div class="opts">' + opts + '</div><div id="fb"></div></div>' +
        '<div class="row"><button id="quit">Zakończ</button></div>');
      document.getElementById("quit").onclick = finish;
      var buttons = app.querySelectorAll(".opt");
      buttons.forEach(function (b) {
        b.onclick = function () {
          var pick = +b.getAttribute("data-i"), ok = pick === q.c;
          answers.push({ q: q, pick: pick, ok: ok });
          if (ok) delete wrong[q.id]; else wrong[q.id] = 1;
          saveWrong(sid, wrong);
          if (exam) { next(); return; }
          buttons.forEach(function (x) {
            x.disabled = true;
            var xi = +x.getAttribute("data-i");
            if (xi === q.c) x.classList.add("correct"); else if (xi === pick) x.classList.add("wrong");
          });
          document.getElementById("fb").innerHTML = '<div class="expl"><b class="' + (ok ? "ok" : "bad") + '">' + (ok ? "Dobrze!" : "Źle.") + "</b> " + esc(q.e) +
            '</div><div class="row" style="margin-top:12px"><button class="primary" id="next">' + (i + 1 < pool.length ? "Dalej →" : "Wynik") + "</button></div>";
          document.getElementById("next").onclick = next;
          document.getElementById("next").focus();
        };
      });
    }
    function next() { i++; if (i < pool.length) show(); else finish(); }
    function finish() {
      var good = answers.filter(function (a) { return a.ok; }).length;
      var pct = answers.length ? Math.round(100 * good / answers.length) : 0;
      var bad = answers.filter(function (a) { return !a.ok; });
      var review = bad.map(function (a) {
        return '<div class="item"><b>' + esc(a.q.q) + '</b><div class="yours">Twoja: ' + esc(a.q.a[a.pick]) + '</div><div class="right">Poprawna: ' +
          esc(a.q.a[a.q.c]) + '</div><div class="dim">' + esc(a.q.e) + "</div></div>";
      }).join("");
      h('<h1>Wynik</h1><div class="card"><div class="score">' + pct + "%</div><div>" + good + " / " + answers.length + " poprawnych</div></div>" +
        (bad.length ? '<h2>Do poprawy</h2><div class="card review">' + review + "</div>" : '<p class="sub">Bez błędów. 🦆</p>') +
        '<div class="row"><button class="primary" id="again">Jeszcze raz</button><button id="back">← ' + esc(subj.nazwa) + "</button></div>");
      document.getElementById("again").onclick = function () { runQuiz(sid, shuffle(pool), exam); };
      document.getElementById("back").onclick = function () { viewSubject(sid); };
    }
    show();
  }

  // --- fiszki ---
  function runFlash(sid, pool) {
    var subj = DATA[sid], i = 0, back = false;
    function show() {
      var q = pool[i];
      var face = back
        ? '<div><span class="ans">' + esc(q.a[q.c]) + '</span><span class="ex">' + esc(q.e) + "</span></div>"
        : esc(q.q);
      h('<div class="qmeta"><span>' + esc(subj.wyklady[q.w - 1]) + "</span><span>" + (i + 1) + " / " + pool.length + "</span></div>" +
        '<div class="progress"><div style="width:' + (100 * (i + 1) / pool.length) + '%"></div></div>' +
        '<div class="card flash' + (back ? " back" : "") + '" id="fc">' + face + '</div><div class="hint">kliknij kartę, żeby ją odwrócić</div>' +
        '<div class="row" style="justify-content:space-between;margin-top:14px"><button id="prev"' + (i ? "" : " disabled") + '>← Poprzednia</button>' +
        '<button id="end">Koniec</button><button class="primary" id="nxt">' + (i + 1 < pool.length ? "Następna →" : "Koniec") + "</button></div>");
      document.getElementById("fc").onclick = function () { back = !back; show(); };
      document.getElementById("prev").onclick = function () { i--; back = false; show(); };
      document.getElementById("nxt").onclick = function () { if (i + 1 < pool.length) { i++; back = false; show(); } else viewSubject(sid); };
      document.getElementById("end").onclick = function () { viewSubject(sid); };
    }
    show();
  }

  document.getElementById("home-link").onclick = function (e) { e.preventDefault(); viewHome(); };
  var start = location.hash.replace("#", "");
  if (start && DATA[start]) viewSubject(start); else viewHome();
})();
