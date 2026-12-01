// Lista przedmiotów na stronie głównej. Nowy przedmiot = nowy wpis tutaj
// + plik data/<id>.js + linijka <script src="data/<id>.js"> w index.html.
// lang: "sk" = interfejs po słowacku dla tego przedmiotu.
window.NAUKA_PRZEDMIOTY = [
  { id: "ekonomia", nazwa: "Ekonomia" },
  { id: "bhp", nazwa: "Podstawy BHP" },
  { id: "przedsiebiorczosc", nazwa: "Przedsiębiorczość" },
  { id: "uctovnictvo", nazwa: "Účtovníctvo", lang: "sk" }
];
window.NAUKA_DATA = window.NAUKA_DATA || {};
window.NAUKA_LOCKED = window.NAUKA_LOCKED || {};
