// Podstawy BHP: pytania. Format jak w ekonomia.js
window.NAUKA_DATA = window.NAUKA_DATA || {};
window.NAUKA_DATA["bhp"] = {
  nazwa: "Podstawy BHP",
  wyklady: [
    "Czynniki szkodliwe i niebezpieczne",
    "Ograniczanie zagrożeń",
    "Wypadki i szkolenia",
    "Hałas",
    "Ergonomia stanowiska komputerowego"
  ],
  pytania: [
    [1, "Czynnik niebezpieczny to taki, który:", ["może spowodować nagły uraz lub wypadek", "powoduje chorobę po latach", "jedynie męczy pracownika", "występuje tylko w biurze"], 0, "Niebezpieczny = nagle (wypadek). Szkodliwy = powoli (choroba)."],
    [1, "Czynnik szkodliwy to taki, który:", ["działa długotrwale i prowadzi do choroby", "powoduje natychmiastowy uraz", "nie ma wpływu na zdrowie", "dotyczy tylko maszyn"], 0, "Np. hałas, pył, chemikalia."],
    [1, "Hałas to zwykle czynnik:", ["szkodliwy", "niebezpieczny", "uciążliwy bez wpływu na zdrowie", "biologiczny"], 0, "Uszkadza słuch stopniowo. Bardzo głośny huk może jednak zadziałać jak czynnik niebezpieczny."],
    [1, "Porażenie prądem to czynnik:", ["niebezpieczny", "szkodliwy", "biologiczny", "psychofizyczny"], 0, "Krzywda dzieje się w sekundę."],
    [1, "Wirusy HBV i HCV, na które narażona jest pielęgniarka, to czynnik:", ["szkodliwy (biologiczny)", "niebezpieczny (mechaniczny)", "uciążliwy", "fizyczny"], 0, "Zakłucie igłą to zdarzenie niebezpieczne, a sam wirus to czynnik szkodliwy."],
    [1, "Pył drzewny w pracy stolarza to czynnik:", ["szkodliwy", "niebezpieczny", "obojętny", "psychofizyczny"], 0, "Szkodzi płucom, pył drewna twardego jest rakotwórczy."],
    [1, "Monotonia i niewygodna pozycja to przede wszystkim czynniki:", ["uciążliwe", "niebezpieczne", "biologiczne", "chemiczne"], 0, "Męczą, a przy długim działaniu mogą stać się szkodliwe."],
    [2, "Sposobem ograniczenia zagrożenia U ŹRÓDŁA nie jest:", ["oddzielenie pomieszczeń, w których wykonywane są prace emitujące zagrożenie", "zastąpienie substancji rakotwórczej bezpieczniejszą", "konserwacja i regulacja maszyn", "zmiana technologii na bezpieczniejszą"], 0, "Oddzielenie pomieszczeń to działanie NA DRODZE, bo źródło dalej emituje zagrożenie."],
    [2, "Najskuteczniejszym sposobem walki z zagrożeniem jest:", ["eliminacja źródła zagrożenia", "środki ochrony indywidualnej", "ograniczenie czasu pracy", "zamknięcie obszaru"], 0, "Środki ochrony indywidualnej to ostateczność."],
    [2, "Hierarchia działań (od najskuteczniejszego): eliminacja, redukcja, ..., środki ochrony indywidualnej. Co jest trzecie?", ["zamknięcie (obszar ograniczony dla pracowników)", "odsunięcie pracowników", "ograniczenie czasu", "szkolenie"], 0, "Kolejność potwierdzona na Moodle: eliminacja, redukcja, zamknięcie, odsunięcie, ograniczenie czasu, ŚOI."],
    [2, "Środki ochrony indywidualnej są ostatecznością, ponieważ:", ["działają tylko, gdy pracownik ich używa", "są za drogie", "są zakazane", "nie chronią przed niczym"], 0, "Zależą od dyscypliny człowieka; rozwiązania techniczne działają same."],
    [2, "Ekrany akustyczne i wentylacja to ograniczanie zagrożenia:", ["na drodze jego rozprzestrzeniania się", "u źródła", "u pracownika", "administracyjne"], 0, "Zagrożenie powstaje, ale nie dociera do ludzi."],
    [3, "Wg GUS (2018) najczęstszą przyczyną wypadków przy pracy było:", ["nieprawidłowe zachowanie się pracownika", "niewłaściwy stan czynnika materialnego", "niewłaściwa organizacja pracy", "nieużywanie sprzętu ochronnego"], 0, "60,8%. Przyczyny ludzkie razem ok. 78%."],
    [3, "Szkolenie okresowe pracowników administracyjno-biurowych przeprowadza się nie rzadziej niż co:", ["6 lat", "3 lata", "5 lat", "rok"], 0, "1–3–5–6: szczególnie niebezpieczne, robotnicze, kierownicy, biuro."],
    [3, "Szkolenie okresowe na stanowiskach robotniczych przeprowadza się nie rzadziej niż co:", ["3 lata", "6 lat", "5 lat", "10 lat"], 0, "Przy pracach szczególnie niebezpiecznych co rok."],
    [3, "Pracodawca i kierownicy powtarzają szkolenie okresowe co:", ["5 lat", "6 lat", "3 lata", "rok"], 0, "Pierwsze w ciągu 6 miesięcy od rozpoczęcia pracy."],
    [3, "Szkolenie wstępne ogólne przechodzi:", ["każdy nowy pracownik przed dopuszczeniem do pracy", "tylko pracownik fizyczny", "tylko kierownik", "pracownik po 5 latach pracy"], 0, "Obejmuje też praktykantów i stażystów."],
    [3, "Szkolenie stanowiskowe trzeba powtórzyć przy:", ["zmianie stanowiska pracy", "każdym urlopie", "każdej zmianie przełożonego", "zmianie godzin pracy"], 0, "Dotyczy konkretnych zagrożeń na danym stanowisku."],
    [4, "Hałas przekracza 80 dB. Co z tego wynika?", ["pracodawca musi dać ochronniki słuchu, a pracownik musi ich używać powyżej 85 dB", "pracownik nie może pracować bez ochronników", "praca nie może być wykonywana", "nic"], 0, "80 dostajesz, 85 nosisz, 87 stop."],
    [4, "Od jakiego poziomu dziennej ekspozycji na hałas pracownik MUSI nosić ochronniki słuchu?", ["85 dB", "80 dB", "87 dB", "70 dB"], 0, "Powyżej 80 dB ochronniki muszą być dostępne."],
    [4, "Wartości 87 dB nie wolno przekroczyć nawet z ochronnikami słuchu.", ["PRAWDA", "FAŁSZ"], 0, "To najwyższa dopuszczalna wartość ekspozycji."],
    [5, "Monitor powinien stać w odległości od oczu:", ["50–70 cm", "20–30 cm", "100–120 cm", "30–40 cm"], 0, "Na wprost pracownika."],
    [5, "Górna krawędź ekranu powinna znajdować się:", ["na wysokości wzroku", "10 cm nad wzrokiem", "na wysokości brody", "na wysokości klatki piersiowej"], 0, "Wtedy patrzy się lekko w dół."],
    [5, "Monitor względem okna należy ustawić:", ["bokiem lub tyłem do źródła światła", "przodem do okna", "dokładnie pod oknem", "nie ma to znaczenia"], 0, "Unika się odblasków i oślepiania."],
    [5, "Kąt w łokciu i w kolanie przy pracy siedzącej powinien wynosić ok.:", ["90°", "45°", "120°", "180°"], 0, "Przedramiona oparte, stopy płasko."],
    [5, "Podnóżek powinien mieć nachylenie:", ["10–15°", "0°", "30–45°", "5°"], 0, "Stosuje się go, gdy stopy nie sięgają swobodnie podłogi."],
    [5, "Dla osoby leworęcznej mysz powinna leżeć:", ["po lewej stronie klawiatury", "po prawej stronie klawiatury", "przed klawiaturą", "nie ma znaczenia"], 0, "Lampkę i okno najlepiej mieć po stronie przeciwnej do ręki piszącej (po prawej)."]
  ]
};
