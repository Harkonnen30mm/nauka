// Matematyka, temat 2: Liczby zespolone
window.NAUKA_MATEMATYKA_DANE = window.NAUKA_MATEMATYKA_DANE || {};
window.NAUKA_MATEMATYKA_DANE[2] = {
"tytul":"Liczby zespolone",
"opis":"Liczba $i$, działania, pierwiastki i równania kwadratowe w $\\mathbb{C}$.",
"sciaga":[
{
"t":"Co to jest $i$",
"h":"<p>W zwykłych liczbach nie da się wyciągnąć pierwiastka z liczby ujemnej. Matematycy wymyślili więc nową liczbę $i$ i umówili się, że:</p>$$i^2=-1$$<p>Cała reszta działa jak normalna algebra z literką $i$, tylko gdy zobaczysz $i^2$, wpisujesz $-1$.</p>"
},
{
"t":"Liczba zespolona",
"h":"$$z=a+bi$$<ul><li>$a$ to <b>część rzeczywista</b>,</li><li>$b$ to <b>część urojona</b> (liczba przy $i$, bez samego $i$).</li></ul><p><b>Dwie liczby zespolone są równe</b>, gdy mają równe części rzeczywiste <b>i</b> równe części urojone. Z jednego równania zespolonego robią się więc dwa zwykłe.</p>"
},
{
"t":"Działania",
"h":"<p><b>Dodawanie i odejmowanie:</b> osobno liczby bez $i$, osobno z $i$.</p>$$(2+3i)+(4-5i)=(2+4)+(3-5)i=6-2i$$<p><b>Mnożenie:</b> każdy z każdym, potem $i^2=-1$.</p>$$(2 + 3i)(4 - 5i) = 2\\cdot 4 + 2\\cdot (-5i) + 3i\\cdot 4 + 3i\\cdot (-5i) = 8 - 10i + 12i - 15i^2 = 8 - 10i + 12i + 15 = 23 + 2i$$<p><b>Kwadrat:</b></p>$$(a+bi)^2=a^2+2abi+b^2i^2=(a^2-b^2)+2ab\\,i$$"
},
{
"t":"Dzielenie: mnożymy przez sprzężenie",
"h":"<p><b>Sprzężenie</b> to ta sama liczba ze zmienionym znakiem przy $i$: dla $c+di$ jest to $c-di$. Mnożysz przez nie górę i dół ułamka, a z dołu znika $i$, bo:</p>$$(c+di)(c-di)=c^2+d^2$$<p>Przykład:</p>$$\\frac{3 + i}{1 + 2i} = \\frac{(3 + i)\\cdot (1 - 2i)}{(1 + 2i)\\cdot (1 - 2i)}$$$$\\text{licznik:}\\quad (3 + i)(1 - 2i) = 3\\cdot 1 + 3\\cdot (-2i) + i\\cdot 1 + i\\cdot (-2i) = 3 - 6i + i - 2i^2 = 3 - 6i + i + 2 = 5 - 5i$$$$\\text{mianownik:}\\quad 1^2+2^2 = 1+4 = 5$$$$\\frac{5 - 5i}{5} = 1 - i$$"
},
{
"t":"Moduł",
"h":"<p>Moduł to „długość” liczby zespolonej:</p>$$|a+bi|=\\sqrt{a^2+b^2}$$"
},
{
"t":"Pierwiastek z liczby zespolonej",
"h":"<p>Żeby znaleźć $\\sqrt{p+qi}$, szukasz $a+bi$ z trzech równań:</p>$$\\begin{cases}a^2-b^2=p\\\\ 2ab=q\\\\ a^2+b^2=\\sqrt{p^2+q^2}\\end{cases}$$<p>Dodajesz pierwsze i trzecie, masz $a^2$. Z drugiego masz $b$. Zawsze wychodzą dwa pierwiastki: liczba i ona sama z minusem.</p>"
},
{
"t":"Równanie kwadratowe $az^2+bz+c=0$",
"h":"$$\\Delta=b^2-4ac$$$$\\delta=\\text{pierwiastek z }\\Delta$$$$z_1=\\frac{-b-\\delta}{2a},\\qquad z_2=\\frac{-b+\\delta}{2a}$$<p>W zespolonych rozwiązania są <b>zawsze</b>, nawet gdy delta jest ujemna albo ma w sobie $i$.</p>"
},
{
"t":"Równanie dwukwadratowe $z^4+pz^2+q=0$",
"h":"<p>Wstawiasz $t=z^2$. Robi się zwykłe równanie kwadratowe $t^2+pt+q=0$. Liczysz $t_1,t_2$, a potem z każdego wyciągasz pierwiastek. Razem wychodzą $4$ rozwiązania.</p>"
},
{
"t":"Na czym się ludzie wykładają",
"h":"<ul><li>Zapominają zamienić $i^2$ na $-1$.</li><li>Gubią minus przy $b$. Jeśli w równaniu jest $-(3+7i)z$, to $b=-(3+7i)=-3-7i$.</li><li>Piszą $(a+bi)^2=a^2+b^2$. Brakuje środkowego kawałka $2abi$, a znak przy $b^2$ jest zły.</li></ul>"
}
],
"zadania":[
{
"nr":1,
"tresc":"Wyznaczyć wszystkie pary liczb rzeczywistych $x$, $y$ spełniające równość.",
"podpunkty":[
{
"id":"a",
"tresc":"$(1+2i)x+(3-5i)y=1-3i$",
"kroki":[
{
"t":"Robimy z tego dwa zwykłe równania",
"h":"<p>Po lewej otwieramy nawiasy i zbieramy osobno to, co <b>bez $i$</b>, i to, co stoi <b>przy $i$</b>:</p>$$(x + 3y)+(2x - 5y)i = 1 - 3i$$<p>Strony są równe tylko wtedy, gdy zgadza się część bez $i$ (pierwsze równanie) i część przy $i$ (drugie równanie):</p>$$\\begin{cases}x + 3y = 1\\\\ 2x - 5y = -3\\end{cases}$$"
},
{
"t":"Liczymy trzy wyznaczniki",
"h":"$$W=a_1b_2-a_2b_1=1\\cdot (-5)-2\\cdot 3 = -5-6=-11$$$$W_x=c_1b_2-c_2b_1=1\\cdot (-5)-(-3)\\cdot 3 = -5-(-9)=4$$$$W_y=a_1c_2-a_2c_1=1\\cdot (-3)-2\\cdot 1 = -3-2=-5$$"
},
{
"t":"Liczymy $x$ i $y$",
"h":"$$x=\\frac{W_x}{W}=\\frac{4}{-11}=-\\frac{4}{11}$$$$y=\\frac{W_y}{W}=\\frac{-5}{-11}=\\frac{5}{11}$$"
},
{
"t":"Sprawdzenie",
"h":"$$1\\cdot (-\\frac{4}{11})+3\\cdot \\frac{5}{11}=-\\frac{4}{11}+\\frac{15}{11}=1\\ \\checkmark$$$$2\\cdot (-\\frac{4}{11})+(-5)\\cdot \\frac{5}{11}=-\\frac{8}{11}+(-\\frac{25}{11})=-3\\ \\checkmark$$"
}
],
"wynik":"x=-\\frac{4}{11},\\quad y=\\frac{5}{11}"
},
{
"id":"b",
"tresc":"$(2+3i)x+(4-5i)y=6-2i$",
"kroki":[
{
"t":"Robimy z tego dwa zwykłe równania",
"h":"<p>Po lewej otwieramy nawiasy i zbieramy osobno to, co <b>bez $i$</b>, i to, co stoi <b>przy $i$</b>:</p>$$(2x + 4y)+(3x - 5y)i = 6 - 2i$$<p>Strony są równe tylko wtedy, gdy zgadza się część bez $i$ (pierwsze równanie) i część przy $i$ (drugie równanie):</p>$$\\begin{cases}2x + 4y = 6\\\\ 3x - 5y = -2\\end{cases}$$"
},
{
"t":"Liczymy trzy wyznaczniki",
"h":"$$W=a_1b_2-a_2b_1=2\\cdot (-5)-3\\cdot 4 = -10-12=-22$$$$W_x=c_1b_2-c_2b_1=6\\cdot (-5)-(-2)\\cdot 4 = -30-(-8)=-22$$$$W_y=a_1c_2-a_2c_1=2\\cdot (-2)-3\\cdot 6 = -4-18=-22$$"
},
{
"t":"Liczymy $x$ i $y$",
"h":"$$x=\\frac{W_x}{W}=\\frac{-22}{-22}=1$$$$y=\\frac{W_y}{W}=\\frac{-22}{-22}=1$$"
},
{
"t":"Sprawdzenie",
"h":"$$2\\cdot 1+4\\cdot 1=2+4=6\\ \\checkmark$$$$3\\cdot 1+(-5)\\cdot 1=3+(-5)=-2\\ \\checkmark$$"
}
],
"wynik":"x=1,\\quad y=1"
},
{
"id":"c",
"tresc":"$(4-3i)^2x+(1+i)^2y=7-12i$",
"kroki":[
{
"t":"Najpierw podnosimy nawiasy do kwadratu",
"h":"<p>Wzór skróconego mnożenia plus $i^2=-1$:</p>$$(4 - 3i)^2 = 4^2 - 2\\cdot 4\\cdot 3i + (3i)^2 = 16 - 24i - 9 = 7 - 24i$$$$(1 + i)^2 = 1^2 + 2\\cdot 1\\cdot i + i^2 = 1 + 2i - 1 = 2i$$<p>Równanie ma teraz postać:</p>$$(7 - 24i)x+2i\\cdot y=7-12i$$"
},
{
"t":"Robimy z tego dwa zwykłe równania",
"h":"<p>Po lewej otwieramy nawiasy i zbieramy osobno to, co <b>bez $i$</b>, i to, co stoi <b>przy $i$</b>:</p>$$(7x)+(-24x + 2y)i = 7 - 12i$$<p>Strony są równe tylko wtedy, gdy zgadza się część bez $i$ (pierwsze równanie) i część przy $i$ (drugie równanie):</p>$$\\begin{cases}7x = 7\\\\ -24x + 2y = -12\\end{cases}$$"
},
{
"t":"Liczymy trzy wyznaczniki",
"h":"$$W=a_1b_2-a_2b_1=7\\cdot 2-(-24)\\cdot 0 = 14-0=14$$$$W_x=c_1b_2-c_2b_1=7\\cdot 2-(-12)\\cdot 0 = 14-0=14$$$$W_y=a_1c_2-a_2c_1=7\\cdot (-12)-(-24)\\cdot 7 = -84-(-168)=84$$"
},
{
"t":"Liczymy $x$ i $y$",
"h":"$$x=\\frac{W_x}{W}=\\frac{14}{14}=1$$$$y=\\frac{W_y}{W}=\\frac{84}{14}=6$$"
},
{
"t":"Sprawdzenie",
"h":"$$7\\cdot 1+0\\cdot 6=7+0=7\\ \\checkmark$$$$(-24)\\cdot 1+2\\cdot 6=-24+12=-12\\ \\checkmark$$"
}
],
"wynik":"x=1,\\quad y=6",
"uwaga":"W PDF-ie dwójki stoją w linii: „$(4-3i)2x+(1+i)2y$”. Prawie na pewno to zgubione potęgi, bo z kwadratami wychodzą ładne liczby. Wersję dosłowną masz w następnym podpunkcie, na wypadek gdyby prowadzący upierał się przy druku."
},
{
"id":"c, wersja dosłowna",
"tresc":"$(4-3i)2x+(1+i)2y=7-12i$",
"kroki":[
{
"t":"Robimy z tego dwa zwykłe równania",
"h":"$$(4-3i)\\cdot2x=(8-6i)x$$$$(1+i)\\cdot 2y=(2+2i)y$$<p>Po lewej otwieramy nawiasy i zbieramy osobno to, co <b>bez $i$</b>, i to, co stoi <b>przy $i$</b>:</p>$$(8x + 2y)+(-6x + 2y)i = 7 - 12i$$<p>Strony są równe tylko wtedy, gdy zgadza się część bez $i$ (pierwsze równanie) i część przy $i$ (drugie równanie):</p>$$\\begin{cases}8x + 2y = 7\\\\ -6x + 2y = -12\\end{cases}$$"
},
{
"t":"Liczymy trzy wyznaczniki",
"h":"$$W=a_1b_2-a_2b_1=8\\cdot 2-(-6)\\cdot 2 = 16-(-12)=28$$$$W_x=c_1b_2-c_2b_1=7\\cdot 2-(-12)\\cdot 2 = 14-(-24)=38$$$$W_y=a_1c_2-a_2c_1=8\\cdot (-12)-(-6)\\cdot 7 = -96-(-42)=-54$$"
},
{
"t":"Liczymy $x$ i $y$",
"h":"$$x=\\frac{W_x}{W}=\\frac{38}{28}=\\frac{19}{14}$$$$y=\\frac{W_y}{W}=\\frac{-54}{28}=-\\frac{27}{14}$$"
},
{
"t":"Sprawdzenie",
"h":"$$8\\cdot \\frac{19}{14}+2\\cdot (-\\frac{27}{14})=\\frac{76}{7}+(-\\frac{27}{7})=7\\ \\checkmark$$$$(-6)\\cdot \\frac{19}{14}+2\\cdot (-\\frac{27}{14})=-\\frac{57}{7}+(-\\frac{27}{7})=-12\\ \\checkmark$$"
}
],
"wynik":"x=\\frac{19}{14},\\quad y=-\\frac{27}{14}"
},
{
"id":"d",
"tresc":"$\\frac{2+i}{3-i}\\,x+\\left(\\frac{4-i}{3-i}\\right)^2y=1+i$",
"kroki":[
{
"t":"Pozbywamy się ułamków",
"h":"<p>W mianownikach stoi $(3-i)$ i $(3-i)^2$, więc mnożymy całe równanie przez $(3-i)^2$. W pierwszym ułamku skróci się jedno $(3-i)$, w drugim całość:</p>$$(2+i)(3-i)\\,x+(4-i)^2\\,y=(1+i)(3-i)^2$$<p>Liczymy każdy kawałek:</p>$$(2 + i)(3 - i) = 2\\cdot 3 + 2\\cdot (-i) + i\\cdot 3 + i\\cdot (-i) = 6 - 2i + 3i - i^2 = 6 - 2i + 3i + 1 = 7 + i$$$$(4 - i)^2 = 4^2 - 2\\cdot 4\\cdot i + i^2 = 16 - 8i - 1 = 15 - 8i$$$$(3 - i)^2 = 3^2 - 2\\cdot 3\\cdot i + i^2 = 9 - 6i - 1 = 8 - 6i$$$$(1 + i)(8 - 6i) = 1\\cdot 8 + 1\\cdot (-6i) + i\\cdot 8 + i\\cdot (-6i) = 8 - 6i + 8i - 6i^2 = 8 - 6i + 8i + 6 = 14 + 2i$$<p>Zostaje:</p>$$(7 + i)x+(15 - 8i)y=14 + 2i$$"
},
{
"t":"Robimy z tego dwa zwykłe równania",
"h":"<p>Po lewej otwieramy nawiasy i zbieramy osobno to, co <b>bez $i$</b>, i to, co stoi <b>przy $i$</b>:</p>$$(7x + 15y)+(x - 8y)i = 14 + 2i$$<p>Strony są równe tylko wtedy, gdy zgadza się część bez $i$ (pierwsze równanie) i część przy $i$ (drugie równanie):</p>$$\\begin{cases}7x + 15y = 14\\\\ x - 8y = 2\\end{cases}$$"
},
{
"t":"Liczymy trzy wyznaczniki",
"h":"$$W=a_1b_2-a_2b_1=7\\cdot (-8)-1\\cdot 15 = -56-15=-71$$$$W_x=c_1b_2-c_2b_1=14\\cdot (-8)-2\\cdot 15 = -112-30=-142$$$$W_y=a_1c_2-a_2c_1=7\\cdot 2-1\\cdot 14 = 14-14=0$$"
},
{
"t":"Liczymy $x$ i $y$",
"h":"$$x=\\frac{W_x}{W}=\\frac{-142}{-71}=2$$$$y=\\frac{W_y}{W}=\\frac{0}{-71}=0$$"
},
{
"t":"Sprawdzenie",
"h":"$$7\\cdot 2+15\\cdot 0=14+0=14\\ \\checkmark$$$$1\\cdot 2+(-8)\\cdot 0=2+0=2\\ \\checkmark$$"
}
],
"wynik":"x=2,\\quad y=0"
}
],
"wstep":"Klucz: $x$ i $y$ są <b>rzeczywiste</b>, więc jedno równanie zespolone rozpada się na dwa zwykłe."
},
{
"nr":2,
"tresc":"Rozwiązać układ równań.",
"podpunkty":[
{
"id":"a",
"tresc":"$$\\begin{cases}(1+i)z+(2-i)w=2-2i\\\\ (1-i)z-(3+i)w=-3+3i\\end{cases}$$",
"kroki":[
{
"t":"Wypisujemy liczby",
"h":"<p>Układ ma postać $a_1z+b_1w=c_1$, $a_2z+b_2w=c_2$. Minus przed nawiasem należy do liczby.</p>$$a_1=1 + i,\\quad b_1=2 - i,\\quad c_1=2 - 2i$$$$a_2=1 - i,\\quad b_2=-3 - i,\\quad c_2=-3 + 3i$$"
},
{
"t":"Liczymy $W$",
"h":"$$W=a_1b_2-a_2b_1$$$$(1 + i)(-3 - i) = 1\\cdot (-3) + 1\\cdot (-i) + i\\cdot (-3) + i\\cdot (-i) = -3 - i - 3i - i^2 = -3 - i - 3i + 1 = -2 - 4i$$$$(1 - i)(2 - i) = 1\\cdot 2 + 1\\cdot (-i) + (-i)\\cdot 2 + (-i)\\cdot (-i) = 2 - i - 2i + i^2 = 2 - i - 2i - 1 = 1 - 3i$$$$W=-2 - 4i-(1 - 3i)=-3 - i$$"
},
{
"t":"Liczymy $W_z$",
"h":"$$W_z=c_1b_2-c_2b_1$$$$(2 - 2i)(-3 - i) = 2\\cdot (-3) + 2\\cdot (-i) + (-2i)\\cdot (-3) + (-2i)\\cdot (-i) = -6 - 2i + 6i + 2i^2 = -6 - 2i + 6i - 2 = -8 + 4i$$$$(-3 + 3i)(2 - i) = (-3)\\cdot 2 + (-3)\\cdot (-i) + 3i\\cdot 2 + 3i\\cdot (-i) = -6 + 3i + 6i - 3i^2 = -6 + 3i + 6i + 3 = -3 + 9i$$$$W_z=-8 + 4i-(-3 + 9i)=-5 - 5i$$"
},
{
"t":"Liczymy $W_w$",
"h":"$$W_w=a_1c_2-a_2c_1$$$$(1 + i)(-3 + 3i) = 1\\cdot (-3) + 1\\cdot 3i + i\\cdot (-3) + i\\cdot 3i = -3 + 3i - 3i + 3i^2 = -3 + 3i - 3i - 3 = -6$$$$(1 - i)(2 - 2i) = 1\\cdot 2 + 1\\cdot (-2i) + (-i)\\cdot 2 + (-i)\\cdot (-2i) = 2 - 2i - 2i + 2i^2 = 2 - 2i - 2i - 2 = -4i$$$$W_w=-6-(-4i)=-6 + 4i$$"
},
{
"t":"Liczymy $z$",
"h":"<p>$z=\\frac{W_z}{W}$. Mnożymy górę i dół przez sprzężenie mianownika:</p>$$\\frac{-5 - 5i}{-3 - i} = \\frac{(-5 - 5i)\\cdot (-3 + i)}{(-3 - i)\\cdot (-3 + i)}$$$$\\text{licznik:}\\quad (-5 - 5i)(-3 + i) = (-5)\\cdot (-3) + (-5)\\cdot i + (-5i)\\cdot (-3) + (-5i)\\cdot i = 15 - 5i + 15i - 5i^2 = 15 - 5i + 15i + 5 = 20 + 10i$$$$\\text{mianownik:}\\quad (-3)^2+1^2 = 9+1 = 10$$$$\\frac{20 + 10i}{10} = 2 + i$$$$z=2 + i$$"
},
{
"t":"Liczymy $w$",
"h":"<p>$w=\\frac{W_w}{W}$, tak samo:</p>$$\\frac{-6 + 4i}{-3 - i} = \\frac{(-6 + 4i)\\cdot (-3 + i)}{(-3 - i)\\cdot (-3 + i)}$$$$\\text{licznik:}\\quad (-6 + 4i)(-3 + i) = (-6)\\cdot (-3) + (-6)\\cdot i + 4i\\cdot (-3) + 4i\\cdot i = 18 - 6i - 12i + 4i^2 = 18 - 6i - 12i - 4 = 14 - 18i$$$$\\text{mianownik:}\\quad (-3)^2+1^2 = 9+1 = 10$$$$\\frac{14 - 18i}{10} = \\frac{7}{5} - \\frac{9}{5}i$$$$w=\\frac{7}{5} - \\frac{9}{5}i$$"
},
{
"t":"Sprawdzenie",
"h":"<p>Pierwsze równanie:</p>$$(1 + i)(2 + i) = 1\\cdot 2 + 1\\cdot i + i\\cdot 2 + i\\cdot i = 2 + i + 2i + i^2 = 2 + i + 2i - 1 = 1 + 3i$$$$(2 - i)(\\frac{7}{5} - \\frac{9}{5}i) = 2\\cdot \\frac{7}{5} + 2\\cdot (-\\frac{9}{5}i) + (-i)\\cdot \\frac{7}{5} + (-i)\\cdot (-\\frac{9}{5}i) = \\frac{14}{5} - \\frac{18}{5}i - \\frac{7}{5}i + \\frac{9}{5}i^2 = \\frac{14}{5} - \\frac{18}{5}i - \\frac{7}{5}i - \\frac{9}{5} = 1 - 5i$$$$1 + 3i+(1 - 5i)=2 - 2i\\ \\checkmark$$<p>Drugie równanie:</p>$$(1 - i)(2 + i) = 1\\cdot 2 + 1\\cdot i + (-i)\\cdot 2 + (-i)\\cdot i = 2 + i - 2i - i^2 = 2 + i - 2i + 1 = 3 - i$$$$(-3 - i)(\\frac{7}{5} - \\frac{9}{5}i) = (-3)\\cdot \\frac{7}{5} + (-3)\\cdot (-\\frac{9}{5}i) + (-i)\\cdot \\frac{7}{5} + (-i)\\cdot (-\\frac{9}{5}i) = -\\frac{21}{5} + \\frac{27}{5}i - \\frac{7}{5}i + \\frac{9}{5}i^2 = -\\frac{21}{5} + \\frac{27}{5}i - \\frac{7}{5}i - \\frac{9}{5} = -6 + 4i$$$$3 - i+(-6 + 4i)=-3 + 3i\\ \\checkmark$$"
}
],
"wynik":"z=2 + i,\\quad w=\\frac{7}{5} - \\frac{9}{5}i",
"uwaga":"W PDF-ie po prawej jest „$2-21$”. To wygląda na literówkę zamiast $2-2i$ i tak to rozwiązuję. Niżej jest też wersja dosłowna, gdzie $2-21=-19$. Warto dopytać prowadzącego, o którą chodziło."
},
{
"id":"a, wersja dosłowna",
"tresc":"$$\\begin{cases}(1+i)z+(2-i)w=2-21=-19\\\\ (1-i)z-(3+i)w=-3+3i\\end{cases}$$",
"kroki":[
{
"t":"Wypisujemy liczby",
"h":"<p>Układ ma postać $a_1z+b_1w=c_1$, $a_2z+b_2w=c_2$. Minus przed nawiasem należy do liczby.</p>$$a_1=1 + i,\\quad b_1=2 - i,\\quad c_1=-19$$$$a_2=1 - i,\\quad b_2=-3 - i,\\quad c_2=-3 + 3i$$"
},
{
"t":"Liczymy $W$",
"h":"$$W=a_1b_2-a_2b_1$$$$(1 + i)(-3 - i) = 1\\cdot (-3) + 1\\cdot (-i) + i\\cdot (-3) + i\\cdot (-i) = -3 - i - 3i - i^2 = -3 - i - 3i + 1 = -2 - 4i$$$$(1 - i)(2 - i) = 1\\cdot 2 + 1\\cdot (-i) + (-i)\\cdot 2 + (-i)\\cdot (-i) = 2 - i - 2i + i^2 = 2 - i - 2i - 1 = 1 - 3i$$$$W=-2 - 4i-(1 - 3i)=-3 - i$$"
},
{
"t":"Liczymy $W_z$",
"h":"$$W_z=c_1b_2-c_2b_1$$$$(-19)\\cdot (-3 - i) = (-19)\\cdot (-3) + (-19)\\cdot (-i) = 57 + 19i$$$$(-3 + 3i)(2 - i) = (-3)\\cdot 2 + (-3)\\cdot (-i) + 3i\\cdot 2 + 3i\\cdot (-i) = -6 + 3i + 6i - 3i^2 = -6 + 3i + 6i + 3 = -3 + 9i$$$$W_z=57 + 19i-(-3 + 9i)=60 + 10i$$"
},
{
"t":"Liczymy $W_w$",
"h":"$$W_w=a_1c_2-a_2c_1$$$$(1 + i)(-3 + 3i) = 1\\cdot (-3) + 1\\cdot 3i + i\\cdot (-3) + i\\cdot 3i = -3 + 3i - 3i + 3i^2 = -3 + 3i - 3i - 3 = -6$$$$(1 - i)\\cdot (-19) = 1\\cdot (-19) + (-i)\\cdot (-19) = -19 + 19i$$$$W_w=-6-(-19 + 19i)=13 - 19i$$"
},
{
"t":"Liczymy $z$",
"h":"<p>$z=\\frac{W_z}{W}$. Mnożymy górę i dół przez sprzężenie mianownika:</p>$$\\frac{60 + 10i}{-3 - i} = \\frac{(60 + 10i)\\cdot (-3 + i)}{(-3 - i)\\cdot (-3 + i)}$$$$\\text{licznik:}\\quad (60 + 10i)(-3 + i) = 60\\cdot (-3) + 60\\cdot i + 10i\\cdot (-3) + 10i\\cdot i = -180 + 60i - 30i + 10i^2 = -180 + 60i - 30i - 10 = -190 + 30i$$$$\\text{mianownik:}\\quad (-3)^2+1^2 = 9+1 = 10$$$$\\frac{-190 + 30i}{10} = -19 + 3i$$$$z=-19 + 3i$$"
},
{
"t":"Liczymy $w$",
"h":"<p>$w=\\frac{W_w}{W}$, tak samo:</p>$$\\frac{13 - 19i}{-3 - i} = \\frac{(13 - 19i)\\cdot (-3 + i)}{(-3 - i)\\cdot (-3 + i)}$$$$\\text{licznik:}\\quad (13 - 19i)(-3 + i) = 13\\cdot (-3) + 13\\cdot i + (-19i)\\cdot (-3) + (-19i)\\cdot i = -39 + 13i + 57i - 19i^2 = -39 + 13i + 57i + 19 = -20 + 70i$$$$\\text{mianownik:}\\quad (-3)^2+1^2 = 9+1 = 10$$$$\\frac{-20 + 70i}{10} = -2 + 7i$$$$w=-2 + 7i$$"
},
{
"t":"Sprawdzenie",
"h":"<p>Pierwsze równanie:</p>$$(1 + i)(-19 + 3i) = 1\\cdot (-19) + 1\\cdot 3i + i\\cdot (-19) + i\\cdot 3i = -19 + 3i - 19i + 3i^2 = -19 + 3i - 19i - 3 = -22 - 16i$$$$(2 - i)(-2 + 7i) = 2\\cdot (-2) + 2\\cdot 7i + (-i)\\cdot (-2) + (-i)\\cdot 7i = -4 + 14i + 2i - 7i^2 = -4 + 14i + 2i + 7 = 3 + 16i$$$$-22 - 16i+(3 + 16i)=-19\\ \\checkmark$$<p>Drugie równanie:</p>$$(1 - i)(-19 + 3i) = 1\\cdot (-19) + 1\\cdot 3i + (-i)\\cdot (-19) + (-i)\\cdot 3i = -19 + 3i + 19i - 3i^2 = -19 + 3i + 19i + 3 = -16 + 22i$$$$(-3 - i)(-2 + 7i) = (-3)\\cdot (-2) + (-3)\\cdot 7i + (-i)\\cdot (-2) + (-i)\\cdot 7i = 6 - 21i + 2i - 7i^2 = 6 - 21i + 2i + 7 = 13 - 19i$$$$-16 + 22i+(13 - 19i)=-3 + 3i\\ \\checkmark$$"
}
],
"wynik":"z=-19 + 3i,\\quad w=-2 + 7i"
},
{
"id":"b",
"tresc":"$$\\begin{cases}(3-i)z+(4+2i)w=2+6i\\\\ (4+2i)z-(2+3i)w=5+4i\\end{cases}$$",
"kroki":[
{
"t":"Wypisujemy liczby",
"h":"<p>Układ ma postać $a_1z+b_1w=c_1$, $a_2z+b_2w=c_2$. Minus przed nawiasem należy do liczby.</p>$$a_1=3 - i,\\quad b_1=4 + 2i,\\quad c_1=2 + 6i$$$$a_2=4 + 2i,\\quad b_2=-2 - 3i,\\quad c_2=5 + 4i$$"
},
{
"t":"Liczymy $W$",
"h":"$$W=a_1b_2-a_2b_1$$$$(3 - i)(-2 - 3i) = 3\\cdot (-2) + 3\\cdot (-3i) + (-i)\\cdot (-2) + (-i)\\cdot (-3i) = -6 - 9i + 2i + 3i^2 = -6 - 9i + 2i - 3 = -9 - 7i$$$$(4 + 2i)(4 + 2i) = 4\\cdot 4 + 4\\cdot 2i + 2i\\cdot 4 + 2i\\cdot 2i = 16 + 8i + 8i + 4i^2 = 16 + 8i + 8i - 4 = 12 + 16i$$$$W=-9 - 7i-(12 + 16i)=-21 - 23i$$"
},
{
"t":"Liczymy $W_z$",
"h":"$$W_z=c_1b_2-c_2b_1$$$$(2 + 6i)(-2 - 3i) = 2\\cdot (-2) + 2\\cdot (-3i) + 6i\\cdot (-2) + 6i\\cdot (-3i) = -4 - 6i - 12i - 18i^2 = -4 - 6i - 12i + 18 = 14 - 18i$$$$(5 + 4i)(4 + 2i) = 5\\cdot 4 + 5\\cdot 2i + 4i\\cdot 4 + 4i\\cdot 2i = 20 + 10i + 16i + 8i^2 = 20 + 10i + 16i - 8 = 12 + 26i$$$$W_z=14 - 18i-(12 + 26i)=2 - 44i$$"
},
{
"t":"Liczymy $W_w$",
"h":"$$W_w=a_1c_2-a_2c_1$$$$(3 - i)(5 + 4i) = 3\\cdot 5 + 3\\cdot 4i + (-i)\\cdot 5 + (-i)\\cdot 4i = 15 + 12i - 5i - 4i^2 = 15 + 12i - 5i + 4 = 19 + 7i$$$$(4 + 2i)(2 + 6i) = 4\\cdot 2 + 4\\cdot 6i + 2i\\cdot 2 + 2i\\cdot 6i = 8 + 24i + 4i + 12i^2 = 8 + 24i + 4i - 12 = -4 + 28i$$$$W_w=19 + 7i-(-4 + 28i)=23 - 21i$$"
},
{
"t":"Liczymy $z$",
"h":"<p>$z=\\frac{W_z}{W}$. Mnożymy górę i dół przez sprzężenie mianownika:</p>$$\\frac{2 - 44i}{-21 - 23i} = \\frac{(2 - 44i)\\cdot (-21 + 23i)}{(-21 - 23i)\\cdot (-21 + 23i)}$$$$\\text{licznik:}\\quad (2 - 44i)(-21 + 23i) = 2\\cdot (-21) + 2\\cdot 23i + (-44i)\\cdot (-21) + (-44i)\\cdot 23i = -42 + 46i + 924i - 1012i^2 = -42 + 46i + 924i + 1012 = 970 + 970i$$$$\\text{mianownik:}\\quad (-21)^2+23^2 = 441+529 = 970$$$$\\frac{970 + 970i}{970} = 1 + i$$$$z=1 + i$$"
},
{
"t":"Liczymy $w$",
"h":"<p>$w=\\frac{W_w}{W}$, tak samo:</p>$$\\frac{23 - 21i}{-21 - 23i} = \\frac{(23 - 21i)\\cdot (-21 + 23i)}{(-21 - 23i)\\cdot (-21 + 23i)}$$$$\\text{licznik:}\\quad (23 - 21i)(-21 + 23i) = 23\\cdot (-21) + 23\\cdot 23i + (-21i)\\cdot (-21) + (-21i)\\cdot 23i = -483 + 529i + 441i - 483i^2 = -483 + 529i + 441i + 483 = 970i$$$$\\text{mianownik:}\\quad (-21)^2+23^2 = 441+529 = 970$$$$\\frac{970i}{970} = i$$$$w=i$$"
},
{
"t":"Sprawdzenie",
"h":"<p>Pierwsze równanie:</p>$$(3 - i)(1 + i) = 3\\cdot 1 + 3\\cdot i + (-i)\\cdot 1 + (-i)\\cdot i = 3 + 3i - i - i^2 = 3 + 3i - i + 1 = 4 + 2i$$$$(4 + 2i)\\cdot i = 4\\cdot i + 2i\\cdot i = 4i + 2i^2 = 4i - 2 = -2 + 4i$$$$4 + 2i+(-2 + 4i)=2 + 6i\\ \\checkmark$$<p>Drugie równanie:</p>$$(4 + 2i)(1 + i) = 4\\cdot 1 + 4\\cdot i + 2i\\cdot 1 + 2i\\cdot i = 4 + 4i + 2i + 2i^2 = 4 + 4i + 2i - 2 = 2 + 6i$$$$(-2 - 3i)\\cdot i = (-2)\\cdot i + (-3i)\\cdot i = -2i - 3i^2 = -2i + 3 = 3 - 2i$$$$2 + 6i+(3 - 2i)=5 + 4i\\ \\checkmark$$"
}
],
"wynik":"z=1 + i,\\quad w=i"
},
{
"id":"c",
"tresc":"$$\\begin{cases}\\dfrac{z}{2-i}+\\dfrac{w}{1+i}=2\\\\[2ex] \\dfrac{5z}{(2-i)^2}+\\dfrac{2w}{(1+i)^2}=3\\end{cases}$$",
"kroki":[
{
"t":"Podstawienie, żeby zniknęły ułamki",
"h":"<p>Oznaczamy:</p>$$u=\\frac{z}{2-i},\\qquad v=\\frac{w}{1+i}$$<p>Pierwsze równanie robi się banalne: $u+v=2$.</p>"
},
{
"t":"Drugie równanie w nowych literach",
"h":"<p>Z kwadratu w mianowniku jeden nawias chowa się w $u$ (albo w $v$), a jeden zostaje:</p>$$\\frac{5z}{(2-i)^2}=\\frac{5}{2-i}\\cdot\\frac{z}{2-i}=\\frac{5}{2-i}\\cdot u$$$$\\frac{2w}{(1+i)^2}=\\frac{2}{1+i}\\cdot v$$<p>Liczymy pierwszy ułamek:</p>$$\\frac{5}{2 - i} = \\frac{5\\cdot (2 + i)}{(2 - i)\\cdot (2 + i)}$$$$\\text{licznik:}\\quad 5\\cdot (2 + i) = 5\\cdot 2 + 5\\cdot i = 10 + 5i$$$$\\text{mianownik:}\\quad 2^2+1^2 = 4+1 = 5$$$$\\frac{10 + 5i}{5} = 2 + i$$<p>I drugi:</p>$$\\frac{2}{1 + i} = \\frac{2\\cdot (1 - i)}{(1 + i)\\cdot (1 - i)}$$$$\\text{licznik:}\\quad 2\\cdot (1 - i) = 2\\cdot 1 + 2\\cdot (-i) = 2 - 2i$$$$\\text{mianownik:}\\quad 1^2+1^2 = 1+1 = 2$$$$\\frac{2 - 2i}{2} = 1 - i$$<p>Zatem:</p>$$(2+i)u+(1-i)v=3$$"
},
{
"t":"Podstawiamy $v=2-u$",
"h":"$$(2+i)u+(1-i)(2-u)=3$$$$(2+i)u+(2-2i)-(1-i)u=3$$<p>Zbieramy to, co przy $u$: $(2+i)-(1-i)=2+i-1+i=1+2i$.</p>$$(1+2i)u+2-2i=3$$$$(1+2i)u=3-2+2i=1+2i$$$$u=\\frac{1+2i}{1+2i}=1$$$$v=2-1=1$$"
},
{
"t":"Wracamy do $z$ i $w$",
"h":"$$z=(2-i)\\cdot u=(2-i)\\cdot1=2-i$$$$w=(1+i)\\cdot v=(1+i)\\cdot 1=1+i$$"
},
{
"t":"Sprawdzenie",
"h":"$$\\frac{2-i}{2-i}+\\frac{1+i}{1+i}=1+1=2\\ \\checkmark$$$$\\frac{5(2-i)}{(2-i)^2}+\\frac{2(1+i)}{(1+i)^2}=\\frac{5}{2-i}+\\frac{2}{1+i}=(2+i)+(1-i)=3\\ \\checkmark$$"
}
],
"wynik":"z=2-i,\\quad w=1+i"
}
],
"wstep":"Tutaj $z$ i $w$ są zespolone, więc używamy wzorów Cramera, tylko na liczbach zespolonych."
},
{
"nr":3,
"tresc":"Rozwiązać równania.",
"podpunkty":[
{
"id":"a",
"tresc":"$z^2+3z+3+i=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1,\\qquad b = 3,\\qquad c = 3 + i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$3^2 = 9$$<p>Potem $a\\cdot c$:</p>$$1\\cdot (3 + i) = 1\\cdot 3 + 1\\cdot i = 3 + i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (3 + i) = 12 + 4i$$<p>Składamy:</p>$$\\Delta = 9 - (12 + 4i) = -3 - 4i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $-3 - 4i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = -3\\\\ 2ab = -4\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{(-3)^2+(-4)^2} = \\sqrt{9+16} = \\sqrt{25} = 5$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 5 + (-3) = 2\\quad\\Rightarrow\\quad a^2 = 1\\quad\\Rightarrow\\quad a = 1\\ \\text{lub}\\ a=-1$$<p>Bierzemy $a=1$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=-4$:</p>$$2\\cdot 1\\cdot b = -4\\quad\\Rightarrow\\quad b = \\frac{-4}{2} = -2$$<p>Czyli $\\delta = 1 - 2i$. Sprawdzenie: $(1 - 2i)^2 = 1^2 - 2\\cdot 1\\cdot 2i + (2i)^2 = 1 - 4i - 4 = -3 - 4i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = -3$ i $2a = 2$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$-3 - (1 - 2i) = -4 + 2i$$<p>Dzielimy:</p>$$\\frac{-4 + 2i}{2} = -2 + i$$$$z_1 = -2 + i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$-3 + (1 - 2i) = -2 - 2i$$<p>Dzielimy:</p>$$\\frac{-2 - 2i}{2} = -1 - i$$$$z_2 = -1 - i$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=-2 + i$ do równania:</p>$$(-2 + i)^2 = (-2)^2 + 2\\cdot (-2)\\cdot i + i^2 = 4 - 4i - 1 = 3 - 4i$$$$az_1^2:\\quad 1\\cdot (3 - 4i) = 1\\cdot 3 + 1\\cdot (-4i) = 3 - 4i$$$$bz_1:\\quad 3\\cdot (-2 + i) = 3\\cdot (-2) + 3\\cdot i = -6 + 3i$$$$(3 - 4i) + (-6 + 3i) + (3 + i) = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=-2 + i,\\quad z_2=-1 - i"
},
{
"id":"b",
"tresc":"$z^2+(1+4i)z-(5+i)=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1,\\qquad b = 1 + 4i,\\qquad c = -5 - i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(1 + 4i)^2 = 1^2 + 2\\cdot 1\\cdot 4i + (4i)^2 = 1 + 8i - 16 = -15 + 8i$$<p>Potem $a\\cdot c$:</p>$$1\\cdot (-5 - i) = 1\\cdot (-5) + 1\\cdot (-i) = -5 - i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (-5 - i) = -20 - 4i$$<p>Składamy:</p>$$\\Delta = -15 + 8i - (-20 - 4i) = 5 + 12i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $5 + 12i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = 5\\\\ 2ab = 12\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{5^2+12^2} = \\sqrt{25+144} = \\sqrt{169} = 13$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 13 + 5 = 18\\quad\\Rightarrow\\quad a^2 = 9\\quad\\Rightarrow\\quad a = 3\\ \\text{lub}\\ a=-3$$<p>Bierzemy $a=3$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=12$:</p>$$2\\cdot 3\\cdot b = 12\\quad\\Rightarrow\\quad b = \\frac{12}{6} = 2$$<p>Czyli $\\delta = 3 + 2i$. Sprawdzenie: $(3 + 2i)^2 = 3^2 + 2\\cdot 3\\cdot 2i + (2i)^2 = 9 + 12i - 4 = 5 + 12i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = -1 - 4i$ i $2a = 2$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$-1 - 4i - (3 + 2i) = -4 - 6i$$<p>Dzielimy:</p>$$\\frac{-4 - 6i}{2} = -2 - 3i$$$$z_1 = -2 - 3i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$-1 - 4i + (3 + 2i) = 2 - 2i$$<p>Dzielimy:</p>$$\\frac{2 - 2i}{2} = 1 - i$$$$z_2 = 1 - i$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=-2 - 3i$ do równania:</p>$$(-2 - 3i)^2 = (-2)^2 - 2\\cdot (-2)\\cdot 3i + (3i)^2 = 4 + 12i - 9 = -5 + 12i$$$$az_1^2:\\quad 1\\cdot (-5 + 12i) = 1\\cdot (-5) + 1\\cdot 12i = -5 + 12i$$$$bz_1:\\quad (1 + 4i)(-2 - 3i) = 1\\cdot (-2) + 1\\cdot (-3i) + 4i\\cdot (-2) + 4i\\cdot (-3i) = -2 - 3i - 8i - 12i^2 = -2 - 3i - 8i + 12 = 10 - 11i$$$$(-5 + 12i) + (10 - 11i) + (-5 - i) = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=-2 - 3i,\\quad z_2=1 - i"
},
{
"id":"c",
"tresc":"$z^2+z(1+i)+2i=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1,\\qquad b = 1 + i,\\qquad c = 2i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(1 + i)^2 = 1^2 + 2\\cdot 1\\cdot i + i^2 = 1 + 2i - 1 = 2i$$<p>Potem $a\\cdot c$:</p>$$1\\cdot 2i = 2i$$<p>I razy $4$:</p>$$4ac = 4\\cdot 2i = 8i$$<p>Składamy:</p>$$\\Delta = 2i - 8i = -6i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy $\\delta=a+bi$ takiego, że $\\delta^2=-6i$:</p>$$\\begin{cases}a^2-b^2=0\\\\2ab=-6\\end{cases}$$$$a^2+b^2=\\sqrt{0^2+(-6)^2}=\\sqrt{36}=6$$<p>Dodajemy pierwsze i trzecie:</p>$$2a^2=6\\quad\\Rightarrow\\quad a^2=3\\quad\\Rightarrow\\quad a=\\sqrt3$$<p>Z drugiego:</p>$$b=\\frac{-6}{2a}=\\frac{-6}{2\\sqrt3}=\\frac{-3}{\\sqrt3}=\\frac{-3\\sqrt3}{3}=-\\sqrt3$$<p>Czyli:</p>$$\\delta=\\sqrt3-\\sqrt3\\,i$$<p>Sprawdzenie:</p>$$(\\sqrt3-\\sqrt3\\,i)^2=3-2\\cdot\\sqrt3\\cdot\\sqrt3\\,i+3i^2=3-6i-3=-6i\\ \\checkmark$$"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>$-b=-1-i$, a $2a=2$.</p>$$z_1=\\frac{-1-i-(\\sqrt3-\\sqrt3\\,i)}{2}=\\frac{-1-i-\\sqrt3+\\sqrt3\\,i}{2}=\\frac{-1-\\sqrt3}{2}+\\frac{\\sqrt3-1}{2}\\,i$$$$z_2=\\frac{-1-i+\\sqrt3-\\sqrt3\\,i}{2}=\\frac{\\sqrt3-1}{2}+\\frac{-1-\\sqrt3}{2}\\,i$$"
},
{
"t":"Sprawdzenie przez wzory Viète’a",
"h":"<p>Suma rozwiązań ma dać $-b=-1-i$, a iloczyn $c=2i$. Oznaczmy $p=\\frac{-1-\\sqrt3}{2}$, $q=\\frac{\\sqrt3-1}{2}$, wtedy $z_1=p+qi$, $z_2=q+pi$.</p>$$z_1+z_2=(p+q)+(p+q)i=-1-i\\ \\checkmark$$$$z_1z_2=pq+p^2i+q^2i+pq\\,i^2=(p^2+q^2)i$$$$p^2+q^2=\\frac{4+2\\sqrt3}{4}+\\frac{4-2\\sqrt3}{4}=\\frac84=2\\quad\\Rightarrow\\quad z_1z_2=2i\\ \\checkmark$$"
}
],
"wynik":"z_1=\\frac{-1-\\sqrt3}{2}+\\frac{\\sqrt3-1}{2}\\,i,\\quad z_2=\\frac{\\sqrt3-1}{2}-\\frac{1+\\sqrt3}{2}\\,i"
},
{
"id":"d",
"tresc":"$(4-3i)z^2-(2+11i)z-(5+i)=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 4 - 3i,\\qquad b = -2 - 11i,\\qquad c = -5 - i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(-2 - 11i)^2 = (-2)^2 - 2\\cdot (-2)\\cdot 11i + (11i)^2 = 4 + 44i - 121 = -117 + 44i$$<p>Potem $a\\cdot c$:</p>$$(4 - 3i)(-5 - i) = 4\\cdot (-5) + 4\\cdot (-i) + (-3i)\\cdot (-5) + (-3i)\\cdot (-i) = -20 - 4i + 15i + 3i^2 = -20 - 4i + 15i - 3 = -23 + 11i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (-23 + 11i) = -92 + 44i$$<p>Składamy:</p>$$\\Delta = -117 + 44i - (-92 + 44i) = -25$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Liczba jest ujemna, ale w zespolonych to żaden problem, bo $i^2=-1$:</p>$$-25 = 25\\cdot(-1) = 25\\cdot i^2 = (5i)^2$$<p>Bierzemy $\\delta = 5i$.</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = 2 + 11i$ i $2a = 8 - 6i$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$2 + 11i - 5i = 2 + 6i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{2 + 6i}{8 - 6i} = \\frac{(2 + 6i)\\cdot (8 + 6i)}{(8 - 6i)\\cdot (8 + 6i)}$$$$\\text{licznik:}\\quad (2 + 6i)(8 + 6i) = 2\\cdot 8 + 2\\cdot 6i + 6i\\cdot 8 + 6i\\cdot 6i = 16 + 12i + 48i + 36i^2 = 16 + 12i + 48i - 36 = -20 + 60i$$$$\\text{mianownik:}\\quad 8^2+6^2 = 64+36 = 100$$$$\\frac{-20 + 60i}{100} = -\\frac{1}{5} + \\frac{3}{5}i$$$$z_1 = -\\frac{1}{5} + \\frac{3}{5}i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$2 + 11i + 5i = 2 + 16i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{2 + 16i}{8 - 6i} = \\frac{(2 + 16i)\\cdot (8 + 6i)}{(8 - 6i)\\cdot (8 + 6i)}$$$$\\text{licznik:}\\quad (2 + 16i)(8 + 6i) = 2\\cdot 8 + 2\\cdot 6i + 16i\\cdot 8 + 16i\\cdot 6i = 16 + 12i + 128i + 96i^2 = 16 + 12i + 128i - 96 = -80 + 140i$$$$\\text{mianownik:}\\quad 8^2+6^2 = 64+36 = 100$$$$\\frac{-80 + 140i}{100} = -\\frac{4}{5} + \\frac{7}{5}i$$$$z_2 = -\\frac{4}{5} + \\frac{7}{5}i$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=-\\frac{1}{5} + \\frac{3}{5}i$ do równania:</p>$$(-\\frac{1}{5} + \\frac{3}{5}i)^2 = (-\\frac{1}{5})^2 + 2\\cdot (-\\frac{1}{5})\\cdot \\frac{3}{5}i + (\\frac{3}{5}i)^2 = \\frac{1}{25} - \\frac{6}{25}i - \\frac{9}{25} = -\\frac{8}{25} - \\frac{6}{25}i$$$$az_1^2:\\quad (4 - 3i)(-\\frac{8}{25} - \\frac{6}{25}i) = 4\\cdot (-\\frac{8}{25}) + 4\\cdot (-\\frac{6}{25}i) + (-3i)\\cdot (-\\frac{8}{25}) + (-3i)\\cdot (-\\frac{6}{25}i) = -\\frac{32}{25} - \\frac{24}{25}i + \\frac{24}{25}i + \\frac{18}{25}i^2 = -\\frac{32}{25} - \\frac{24}{25}i + \\frac{24}{25}i - \\frac{18}{25} = -2$$$$bz_1:\\quad (-2 - 11i)(-\\frac{1}{5} + \\frac{3}{5}i) = (-2)\\cdot (-\\frac{1}{5}) + (-2)\\cdot \\frac{3}{5}i + (-11i)\\cdot (-\\frac{1}{5}) + (-11i)\\cdot \\frac{3}{5}i = \\frac{2}{5} - \\frac{6}{5}i + \\frac{11}{5}i - \\frac{33}{5}i^2 = \\frac{2}{5} - \\frac{6}{5}i + \\frac{11}{5}i + \\frac{33}{5} = 7 + i$$$$(-2) + (7 + i) + (-5 - i) = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=-\\frac{1}{5} + \\frac{3}{5}i,\\quad z_2=-\\frac{4}{5} + \\frac{7}{5}i"
}
]
},
{
"nr":4,
"tresc":"Rozwiązać równania.",
"podpunkty":[
{
"id":"a",
"tresc":"$z^4+2z^2+4=0$",
"kroki":[
{
"t":"Podstawienie $t=z^2$",
"h":"<p>Wtedy $z^4=t^2$ i mamy zwykłe równanie kwadratowe:</p>$$t^2+2t+4=0$$"
},
{
"t":"Delta",
"h":"$$\\Delta=2^2-4\\cdot1\\cdot4=4-16=-12$$$$-12=12\\cdot i^2\\quad\\Rightarrow\\quad \\delta=\\sqrt{12}\\,i=\\sqrt{4\\cdot 3}\\,i=2\\sqrt3\\,i$$"
},
{
"t":"Liczymy $t$",
"h":"$$t_1=\\frac{-2-2\\sqrt3\\,i}{2}=-1-\\sqrt3\\,i$$$$t_2=\\frac{-2+2\\sqrt3\\,i}{2}=-1+\\sqrt3\\,i$$"
},
{
"t":"Pierwiastek z $t_2=-1+\\sqrt3\\,i$",
"h":"<p>Szukamy $z=a+bi$:</p>$$\\begin{cases}a^2-b^2=-1\\\\2ab=\\sqrt3\\end{cases}$$$$a^2+b^2=\\sqrt{(-1)^2+(\\sqrt3)^2}=\\sqrt{1+3}=2$$<p>Dodajemy pierwsze i trzecie:</p>$$2a^2=1\\quad\\Rightarrow\\quad a^2=\\frac12\\quad\\Rightarrow\\quad a=\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}$$<p>Z drugiego:</p>$$b=\\frac{\\sqrt3}{2a}=\\frac{\\sqrt3}{\\sqrt2}=\\frac{\\sqrt6}{2}$$<p>Pierwiastki są dwa, liczba i ona sama z minusem:</p>$$z=\\frac{\\sqrt2}{2}+\\frac{\\sqrt6}{2}i\\quad\\text{lub}\\quad z=-\\frac{\\sqrt2}{2}-\\frac{\\sqrt6}{2}i$$"
},
{
"t":"Pierwiastek z $t_1=-1-\\sqrt3\\,i$",
"h":"<p>Wszystko tak samo, tylko $2ab=-\\sqrt3$, więc $b$ zmienia znak:</p>$$z=\\frac{\\sqrt2}{2}-\\frac{\\sqrt6}{2}i\\quad\\text{lub}\\quad z=-\\frac{\\sqrt2}{2}+\\frac{\\sqrt6}{2}i$$"
},
{
"t":"Sprawdzenie jednego z nich",
"h":"$$\\left(\\frac{\\sqrt2}{2}+\\frac{\\sqrt6}{2}i\\right)^2=\\frac24+2\\cdot\\frac{\\sqrt2}{2}\\cdot\\frac{\\sqrt6}{2}i-\\frac64=-1+\\frac{\\sqrt{12}}{2}i=-1+\\sqrt3\\,i=t_2\\ \\checkmark$$"
}
],
"wynik":"z=\\frac{\\sqrt2}{2}\\pm\\frac{\\sqrt6}{2}i\\quad\\text{lub}\\quad z=-\\frac{\\sqrt2}{2}\\pm\\frac{\\sqrt6}{2}i"
},
{
"id":"b",
"tresc":"$z^4+(15+7i)z^2+8=0$",
"kroki":[
{
"t":"Podstawienie $t=z^2$",
"h":"$$t^2+(15+7i)t+8=0$$"
},
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $at^2+bt+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1,\\qquad b = 15 + 7i,\\qquad c = 8$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(15 + 7i)^2 = 15^2 + 2\\cdot 15\\cdot 7i + (7i)^2 = 225 + 210i - 49 = 176 + 210i$$<p>Potem $a\\cdot c$:</p>$$1\\cdot 8 = 8$$<p>I razy $4$:</p>$$4ac = 4\\cdot 8 = 32$$<p>Składamy:</p>$$\\Delta = 176 + 210i - 32 = 144 + 210i$$"
},
{
"t":"Pierwiastek z delty (tu liczby są brzydkie)",
"h":"<p>Metoda ta sama co zawsze, tylko nic się ładnie nie wyciąga.</p>$$\\begin{cases}a^2-b^2=144\\\\2ab=210\\end{cases}$$$$a^2+b^2=\\sqrt{144^2+210^2}=\\sqrt{20736+44100}=\\sqrt{64836}=\\sqrt{36\\cdot1801}=6\\sqrt{1801}\\approx 254{,}6292$$<p>Dodajemy i odejmujemy pierwsze równanie:</p>$$a^2=\\frac{6\\sqrt{1801}+144}{2}=3\\sqrt{1801}+72\\approx 199{,}3146\\quad\\Rightarrow\\quad a\\approx 14{,}1179$$$$b^2=\\frac{6\\sqrt{1801}-144}{2}=3\\sqrt{1801}-72\\approx 55{,}3146\\quad\\Rightarrow\\quad b\\approx 7{,}4374$$<p>$2ab=210>0$, więc $a$ i $b$ mają ten sam znak:</p>$$\\delta=\\sqrt{3\\sqrt{1801}+72}+i\\sqrt{3\\sqrt{1801}-72}\\approx 14{,}1179+7{,}4374i$$"
},
{
"t":"Liczymy $t_1$ i $t_2$",
"h":"$$t_1=\\frac{-15-7i-\\delta}{2}\\approx\\frac{-29{,}1179-14{,}4374i}{2}\\approx -14{,}5589 - 7{,}2187i$$$$t_2=\\frac{-15-7i+\\delta}{2}\\approx\\frac{-0{,}8821+0{,}4374i}{2}\\approx -0{,}4411 + 0{,}2187i$$"
},
{
"t":"Pierwiastki z $t_1$",
"h":"<p>Szukamy $z=a+bi$, dla którego $z^2=-14{,}5589 - 7{,}2187i$. Liczymy na przybliżeniach:</p>$$a^2+b^2=\\sqrt{(-14{,}5589)^2+(-7{,}2187)^2}\\approx 16{,}2503$$$$a^2=\\frac{16{,}2503+(-14{,}5589)}{2}\\approx 0{,}8457\\quad\\Rightarrow\\quad a\\approx 0{,}9196$$$$b=\\frac{-7{,}2187}{2a}=\\frac{-7{,}2187}{2\\cdot 0{,}9196}\\approx -3{,}9249$$$$z\\approx 0{,}92 - 3{,}925i\\quad\\text{lub}\\quad z\\approx -0{,}92 + 3{,}925i$$"
},
{
"t":"Pierwiastki z $t_2$",
"h":"<p>Szukamy $z=a+bi$, dla którego $z^2=-0{,}4411 + 0{,}2187i$. Liczymy na przybliżeniach:</p>$$a^2+b^2=\\sqrt{(-0{,}4411)^2+(0{,}2187)^2}\\approx 0{,}4923$$$$a^2=\\frac{0{,}4923+(-0{,}4411)}{2}\\approx 0{,}0256\\quad\\Rightarrow\\quad a\\approx 0{,}1601$$$$b=\\frac{0{,}2187}{2a}=\\frac{0{,}2187}{2\\cdot 0{,}1601}\\approx 0{,}6831$$$$z\\approx 0{,}16 + 0{,}683i\\quad\\text{lub}\\quad z\\approx -0{,}16 - 0{,}683i$$"
}
],
"wynik":"z\\approx\\pm(0{,}92 - 3{,}925i)\\quad\\text{lub}\\quad z\\approx\\pm(0{,}16 + 0{,}683i)",
"uwaga":"Delta wychodzi tu paskudna, więc przykład prawdopodobnie ma literówkę w treści. Rozwiązanie jest dla równania dokładnie takiego, jak w PDF-ie: dokładna jest delta i $\\delta$, a końcówka to przybliżenia."
},
{
"id":"c",
"tresc":"$z^4-(18+4i)z^2+77-36i=0$",
"kroki":[
{
"t":"Podstawienie $t=z^2$",
"h":"$$t^2-(18+4i)t+77-36i=0$$"
},
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $at^2+bt+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1,\\qquad b = -18 - 4i,\\qquad c = 77 - 36i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(-18 - 4i)^2 = (-18)^2 - 2\\cdot (-18)\\cdot 4i + (4i)^2 = 324 + 144i - 16 = 308 + 144i$$<p>Potem $a\\cdot c$:</p>$$1\\cdot (77 - 36i) = 1\\cdot 77 + 1\\cdot (-36i) = 77 - 36i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (77 - 36i) = 308 - 144i$$<p>Składamy:</p>$$\\Delta = 308 + 144i - (308 - 144i) = 288i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $288i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = 0\\\\ 2ab = 288\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{0^2+288^2} = \\sqrt{0+82944} = \\sqrt{82944} = 288$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 288 + 0 = 288\\quad\\Rightarrow\\quad a^2 = 144\\quad\\Rightarrow\\quad a = 12\\ \\text{lub}\\ a=-12$$<p>Bierzemy $a=12$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=288$:</p>$$2\\cdot 12\\cdot b = 288\\quad\\Rightarrow\\quad b = \\frac{288}{24} = 12$$<p>Czyli $\\delta = 12 + 12i$. Sprawdzenie: $(12 + 12i)^2 = 12^2 + 2\\cdot 12\\cdot 12i + (12i)^2 = 144 + 288i - 144 = 288i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $t_1=\\frac{-b-\\delta}{2a}$ oraz $t_2=\\frac{-b+\\delta}{2a}$. U nas $-b = 18 + 4i$ i $2a = 2$.</p><p><b>$t_1$</b>, najpierw góra ułamka:</p>$$18 + 4i - (12 + 12i) = 6 - 8i$$<p>Dzielimy:</p>$$\\frac{6 - 8i}{2} = 3 - 4i$$$$t_1 = 3 - 4i$$<p><b>$t_2$</b>, najpierw góra ułamka:</p>$$18 + 4i + (12 + 12i) = 30 + 16i$$<p>Dzielimy:</p>$$\\frac{30 + 16i}{2} = 15 + 8i$$$$t_2 = 15 + 8i$$"
},
{
"t":"Sprawdzenie dla $t_1$",
"h":"<p>Wstawiamy $t_1=3 - 4i$ do równania:</p>$$(3 - 4i)^2 = 3^2 - 2\\cdot 3\\cdot 4i + (4i)^2 = 9 - 24i - 16 = -7 - 24i$$$$at_1^2:\\quad 1\\cdot (-7 - 24i) = 1\\cdot (-7) + 1\\cdot (-24i) = -7 - 24i$$$$bt_1:\\quad (-18 - 4i)(3 - 4i) = (-18)\\cdot 3 + (-18)\\cdot (-4i) + (-4i)\\cdot 3 + (-4i)\\cdot (-4i) = -54 + 72i - 12i + 16i^2 = -54 + 72i - 12i - 16 = -70 + 60i$$$$(-7 - 24i) + (-70 + 60i) + (77 - 36i) = 0\\ \\checkmark$$"
},
{
"t":"Pierwiastek z $t_1=3 - 4i$",
"h":"<p>Szukamy liczby $z = a+bi$, której kwadrat to $3 - 4i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = 3\\\\ 2ab = -4\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{3^2+(-4)^2} = \\sqrt{9+16} = \\sqrt{25} = 5$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 5 + 3 = 8\\quad\\Rightarrow\\quad a^2 = 4\\quad\\Rightarrow\\quad a = 2\\ \\text{lub}\\ a=-2$$<p>Bierzemy $a=2$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=-4$:</p>$$2\\cdot 2\\cdot b = -4\\quad\\Rightarrow\\quad b = \\frac{-4}{4} = -1$$<p>Czyli $z = 2 - i$. Sprawdzenie: $(2 - i)^2 = 2^2 - 2\\cdot 2\\cdot i + i^2 = 4 - 4i - 1 = 3 - 4i\\ \\checkmark$</p>$$z=2 - i\\quad\\text{lub}\\quad z=-2 + i$$"
},
{
"t":"Pierwiastek z $t_2=15 + 8i$",
"h":"<p>Szukamy liczby $z = a+bi$, której kwadrat to $15 + 8i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = 15\\\\ 2ab = 8\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{15^2+8^2} = \\sqrt{225+64} = \\sqrt{289} = 17$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 17 + 15 = 32\\quad\\Rightarrow\\quad a^2 = 16\\quad\\Rightarrow\\quad a = 4\\ \\text{lub}\\ a=-4$$<p>Bierzemy $a=4$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=8$:</p>$$2\\cdot 4\\cdot b = 8\\quad\\Rightarrow\\quad b = \\frac{8}{8} = 1$$<p>Czyli $z = 4 + i$. Sprawdzenie: $(4 + i)^2 = 4^2 + 2\\cdot 4\\cdot i + i^2 = 16 + 8i - 1 = 15 + 8i\\ \\checkmark$</p>$$z=4 + i\\quad\\text{lub}\\quad z=-4 - i$$"
}
],
"wynik":"z\\in\\{2 - i,\\ -2 + i,\\ 4 + i,\\ -4 - i\\}"
}
],
"wstep":"Wszystkie są <b>dwukwadratowe</b>: jest $z^4$ i $z^2$, a nie ma $z^3$ ani $z$. Zawsze zaczynamy od $t=z^2$."
},
{
"nr":5,
"tresc":"Rozwiązać równania.",
"podpunkty":[
{
"id":"a",
"tresc":"$(1+i)z^2-(3+7i)z+10i=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1 + i,\\qquad b = -3 - 7i,\\qquad c = 10i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(-3 - 7i)^2 = (-3)^2 - 2\\cdot (-3)\\cdot 7i + (7i)^2 = 9 + 42i - 49 = -40 + 42i$$<p>Potem $a\\cdot c$:</p>$$(1 + i)\\cdot 10i = 1\\cdot 10i + i\\cdot 10i = 10i + 10i^2 = 10i - 10 = -10 + 10i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (-10 + 10i) = -40 + 40i$$<p>Składamy:</p>$$\\Delta = -40 + 42i - (-40 + 40i) = 2i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $2i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = 0\\\\ 2ab = 2\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{0^2+2^2} = \\sqrt{0+4} = \\sqrt{4} = 2$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 2 + 0 = 2\\quad\\Rightarrow\\quad a^2 = 1\\quad\\Rightarrow\\quad a = 1\\ \\text{lub}\\ a=-1$$<p>Bierzemy $a=1$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=2$:</p>$$2\\cdot 1\\cdot b = 2\\quad\\Rightarrow\\quad b = \\frac{2}{2} = 1$$<p>Czyli $\\delta = 1 + i$. Sprawdzenie: $(1 + i)^2 = 1^2 + 2\\cdot 1\\cdot i + i^2 = 1 + 2i - 1 = 2i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = 3 + 7i$ i $2a = 2 + 2i$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$3 + 7i - (1 + i) = 2 + 6i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{2 + 6i}{2 + 2i} = \\frac{(2 + 6i)\\cdot (2 - 2i)}{(2 + 2i)\\cdot (2 - 2i)}$$$$\\text{licznik:}\\quad (2 + 6i)(2 - 2i) = 2\\cdot 2 + 2\\cdot (-2i) + 6i\\cdot 2 + 6i\\cdot (-2i) = 4 - 4i + 12i - 12i^2 = 4 - 4i + 12i + 12 = 16 + 8i$$$$\\text{mianownik:}\\quad 2^2+2^2 = 4+4 = 8$$$$\\frac{16 + 8i}{8} = 2 + i$$$$z_1 = 2 + i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$3 + 7i + (1 + i) = 4 + 8i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{4 + 8i}{2 + 2i} = \\frac{(4 + 8i)\\cdot (2 - 2i)}{(2 + 2i)\\cdot (2 - 2i)}$$$$\\text{licznik:}\\quad (4 + 8i)(2 - 2i) = 4\\cdot 2 + 4\\cdot (-2i) + 8i\\cdot 2 + 8i\\cdot (-2i) = 8 - 8i + 16i - 16i^2 = 8 - 8i + 16i + 16 = 24 + 8i$$$$\\text{mianownik:}\\quad 2^2+2^2 = 4+4 = 8$$$$\\frac{24 + 8i}{8} = 3 + i$$$$z_2 = 3 + i$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=2 + i$ do równania:</p>$$(2 + i)^2 = 2^2 + 2\\cdot 2\\cdot i + i^2 = 4 + 4i - 1 = 3 + 4i$$$$az_1^2:\\quad (1 + i)(3 + 4i) = 1\\cdot 3 + 1\\cdot 4i + i\\cdot 3 + i\\cdot 4i = 3 + 4i + 3i + 4i^2 = 3 + 4i + 3i - 4 = -1 + 7i$$$$bz_1:\\quad (-3 - 7i)(2 + i) = (-3)\\cdot 2 + (-3)\\cdot i + (-7i)\\cdot 2 + (-7i)\\cdot i = -6 - 3i - 14i - 7i^2 = -6 - 3i - 14i + 7 = 1 - 17i$$$$(-1 + 7i) + (1 - 17i) + 10i = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=2 + i,\\quad z_2=3 + i"
},
{
"id":"b",
"tresc":"$(1+2i)z^2-(-1+8i)z+(-5+5i)=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1 + 2i,\\qquad b = 1 - 8i,\\qquad c = -5 + 5i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(1 - 8i)^2 = 1^2 - 2\\cdot 1\\cdot 8i + (8i)^2 = 1 - 16i - 64 = -63 - 16i$$<p>Potem $a\\cdot c$:</p>$$(1 + 2i)(-5 + 5i) = 1\\cdot (-5) + 1\\cdot 5i + 2i\\cdot (-5) + 2i\\cdot 5i = -5 + 5i - 10i + 10i^2 = -5 + 5i - 10i - 10 = -15 - 5i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (-15 - 5i) = -60 - 20i$$<p>Składamy:</p>$$\\Delta = -63 - 16i - (-60 - 20i) = -3 + 4i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $-3 + 4i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = -3\\\\ 2ab = 4\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{(-3)^2+4^2} = \\sqrt{9+16} = \\sqrt{25} = 5$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 5 + (-3) = 2\\quad\\Rightarrow\\quad a^2 = 1\\quad\\Rightarrow\\quad a = 1\\ \\text{lub}\\ a=-1$$<p>Bierzemy $a=1$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=4$:</p>$$2\\cdot 1\\cdot b = 4\\quad\\Rightarrow\\quad b = \\frac{4}{2} = 2$$<p>Czyli $\\delta = 1 + 2i$. Sprawdzenie: $(1 + 2i)^2 = 1^2 + 2\\cdot 1\\cdot 2i + (2i)^2 = 1 + 4i - 4 = -3 + 4i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = -1 + 8i$ i $2a = 2 + 4i$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$-1 + 8i - (1 + 2i) = -2 + 6i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{-2 + 6i}{2 + 4i} = \\frac{(-2 + 6i)\\cdot (2 - 4i)}{(2 + 4i)\\cdot (2 - 4i)}$$$$\\text{licznik:}\\quad (-2 + 6i)(2 - 4i) = (-2)\\cdot 2 + (-2)\\cdot (-4i) + 6i\\cdot 2 + 6i\\cdot (-4i) = -4 + 8i + 12i - 24i^2 = -4 + 8i + 12i + 24 = 20 + 20i$$$$\\text{mianownik:}\\quad 2^2+4^2 = 4+16 = 20$$$$\\frac{20 + 20i}{20} = 1 + i$$$$z_1 = 1 + i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$-1 + 8i + (1 + 2i) = 10i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{10i}{2 + 4i} = \\frac{10i\\cdot (2 - 4i)}{(2 + 4i)\\cdot (2 - 4i)}$$$$\\text{licznik:}\\quad 10i\\cdot (2 - 4i) = 10i\\cdot 2 + 10i\\cdot (-4i) = 20i - 40i^2 = 20i + 40 = 40 + 20i$$$$\\text{mianownik:}\\quad 2^2+4^2 = 4+16 = 20$$$$\\frac{40 + 20i}{20} = 2 + i$$$$z_2 = 2 + i$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=1 + i$ do równania:</p>$$(1 + i)^2 = 1^2 + 2\\cdot 1\\cdot i + i^2 = 1 + 2i - 1 = 2i$$$$az_1^2:\\quad (1 + 2i)\\cdot 2i = 1\\cdot 2i + 2i\\cdot 2i = 2i + 4i^2 = 2i - 4 = -4 + 2i$$$$bz_1:\\quad (1 - 8i)(1 + i) = 1\\cdot 1 + 1\\cdot i + (-8i)\\cdot 1 + (-8i)\\cdot i = 1 + i - 8i - 8i^2 = 1 + i - 8i + 8 = 9 - 7i$$$$(-4 + 2i) + (9 - 7i) + (-5 + 5i) = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=1 + i,\\quad z_2=2 + i"
},
{
"id":"c",
"tresc":"$(1+2i)z^2-(1+7i)z+(-2+6i)=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1 + 2i,\\qquad b = -1 - 7i,\\qquad c = -2 + 6i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(-1 - 7i)^2 = (-1)^2 - 2\\cdot (-1)\\cdot 7i + (7i)^2 = 1 + 14i - 49 = -48 + 14i$$<p>Potem $a\\cdot c$:</p>$$(1 + 2i)(-2 + 6i) = 1\\cdot (-2) + 1\\cdot 6i + 2i\\cdot (-2) + 2i\\cdot 6i = -2 + 6i - 4i + 12i^2 = -2 + 6i - 4i - 12 = -14 + 2i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (-14 + 2i) = -56 + 8i$$<p>Składamy:</p>$$\\Delta = -48 + 14i - (-56 + 8i) = 8 + 6i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $8 + 6i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = 8\\\\ 2ab = 6\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{8^2+6^2} = \\sqrt{64+36} = \\sqrt{100} = 10$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 10 + 8 = 18\\quad\\Rightarrow\\quad a^2 = 9\\quad\\Rightarrow\\quad a = 3\\ \\text{lub}\\ a=-3$$<p>Bierzemy $a=3$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=6$:</p>$$2\\cdot 3\\cdot b = 6\\quad\\Rightarrow\\quad b = \\frac{6}{6} = 1$$<p>Czyli $\\delta = 3 + i$. Sprawdzenie: $(3 + i)^2 = 3^2 + 2\\cdot 3\\cdot i + i^2 = 9 + 6i - 1 = 8 + 6i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = 1 + 7i$ i $2a = 2 + 4i$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$1 + 7i - (3 + i) = -2 + 6i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{-2 + 6i}{2 + 4i} = \\frac{(-2 + 6i)\\cdot (2 - 4i)}{(2 + 4i)\\cdot (2 - 4i)}$$$$\\text{licznik:}\\quad (-2 + 6i)(2 - 4i) = (-2)\\cdot 2 + (-2)\\cdot (-4i) + 6i\\cdot 2 + 6i\\cdot (-4i) = -4 + 8i + 12i - 24i^2 = -4 + 8i + 12i + 24 = 20 + 20i$$$$\\text{mianownik:}\\quad 2^2+4^2 = 4+16 = 20$$$$\\frac{20 + 20i}{20} = 1 + i$$$$z_1 = 1 + i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$1 + 7i + (3 + i) = 4 + 8i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{4 + 8i}{2 + 4i} = \\frac{(4 + 8i)\\cdot (2 - 4i)}{(2 + 4i)\\cdot (2 - 4i)}$$$$\\text{licznik:}\\quad (4 + 8i)(2 - 4i) = 4\\cdot 2 + 4\\cdot (-4i) + 8i\\cdot 2 + 8i\\cdot (-4i) = 8 - 16i + 16i - 32i^2 = 8 - 16i + 16i + 32 = 40$$$$\\text{mianownik:}\\quad 2^2+4^2 = 4+16 = 20$$$$\\frac{40}{20} = 2$$$$z_2 = 2$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=1 + i$ do równania:</p>$$(1 + i)^2 = 1^2 + 2\\cdot 1\\cdot i + i^2 = 1 + 2i - 1 = 2i$$$$az_1^2:\\quad (1 + 2i)\\cdot 2i = 1\\cdot 2i + 2i\\cdot 2i = 2i + 4i^2 = 2i - 4 = -4 + 2i$$$$bz_1:\\quad (-1 - 7i)(1 + i) = (-1)\\cdot 1 + (-1)\\cdot i + (-7i)\\cdot 1 + (-7i)\\cdot i = -1 - i - 7i - 7i^2 = -1 - i - 7i + 7 = 6 - 8i$$$$(-4 + 2i) + (6 - 8i) + (-2 + 6i) = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=1 + i,\\quad z_2=2"
},
{
"id":"d",
"tresc":"$(1+i)z^2-(1+5i)z+(-2+6i)=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1 + i,\\qquad b = -1 - 5i,\\qquad c = -2 + 6i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(-1 - 5i)^2 = (-1)^2 - 2\\cdot (-1)\\cdot 5i + (5i)^2 = 1 + 10i - 25 = -24 + 10i$$<p>Potem $a\\cdot c$:</p>$$(1 + i)(-2 + 6i) = 1\\cdot (-2) + 1\\cdot 6i + i\\cdot (-2) + i\\cdot 6i = -2 + 6i - 2i + 6i^2 = -2 + 6i - 2i - 6 = -8 + 4i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (-8 + 4i) = -32 + 16i$$<p>Składamy:</p>$$\\Delta = -24 + 10i - (-32 + 16i) = 8 - 6i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $8 - 6i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = 8\\\\ 2ab = -6\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{8^2+(-6)^2} = \\sqrt{64+36} = \\sqrt{100} = 10$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 10 + 8 = 18\\quad\\Rightarrow\\quad a^2 = 9\\quad\\Rightarrow\\quad a = 3\\ \\text{lub}\\ a=-3$$<p>Bierzemy $a=3$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=-6$:</p>$$2\\cdot 3\\cdot b = -6\\quad\\Rightarrow\\quad b = \\frac{-6}{6} = -1$$<p>Czyli $\\delta = 3 - i$. Sprawdzenie: $(3 - i)^2 = 3^2 - 2\\cdot 3\\cdot i + i^2 = 9 - 6i - 1 = 8 - 6i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = 1 + 5i$ i $2a = 2 + 2i$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$1 + 5i - (3 - i) = -2 + 6i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{-2 + 6i}{2 + 2i} = \\frac{(-2 + 6i)\\cdot (2 - 2i)}{(2 + 2i)\\cdot (2 - 2i)}$$$$\\text{licznik:}\\quad (-2 + 6i)(2 - 2i) = (-2)\\cdot 2 + (-2)\\cdot (-2i) + 6i\\cdot 2 + 6i\\cdot (-2i) = -4 + 4i + 12i - 12i^2 = -4 + 4i + 12i + 12 = 8 + 16i$$$$\\text{mianownik:}\\quad 2^2+2^2 = 4+4 = 8$$$$\\frac{8 + 16i}{8} = 1 + 2i$$$$z_1 = 1 + 2i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$1 + 5i + (3 - i) = 4 + 4i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{4 + 4i}{2 + 2i} = \\frac{(4 + 4i)\\cdot (2 - 2i)}{(2 + 2i)\\cdot (2 - 2i)}$$$$\\text{licznik:}\\quad (4 + 4i)(2 - 2i) = 4\\cdot 2 + 4\\cdot (-2i) + 4i\\cdot 2 + 4i\\cdot (-2i) = 8 - 8i + 8i - 8i^2 = 8 - 8i + 8i + 8 = 16$$$$\\text{mianownik:}\\quad 2^2+2^2 = 4+4 = 8$$$$\\frac{16}{8} = 2$$$$z_2 = 2$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=1 + 2i$ do równania:</p>$$(1 + 2i)^2 = 1^2 + 2\\cdot 1\\cdot 2i + (2i)^2 = 1 + 4i - 4 = -3 + 4i$$$$az_1^2:\\quad (1 + i)(-3 + 4i) = 1\\cdot (-3) + 1\\cdot 4i + i\\cdot (-3) + i\\cdot 4i = -3 + 4i - 3i + 4i^2 = -3 + 4i - 3i - 4 = -7 + i$$$$bz_1:\\quad (-1 - 5i)(1 + 2i) = (-1)\\cdot 1 + (-1)\\cdot 2i + (-5i)\\cdot 1 + (-5i)\\cdot 2i = -1 - 2i - 5i - 10i^2 = -1 - 2i - 5i + 10 = 9 - 7i$$$$(-7 + i) + (9 - 7i) + (-2 + 6i) = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=1 + 2i,\\quad z_2=2"
},
{
"id":"e",
"tresc":"$(1-i)z^2-(7+3i)z+10i=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1 - i,\\qquad b = -7 - 3i,\\qquad c = 10i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(-7 - 3i)^2 = (-7)^2 - 2\\cdot (-7)\\cdot 3i + (3i)^2 = 49 + 42i - 9 = 40 + 42i$$<p>Potem $a\\cdot c$:</p>$$(1 - i)\\cdot 10i = 1\\cdot 10i + (-i)\\cdot 10i = 10i - 10i^2 = 10i + 10 = 10 + 10i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (10 + 10i) = 40 + 40i$$<p>Składamy:</p>$$\\Delta = 40 + 42i - (40 + 40i) = 2i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $2i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = 0\\\\ 2ab = 2\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{0^2+2^2} = \\sqrt{0+4} = \\sqrt{4} = 2$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 2 + 0 = 2\\quad\\Rightarrow\\quad a^2 = 1\\quad\\Rightarrow\\quad a = 1\\ \\text{lub}\\ a=-1$$<p>Bierzemy $a=1$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=2$:</p>$$2\\cdot 1\\cdot b = 2\\quad\\Rightarrow\\quad b = \\frac{2}{2} = 1$$<p>Czyli $\\delta = 1 + i$. Sprawdzenie: $(1 + i)^2 = 1^2 + 2\\cdot 1\\cdot i + i^2 = 1 + 2i - 1 = 2i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = 7 + 3i$ i $2a = 2 - 2i$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$7 + 3i - (1 + i) = 6 + 2i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{6 + 2i}{2 - 2i} = \\frac{(6 + 2i)\\cdot (2 + 2i)}{(2 - 2i)\\cdot (2 + 2i)}$$$$\\text{licznik:}\\quad (6 + 2i)(2 + 2i) = 6\\cdot 2 + 6\\cdot 2i + 2i\\cdot 2 + 2i\\cdot 2i = 12 + 12i + 4i + 4i^2 = 12 + 12i + 4i - 4 = 8 + 16i$$$$\\text{mianownik:}\\quad 2^2+2^2 = 4+4 = 8$$$$\\frac{8 + 16i}{8} = 1 + 2i$$$$z_1 = 1 + 2i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$7 + 3i + (1 + i) = 8 + 4i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{8 + 4i}{2 - 2i} = \\frac{(8 + 4i)\\cdot (2 + 2i)}{(2 - 2i)\\cdot (2 + 2i)}$$$$\\text{licznik:}\\quad (8 + 4i)(2 + 2i) = 8\\cdot 2 + 8\\cdot 2i + 4i\\cdot 2 + 4i\\cdot 2i = 16 + 16i + 8i + 8i^2 = 16 + 16i + 8i - 8 = 8 + 24i$$$$\\text{mianownik:}\\quad 2^2+2^2 = 4+4 = 8$$$$\\frac{8 + 24i}{8} = 1 + 3i$$$$z_2 = 1 + 3i$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=1 + 2i$ do równania:</p>$$(1 + 2i)^2 = 1^2 + 2\\cdot 1\\cdot 2i + (2i)^2 = 1 + 4i - 4 = -3 + 4i$$$$az_1^2:\\quad (1 - i)(-3 + 4i) = 1\\cdot (-3) + 1\\cdot 4i + (-i)\\cdot (-3) + (-i)\\cdot 4i = -3 + 4i + 3i - 4i^2 = -3 + 4i + 3i + 4 = 1 + 7i$$$$bz_1:\\quad (-7 - 3i)(1 + 2i) = (-7)\\cdot 1 + (-7)\\cdot 2i + (-3i)\\cdot 1 + (-3i)\\cdot 2i = -7 - 14i - 3i - 6i^2 = -7 - 14i - 3i + 6 = -1 - 17i$$$$(1 + 7i) + (-1 - 17i) + 10i = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=1 + 2i,\\quad z_2=1 + 3i"
},
{
"id":"f",
"tresc":"$(1-2i)z^2-(4+7i)z+(7+i)=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1 - 2i,\\qquad b = -4 - 7i,\\qquad c = 7 + i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(-4 - 7i)^2 = (-4)^2 - 2\\cdot (-4)\\cdot 7i + (7i)^2 = 16 + 56i - 49 = -33 + 56i$$<p>Potem $a\\cdot c$:</p>$$(1 - 2i)(7 + i) = 1\\cdot 7 + 1\\cdot i + (-2i)\\cdot 7 + (-2i)\\cdot i = 7 + i - 14i - 2i^2 = 7 + i - 14i + 2 = 9 - 13i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (9 - 13i) = 36 - 52i$$<p>Składamy:</p>$$\\Delta = -33 + 56i - (36 - 52i) = -69 + 108i$$"
},
{
"t":"Pierwiastek z delty (brzydkie liczby)",
"h":"$$\\begin{cases}a^2-b^2=-69\\\\2ab=108\\end{cases}$$$$a^2+b^2=\\sqrt{(-69)^2+108^2}=\\sqrt{4761+11664}=\\sqrt{16425}=\\sqrt{225\\cdot73}=15\\sqrt{73}\\approx 128{,}1601$$<p>Dodajemy pierwsze równanie, a potem je odejmujemy:</p>$$a^2=\\frac{15\\sqrt{73}-69}{2}\\approx 29{,}5800\\quad\\Rightarrow\\quad a\\approx 5{,}4388$$$$b^2=\\frac{15\\sqrt{73}+69}{2}\\approx 98{,}5800\\quad\\Rightarrow\\quad b\\approx 9{,}9287$$<p>$2ab=108>0$, więc oba mają ten sam znak:</p>$$\\delta=\\sqrt{\\frac{15\\sqrt{73}-69}{2}}+i\\sqrt{\\frac{15\\sqrt{73}+69}{2}}\\approx 5{,}4388 + 9{,}9287i$$"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>$-b=4+7i$, a $2a=2-4i$. Mnożymy górę i dół przez sprzężenie $2+4i$. Mianownik: $2^2+4^2=4+16=20$.</p>$$z_1=\\frac{4+7i-\\delta}{2-4i}\\approx\\frac{-1{,}4388 - 2{,}9287i}{2-4i}=\\frac{(-1{,}4388 - 2{,}9287i)(2+4i)}{20}\\approx\\frac{8{,}8375 - 11{,}6125i}{20}\\approx 0{,}442 - 0{,}581i$$$$z_2=\\frac{4+7i+\\delta}{2-4i}\\approx\\frac{9{,}4388 + 16{,}9287i}{2-4i}=\\frac{(9{,}4388 + 16{,}9287i)(2+4i)}{20}\\approx\\frac{-48{,}8375 + 71{,}6125i}{20}\\approx -2{,}442 + 3{,}581i$$"
}
],
"wynik":"z_1\\approx 0{,}442 - 0{,}581i,\\quad z_2\\approx -2{,}442 + 3{,}581i",
"uwaga":"W tym jednym przykładzie delta nie ma ładnego pierwiastka (w pozostałych sześciu ma), więc prawdopodobnie w treści jest literówka. Rozwiązanie jest dla równania dokładnie z PDF-a."
},
{
"id":"g",
"tresc":"$(1+i)z^2-(3+3i)z+(4+2i)=0$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$",
"h":"<p>To zwykłe równanie kwadratowe $az^2+bz+c=0$, tylko z liczbami zespolonymi. Uważaj na minusy: należą do liczby.</p>$$a = 1 + i,\\qquad b = -3 - 3i,\\qquad c = 4 + 2i$$"
},
{
"t":"Liczymy deltę",
"h":"<p>Wzór: $\\Delta = b^2-4ac$. Liczymy po kawałku.</p><p>Najpierw $b^2$:</p>$$(-3 - 3i)^2 = (-3)^2 - 2\\cdot (-3)\\cdot 3i + (3i)^2 = 9 + 18i - 9 = 18i$$<p>Potem $a\\cdot c$:</p>$$(1 + i)(4 + 2i) = 1\\cdot 4 + 1\\cdot 2i + i\\cdot 4 + i\\cdot 2i = 4 + 2i + 4i + 2i^2 = 4 + 2i + 4i - 2 = 2 + 6i$$<p>I razy $4$:</p>$$4ac = 4\\cdot (2 + 6i) = 8 + 24i$$<p>Składamy:</p>$$\\Delta = 18i - (8 + 24i) = -8 - 6i$$"
},
{
"t":"Liczymy pierwiastek z delty",
"h":"<p>Szukamy liczby $\\delta = a+bi$, której kwadrat to $-8 - 6i$. Ponieważ $(a+bi)^2 = (a^2-b^2) + 2ab\\,i$, to musi być:</p>$$\\begin{cases} a^2-b^2 = -8\\\\ 2ab = -6\\end{cases}$$<p>Trzecie równanie bierzemy z długości (modułu) liczby:</p>$$a^2+b^2 = \\sqrt{(-8)^2+(-6)^2} = \\sqrt{64+36} = \\sqrt{100} = 10$$<p>Dodajemy pierwsze i trzecie równanie ($b^2$ się skraca):</p>$$2a^2 = 10 + (-8) = 2\\quad\\Rightarrow\\quad a^2 = 1\\quad\\Rightarrow\\quad a = 1\\ \\text{lub}\\ a=-1$$<p>Bierzemy $a=1$ (druga możliwość da tę samą liczbę z minusem). Z równania $2ab=-6$:</p>$$2\\cdot 1\\cdot b = -6\\quad\\Rightarrow\\quad b = \\frac{-6}{2} = -3$$<p>Czyli $\\delta = 1 - 3i$. Sprawdzenie: $(1 - 3i)^2 = 1^2 - 2\\cdot 1\\cdot 3i + (3i)^2 = 1 - 6i - 9 = -8 - 6i\\ \\checkmark$</p>"
},
{
"t":"Liczymy rozwiązania",
"h":"<p>Wzory: $z_1=\\frac{-b-\\delta}{2a}$ oraz $z_2=\\frac{-b+\\delta}{2a}$. U nas $-b = 3 + 3i$ i $2a = 2 + 2i$.</p><p><b>$z_1$</b>, najpierw góra ułamka:</p>$$3 + 3i - (1 - 3i) = 2 + 6i$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{2 + 6i}{2 + 2i} = \\frac{(2 + 6i)\\cdot (2 - 2i)}{(2 + 2i)\\cdot (2 - 2i)}$$$$\\text{licznik:}\\quad (2 + 6i)(2 - 2i) = 2\\cdot 2 + 2\\cdot (-2i) + 6i\\cdot 2 + 6i\\cdot (-2i) = 4 - 4i + 12i - 12i^2 = 4 - 4i + 12i + 12 = 16 + 8i$$$$\\text{mianownik:}\\quad 2^2+2^2 = 4+4 = 8$$$$\\frac{16 + 8i}{8} = 2 + i$$$$z_1 = 2 + i$$<p><b>$z_2$</b>, najpierw góra ułamka:</p>$$3 + 3i + (1 - 3i) = 4$$<p>Dzielimy. Żeby pozbyć się $i$ z mianownika, mnożymy górę i dół przez liczbę <b>sprzężoną</b> do mianownika (ta sama, tylko ze zmienionym znakiem przy $i$):</p>$$\\frac{4}{2 + 2i} = \\frac{4\\cdot (2 - 2i)}{(2 + 2i)\\cdot (2 - 2i)}$$$$\\text{licznik:}\\quad 4\\cdot (2 - 2i) = 4\\cdot 2 + 4\\cdot (-2i) = 8 - 8i$$$$\\text{mianownik:}\\quad 2^2+2^2 = 4+4 = 8$$$$\\frac{8 - 8i}{8} = 1 - i$$$$z_2 = 1 - i$$"
},
{
"t":"Sprawdzenie dla $z_1$",
"h":"<p>Wstawiamy $z_1=2 + i$ do równania:</p>$$(2 + i)^2 = 2^2 + 2\\cdot 2\\cdot i + i^2 = 4 + 4i - 1 = 3 + 4i$$$$az_1^2:\\quad (1 + i)(3 + 4i) = 1\\cdot 3 + 1\\cdot 4i + i\\cdot 3 + i\\cdot 4i = 3 + 4i + 3i + 4i^2 = 3 + 4i + 3i - 4 = -1 + 7i$$$$bz_1:\\quad (-3 - 3i)(2 + i) = (-3)\\cdot 2 + (-3)\\cdot i + (-3i)\\cdot 2 + (-3i)\\cdot i = -6 - 3i - 6i - 3i^2 = -6 - 3i - 6i + 3 = -3 - 9i$$$$(-1 + 7i) + (-3 - 9i) + (4 + 2i) = 0\\ \\checkmark$$"
}
],
"wynik":"z_1=2 + i,\\quad z_2=1 - i"
}
],
"wstep":"Wszystkie robi się identycznie: $a,b,c$, delta, pierwiastek z delty, dwa rozwiązania."
}
]
};
