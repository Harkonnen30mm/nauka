/* nauka.harkonnen — prosty silnik quizów i fiszek (bez serwera, bez bazy danych) */
(function () {
  "use strict";
  var DATA = window.NAUKA_DATA || {};
  var LOCKED = window.NAUKA_LOCKED || {};
  var SUBJECTS = window.NAUKA_PRZEDMIOTY || [];
  var app = document.getElementById("app");
  var MAT = window.NAUKA_MATEMATYKA; // zakładka Matematyka (matematyka.js)

  // --- teksty interfejsu (pl / sk) ---
  var TXT = {
    pl: {
      pick: "Wybierz przedmiot.", q: "pytań", topics: "tematów", choose: "Zaznacz, z czego chcesz się uczyć.",
      all: "Zaznacz wszystko", none: "Odznacz", count: "Liczba pytań:", allQ: "wszystkie",
      quiz: "Quiz", quizD: "wynik i wyjaśnienie po każdym pytaniu", exam: "Egzamin", examD: "bez podpowiedzi, wynik na końcu",
      flash: "Fiszki", flashD: "pytanie, potem odkrywasz odpowiedź", wrong: "Powtórz błędy", wrongD: "pytań, w których się pomyliłeś",
      back: "Przedmioty", noSel: "Zaznacz przynajmniej jeden dział.", end: "Zakończ", next: "Dalej →", result: "Wynik",
      good: "Dobrze!", bad: "Źle.", correct: "poprawnych", fix: "Do poprawy", yours: "Twoja: ", right: "Poprawna: ",
      noErr: "Bez błędów. 🦆", again: "Jeszcze raz", flip: "kliknij kartę, żeby ją odwrócić", prev: "← Poprzednia",
      nextC: "Następna →", fin: "Koniec", locked: "chronione hasłem",
      pwTitle: "Ten przedmiot jest chroniony hasłem.", pw: "Hasło", open: "Otwórz", pwBad: "Złe hasło.", open1: "Pytania otwarte", open1D: "odpowiadasz sam, potem porównujesz", show: "Pokaż odpowiedź", yourA: "Twoja odpowiedź (opcjonalnie)…", knew: "Umiałem ✓", didnt: "Nie umiałem ✗", model: "Wzorcowa odpowiedź", known: "umiałem", noCrypto: "Ta przeglądarka nie obsługuje odszyfrowania (otwórz stronę przez https)."
    },
    sk: {
      pick: "Vyber predmet.", q: "otázok", topics: "tém", choose: "Označ, z čoho sa chceš učiť.",
      all: "Označiť všetko", none: "Zrušiť", count: "Počet otázok:", allQ: "všetky",
      quiz: "Kvíz", quizD: "výsledok a vysvetlenie po každej otázke", exam: "Skúška", examD: "bez nápovedy, výsledok na konci",
      flash: "Kartičky", flashD: "otázka, potom odkryješ odpoveď", wrong: "Zopakovať chyby", wrongD: "otázok, v ktorých si sa pomýlila",
      back: "Predmety", noSel: "Označ aspoň jednu tému.", end: "Ukončiť", next: "Ďalej →", result: "Výsledok",
      good: "Správne!", bad: "Nesprávne.", correct: "správnych", fix: "Na opravu", yours: "Tvoja: ", right: "Správna: ",
      noErr: "Bez chýb. 🦆", again: "Ešte raz", flip: "klikni na kartu a otoč ju", prev: "← Predchádzajúca",
      nextC: "Ďalšia →", fin: "Koniec", locked: "chránené heslom",
      pwTitle: "Tento predmet je chránený heslom.", pw: "Heslo", open: "Otvoriť", pwBad: "Nesprávne heslo.", open1: "Otvorené otázky", open1D: "odpovieš sama, potom porovnáš", show: "Ukáž odpoveď", yourA: "Tvoja odpoveď (nepovinné)…", knew: "Vedela som ✓", didnt: "Nevedela som ✗", model: "Vzorová odpoveď", known: "vedela", noCrypto: "Prehliadač nepodporuje dešifrovanie (otvor stránku cez https)."
    }
  };
  function T(subj) { return TXT[(subj && subj.lang) || "pl"] || TXT.pl; }
  function metaOf(sid) { for (var i = 0; i < SUBJECTS.length; i++) if (SUBJECTS[i].id === sid) return SUBJECTS[i]; return {}; }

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
  function isTF(q) {
    return q.a.length === 2 && ((q.a[0] === "PRAWDA" && q.a[1] === "FAŁSZ") || (q.a[0] === "PRAVDA" && q.a[1] === "NEPRAVDA"));
  }
  function shuffledOptions(q) {
    var idx = q.a.map(function (_, i) { return i; });
    return isTF(q) ? idx : shuffle(idx);
  }

  // --- odszyfrowanie przedmiotów chronionych hasłem ---
  function b64(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
  function unlock(sid, password) {
    var L = LOCKED[sid], subtle = window.crypto && window.crypto.subtle;
    if (!subtle) return Promise.reject(new Error("nocrypto"));
    return subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"])
      .then(function (base) {
        return subtle.deriveKey({ name: "PBKDF2", salt: b64(L.salt), iterations: L.iter, hash: "SHA-256" }, base,
          { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      })
      .then(function (key) { return subtle.decrypt({ name: "AES-GCM", iv: b64(L.iv) }, key, b64(L.data)); })
      .then(function (buf) {
        DATA[sid] = JSON.parse(new TextDecoder().decode(buf));
        try { sessionStorage.setItem("nauka-pw-" + sid, password); } catch (e) {}
      });
  }
  function openSubject(sid) {
    if (metaOf(sid).typ === "matematyka") return MAT.open(sid);
    if (DATA[sid]) return viewSubject(sid);
    if (!LOCKED[sid]) return viewHome();
    var saved = null;
    try { saved = sessionStorage.getItem("nauka-pw-" + sid); } catch (e) {}
    if (saved) { unlock(sid, saved).then(function () { viewSubject(sid); }, function () { viewPassword(sid); }); return; }
    viewPassword(sid);
  }
  function viewPassword(sid) {
    var t = T(metaOf(sid));
    location.hash = sid;
    h('<h1>🔒 ' + esc(metaOf(sid).nazwa || sid) + '</h1><p class="sub">' + t.pwTitle + '</p>' +
      '<form class="card row" id="pwf"><input type="password" id="pw" placeholder="' + t.pw + '" autocomplete="current-password" ' +
      'style="font:inherit;flex:1;min-width:180px;background:var(--panel2);color:var(--text);border:1px solid var(--line);border-radius:10px;padding:10px 12px">' +
      '<button class="primary" type="submit">' + t.open + '</button></form><div id="pwerr" class="sub"></div>' +
      '<button id="back">← ' + t.back + '</button>');
    document.getElementById("pw").focus();
    document.getElementById("back").onclick = viewHome;
    document.getElementById("pwf").onsubmit = function (e) {
      e.preventDefault();
      var err = document.getElementById("pwerr");
      err.textContent = "…";
      unlock(sid, document.getElementById("pw").value).then(function () { viewSubject(sid); }, function (x) {
        err.textContent = x && x.message === "nocrypto" ? t.noCrypto : t.pwBad;
      });
    };
  }

  // --- widok: lista przedmiotów ---
  function viewHome() {
    location.hash = "";
    var cards = SUBJECTS.map(function (s) {
      var d = DATA[s.id], meta;
      if (s.typ === "matematyka") meta = MAT.meta();
      else if (d) meta = d.pytania.length + " " + T(d).q + " · " + d.wyklady.length + " " + T(d).topics;
      else if (LOCKED[s.id]) meta = "🔒 " + T(s).locked;
      else return "";
      return '<div class="card subject" data-id="' + s.id + '"><h3>' + esc(s.nazwa) + '</h3><div class="meta">' + meta + "</div></div>";
    }).join("");
    h('<h1>Nauka</h1><p class="sub">' + TXT.pl.pick + '</p><div class="grid">' + cards + "</div>");
    app.querySelectorAll(".subject").forEach(function (el) {
      el.onclick = function () { openSubject(el.getAttribute("data-id")); };
    });
  }

  // --- widok: przedmiot (wybór działów i trybu) ---
  function viewSubject(sid) {
    var subj = DATA[sid]; if (!subj) return viewHome();
    var t = T(subj);
    location.hash = sid;
    var all = prepare(subj);
    var wrong = loadWrong(sid);
    var nWrong = Object.keys(wrong).length;
    var lec = subj.wyklady.map(function (w, i) {
      var cnt = all.filter(function (q) { return q.w === i + 1; }).length;
      return '<label><input type="checkbox" value="' + (i + 1) + '" checked> <span>' + esc(w) + ' <span class="tag">' + cnt + "</span></span></label>";
    }).join("");
    h('<h1>' + esc(subj.nazwa) + '</h1><p class="sub">' + all.length + ' ' + t.q + '. ' + t.choose + '</p>' +
      '<div class="card"><div class="row"><button id="all">' + t.all + '</button><button id="none">' + t.none + '</button></div>' +
      '<div class="lectures">' + lec + '</div>' +
      '<div class="row">' + t.count + ' <select id="count"><option>10</option><option selected>20</option><option>30</option><option>50</option><option value="9999">' + t.allQ + '</option></select></div>' +
      '<div class="modes">' +
      '<button class="mode" data-m="quiz"><b>' + t.quiz + '</b><span>' + t.quizD + '</span></button>' +
      '<button class="mode" data-m="exam"><b>' + t.exam + '</b><span>' + t.examD + '</span></button>' +
      '<button class="mode" data-m="flash"><b>' + t.flash + '</b><span>' + t.flashD + '</span></button>' +
      (subj.otvorene ? '<button class="mode" data-m="open"><b>' + t.open1 + '</b><span>' + subj.otvorene.length + ' · ' + t.open1D + '</span></button>' : '') +
      '<button class="mode" data-m="wrong"' + (nWrong ? "" : " disabled") + '><b>' + t.wrong + '</b><span>' + nWrong + ' ' + t.wrongD + '</span></button>' +
      "</div></div>" +
      '<button id="back">← ' + t.back + '</button>');
    var boxes = app.querySelectorAll(".lectures input");
    document.getElementById("all").onclick = function () { boxes.forEach(function (b) { b.checked = true; }); };
    document.getElementById("none").onclick = function () { boxes.forEach(function (b) { b.checked = false; }); };
    document.getElementById("back").onclick = viewHome;
    app.querySelectorAll(".mode").forEach(function (btn) {
      btn.onclick = function () {
        var m = btn.getAttribute("data-m");
        var count = +document.getElementById("count").value;
        var pool;
        if (m === "open") {
          var selO = [];
          boxes.forEach(function (b) { if (b.checked) selO.push(+b.value); });
          var op = subj.otvorene.filter(function (o) { return selO.indexOf(o[0]) !== -1; });
          if (!op.length) { alert(t.noSel); return; }
          runOpen(sid, shuffle(op).slice(0, count)); return;
        }
        if (m === "wrong") {
          pool = all.filter(function (q) { return wrong[q.id]; });
        } else {
          var sel = [];
          boxes.forEach(function (b) { if (b.checked) sel.push(+b.value); });
          pool = all.filter(function (q) { return sel.indexOf(q.w) !== -1; });
        }
        if (!pool.length) { alert(t.noSel); return; }
        pool = shuffle(pool).slice(0, count);
        if (m === "flash") runFlash(sid, pool); else runQuiz(sid, pool, m === "exam");
      };
    });
  }

  // --- quiz / egzamin ---
  function runQuiz(sid, pool, exam) {
    var subj = DATA[sid], t = T(subj), i = 0, answers = [];
    var wrong = loadWrong(sid);
    function show() {
      var q = pool[i], order = shuffledOptions(q);
      var opts = order.map(function (oi) { return '<button class="opt" data-i="' + oi + '">' + esc(q.a[oi]) + "</button>"; }).join("");
      h('<div class="qmeta"><span>' + esc(subj.wyklady[q.w - 1]) + "</span><span>" + (i + 1) + " / " + pool.length + "</span></div>" +
        '<div class="progress"><div style="width:' + (100 * i / pool.length) + '%"></div></div>' +
        '<div class="card"><div class="question">' + esc(q.q) + '</div><div class="opts">' + opts + '</div><div id="fb"></div></div>' +
        '<div class="row"><button id="quit">' + t.end + '</button></div>');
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
          document.getElementById("fb").innerHTML = '<div class="expl"><b class="' + (ok ? "ok" : "bad") + '">' + (ok ? t.good : t.bad) + "</b> " + esc(q.e) +
            '</div><div class="row" style="margin-top:12px"><button class="primary" id="next">' + (i + 1 < pool.length ? t.next : t.result) + "</button></div>";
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
        return '<div class="item"><b>' + esc(a.q.q) + '</b><div class="yours">' + t.yours + esc(a.q.a[a.pick]) + '</div><div class="right">' + t.right +
          esc(a.q.a[a.q.c]) + '</div><div class="dim">' + esc(a.q.e) + "</div></div>";
      }).join("");
      h('<h1>' + t.result + '</h1><div class="card"><div class="score">' + pct + "%</div><div>" + good + " / " + answers.length + " " + t.correct + "</div></div>" +
        (bad.length ? '<h2>' + t.fix + '</h2><div class="card review">' + review + "</div>" : '<p class="sub">' + t.noErr + '</p>') +
        '<div class="row"><button class="primary" id="again">' + t.again + '</button><button id="back">← ' + esc(subj.nazwa) + "</button></div>");
      document.getElementById("again").onclick = function () { runQuiz(sid, shuffle(pool), exam); };
      document.getElementById("back").onclick = function () { viewSubject(sid); };
    }
    show();
  }

  // --- pytania otwarte (samoocena) ---
  function runOpen(sid, pool) {
    var subj = DATA[sid], t = T(subj), i = 0, res = [];
    function show() {
      var o = pool[i];
      h('<div class="qmeta"><span>' + esc(subj.wyklady[o[0] - 1]) + "</span><span>" + (i + 1) + " / " + pool.length + "</span></div>" +
        '<div class="progress"><div style="width:' + (100 * i / pool.length) + '%"></div></div>' +
        '<div class="card"><div class="question">' + esc(o[1]) + '</div>' +
        '<textarea id="ans" rows="4" placeholder="' + t.yourA + '" style="width:100%;font:inherit;background:var(--panel2);color:var(--text);border:1px solid var(--line);border-radius:10px;padding:10px 12px;resize:vertical"></textarea>' +
        '<div id="fb" class="row" style="margin-top:12px"><button class="primary" id="show">' + t.show + '</button></div></div>' +
        '<div class="row"><button id="quit">' + t.end + '</button></div>');
      document.getElementById("quit").onclick = finish;
      document.getElementById("show").onclick = function () {
        document.getElementById("fb").outerHTML = '<div class="expl"><b>' + t.model + ':</b> ' + esc(o[2]) + '</div>' +
          '<div class="row" style="margin-top:12px"><button class="primary" id="yes">' + t.knew + '</button><button id="no">' + t.didnt + '</button></div>';
        document.getElementById("yes").onclick = function () { res.push({ o: o, ok: true }); next(); };
        document.getElementById("no").onclick = function () { res.push({ o: o, ok: false }); next(); };
      };
    }
    function next() { i++; if (i < pool.length) show(); else finish(); }
    function finish() {
      var good = res.filter(function (r) { return r.ok; }).length;
      var bad = res.filter(function (r) { return !r.ok; });
      var review = bad.map(function (r) { return '<div class="item"><b>' + esc(r.o[1]) + '</b><div class="right">' + esc(r.o[2]) + '</div></div>'; }).join("");
      h('<h1>' + t.result + '</h1><div class="card"><div class="score">' + (res.length ? Math.round(100 * good / res.length) : 0) + '%</div><div>' + good + " / " + res.length + " " + t.known + "</div></div>" +
        (bad.length ? '<h2>' + t.fix + '</h2><div class="card review">' + review + "</div>" : '<p class="sub">' + t.noErr + '</p>') +
        '<div class="row"><button class="primary" id="again">' + t.again + '</button><button id="back">← ' + esc(subj.nazwa) + "</button></div>");
      document.getElementById("again").onclick = function () { runOpen(sid, shuffle(pool)); };
      document.getElementById("back").onclick = function () { viewSubject(sid); };
    }
    show();
  }

  // --- fiszki ---
  function runFlash(sid, pool) {
    var subj = DATA[sid], t = T(subj), i = 0, back = false;
    function show() {
      var q = pool[i];
      var face = back
        ? '<div><span class="ans">' + esc(q.a[q.c]) + '</span><span class="ex">' + esc(q.e) + "</span></div>"
        : esc(q.q);
      h('<div class="qmeta"><span>' + esc(subj.wyklady[q.w - 1]) + "</span><span>" + (i + 1) + " / " + pool.length + "</span></div>" +
        '<div class="progress"><div style="width:' + (100 * (i + 1) / pool.length) + '%"></div></div>' +
        '<div class="card flash' + (back ? " back" : "") + '" id="fc">' + face + '</div><div class="hint">' + t.flip + '</div>' +
        '<div class="row" style="justify-content:space-between;margin-top:14px"><button id="prev"' + (i ? "" : " disabled") + '>' + t.prev + '</button>' +
        '<button id="end">' + t.fin + '</button><button class="primary" id="nxt">' + (i + 1 < pool.length ? t.nextC : t.fin) + "</button></div>");
      document.getElementById("fc").onclick = function () { back = !back; show(); };
      document.getElementById("prev").onclick = function () { i--; back = false; show(); };
      document.getElementById("nxt").onclick = function () { if (i + 1 < pool.length) { i++; back = false; show(); } else viewSubject(sid); };
      document.getElementById("end").onclick = function () { viewSubject(sid); };
    }
    show();
  }

  document.getElementById("home-link").onclick = function (e) { e.preventDefault(); viewHome(); };
  var start = location.hash.replace("#", "");
  function route(h) { if (h && (DATA[h] || LOCKED[h])) openSubject(h); else viewHome(); }
  MAT.init(app, route);
  if (MAT.isMath(start)) MAT.open(start); else route(start);
})();
