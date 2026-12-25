// Matematyka, temat 1: Arytmetyka reszt
window.NAUKA_MATEMATYKA_DANE = window.NAUKA_MATEMATYKA_DANE || {};
window.NAUKA_MATEMATYKA_DANE[1] = {
"tytul":"Arytmetyka reszt",
"opis":"Liczenie na resztach z dzielenia: $\\mathbb{Z}_n$, odwrotności, układy i równania kwadratowe.",
"sciaga":[
{
"t":"O co w ogóle chodzi",
"h":"<p>$\\mathbb{Z}_n$ (czytaj „zet en”) to świat, w którym istnieją tylko liczby $0,1,2,\\dots,n-1$. Gdy wynik wyjdzie za duży, liczysz <b>resztę z dzielenia przez $n$</b> i tylko ona się liczy.</p><p>Masz to na co dzień w zegarku: 5 godzin po godzinie 10 nie jest 15, tylko 3, bo zegar kręci się co 12.</p>$$17:5 = 3\\ \\text{reszty}\\ 2\\quad\\Rightarrow\\quad 17\\equiv 2 \\pmod 5$$<p>Znak $\\equiv$ znaczy „ma tę samą resztę”. Napis $\\pmod 5$ przypomina, przez co dzielimy.</p>"
},
{
"t":"Jak liczyć resztę",
"h":"<p><b>Liczba za duża:</b> odejmuj $n$, aż wpadnie w zakres od $0$ do $n-1$.</p>$$60\\ \\text{w}\\ \\mathbb{Z}_{17}:\\quad 60-17-17-17=60-51=9$$<p><b>Liczba ujemna:</b> dodawaj $n$, aż przestanie być ujemna.</p>$$-5\\ \\text{w}\\ \\mathbb{Z}_{11}:\\quad -5+11=6$$"
},
{
"t":"Dodawanie, odejmowanie, mnożenie",
"h":"<p>Liczysz normalnie, a na końcu bierzesz resztę. Możesz też brać resztę po każdym kroku. Wynik będzie ten sam, a liczby mniejsze.</p>$$\\text{w }\\mathbb{Z}_7:\\quad 5+4=9\\equiv 2,\\qquad 3-5=-2\\equiv 5,\\qquad 4\\cdot 6=24\\equiv 3$$"
},
{
"t":"Dzielenie, czyli odwrotność",
"h":"<p>Ułamków tu nie ma. Zamiast dzielić przez $a$, mnożysz przez <b>odwrotność</b> $a^{-1}$, czyli taką liczbę, która pomnożona przez $a$ daje $1$.</p>$$a\\cdot a^{-1}\\equiv 1$$<p>Szukasz jej, sprawdzając po kolei: $a\\cdot1, a\\cdot2, a\\cdot3,\\dots$, aż reszta wyjdzie $1$.</p>$$\\text{w }\\mathbb{Z}_{7}:\\ \\ 5\\cdot 3=15\\equiv 1\\quad\\Rightarrow\\quad 5^{-1}=\\frac15=3$$<p><b>Kiedy odwrotność istnieje?</b> Gdy $a$ i $n$ nie mają wspólnego dzielnika większego od $1$. Jeśli $n$ jest liczbą pierwszą $(2,3,5,7,11,13,17\\dots)$, odwrotność ma każda liczba oprócz zera. Takie $\\mathbb{Z}_p$ nazywa się <b>ciałem</b>.</p>"
},
{
"t":"Układ dwóch równań (wzory Cramera)",
"h":"$$\\begin{cases} a_1x+b_1y=c_1\\\\ a_2x+b_2y=c_2\\end{cases}$$$$W=a_1b_2-a_2b_1$$$$W_x=c_1b_2-c_2b_1$$$$W_y=a_1c_2-a_2c_1$$<ul><li>$W\\neq0$: dokładnie jedno rozwiązanie, $x=W_x\\cdot W^{-1}$, $y=W_y\\cdot W^{-1}$</li><li>$W=0$, ale $W_x\\ne0$ lub $W_y\\neq 0$: brak rozwiązań</li><li>$W=W_x=W_y=0$: rozwiązań jest wiele (w $\\mathbb{Z}_p$ jest ich $p$, o ile w układzie jest jakaś liczba różna od $0$ przy $x$ lub $y$)</li></ul>"
},
{
"t":"Równanie kwadratowe",
"h":"<p>Tak jak w szkole, $ax^2+bx+c=0$, tylko w resztach:</p>$$\\Delta=b^2-4ac$$$$x_1=(-b-\\sqrt\\Delta)\\cdot(2a)^{-1},\\qquad x_2=(-b+\\sqrt\\Delta)\\cdot(2a)^{-1}$$<p>$\\sqrt\\Delta$ to liczba, której kwadrat daje $\\Delta$. Szukasz jej w tabelce kwadratów.</p><ul><li>$\\Delta$ jest w tabelce kwadratów i nie jest zerem: dwa rozwiązania</li><li>$\\Delta=0$: jedno rozwiązanie</li><li>$\\Delta$ nie ma w tabelce kwadratów: brak rozwiązań</li></ul><p>Te wzory działają, gdy $n$ jest liczbą pierwszą większą od $2$ i $a\\neq0$.</p>"
},
{
"t":"Na czym się ludzie wykładają",
"h":"<ul><li>Zostawiają wynik większy od $n-1$ albo ujemny. Zawsze kończ resztą.</li><li>Piszą ułamek jako wynik. W $\\mathbb{Z}_n$ ułamek $\\frac15$ to zwykła liczba, trzeba ją znaleźć.</li><li>Zapominają, że to samo równanie w $\\mathbb{Z}_7$ i w $\\mathbb{Z}_{11}$ daje inne wyniki.</li></ul>"
}
],
"zadania":[
{
"nr":1,
"tresc":"Wykonać działania: $(6^2\\cdot 3+5\\cdot 4-1)\\cdot(5\\cdot 12-7)^{-1}$ w $\\mathbb{Z}_{17}$ oraz w $\\mathbb{Z}_{23}$.",
"podpunkty":[
{
"id":"a",
"tresc":"$(6^2\\cdot 3+5\\cdot 4-1)\\cdot(5\\cdot 12-7)^{-1}$ w $\\mathbb{Z}_{17}$",
"kroki":[
{
"t":"Liczymy pierwszy nawias: $6^2\\cdot 3+5\\cdot4-1$",
"h":"<p>Kolejność działań: potęga, mnożenie, na końcu dodawanie i odejmowanie. Po każdym działaniu bierzemy resztę z dzielenia przez $17$.</p>$$6^2=6\\cdot 6=36,\\qquad 36 = 2\\cdot 17 + 2,\\ \\text{więc } 6^2\\equiv 2$$$$6^2\\cdot 3\\equiv 2\\cdot 3=6$$$$5\\cdot 4=20 \\equiv 3$$$$6+3-1=8$$<p>Pierwszy nawias to $8$.</p>"
},
{
"t":"Liczymy drugi nawias: $5\\cdot 12-7$",
"h":"$$5\\cdot12=60,\\qquad 60 = 3\\cdot 17 + 9,\\ \\text{więc } 60\\equiv 9$$$$9-7=2$$<p>Drugi nawias to $2$.</p>"
},
{
"t":"Szukamy odwrotności $2^{-1}$",
"h":"<p>Potęga $-1$ znaczy: znajdź liczbę, która pomnożona przez $2$ daje resztę $1$. Sprawdzamy po kolei:</p>$$2\\cdot 1=2$$$$2\\cdot 2=4$$$$2\\cdot 3=6$$$$2\\cdot 4=8$$$$2\\cdot 5=10$$$$2\\cdot 6=12$$$$2\\cdot 7=14$$$$2\\cdot 8=16$$$$2\\cdot 9=18 \\equiv 1\\ \\leftarrow\\ \\text{mamy}$$<p>Czyli $2^{-1}=9$.</p>"
},
{
"t":"Mnożymy oba kawałki",
"h":"$$8\\cdot 9=72,\\qquad 72 = 4\\cdot 17 + 4$$<p>Zostaje reszta $4$.</p>"
}
],
"wynik":"4\\ \\text{ w }\\mathbb{Z}_{17}"
},
{
"id":"b",
"tresc":"$(6^2\\cdot 3+5\\cdot 4-1)\\cdot(5\\cdot 12-7)^{-1}$ w $\\mathbb{Z}_{23}$",
"kroki":[
{
"t":"Liczymy pierwszy nawias: $6^2\\cdot 3+5\\cdot4-1$",
"h":"<p>Kolejność działań: potęga, mnożenie, na końcu dodawanie i odejmowanie. Po każdym działaniu bierzemy resztę z dzielenia przez $23$.</p>$$6^2=6\\cdot 6=36,\\qquad 36 = 1\\cdot 23 + 13,\\ \\text{więc } 6^2\\equiv 13$$$$6^2\\cdot 3\\equiv 13\\cdot 3=39 \\equiv 16$$$$5\\cdot 4=20$$$$16+20-1=35 \\equiv 12$$<p>Pierwszy nawias to $12$.</p>"
},
{
"t":"Liczymy drugi nawias: $5\\cdot 12-7$",
"h":"$$5\\cdot12=60,\\qquad 60 = 2\\cdot 23 + 14,\\ \\text{więc } 60\\equiv 14$$$$14-7=7$$<p>Drugi nawias to $7$.</p>"
},
{
"t":"Szukamy odwrotności $7^{-1}$",
"h":"<p>Potęga $-1$ znaczy: znajdź liczbę, która pomnożona przez $7$ daje resztę $1$. Sprawdzamy po kolei:</p>$$7\\cdot 1=7$$$$7\\cdot 2=14$$$$7\\cdot 3=21$$$$7\\cdot 4=28 \\equiv 5$$$$7\\cdot 5=35 \\equiv 12$$$$7\\cdot 6=42 \\equiv 19$$$$7\\cdot 7=49 \\equiv 3$$$$7\\cdot 8=56 \\equiv 10$$$$7\\cdot 9=63 \\equiv 17$$$$7\\cdot 10=70 \\equiv 1\\ \\leftarrow\\ \\text{mamy}$$<p>Czyli $7^{-1}=10$.</p>"
},
{
"t":"Mnożymy oba kawałki",
"h":"$$12\\cdot 10=120,\\qquad 120 = 5\\cdot 23 + 5$$<p>Zostaje reszta $5$.</p>"
}
],
"wynik":"5\\ \\text{ w }\\mathbb{Z}_{23}"
}
]
},
{
"nr":2,
"tresc":"Obliczyć $\\frac15$ w $\\mathbb{Z}_n$ dla $n=6,7,8,9,11,13$.",
"podpunkty":[
{
"id":"a",
"tresc":"$\\frac15$ w $\\mathbb{Z}_{6}$",
"kroki":[
{
"t":"Co to znaczy",
"h":"<p>$\\frac15$ to taka liczba $k$ z zakresu od $1$ do $5$, że $5\\cdot k$ daje resztę $1$ z dzielenia przez $6$.</p><p>Liczba $6$ nie jest pierwsza, ale $5$ i $6$ nie mają wspólnego dzielnika poza $1$, więc odwrotność istnieje.</p>"
},
{
"t":"Sprawdzamy wszystkie możliwości",
"h":"<p>W środkowym wierszu jest $5\\cdot k$, a w dolnym reszta z dzielenia przez $6$. Szukamy jedynki.</p><div class=\"tw\"><table class=\"t\"><tbody><tr><th>$k$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td></tr><tr><th>$5\\cdot k$</th><td>$5$</td><td>$10$</td><td>$15$</td><td>$20$</td><td>$25$</td></tr><tr><th>reszta</th><td>$5$</td><td>$4$</td><td>$3$</td><td>$2$</td><td><b class=\"hit\">$1$</b></td></tr></tbody></table></div>"
},
{
"t":"Odczytujemy",
"h":"$$5\\cdot 5=25,\\qquad 25 = 4\\cdot 6 + 1$$<p>Reszta to $1$, więc szukaną liczbą jest $5$.</p>"
}
],
"wynik":"\\frac15=5\\ \\text{ w }\\mathbb{Z}_{6}"
},
{
"id":"b",
"tresc":"$\\frac15$ w $\\mathbb{Z}_{7}$",
"kroki":[
{
"t":"Co to znaczy",
"h":"<p>$\\frac15$ to taka liczba $k$ z zakresu od $1$ do $6$, że $5\\cdot k$ daje resztę $1$ z dzielenia przez $7$.</p>"
},
{
"t":"Sprawdzamy wszystkie możliwości",
"h":"<p>W środkowym wierszu jest $5\\cdot k$, a w dolnym reszta z dzielenia przez $7$. Szukamy jedynki.</p><div class=\"tw\"><table class=\"t\"><tbody><tr><th>$k$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td></tr><tr><th>$5\\cdot k$</th><td>$5$</td><td>$10$</td><td>$15$</td><td>$20$</td><td>$25$</td><td>$30$</td></tr><tr><th>reszta</th><td>$5$</td><td>$3$</td><td><b class=\"hit\">$1$</b></td><td>$6$</td><td>$4$</td><td>$2$</td></tr></tbody></table></div>"
},
{
"t":"Odczytujemy",
"h":"$$5\\cdot 3=15,\\qquad 15 = 2\\cdot 7 + 1$$<p>Reszta to $1$, więc szukaną liczbą jest $3$.</p>"
}
],
"wynik":"\\frac15=3\\ \\text{ w }\\mathbb{Z}_{7}"
},
{
"id":"c",
"tresc":"$\\frac15$ w $\\mathbb{Z}_{8}$",
"kroki":[
{
"t":"Co to znaczy",
"h":"<p>$\\frac15$ to taka liczba $k$ z zakresu od $1$ do $7$, że $5\\cdot k$ daje resztę $1$ z dzielenia przez $8$.</p><p>Liczba $8$ nie jest pierwsza, ale $5$ i $8$ nie mają wspólnego dzielnika poza $1$, więc odwrotność istnieje.</p>"
},
{
"t":"Sprawdzamy wszystkie możliwości",
"h":"<p>W środkowym wierszu jest $5\\cdot k$, a w dolnym reszta z dzielenia przez $8$. Szukamy jedynki.</p><div class=\"tw\"><table class=\"t\"><tbody><tr><th>$k$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td></tr><tr><th>$5\\cdot k$</th><td>$5$</td><td>$10$</td><td>$15$</td><td>$20$</td><td>$25$</td><td>$30$</td><td>$35$</td></tr><tr><th>reszta</th><td>$5$</td><td>$2$</td><td>$7$</td><td>$4$</td><td><b class=\"hit\">$1$</b></td><td>$6$</td><td>$3$</td></tr></tbody></table></div>"
},
{
"t":"Odczytujemy",
"h":"$$5\\cdot 5=25,\\qquad 25 = 3\\cdot 8 + 1$$<p>Reszta to $1$, więc szukaną liczbą jest $5$.</p>"
}
],
"wynik":"\\frac15=5\\ \\text{ w }\\mathbb{Z}_{8}"
},
{
"id":"d",
"tresc":"$\\frac15$ w $\\mathbb{Z}_{9}$",
"kroki":[
{
"t":"Co to znaczy",
"h":"<p>$\\frac15$ to taka liczba $k$ z zakresu od $1$ do $8$, że $5\\cdot k$ daje resztę $1$ z dzielenia przez $9$.</p><p>Liczba $9$ nie jest pierwsza, ale $5$ i $9$ nie mają wspólnego dzielnika poza $1$, więc odwrotność istnieje.</p>"
},
{
"t":"Sprawdzamy wszystkie możliwości",
"h":"<p>W środkowym wierszu jest $5\\cdot k$, a w dolnym reszta z dzielenia przez $9$. Szukamy jedynki.</p><div class=\"tw\"><table class=\"t\"><tbody><tr><th>$k$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td></tr><tr><th>$5\\cdot k$</th><td>$5$</td><td>$10$</td><td>$15$</td><td>$20$</td><td>$25$</td><td>$30$</td><td>$35$</td><td>$40$</td></tr><tr><th>reszta</th><td>$5$</td><td><b class=\"hit\">$1$</b></td><td>$6$</td><td>$2$</td><td>$7$</td><td>$3$</td><td>$8$</td><td>$4$</td></tr></tbody></table></div>"
},
{
"t":"Odczytujemy",
"h":"$$5\\cdot 2=10,\\qquad 10 = 1\\cdot 9 + 1$$<p>Reszta to $1$, więc szukaną liczbą jest $2$.</p>"
}
],
"wynik":"\\frac15=2\\ \\text{ w }\\mathbb{Z}_{9}"
},
{
"id":"e",
"tresc":"$\\frac15$ w $\\mathbb{Z}_{11}$",
"kroki":[
{
"t":"Co to znaczy",
"h":"<p>$\\frac15$ to taka liczba $k$ z zakresu od $1$ do $10$, że $5\\cdot k$ daje resztę $1$ z dzielenia przez $11$.</p>"
},
{
"t":"Sprawdzamy wszystkie możliwości",
"h":"<p>W środkowym wierszu jest $5\\cdot k$, a w dolnym reszta z dzielenia przez $11$. Szukamy jedynki.</p><div class=\"tw\"><table class=\"t\"><tbody><tr><th>$k$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td></tr><tr><th>$5\\cdot k$</th><td>$5$</td><td>$10$</td><td>$15$</td><td>$20$</td><td>$25$</td><td>$30$</td><td>$35$</td><td>$40$</td><td>$45$</td><td>$50$</td></tr><tr><th>reszta</th><td>$5$</td><td>$10$</td><td>$4$</td><td>$9$</td><td>$3$</td><td>$8$</td><td>$2$</td><td>$7$</td><td><b class=\"hit\">$1$</b></td><td>$6$</td></tr></tbody></table></div>"
},
{
"t":"Odczytujemy",
"h":"$$5\\cdot 9=45,\\qquad 45 = 4\\cdot 11 + 1$$<p>Reszta to $1$, więc szukaną liczbą jest $9$.</p>"
}
],
"wynik":"\\frac15=9\\ \\text{ w }\\mathbb{Z}_{11}"
},
{
"id":"f",
"tresc":"$\\frac15$ w $\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Co to znaczy",
"h":"<p>$\\frac15$ to taka liczba $k$ z zakresu od $1$ do $12$, że $5\\cdot k$ daje resztę $1$ z dzielenia przez $13$.</p>"
},
{
"t":"Sprawdzamy wszystkie możliwości",
"h":"<p>W środkowym wierszu jest $5\\cdot k$, a w dolnym reszta z dzielenia przez $13$. Szukamy jedynki.</p><div class=\"tw\"><table class=\"t\"><tbody><tr><th>$k$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td></tr><tr><th>$5\\cdot k$</th><td>$5$</td><td>$10$</td><td>$15$</td><td>$20$</td><td>$25$</td><td>$30$</td><td>$35$</td><td>$40$</td><td>$45$</td><td>$50$</td><td>$55$</td><td>$60$</td></tr><tr><th>reszta</th><td>$5$</td><td>$10$</td><td>$2$</td><td>$7$</td><td>$12$</td><td>$4$</td><td>$9$</td><td><b class=\"hit\">$1$</b></td><td>$6$</td><td>$11$</td><td>$3$</td><td>$8$</td></tr></tbody></table></div>"
},
{
"t":"Odczytujemy",
"h":"$$5\\cdot 8=40,\\qquad 40 = 3\\cdot 13 + 1$$<p>Reszta to $1$, więc szukaną liczbą jest $8$.</p>"
}
],
"wynik":"\\frac15=8\\ \\text{ w }\\mathbb{Z}_{13}"
}
]
},
{
"nr":3,
"tresc":"Ułożyć tabelkę funkcji $x\\mapsto x^{-1}$ w $\\mathbb{Z}_{13}$.",
"podpunkty":[
{
"id":"",
"tresc":"Tabelka odwrotności w $\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Co mamy zrobić",
"h":"<p>Dla każdej liczby $x$ od $1$ do $12$ szukamy takiej, która razem z nią daje w mnożeniu resztę $1$. Zero pomijamy, bo $0\\cdot$ cokolwiek $=0$, nigdy $1$.</p>"
},
{
"t":"Jak szukać sprytnie",
"h":"<p>Iloczyn musi być o $1$ większy od wielokrotności $13$, czyli równy jednej z liczb: $1, 14, 27, 40, 53, 66, 79, 92, 105, 118, 131, 144$. Dla $x=2$ pasuje $14$, bo $14=2\\cdot7$. Dla $x=3$ pasuje $27$, bo $27=3\\cdot 9$. I tak dalej.</p>"
},
{
"t":"Wszystkie po kolei",
"h":"$$1\\cdot 1=1\\quad\\Rightarrow\\quad 1^{-1}=1$$$$2\\cdot 7=14=1\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 2^{-1}=7$$$$3\\cdot 9=27=2\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 3^{-1}=9$$$$4\\cdot 10=40=3\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 4^{-1}=10$$$$5\\cdot 8=40=3\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 5^{-1}=8$$$$6\\cdot 11=66=5\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 6^{-1}=11$$$$7\\cdot 2=14=1\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 7^{-1}=2$$$$8\\cdot 5=40=3\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 8^{-1}=5$$$$9\\cdot 3=27=2\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 9^{-1}=3$$$$10\\cdot 4=40=3\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 10^{-1}=4$$$$11\\cdot 6=66=5\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 11^{-1}=6$$$$12\\cdot 12=144=11\\cdot 13+1\\equiv 1\\quad\\Rightarrow\\quad 12^{-1}=12$$"
},
{
"t":"Tabelka",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td></tr><tr class=\"res\"><th>$x^{-1}$</th><td>$1$</td><td>$7$</td><td>$9$</td><td>$10$</td><td>$8$</td><td>$11$</td><td>$2$</td><td>$5$</td><td>$3$</td><td>$4$</td><td>$6$</td><td>$12$</td></tr></tbody></table></div><p>Zauważ, że odwrotności chodzą parami: skoro $2^{-1}=7$, to $7^{-1}=2$. Tylko $1$ i $12$ są odwrotne same do siebie.</p>"
}
],
"wynik":"\\text{tabelka jak wyżej: }2\\leftrightarrow7,\\ 3\\leftrightarrow9,\\ 4\\leftrightarrow10,\\ 5\\leftrightarrow8,\\ 6\\leftrightarrow11,\\ 1\\ \\text{i}\\ 12\\ \\text{same ze sobą}"
}
]
},
{
"nr":4,
"tresc":"Rozwiązać układ równań w podanych $\\mathbb{Z}_p$.",
"podpunkty":[
{
"id":"a",
"tresc":"$$\\begin{cases}3x+5y=2\\\\ 4x+9y=4\\end{cases}$$w $\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Wyznacznik główny $W$",
"h":"<p>Wzór: $W=a_1b_2-a_2b_1$ (liczby stojące przy $x$ i $y$, na krzyż).</p>$$W=3\\cdot 9-4\\cdot 5=27-20=7$$"
},
{
"t":"Wyznaczniki $W_x$ i $W_y$",
"h":"<p>W $W_x$ kolumnę przy $x$ zastępujemy prawą stroną, w $W_y$ robimy to samo z kolumną przy $y$.</p>$$W_x=2\\cdot 9-4\\cdot5=18-20=-2 \\equiv 11$$$$W_y=3\\cdot 4-4\\cdot 2=12-8=4$$"
},
{
"t":"Odwrotność $W$",
"h":"<p>Dzielenie przez $7$ to mnożenie przez odwrotność $7$. W $\\mathbb{Z}_{13}$: $7\\cdot 2=14\\equiv1$, więc $7^{-1}=2$.</p>"
},
{
"t":"Liczymy $x$ i $y$",
"h":"$$x=W_x\\cdot W^{-1}=11\\cdot 2=22 \\equiv 9$$$$y=W_y\\cdot W^{-1}=4\\cdot 2=8$$"
},
{
"t":"Sprawdzenie",
"h":"$$3\\cdot 9+5\\cdot 8=27+40=67 \\equiv 2\\ \\checkmark$$$$4\\cdot 9+9\\cdot 8=36+72=108 \\equiv 4\\ \\checkmark$$"
}
],
"wynik":"x=9,\\quad y=8"
},
{
"id":"a",
"tresc":"$$\\begin{cases}3x+5y=2\\\\ 4x+9y=4\\end{cases}$$w $\\mathbb{Z}_{7}$",
"kroki":[
{
"t":"Wyznacznik główny $W$",
"h":"<p>Wzór: $W=a_1b_2-a_2b_1$ (liczby stojące przy $x$ i $y$, na krzyż).</p>$$W=3\\cdot 9-4\\cdot 5=27-20=7 \\equiv 0$$"
},
{
"t":"Wyznaczniki $W_x$ i $W_y$",
"h":"<p>W $W_x$ kolumnę przy $x$ zastępujemy prawą stroną, w $W_y$ robimy to samo z kolumną przy $y$.</p>$$W_x=2\\cdot 9-4\\cdot5=18-20=-2 \\equiv 5$$$$W_y=3\\cdot 4-4\\cdot 2=12-8=4$$"
},
{
"t":"Wniosek",
"h":"<p>$W=0$, ale $W_x=5\\neq 0$. Dzielić przez zero się nie da, więc układ <b>nie ma rozwiązań</b> (jest sprzeczny).</p>"
},
{
"t":"Widać to też bez wzorów",
"h":"<p>Mnożymy pierwsze równanie przez $6$ i bierzemy reszty z dzielenia przez $7$:</p>$$18x+30y=12\\quad\\Rightarrow\\quad 4x+2y=5$$<p>Drugie równanie w $\\mathbb{Z}_7$, bo $9\\equiv2$:</p>$$4x+2y=4$$<p>To samo wyrażenie $4x+2y$ miałoby być naraz równe $5$ i $4$. Niemożliwe.</p>"
}
],
"wynik":"\\text{brak rozwiązań (układ sprzeczny)}"
},
{
"id":"b",
"tresc":"$$\\begin{cases}5x+4y=a\\\\ 4x+3y=b\\end{cases}$$w $\\mathbb{Z}_{11}$",
"kroki":[
{
"t":"Skąd litery $a$ i $b$",
"h":"<p>$a$ i $b$ to liczby, których nie znamy. Traktujemy je jak zwykłe liczby i na końcu $x$ i $y$ będą zapisane za ich pomocą.</p>"
},
{
"t":"Wyznacznik główny $W$",
"h":"$$W=5\\cdot3-4\\cdot4=15-16=-1 \\equiv 10$$<p>$W\\neq0$, więc dla każdych $a$, $b$ jest dokładnie jedno rozwiązanie. Wygodniej zostawić $W=-1$, bo dzielenie przez $-1$ to po prostu zmiana znaku.</p>"
},
{
"t":"Wyznaczniki $W_x$ i $W_y$",
"h":"$$W_x=a\\cdot 3-b\\cdot 4=3a-4b$$$$W_y=5\\cdot b-4\\cdot a=5b-4a$$"
},
{
"t":"Dzielimy przez $-1$, czyli zmieniamy znaki",
"h":"$$x=-(3a-4b)=-3a+4b$$$$y=-(5b-4a)=4a-5b$$"
},
{
"t":"Zamieniamy na liczby z $\\mathbb{Z}_{11}$",
"h":"$$-3\\equiv -3+11=8$$$$-5\\equiv -5+11=6$$$$x=8a+4b$$$$y=4a+6b$$"
},
{
"t":"Sprawdzenie",
"h":"$$5(8a+4b)+4(4a+6b)=56a+44b\\equiv a\\ \\checkmark$$$$4(8a+4b)+3(4a+6b)=44a+34b\\equiv b\\ \\checkmark$$"
}
],
"wynik":"x=8a+4b,\\quad y=4a+6b"
},
{
"id":"b",
"tresc":"$$\\begin{cases}5x+4y=a\\\\ 4x+3y=b\\end{cases}$$w $\\mathbb{Z}_{5}$",
"kroki":[
{
"t":"Skąd litery $a$ i $b$",
"h":"<p>$a$ i $b$ to liczby, których nie znamy. Traktujemy je jak zwykłe liczby i na końcu $x$ i $y$ będą zapisane za ich pomocą.</p>"
},
{
"t":"Wyznacznik główny $W$",
"h":"$$W=5\\cdot3-4\\cdot4=15-16=-1 \\equiv 4$$<p>$W\\neq0$, więc dla każdych $a$, $b$ jest dokładnie jedno rozwiązanie. Wygodniej zostawić $W=-1$, bo dzielenie przez $-1$ to po prostu zmiana znaku.</p>"
},
{
"t":"Wyznaczniki $W_x$ i $W_y$",
"h":"$$W_x=a\\cdot 3-b\\cdot 4=3a-4b$$$$W_y=5\\cdot b-4\\cdot a=5b-4a$$"
},
{
"t":"Dzielimy przez $-1$, czyli zmieniamy znaki",
"h":"$$x=-(3a-4b)=-3a+4b$$$$y=-(5b-4a)=4a-5b$$"
},
{
"t":"Zamieniamy na liczby z $\\mathbb{Z}_{5}$",
"h":"$$-3\\equiv -3+5=2$$$$-5\\equiv -5+5=0$$$$x=2a+4b$$$$y=4a$$"
},
{
"t":"Sprawdzenie",
"h":"$$5(2a+4b)+4(4a)=26a+20b\\equiv a\\ \\checkmark$$$$4(2a+4b)+3(4a)=20a+16b\\equiv b\\ \\checkmark$$"
}
],
"wynik":"x=2a+4b,\\quad y=4a"
}
]
},
{
"nr":5,
"tresc":"Podaj liczbę rozwiązań układu równań $$\\begin{cases}3x+4y=2\\\\ 9x+y=7\\end{cases}$$w ciele $\\mathbb{Z}_{11}$. To samo w $\\mathbb{Z}_{13}$ i $\\mathbb{Z}_{17}$.",
"podpunkty":[
{
"id":"a",
"tresc":"w $\\mathbb{Z}_{11}$",
"kroki":[
{
"t":"Wyznacznik główny $W$",
"h":"$$W=3\\cdot 1-9\\cdot 4=3-36=-33$$<p>Bierzemy resztę, dodając $11$ tyle razy, aż przestanie być ujemna:</p>$$-33+3\\cdot 11=0$$"
},
{
"t":"$W=0$, więc patrzymy dalej",
"h":"$$W_x=2\\cdot1-7\\cdot 4=2-28=-26 \\equiv 7$$<p>$W=0$ i $W_x\\neq0$, więc rozwiązań <b>nie ma</b>.</p>"
},
{
"t":"Widać to też gołym okiem",
"h":"<p>Mnożymy pierwsze równanie przez $3$. W $\\mathbb{Z}_{11}$ mamy $12\\equiv1$:</p>$$9x+12y=6\\quad\\Rightarrow\\quad 9x+y=6$$<p>A drugie równanie mówi $9x+y=7$. Jedna rzecz nie może być naraz $6$ i $7$.</p>"
}
],
"wynik":"0\\ \\text{rozwiązań}"
},
{
"id":"b",
"tresc":"w $\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Wyznacznik główny $W$",
"h":"$$W=3\\cdot 1-9\\cdot 4=3-36=-33$$<p>Bierzemy resztę, dodając $13$ tyle razy, aż przestanie być ujemna:</p>$$-33+3\\cdot 13=6$$"
},
{
"t":"Wniosek o liczbie rozwiązań",
"h":"<p>$W=6\\neq0$, więc rozwiązanie jest <b>dokładnie jedno</b>. To już pełna odpowiedź na pytanie z zadania.</p>"
},
{
"t":"Dla pewności znajdźmy to rozwiązanie",
"h":"$$W_x=2\\cdot1-7\\cdot 4=2-28=-26 \\equiv 0$$$$W_y=3\\cdot 7-9\\cdot2=21-18=3$$<p>$W^{-1}=11$, bo $6\\cdot 11=66\\equiv1$.</p>$$x=0\\cdot 11=0$$$$y=3\\cdot 11=33 \\equiv 7$$<p>Sprawdzenie:</p>$$3\\cdot 0+4\\cdot 7=28 \\equiv 2\\ \\checkmark$$$$9\\cdot 0+7=7\\ \\checkmark$$"
}
],
"wynik":"1\\ \\text{rozwiązanie: }x=0,\\ y=7"
},
{
"id":"c",
"tresc":"w $\\mathbb{Z}_{17}$",
"kroki":[
{
"t":"Wyznacznik główny $W$",
"h":"$$W=3\\cdot 1-9\\cdot 4=3-36=-33$$<p>Bierzemy resztę, dodając $17$ tyle razy, aż przestanie być ujemna:</p>$$-33+2\\cdot 17=1$$"
},
{
"t":"Wniosek o liczbie rozwiązań",
"h":"<p>$W=1\\neq0$, więc rozwiązanie jest <b>dokładnie jedno</b>. To już pełna odpowiedź na pytanie z zadania.</p>"
},
{
"t":"Dla pewności znajdźmy to rozwiązanie",
"h":"$$W_x=2\\cdot1-7\\cdot 4=2-28=-26 \\equiv 8$$$$W_y=3\\cdot 7-9\\cdot2=21-18=3$$<p>$W^{-1}=1$, bo $1\\cdot 1=1\\equiv1$.</p>$$x=8\\cdot 1=8$$$$y=3\\cdot 1=3$$<p>Sprawdzenie:</p>$$3\\cdot 8+4\\cdot 3=36 \\equiv 2\\ \\checkmark$$$$9\\cdot 8+3=75 \\equiv 7\\ \\checkmark$$"
}
],
"wynik":"1\\ \\text{rozwiązanie: }x=8,\\ y=3"
}
]
},
{
"nr":6,
"tresc":"Sprawdzić, że połowa różnych od zera elementów ciała $\\mathbb{Z}_{13}$ to kwadraty elementów $\\mathbb{Z}_{13}$.",
"podpunkty":[
{
"id":"",
"tresc":"Kwadraty w $\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Podnosimy każdą liczbę do kwadratu",
"h":"<p>Bierzemy każde $x$ od $0$ do $12$, mnożymy przez siebie i liczymy resztę z dzielenia przez $13$.</p><div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td><td>$49$</td><td>$64$</td><td>$81$</td><td>$100$</td><td>$121$</td><td>$144$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{13}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$3$</td><td>$12$</td><td>$10$</td><td>$10$</td><td>$12$</td><td>$3$</td><td>$9$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div>"
},
{
"t":"Wypisujemy, co wyszło (bez zera i bez powtórzeń)",
"h":"$$1,\\ 3,\\ 4,\\ 9,\\ 10,\\ 12$$<p>To $6$ różnych liczb.</p>"
},
{
"t":"Porównujemy",
"h":"<p>Liczb różnych od zera w $\\mathbb{Z}_{13}$ jest $12$ (od $1$ do $12$). Kwadratów jest $6$.</p>$$\\frac{6}{12}=\\frac12$$<p>Dokładnie połowa, czyli zgadza się.</p>"
},
{
"t":"Dlaczego tak wychodzi",
"h":"<p>Bo $x$ i $13-x$ mają zawsze ten sam kwadrat, np. $2^2=4$ i $11^2=121\\equiv4$. Liczby $1,\\dots,12$ łączą się w $6$ par, a każda para daje jeden kwadrat.</p>"
}
],
"wynik":"\\text{kwadraty: }\\{1,3,4,9,10,12\\}\\text{, czyli }6\\text{ z }12"
}
]
},
{
"nr":7,
"tresc":"Ułożyć tabelkę funkcji $x\\mapsto x^2$ w $\\mathbb{Z}_{11}$.",
"podpunkty":[
{
"id":"",
"tresc":"Tabelka kwadratów w $\\mathbb{Z}_{11}$",
"kroki":[
{
"t":"Liczymy każdy kwadrat osobno",
"h":"$$0^2=0$$$$1^2=1$$$$2^2=4$$$$3^2=9$$$$4^2=16=1\\cdot 11+5\\equiv 5$$$$5^2=25=2\\cdot 11+3\\equiv 3$$$$6^2=36=3\\cdot 11+3\\equiv 3$$$$7^2=49=4\\cdot 11+5\\equiv 5$$$$8^2=64=5\\cdot 11+9\\equiv 9$$$$9^2=81=7\\cdot 11+4\\equiv 4$$$$10^2=100=9\\cdot 11+1\\equiv 1$$"
},
{
"t":"Tabelka",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td><td>$49$</td><td>$64$</td><td>$81$</td><td>$100$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{11}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$5$</td><td>$3$</td><td>$3$</td><td>$5$</td><td>$9$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div><p>Zwróć uwagę na symetrię: od środka w obie strony liczby są te same.</p>"
}
],
"wynik":"\\text{kolejno dla }x=0,\\dots,10:\\ 0,1,4,9,5,3,3,5,9,4,1"
}
]
},
{
"nr":8,
"tresc":"Sprawdzić, czy istnieją, i wyznaczyć (jeśli istnieją) pierwiastki kwadratowe z $-1$ w ciele $\\mathbb{Z}_p$ dla $p=2,3,5,7,11,13$.",
"podpunkty":[
{
"id":"a",
"tresc":"$\\sqrt{-1}$ w $\\mathbb{Z}_{2}$",
"kroki":[
{
"t":"Zamieniamy $-1$ na liczbę z $\\mathbb{Z}_{2}$",
"h":"$$-1+2=1$$<p>Szukamy więc $x$, dla którego $x^2\\equiv 1$.</p>"
},
{
"t":"Tabelka kwadratów",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{2}$</th><td>$0$</td><td>$1$</td></tr></tbody></table></div>"
},
{
"t":"Szukamy $1$ w ostatnim wierszu",
"h":"<p>Jest! Dla $x=1$.</p>$$1^2=1$$"
}
],
"wynik":"\\sqrt{-1}=1"
},
{
"id":"b",
"tresc":"$\\sqrt{-1}$ w $\\mathbb{Z}_{3}$",
"kroki":[
{
"t":"Zamieniamy $-1$ na liczbę z $\\mathbb{Z}_{3}$",
"h":"$$-1+3=2$$<p>Szukamy więc $x$, dla którego $x^2\\equiv 2$.</p>"
},
{
"t":"Tabelka kwadratów",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{3}$</th><td>$0$</td><td>$1$</td><td>$1$</td></tr></tbody></table></div>"
},
{
"t":"Szukamy $2$ w ostatnim wierszu",
"h":"<p>Nie ma. Żaden kwadrat nie daje $2$, więc pierwiastek z $-1$ tutaj nie istnieje.</p>"
}
],
"wynik":"\\text{pierwiastek nie istnieje}"
},
{
"id":"c",
"tresc":"$\\sqrt{-1}$ w $\\mathbb{Z}_{5}$",
"kroki":[
{
"t":"Zamieniamy $-1$ na liczbę z $\\mathbb{Z}_{5}$",
"h":"$$-1+5=4$$<p>Szukamy więc $x$, dla którego $x^2\\equiv 4$.</p>"
},
{
"t":"Tabelka kwadratów",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{5}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div>"
},
{
"t":"Szukamy $4$ w ostatnim wierszu",
"h":"<p>Jest! Dla $x=2$ oraz $x=3$.</p>$$2^2=4$$$$3^2=9\\equiv 4$$"
}
],
"wynik":"\\sqrt{-1}=2\\ \\text{ lub }\\ 3"
},
{
"id":"d",
"tresc":"$\\sqrt{-1}$ w $\\mathbb{Z}_{7}$",
"kroki":[
{
"t":"Zamieniamy $-1$ na liczbę z $\\mathbb{Z}_{7}$",
"h":"$$-1+7=6$$<p>Szukamy więc $x$, dla którego $x^2\\equiv 6$.</p>"
},
{
"t":"Tabelka kwadratów",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{7}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$2$</td><td>$2$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div>"
},
{
"t":"Szukamy $6$ w ostatnim wierszu",
"h":"<p>Nie ma. Żaden kwadrat nie daje $6$, więc pierwiastek z $-1$ tutaj nie istnieje.</p>"
}
],
"wynik":"\\text{pierwiastek nie istnieje}"
},
{
"id":"e",
"tresc":"$\\sqrt{-1}$ w $\\mathbb{Z}_{11}$",
"kroki":[
{
"t":"Zamieniamy $-1$ na liczbę z $\\mathbb{Z}_{11}$",
"h":"$$-1+11=10$$<p>Szukamy więc $x$, dla którego $x^2\\equiv 10$.</p>"
},
{
"t":"Tabelka kwadratów",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td><td>$49$</td><td>$64$</td><td>$81$</td><td>$100$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{11}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$5$</td><td>$3$</td><td>$3$</td><td>$5$</td><td>$9$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div>"
},
{
"t":"Szukamy $10$ w ostatnim wierszu",
"h":"<p>Nie ma. Żaden kwadrat nie daje $10$, więc pierwiastek z $-1$ tutaj nie istnieje.</p>"
}
],
"wynik":"\\text{pierwiastek nie istnieje}"
},
{
"id":"f",
"tresc":"$\\sqrt{-1}$ w $\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Zamieniamy $-1$ na liczbę z $\\mathbb{Z}_{13}$",
"h":"$$-1+13=12$$<p>Szukamy więc $x$, dla którego $x^2\\equiv 12$.</p>"
},
{
"t":"Tabelka kwadratów",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td><td>$49$</td><td>$64$</td><td>$81$</td><td>$100$</td><td>$121$</td><td>$144$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{13}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$3$</td><td>$12$</td><td>$10$</td><td>$10$</td><td>$12$</td><td>$3$</td><td>$9$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div>"
},
{
"t":"Szukamy $12$ w ostatnim wierszu",
"h":"<p>Jest! Dla $x=5$ oraz $x=8$.</p>$$5^2=25\\equiv 12$$$$8^2=64\\equiv 12$$"
}
],
"wynik":"\\sqrt{-1}=5\\ \\text{ lub }\\ 8"
}
]
},
{
"nr":9,
"tresc":"Rozwiązać równanie.",
"podpunkty":[
{
"id":"a",
"tresc":"$5x^2+5x+1=0$ w $\\mathbb{Z}_{11}$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$ i liczymy deltę",
"h":"$$a=5,\\quad b=5,\\quad c=1$$$$\\Delta=b^2-4ac=5^2-4\\cdot 5\\cdot 1=25-20=5$$"
},
{
"t":"Szukamy $\\sqrt{\\Delta}$, czyli liczby, której kwadrat to $5$",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td><td>$49$</td><td>$64$</td><td>$81$</td><td>$100$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{11}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$5$</td><td>$3$</td><td>$3$</td><td>$5$</td><td>$9$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div><p>Pasuje $4$ oraz $7$, bo $4^2=16 \\equiv 5$, $7^2=49 \\equiv 5$. Bierzemy $\\sqrt\\Delta=4$ (druga liczba to to samo z minusem).</p>"
},
{
"t":"Odwrotność $2a$",
"h":"$$2a=2\\cdot 5=10$$$$10\\cdot 10=100 \\equiv 1\\quad\\Rightarrow\\quad 10^{-1}=10$$"
},
{
"t":"Liczymy rozwiązania",
"h":"$$x_1=(-5-4)\\cdot 10^{-1}=(-9)\\cdot 10\\equiv 2\\cdot 10=20 \\equiv 9$$$$x_2=(-5+4)\\cdot 10^{-1}=(-1)\\cdot 10\\equiv 10\\cdot 10=100 \\equiv 1$$"
},
{
"t":"Sprawdzenie",
"h":"$$5\\cdot 9^2+5\\cdot 9+1=405+45+1=451 \\equiv 0\\ \\checkmark$$$$5\\cdot 1^2+5\\cdot 1+1=5+5+1=11 \\equiv 0\\ \\checkmark$$"
}
],
"wynik":"x=1\\ \\text{ lub }\\ x=9"
},
{
"id":"b",
"tresc":"$x^2+x+3=0$ w $\\mathbb{Z}_{5}$",
"kroki":[
{
"t":"Wypisujemy $a$, $b$, $c$ i liczymy deltę",
"h":"$$a=1,\\quad b=1,\\quad c=3$$$$\\Delta=b^2-4ac=1^2-4\\cdot 1\\cdot 3=1-12=-11 \\equiv 4$$"
},
{
"t":"Szukamy $\\sqrt{\\Delta}$, czyli liczby, której kwadrat to $4$",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{5}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div><p>Pasuje $2$ oraz $3$, bo $2^2=4$, $3^2=9 \\equiv 4$. Bierzemy $\\sqrt\\Delta=2$ (druga liczba to to samo z minusem).</p>"
},
{
"t":"Odwrotność $2a$",
"h":"$$2a=2\\cdot 1=2$$$$2\\cdot 3=6 \\equiv 1\\quad\\Rightarrow\\quad 2^{-1}=3$$"
},
{
"t":"Liczymy rozwiązania",
"h":"$$x_1=(-1-2)\\cdot 2^{-1}=(-3)\\cdot 3\\equiv 2\\cdot 3=6 \\equiv 1$$$$x_2=(-1+2)\\cdot 2^{-1}=(1)\\cdot 3=3$$"
},
{
"t":"Sprawdzenie",
"h":"$$1\\cdot 1^2+1\\cdot 1+3=1+1+3=5 \\equiv 0\\ \\checkmark$$$$1\\cdot 3^2+1\\cdot 3+3=9+3+3=15 \\equiv 0\\ \\checkmark$$"
}
],
"wynik":"x=1\\ \\text{ lub }\\ x=3"
},
{
"id":"c",
"tresc":"$2x^2+2x+2=0$ w $\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Upraszczamy",
"h":"<p>Wszystkie liczby dzielą się przez $2$, więc dzielimy całe równanie przez $2$ (można, bo $2\\neq0$ w $\\mathbb{Z}_{13}$):</p>$$x^2+x+1=0$$"
},
{
"t":"Wypisujemy $a$, $b$, $c$ i liczymy deltę",
"h":"$$a=1,\\quad b=1,\\quad c=1$$$$\\Delta=b^2-4ac=1^2-4\\cdot 1\\cdot 1=1-4=-3 \\equiv 10$$"
},
{
"t":"Szukamy $\\sqrt{\\Delta}$, czyli liczby, której kwadrat to $10$",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td><td>$49$</td><td>$64$</td><td>$81$</td><td>$100$</td><td>$121$</td><td>$144$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{13}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$3$</td><td>$12$</td><td>$10$</td><td>$10$</td><td>$12$</td><td>$3$</td><td>$9$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div><p>Pasuje $6$ oraz $7$, bo $6^2=36 \\equiv 10$, $7^2=49 \\equiv 10$. Bierzemy $\\sqrt\\Delta=6$ (druga liczba to to samo z minusem).</p>"
},
{
"t":"Odwrotność $2a$",
"h":"$$2a=2\\cdot 1=2$$$$2\\cdot 7=14 \\equiv 1\\quad\\Rightarrow\\quad 2^{-1}=7$$"
},
{
"t":"Liczymy rozwiązania",
"h":"$$x_1=(-1-6)\\cdot 2^{-1}=(-7)\\cdot 7\\equiv 6\\cdot 7=42 \\equiv 3$$$$x_2=(-1+6)\\cdot 2^{-1}=(5)\\cdot 7=35 \\equiv 9$$"
},
{
"t":"Sprawdzenie",
"h":"$$1\\cdot 3^2+1\\cdot 3+1=9+3+1=13 \\equiv 0\\ \\checkmark$$$$1\\cdot 9^2+1\\cdot 9+1=81+9+1=91 \\equiv 0\\ \\checkmark$$"
}
],
"wynik":"x=3\\ \\text{ lub }\\ x=9"
},
{
"id":"d",
"tresc":"$2x^3+3x^2+x-4=0$ w $\\mathbb{Z}_7$",
"kroki":[
{
"t":"Pomysł",
"h":"<p>Na równanie z $x^3$ nie mamy prostego wzoru. Ale w $\\mathbb{Z}_7$ jest tylko $7$ liczb, więc po prostu sprawdzamy wszystkie. Gdy wyjdzie $0$, mamy rozwiązanie.</p>"
},
{
"t":"Sprawdzamy $x=0,1,\\dots,6$",
"h":"$$x=0:\\quad 2\\cdot 0+3\\cdot 0+0-4=0+0+0-4=-4 \\equiv 3$$$$x=1:\\quad 2\\cdot 1+3\\cdot 1+1-4=2+3+1-4=2$$$$x=2:\\quad 2\\cdot 8+3\\cdot 4+2-4=16+12+2-4=26 \\equiv 5$$$$x=3:\\quad 2\\cdot 27+3\\cdot 9+3-4=54+27+3-4=80 \\equiv 3$$$$x=4:\\quad 2\\cdot 64+3\\cdot 16+4-4=128+48+4-4=176 \\equiv 1$$$$x=5:\\quad 2\\cdot 125+3\\cdot 25+5-4=250+75+5-4=326 \\equiv 4$$$$x=6:\\quad 2\\cdot 216+3\\cdot 36+6-4=432+108+6-4=542 \\equiv 3$$"
},
{
"t":"Wniosek",
"h":"<p>Reszty to kolejno $3, 2, 5, 3, 1, 4, 3$. Nigdzie nie ma $0$, więc równanie nie ma rozwiązań w $\\mathbb{Z}_7$.</p>"
}
],
"wynik":"\\text{brak rozwiązań w }\\mathbb{Z}_7",
"uwaga":"W PDF-ie jest napisane „$3x2$”, co wygląda na zgubioną potęgę ($3x^2$). Gdyby czytać to dosłownie jako $3x\\cdot2=6x$, wyszłoby $2x^3+7x-4\\equiv 2x^3-4=0$, czyli $x^3=2$. Sześciany w $\\mathbb{Z}_7$ to tylko $0,1,6$, więc też nie ma rozwiązań. Odpowiedź jest ta sama."
}
]
},
{
"nr":10,
"tresc":"Dla jakich wartości parametru $m\\in K$ równanie $mx^2+(2m+1)x+m-2=0$ ma dwa różne rozwiązania w ciele $K$?",
"podpunkty":[
{
"id":"a",
"tresc":"gdy $K=\\mathbb{Z}_{11}$",
"kroki":[
{
"t":"Kiedy są dwa różne rozwiązania",
"h":"<p>Muszą być spełnione dwie rzeczy naraz:</p><ul><li>$m\\neq0$, bo przy $m=0$ znika $x^2$ i zostaje równanie liniowe, które ma najwyżej jedno rozwiązanie,</li><li>$\\Delta$ jest kwadratem jakiejś liczby i $\\Delta\\neq0$.</li></ul>"
},
{
"t":"Liczymy deltę",
"h":"<p>U nas $a=m$, $b=2m+1$, $c=m-2$.</p>$$\\Delta=(2m+1)^2-4\\cdot m\\cdot(m-2)$$$$(2m+1)^2=4m^2+4m+1$$$$4m(m-2)=4m^2-8m$$$$\\Delta=4m^2+4m+1-4m^2+8m=12m+1$$<p>W $\\mathbb{Z}_{11}$ mamy $12\\equiv 1$, więc:</p>$$\\Delta=m+1$$"
},
{
"t":"Kwadraty różne od zera w $\\mathbb{Z}_{11}$",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td><td>$49$</td><td>$64$</td><td>$81$</td><td>$100$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{11}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$5$</td><td>$3$</td><td>$3$</td><td>$5$</td><td>$9$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div>$$1,\\ 3,\\ 4,\\ 5,\\ 9$$"
},
{
"t":"Sprawdzamy każde $m$",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$m$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td></tr><tr><th>$\\Delta=m+1$</th><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$0$</td></tr><tr class=\"res\"><th>czy kwadrat?</th><td>nie</td><td><b class=\"hit\">tak</b></td><td><b class=\"hit\">tak</b></td><td><b class=\"hit\">tak</b></td><td>nie</td><td>nie</td><td>nie</td><td><b class=\"hit\">tak</b></td><td>nie</td><td>zero</td></tr></tbody></table></div>"
}
],
"wynik":"m\\in\\{2, 3, 4, 8\\}"
},
{
"id":"b",
"tresc":"gdy $K=\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Kiedy są dwa różne rozwiązania",
"h":"<p>Muszą być spełnione dwie rzeczy naraz:</p><ul><li>$m\\neq0$, bo przy $m=0$ znika $x^2$ i zostaje równanie liniowe, które ma najwyżej jedno rozwiązanie,</li><li>$\\Delta$ jest kwadratem jakiejś liczby i $\\Delta\\neq0$.</li></ul>"
},
{
"t":"Liczymy deltę",
"h":"<p>U nas $a=m$, $b=2m+1$, $c=m-2$.</p>$$\\Delta=(2m+1)^2-4\\cdot m\\cdot(m-2)$$$$(2m+1)^2=4m^2+4m+1$$$$4m(m-2)=4m^2-8m$$$$\\Delta=4m^2+4m+1-4m^2+8m=12m+1$$<p>W $\\mathbb{Z}_{13}$ mamy $12\\equiv -1$, więc:</p>$$\\Delta=-m+1$$"
},
{
"t":"Kwadraty różne od zera w $\\mathbb{Z}_{13}$",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td></tr><tr><th>$x\\cdot x$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$16$</td><td>$25$</td><td>$36$</td><td>$49$</td><td>$64$</td><td>$81$</td><td>$100$</td><td>$121$</td><td>$144$</td></tr><tr class=\"res\"><th>$x^2$ w $\\mathbb{Z}_{13}$</th><td>$0$</td><td>$1$</td><td>$4$</td><td>$9$</td><td>$3$</td><td>$12$</td><td>$10$</td><td>$10$</td><td>$12$</td><td>$3$</td><td>$9$</td><td>$4$</td><td>$1$</td></tr></tbody></table></div>$$1,\\ 3,\\ 4,\\ 9,\\ 10,\\ 12$$"
},
{
"t":"Sprawdzamy każde $m$",
"h":"<div class=\"tw\"><table class=\"t\"><tbody><tr><th>$m$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td></tr><tr><th>$\\Delta=-m+1$</th><td>$0$</td><td>$12$</td><td>$11$</td><td>$10$</td><td>$9$</td><td>$8$</td><td>$7$</td><td>$6$</td><td>$5$</td><td>$4$</td><td>$3$</td><td>$2$</td></tr><tr class=\"res\"><th>czy kwadrat?</th><td>zero</td><td><b class=\"hit\">tak</b></td><td>nie</td><td><b class=\"hit\">tak</b></td><td><b class=\"hit\">tak</b></td><td>nie</td><td>nie</td><td>nie</td><td>nie</td><td><b class=\"hit\">tak</b></td><td><b class=\"hit\">tak</b></td><td>nie</td></tr></tbody></table></div>"
}
],
"wynik":"m\\in\\{2, 4, 5, 10, 11\\}"
}
],
"wstep":"W PDF-ie brakuje końcówki „$=0$”. To oczywista literówka, bo bez niej nie ma równania."
}
]
};
