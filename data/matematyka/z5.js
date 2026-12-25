// Matematyka, temat 5: Granice i ciągłość
window.NAUKA_MATEMATYKA_DANE = window.NAUKA_MATEMATYKA_DANE || {};
window.NAUKA_MATEMATYKA_DANE[5] = {
"tytul":"Granice i ciągłość",
"opis":"Do czego zbliża się funkcja, granice jednostronne i kiedy wykres się nie rwie.",
"sciaga":[
{
"t":"Co to jest granica",
"h":"<p>Granica odpowiada na pytanie: <b>do jakiej liczby zbliża się wynik, gdy $x$ zbliża się do podanej liczby?</b> Nie obchodzi nas, co jest dokładnie w tym punkcie, tylko co dzieje się tuż obok.</p>$$\\lim_{x\\to2}(x+3)=5$$<p>Czytasz: „granica przy $x$ dążącym do $2$ z $x+3$ wynosi $5$”. Bo dla $x=1{,}99$ mamy $4{,}99$, a dla $x=2{,}01$ mamy $5{,}01$.</p>"
},
{
"t":"Przepis: co robić po kolei",
"h":"<ol><li><b>Wstaw liczbę</b> w miejsce $x$. Wyszła normalna liczba? Koniec, to jest granica.</li><li>Wyszło $\\frac{0}{0}$? To nie jest wynik, tylko znak, że trzeba <b>uprościć</b>: rozłożyć na czynniki i skrócić albo pomnożyć przez sprzężenie.</li><li>Wyszło $\\frac{\\text{liczba}}{0}$? Granica ucieka do $+\\infty$ albo $-\\infty$. Sprawdź osobno lewą i prawą stronę.</li></ol>"
},
{
"t":"Wzory do rozkładania i skracania",
"h":"$$a^2-b^2=(a-b)(a+b)$$$$a^3-b^3=(a-b)(a^2+ab+b^2)$$$$a^3+b^3=(a+b)(a^2-ab+b^2)$$$$ax^2+bx+c=a(x-x_1)(x-x_2)$$<p>gdzie $x_1,x_2$ to miejsca zerowe z delty: $\\Delta=b^2-4ac$, $x_{1}=\\frac{-b-\\sqrt\\Delta}{2a}$, $x_{2}=\\frac{-b+\\sqrt\\Delta}{2a}$.</p><p>Pierwiastek w ułamku? Mnożysz górę i dół przez <b>sprzężenie</b> (to samo ze zmienionym znakiem): $(\\sqrt a-b)(\\sqrt a+b)=a-b^2$.</p>"
},
{
"t":"Granica z sinusem",
"h":"$$\\lim_{x\\to0}\\frac{\\sin x}{x}=1$$<p>Ważne: to, co w sinusie, musi być <b>identyczne</b> jak to w mianowniku. Dlatego też:</p>$$\\lim_{x\\to0}\\frac{\\sin 3x}{3x}=1,\\qquad \\lim_{x\\to0}\\frac{\\sin 7x}{7x}=1$$"
},
{
"t":"Granice jednostronne",
"h":"<ul><li>$x\\to a^+$: podchodzimy <b>z prawej</b>, przez liczby trochę większe od $a$.</li><li>$x\\to a^-$: podchodzimy <b>z lewej</b>, przez liczby trochę mniejsze od $a$.</li></ul><p>Zwykła granica istnieje tylko wtedy, gdy lewa i prawa są <b>takie same</b>.</p>$$\\lim_{x\\to0^+}\\frac1x=+\\infty,\\qquad \\lim_{x\\to0^-}\\frac1x=-\\infty$$"
},
{
"t":"Funkcja $e^{\\text{coś}}$",
"h":"<p>Bardzo duża potęga daje nieskończoność, a bardzo ujemna daje zero:</p>$$e^{+\\infty}\\to+\\infty,\\qquad e^{-\\infty}\\to0$$"
},
{
"t":"Ciągłość",
"h":"<p>Funkcja jest <b>ciągła</b> w punkcie, gdy jej wykres da się tam narysować bez odrywania ręki. Matematycznie trzy rzeczy muszą być równe:</p>$$\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=f(a)$$<p>Przepis: policz lewą granicę, prawą granicę i wartość $f(a)$. Wszystko równe? Ciągła. Coś się różni? Nieciągła.</p>"
},
{
"t":"Reguła de l’Hospitala (do sprawdzania)",
"h":"<p>Gdy wychodzi $\\frac00$ albo $\\frac\\infty\\infty$, można osobno policzyć pochodną góry i pochodną dołu:</p>$$\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f^{\\prime}(x)}{g^{\\prime}(x)}$$<p>Świetna do sprawdzenia wyniku. Na kolokwium używaj, jeśli prowadzący pozwala. <b>Nie wolno</b> jej użyć, gdy nie ma $\\frac00$ ani $\\frac\\infty\\infty$.</p>"
},
{
"t":"Na czym się ludzie wykładają",
"h":"<ul><li>Zostawiają $\\frac00$ jako wynik albo piszą, że to $0$ lub $1$.</li><li>Piszą, że granica z $\\frac{3}{0}$ to $0$. Nie: to ucieczka do nieskończoności.</li><li>Zapominają sprawdzić obu stron, gdy w mianowniku jest zero.</li></ul>"
}
],
"zadania":[
{
"nr":1,
"tresc":"Obliczyć następujące granice.",
"podpunkty":[
{
"id":"a",
"tresc":"$\\lim_{x\\to2}\\frac{x^2+4}{x+2}$",
"kroki":[
{
"t":"Wstawiamy $x=2$",
"h":"$$\\frac{2^2+4}{2+2}=\\frac{4+4}{4}=\\frac84=2$$<p>Mianownik nie jest zerem i wyszła normalna liczba. Koniec zadania.</p>"
}
],
"wynik":"\\lim_{x\\to2}\\frac{x^2+4}{x+2}=2"
},
{
"id":"b",
"tresc":"$\\lim_{x\\to2}\\frac{x^2-1}{x-2}$",
"kroki":[
{
"t":"Wstawiamy $x=2$",
"h":"$$\\frac{2^2-1}{2-2}=\\frac{3}{0}$$<p>Na górze zwykła liczba, na dole zero. Wynik ucieka do nieskończoności. Trzeba sprawdzić, do której z każdej strony.</p>"
},
{
"t":"Z prawej strony, $x\\to2^+$",
"h":"<p>$x$ jest trochę większe od $2$, np. $2{,}01$. Wtedy $x-2=0{,}01$, czyli malutka liczba <b>dodatnia</b>. Góra jest blisko $3$, też dodatnia.</p>$$\\frac{3}{\\text{malutka dodatnia}}\\to+\\infty$$"
},
{
"t":"Z lewej strony, $x\\to2^-$",
"h":"<p>$x$ jest trochę mniejsze od $2$, np. $1{,}99$. Wtedy $x-2=-0{,}01$, czyli malutka liczba <b>ujemna</b>.</p>$$\\frac{3}{\\text{malutka ujemna}}\\to-\\infty$$"
},
{
"t":"Wniosek",
"h":"<p>Lewa i prawa strona dają co innego, więc zwykła granica nie istnieje.</p>"
}
],
"wynik":"\\text{granica nie istnieje: z lewej }-\\infty,\\ \\text{z prawej }+\\infty"
},
{
"id":"c",
"tresc":"$\\lim_{x\\to2}\\frac{x^3-8}{x-2}$",
"kroki":[
{
"t":"Wstawiamy $x=2$",
"h":"$$\\frac{8-8}{2-2}=\\frac00$$<p>To znak, że trzeba uprościć.</p>"
},
{
"t":"Rozkładamy górę",
"h":"<p>$8=2^3$, więc pasuje wzór $a^3-b^3=(a-b)(a^2+ab+b^2)$ dla $a=x$, $b=2$:</p>$$x^3-8=(x-2)(x^2+2x+4)$$"
},
{
"t":"Skracamy $(x-2)$ i wstawiamy",
"h":"$$\\lim_{x\\to2}\\frac{(x-2)(x^2+2x+4)}{x-2}=\\lim_{x\\to2}(x^2+2x+4)$$$$2^2+2\\cdot2+4=4+4+4=12$$"
}
],
"wynik":"\\lim_{x\\to2}\\frac{x^3-8}{x-2}=12"
},
{
"id":"d",
"tresc":"$\\lim_{x\\to3}\\frac{x^2-4x+3}{2x-6}$",
"kroki":[
{
"t":"Wstawiamy $x=3$",
"h":"$$\\frac{9-12+3}{6-6}=\\frac00$$"
},
{
"t":"Rozkładamy górę przez deltę",
"h":"$$\\Delta=(-4)^2-4\\cdot1\\cdot3=16-12=4,\\qquad\\sqrt\\Delta=2$$$$x_1=\\frac{4-2}{2}=\\frac22=1,\\qquad x_2=\\frac{4+2}{2}=\\frac62=3$$$$x^2-4x+3=(x-1)(x-3)$$"
},
{
"t":"Rozkładamy dół",
"h":"<p>Wyciągamy $2$ przed nawias:</p>$$2x-6=2(x-3)$$"
},
{
"t":"Skracamy $(x-3)$ i wstawiamy",
"h":"$$\\lim_{x\\to3}\\frac{(x-1)(x-3)}{2(x-3)}=\\lim_{x\\to3}\\frac{x-1}{2}$$$$\\frac{3-1}{2}=\\frac22=1$$"
}
],
"wynik":"\\lim_{x\\to3}\\frac{x^2-4x+3}{2x-6}=1"
},
{
"id":"e",
"tresc":"$\\lim_{x\\to4}\\frac{x^2-2x+8}{x^2-9x+20}$",
"kroki":[
{
"t":"Wstawiamy $x=4$",
"h":"$$\\frac{4^2-2\\cdot4+8}{4^2-9\\cdot4+20}=\\frac{16-8+8}{16-36+20}=\\frac{16}{0}$$<p>Liczba przez zero, więc ucieczka do nieskończoności. Sprawdzamy strony.</p>"
},
{
"t":"Rozkładamy dół, żeby zobaczyć znaki",
"h":"$$\\Delta=(-9)^2-4\\cdot1\\cdot20=81-80=1$$$$x_1=\\frac{9-1}{2}=4,\\qquad x_2=\\frac{9+1}{2}=5$$$$x^2-9x+20=(x-4)(x-5)$$"
},
{
"t":"Z prawej strony, $x\\to4^+$",
"h":"<p>Np. $x=4{,}01$: $(x-4)=0{,}01$ dodatnie, a $(x-5)=-0{,}99$ ujemne. Plus razy minus daje minus, więc dół jest malutki i <b>ujemny</b>.</p>$$\\frac{16}{\\text{malutka ujemna}}\\to-\\infty$$"
},
{
"t":"Z lewej strony, $x\\to4^-$",
"h":"<p>Np. $x=3{,}99$: $(x-4)=-0{,}01$ ujemne i $(x-5)=-1{,}01$ ujemne. Minus razy minus daje plus.</p>$$\\frac{16}{\\text{malutka dodatnia}}\\to+\\infty$$"
},
{
"t":"A gdyby to była literówka?",
"h":"<p>Bardzo możliwe, że na górze miało być $x^2-2x-8$ (minus osiem), bo wtedy wszystko ładnie się skraca. Rozwiązanie tej wersji:</p>$$\\Delta=(-2)^2-4\\cdot1\\cdot(-8)=4+32=36,\\qquad x_1=\\frac{2-6}{2}=-2,\\qquad x_2=\\frac{2+6}{2}=4$$$$x^2-2x-8=(x+2)(x-4)$$$$\\lim_{x\\to4}\\frac{(x+2)(x-4)}{(x-4)(x-5)}=\\lim_{x\\to4}\\frac{x+2}{x-5}$$$$\\frac{4+2}{4-5}=\\frac{6}{-1}=-6$$"
}
],
"wynik":"\\text{granica nie istnieje: z lewej }+\\infty,\\ \\text{z prawej }-\\infty",
"uwaga":"Dla treści dokładnie z PDF-a ($+8$) granica nie istnieje. Dla prawdopodobnie zamierzonej wersji z $-8$ wychodzi $-6$ (ostatni krok)."
},
{
"id":"f",
"tresc":"$\\lim_{x\\to-5}\\frac{x^3+125}{2x^5-50}$",
"kroki":[
{
"t":"Wstawiamy $x=-5$",
"h":"$$(-5)^3=-125,\\qquad (-5)^5=-3125$$$$\\frac{-125+125}{2\\cdot(-3125)-50}=\\frac{0}{-6250-50}=\\frac{0}{-6300}=0$$<p>Zero na <b>górze</b> to nic złego. Zero podzielone przez zwykłą liczbę to zero.</p>"
},
{
"t":"A gdyby to była literówka?",
"h":"<p>Prawdopodobnie na dole miało być $2x^2-50$. Wtedy dla $x=-5$ wychodzi $\\frac00$ i trzeba liczyć:</p>$$x^3+125=(x+5)(x^2-5x+25)$$$$2x^2-50=2(x^2-25)=2(x-5)(x+5)$$$$\\lim_{x\\to-5}\\frac{(x+5)(x^2-5x+25)}{2(x-5)(x+5)}=\\lim_{x\\to-5}\\frac{x^2-5x+25}{2(x-5)}$$$$\\frac{(-5)^2-5\\cdot(-5)+25}{2(-5-5)}=\\frac{25+25+25}{-20}=-\\frac{75}{20}=-\\frac{15}{4}$$"
}
],
"wynik":"\\lim_{x\\to-5}\\frac{x^3+125}{2x^5-50}=0",
"uwaga":"Dla treści z PDF-a ($2x^5$) wynik to $0$. Dla prawdopodobnie zamierzonego $2x^2$ wynik to $-\\frac{15}{4}$ (ostatni krok)."
},
{
"id":"g",
"tresc":"$\\lim_{x\\to-2}\\frac{3x^2+5x-2}{4x^2+9x+2}$",
"kroki":[
{
"t":"Wstawiamy $x=-2$",
"h":"$$\\frac{3\\cdot4-10-2}{4\\cdot4-18+2}=\\frac{12-12}{18-18}=\\frac00$$"
},
{
"t":"Rozkładamy górę",
"h":"$$\\Delta=5^2-4\\cdot3\\cdot(-2)=25+24=49,\\qquad\\sqrt\\Delta=7$$$$x_1=\\frac{-5-7}{6}=-2,\\qquad x_2=\\frac{-5+7}{6}=\\frac26=\\frac13$$$$3x^2+5x-2=3(x+2)\\left(x-\\frac13\\right)=(x+2)(3x-1)$$"
},
{
"t":"Rozkładamy dół",
"h":"$$\\Delta=9^2-4\\cdot4\\cdot2=81-32=49,\\qquad\\sqrt\\Delta=7$$$$x_1=\\frac{-9-7}{8}=-2,\\qquad x_2=\\frac{-9+7}{8}=-\\frac28=-\\frac14$$$$4x^2+9x+2=4(x+2)\\left(x+\\frac14\\right)=(x+2)(4x+1)$$"
},
{
"t":"Skracamy $(x+2)$ i wstawiamy",
"h":"$$\\lim_{x\\to-2}\\frac{(x+2)(3x-1)}{(x+2)(4x+1)}=\\lim_{x\\to-2}\\frac{3x-1}{4x+1}$$$$\\frac{3\\cdot(-2)-1}{4\\cdot(-2)+1}=\\frac{-6-1}{-8+1}=\\frac{-7}{-7}=1$$"
}
],
"wynik":"\\lim_{x\\to-2}\\frac{3x^2+5x-2}{4x^2+9x+2}=1"
},
{
"id":"h",
"tresc":"$\\lim_{x\\to25}\\frac{\\sqrt x-5}{x-25}$",
"kroki":[
{
"t":"Wstawiamy $x=25$",
"h":"$$\\frac{5-5}{25-25}=\\frac00$$"
},
{
"t":"Mnożymy przez sprzężenie",
"h":"<p>Przeszkadza pierwiastek. Sprzężenie do $\\sqrt x-5$ to $\\sqrt x+5$. Mnożymy przez nie górę i dół (to tak, jakby mnożyć przez $1$):</p>$$\\frac{\\sqrt x-5}{x-25}\\cdot\\frac{\\sqrt x+5}{\\sqrt x+5}=\\frac{(\\sqrt x)^2-5^2}{(x-25)(\\sqrt x+5)}=\\frac{x-25}{(x-25)(\\sqrt x+5)}$$"
},
{
"t":"Skracamy $(x-25)$ i wstawiamy",
"h":"$$\\lim_{x\\to25}\\frac{1}{\\sqrt x+5}$$$$\\frac{1}{\\sqrt{25}+5}=\\frac{1}{5+5}=\\frac1{10}$$"
}
],
"wynik":"\\lim_{x\\to25}\\frac{\\sqrt x-5}{x-25}=\\frac{1}{10}"
}
]
},
{
"nr":2,
"tresc":"Obliczyć następujące granice.",
"podpunkty":[
{
"id":"a",
"tresc":"$\\lim_{x\\to0}\\frac{\\sin3x}{4x}$",
"kroki":[
{
"t":"Czego brakuje",
"h":"<p>Po wstawieniu $x=0$ wychodzi $\\frac00$, więc korzystamy z wzoru $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$.</p><p>W sinusie jest $3x$, więc na dole też potrzebujemy $3x$. Mamy tam $4x$.</p>"
},
{
"t":"Dorabiamy $3x$ na dole",
"h":"<p>Mnożymy górę i dół przez $3$ i zamieniamy miejscami liczby na dole ($3\\cdot4x=4\\cdot3x$):</p>$$\\frac{\\sin3x}{4x}=\\frac{3\\sin3x}{3\\cdot4x}=\\frac{3}{4}\\cdot\\frac{\\sin3x}{3x}$$"
},
{
"t":"Liczymy granicę",
"h":"$$\\frac34\\cdot1=\\frac34$$"
}
],
"wynik":"\\lim_{x\\to0}\\frac{\\sin3x}{4x}=\\frac34"
},
{
"id":"b",
"tresc":"$\\lim_{x\\to0}\\frac{4x}{3\\sin2x}$",
"kroki":[
{
"t":"Odwrócony wzór",
"h":"<p>Po wstawieniu $x=0$ wychodzi $\\frac00$, więc korzystamy z wzoru $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$.</p><p>Skoro $\\frac{\\sin x}{x}\\to1$, to po odwróceniu też $\\frac{x}{\\sin x}\\to1$. W sinusie jest $2x$, więc na górze chcemy $2x$.</p>"
},
{
"t":"Rozbijamy $4x$ na $2\\cdot2x$",
"h":"$$\\frac{4x}{3\\sin2x}=\\frac{2\\cdot2x}{3\\sin2x}=\\frac23\\cdot\\frac{2x}{\\sin2x}$$"
},
{
"t":"Liczymy granicę",
"h":"$$\\frac23\\cdot1=\\frac23$$"
}
],
"wynik":"\\lim_{x\\to0}\\frac{4x}{3\\sin2x}=\\frac23"
},
{
"id":"c",
"tresc":"$\\lim_{x\\to0}\\frac{\\sin2x}{\\sin3x}$",
"kroki":[
{
"t":"Dorabiamy mianowniki obu sinusom",
"h":"<p>Po wstawieniu $x=0$ wychodzi $\\frac00$, więc korzystamy z wzoru $\\lim_{x\\to0}\\frac{\\sin x}{x}=1$.</p><p>Góra potrzebuje $2x$, dół potrzebuje $3x$. Dopisujemy je i od razu wyrównujemy:</p>$$\\frac{\\sin2x}{\\sin3x}=\\frac{\\sin2x}{2x}\\cdot\\frac{3x}{\\sin3x}\\cdot\\frac{2x}{3x}$$<p>Sprawdź: $2x$ skraca się z $2x$, a $3x$ z $3x$, więc nic nie zmieniliśmy.</p>"
},
{
"t":"Liczymy granicę",
"h":"<p>Dwa pierwsze ułamki dążą do $1$, a w trzecim skraca się $x$:</p>$$1\\cdot1\\cdot\\frac23=\\frac23$$"
}
],
"wynik":"\\lim_{x\\to0}\\frac{\\sin2x}{\\sin3x}=\\frac23"
},
{
"id":"d",
"tresc":"$\\lim_{x\\to0}\\frac{\\tg x}{4x}$",
"kroki":[
{
"t":"Zamieniamy tangens na sinus i cosinus",
"h":"$$\\tg x=\\frac{\\sin x}{\\cos x}$$$$\\frac{\\tg x}{4x}=\\frac{\\sin x}{4x\\cos x}=\\frac14\\cdot\\frac{\\sin x}{x}\\cdot\\frac1{\\cos x}$$"
},
{
"t":"Liczymy granicę",
"h":"<p>$\\frac{\\sin x}{x}\\to1$, a $\\cos0=1$, więc $\\frac1{\\cos x}\\to1$:</p>$$\\frac14\\cdot1\\cdot1=\\frac14$$"
}
],
"wynik":"\\lim_{x\\to0}\\frac{\\tg x}{4x}=\\frac14"
}
]
},
{
"nr":3,
"tresc":"Obliczyć granice lewostronną i prawostronną następujących funkcji.",
"podpunkty":[
{
"id":"a",
"tresc":"$xe^{\\frac1x}$ w punkcie $x=0$",
"kroki":[
{
"t":"Co robi wykładnik",
"h":"<p>Gdy $x\\to0^+$ (np. $0{,}01$), to $\\frac1x\\to+\\infty$. Gdy $x\\to0^-$ (np. $-0{,}01$), to $\\frac1x\\to-\\infty$.</p>"
},
{
"t":"Granica lewostronna, $x\\to0^-$",
"h":"<p>Wykładnik dąży do $-\\infty$, więc $e^{\\frac1x}\\to0$. Drugi czynnik $x$ też dąży do $0$.</p>$$\\lim_{x\\to0^-}xe^{\\frac1x}=0\\cdot0=0$$"
},
{
"t":"Granica prawostronna, $x\\to0^+$",
"h":"<p>Tu $x\\to0$, ale $e^{\\frac1x}\\to+\\infty$. Wychodzi $0\\cdot\\infty$ i nie wiadomo, kto wygra. Podstawiamy $t=\\frac1x$, czyli $x=\\frac1t$. Gdy $x\\to0^+$, to $t\\to+\\infty$:</p>$$xe^{\\frac1x}=\\frac1t\\cdot e^t=\\frac{e^t}{t}$$<p>Teraz mamy $\\frac\\infty\\infty$. Z reguły de l’Hospitala (pochodna góry to $e^t$, pochodna dołu to $1$):</p>$$\\lim_{t\\to+\\infty}\\frac{e^t}{t}=\\lim_{t\\to+\\infty}\\frac{e^t}{1}=+\\infty$$<p>Funkcja wykładnicza rośnie dużo szybciej niż samo $t$, dlatego wygrywa.</p>"
}
],
"wynik":"\\lim_{x\\to0^-}xe^{\\frac1x}=0,\\qquad\\lim_{x\\to0^+}xe^{\\frac1x}=+\\infty"
},
{
"id":"b",
"tresc":"$\\dfrac{e^{\\frac1x}-1}{e^{\\frac1x}+1}$ w punkcie $x=0$",
"kroki":[
{
"t":"Co robi wykładnik",
"h":"<p>Gdy $x\\to0^+$ (np. $0{,}01$), to $\\frac1x\\to+\\infty$. Gdy $x\\to0^-$ (np. $-0{,}01$), to $\\frac1x\\to-\\infty$.</p>"
},
{
"t":"Granica lewostronna, $x\\to0^-$",
"h":"<p>$e^{\\frac1x}\\to0$, więc po prostu wstawiamy zero:</p>$$\\frac{0-1}{0+1}=\\frac{-1}{1}=-1$$"
},
{
"t":"Granica prawostronna, $x\\to0^+$",
"h":"<p>$e^{\\frac1x}\\to+\\infty$, więc mamy $\\frac\\infty\\infty$. Dzielimy górę i dół przez $e^{\\frac1x}$:</p>$$\\frac{e^{\\frac1x}-1}{e^{\\frac1x}+1}=\\frac{1-\\frac{1}{e^{1/x}}}{1+\\frac1{e^{1/x}}}$$<p>Jeden podzielone przez coś ogromnego dąży do zera:</p>$$\\frac{1-0}{1+0}=1$$"
}
],
"wynik":"\\text{z lewej: }-1,\\qquad\\text{z prawej: }1"
},
{
"id":"c",
"tresc":"$2^{\\frac{1}{x-1}}$ w punkcie $x=1$",
"kroki":[
{
"t":"Granica lewostronna, $x\\to1^-$",
"h":"<p>Np. $x=0{,}99$: $x-1=-0{,}01$, więc $\\frac1{x-1}=-100$. Im bliżej, tym bardziej do $-\\infty$.</p>$$2^{-\\infty}=\\frac{1}{2^{+\\infty}}\\to0$$"
},
{
"t":"Granica prawostronna, $x\\to1^+$",
"h":"<p>Np. $x=1{,}01$: $x-1=0{,}01$, więc $\\frac1{x-1}=100$. Im bliżej, tym bardziej do $+\\infty$.</p>$$2^{+\\infty}\\to+\\infty$$"
}
],
"wynik":"\\lim_{x\\to1^-}2^{\\frac1{x-1}}=0,\\qquad\\lim_{x\\to1^+}2^{\\frac1{x-1}}=+\\infty"
}
]
},
{
"nr":4,
"tresc":"Zbadać ciągłość następujących funkcji.",
"podpunkty":[
{
"id":"a",
"tresc":"$$f(x)=\\begin{cases}\\dfrac{x^2-25}{x+5}&\\text{gdy }x\\neq -5\\\\[1ex] -10&\\text{gdy }x=-5\\end{cases}$$",
"kroki":[
{
"t":"Gdzie może być problem",
"h":"<p>Dla każdego innego $x$ funkcja jest zbudowana ze zwykłych ciągłych klocków i nie dzielimy przez zero, więc tam jest ciągła. Podejrzany jest tylko punkt, w którym zmienia się wzór.</p><p>Tutaj to $x=-5$.</p>"
},
{
"t":"Granica w $x=-5$",
"h":"<p>Po wstawieniu wychodzi $\\frac00$, więc rozkładamy górę wzorem $a^2-b^2=(a-b)(a+b)$:</p>$$\\lim_{x\\to-5}\\frac{x^2-25}{x+5}=\\lim_{x\\to-5}\\frac{(x-5)(x+5)}{x+5}=\\lim_{x\\to-5}(x-5)=-5-5=-10$$"
},
{
"t":"Porównujemy z wartością",
"h":"<p>Z drugiego wzoru $f(-5)=-10$. Granica też wynosi $-10$. Równe, więc nie ma dziury.</p>"
}
],
"wynik":"\\text{funkcja jest ciągła wszędzie (w całym }\\mathbb{R})"
},
{
"id":"b",
"tresc":"$$f(x)=\\begin{cases}\\dfrac{\\sin x}{x}&\\text{gdy }x\\neq 0\\\\[1ex] 1&\\text{gdy }x=0\\end{cases}$$",
"kroki":[
{
"t":"Gdzie może być problem",
"h":"<p>Dla każdego innego $x$ funkcja jest zbudowana ze zwykłych ciągłych klocków i nie dzielimy przez zero, więc tam jest ciągła. Podejrzany jest tylko punkt, w którym zmienia się wzór.</p><p>Tutaj to $x=0$.</p>"
},
{
"t":"Granica w $x=0$",
"h":"<p>To dokładnie wzór ze ściągi:</p>$$\\lim_{x\\to0}\\frac{\\sin x}{x}=1$$"
},
{
"t":"Porównujemy z wartością",
"h":"<p>$f(0)=1$ i granica $=1$. Równe.</p>"
}
],
"wynik":"\\text{funkcja jest ciągła wszędzie (w całym }\\mathbb{R})"
},
{
"id":"c",
"tresc":"$$f(x)=\\begin{cases}\\dfrac{\\sin x}{|x|}&\\text{gdy }x\\neq 0\\\\[1ex] 1&\\text{gdy }x=0\\end{cases}$$",
"kroki":[
{
"t":"Gdzie może być problem",
"h":"<p>Dla każdego innego $x$ funkcja jest zbudowana ze zwykłych ciągłych klocków i nie dzielimy przez zero, więc tam jest ciągła. Podejrzany jest tylko punkt, w którym zmienia się wzór.</p><p>Tutaj to $x=0$.</p>"
},
{
"t":"Pozbywamy się wartości bezwzględnej",
"h":"<p>$|x|=x$ dla $x>0$, a $|x|=-x$ dla $x<0$. Dlatego liczymy strony osobno.</p>"
},
{
"t":"Z prawej, $x\\to0^+$",
"h":"$$\\lim_{x\\to0^+}\\frac{\\sin x}{x}=1$$"
},
{
"t":"Z lewej, $x\\to0^-$",
"h":"$$\\lim_{x\\to0^-}\\frac{\\sin x}{-x}=-1$$"
},
{
"t":"Wniosek",
"h":"<p>Lewa granica to $-1$, a prawa $1$. Są różne, więc wykres ma w zerze <b>skok</b>.</p><figure><svg viewBox=\"0 0 460 230\" role=\"img\" aria-label=\"Skok w punkcie x = 0\"><g stroke=\"#8a6f76\" stroke-width=\"1.2\"><line x1=\"26.0\" y1=\"115.0\" x2=\"434.0\" y2=\"115.0\"/><line x1=\"230.0\" y1=\"204.0\" x2=\"230.0\" y2=\"26.0\"/></g><line x1=\"138.4\" x2=\"138.4\" y1=\"112.0\" y2=\"118.0\" stroke=\"#8a6f76\"/><line x1=\"321.6\" x2=\"321.6\" y1=\"112.0\" y2=\"118.0\" stroke=\"#8a6f76\"/><line y1=\"178.6\" y2=\"178.6\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><line y1=\"51.4\" y2=\"51.4\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><polyline points=\"26.0,121.0 26.7,120.8 27.4,120.7 28.0,120.5 28.7,120.4 29.4,120.2 30.1,120.1 30.8,119.9 31.4,119.7 32.1,119.5 32.8,119.4 33.5,119.2 34.1,119.0 34.8,118.8 35.5,118.6 36.2,118.4 36.9,118.2 37.5,118.0 38.2,117.8 38.9,117.6 39.6,117.4 40.3,117.2 40.9,117.0 41.6,116.8 42.3,116.5 43.0,116.3 43.7,116.1 44.3,115.9 45.0,115.6 45.7,115.4 46.4,115.2 47.0,114.9 47.7,114.7 48.4,114.5 49.1,114.2 49.8,114.0 50.4,113.7 51.1,113.5 51.8,113.3 52.5,113.0 53.2,112.8 53.8,112.5 54.5,112.3 55.2,112.0 55.9,111.8 56.6,111.5 57.2,111.3 57.9,111.0 58.6,110.8 59.3,110.5 60.0,110.3 60.6,110.0 61.3,109.8 62.0,109.5 62.7,109.3 63.3,109.1 64.0,108.8 64.7,108.6 65.4,108.3 66.1,108.1 66.7,107.9 67.4,107.6 68.1,107.4 68.8,107.2 69.5,106.9 70.1,106.7 70.8,106.5 71.5,106.3 72.2,106.0 72.9,105.8 73.5,105.6 74.2,105.4 74.9,105.2 75.6,105.0 76.2,104.8 76.9,104.6 77.6,104.4 78.3,104.2 79.0,104.1 79.6,103.9 80.3,103.7 81.0,103.5 81.7,103.4 82.4,103.2 83.0,103.1 83.7,102.9 84.4,102.8 85.1,102.6 85.8,102.5 86.4,102.4 87.1,102.3 87.8,102.2 88.5,102.0 89.1,101.9 89.8,101.8 90.5,101.8 91.2,101.7 91.9,101.6 92.5,101.5 93.2,101.5 93.9,101.4 94.6,101.3 95.3,101.3 95.9,101.3 96.6,101.2 97.3,101.2 98.0,101.2 98.7,101.2 99.3,101.2 100.0,101.2 100.7,101.2 101.4,101.2 102.1,101.3 102.7,101.3 103.4,101.3 104.1,101.4 104.8,101.5 105.4,101.5 106.1,101.6 106.8,101.7 107.5,101.8 108.2,101.9 108.8,102.0 109.5,102.1 110.2,102.3 110.9,102.4 111.6,102.5 112.2,102.7 112.9,102.8 113.6,103.0 114.3,103.2 115.0,103.4 115.6,103.6 116.3,103.8 117.0,104.0 117.7,104.2 118.3,104.4 119.0,104.7 119.7,104.9 120.4,105.2 121.1,105.4 121.7,105.7 122.4,106.0 123.1,106.3 123.8,106.6 124.5,106.9 125.1,107.2 125.8,107.5 126.5,107.9 127.2,108.2 127.9,108.6 128.5,108.9 129.2,109.3 129.9,109.6 130.6,110.0 131.2,110.4 131.9,110.8 132.6,111.2 133.3,111.6 134.0,112.0 134.6,112.5 135.3,112.9 136.0,113.4 136.7,113.8 137.4,114.3 138.0,114.7 138.7,115.2 139.4,115.7 140.1,116.2 140.8,116.6 141.4,117.1 142.1,117.6 142.8,118.2 143.5,118.7 144.2,119.2 144.8,119.7 145.5,120.3 146.2,120.8 146.9,121.4 147.5,121.9 148.2,122.5 148.9,123.0 149.6,123.6 150.3,124.2 150.9,124.7 151.6,125.3 152.3,125.9 153.0,126.5 153.7,127.1 154.3,127.7 155.0,128.3 155.7,128.9 156.4,129.5 157.1,130.1 157.7,130.8 158.4,131.4 159.1,132.0 159.8,132.6 160.4,133.3 161.1,133.9 161.8,134.5 162.5,135.2 163.2,135.8 163.8,136.4 164.5,137.1 165.2,137.7 165.9,138.4 166.6,139.0 167.2,139.6 167.9,140.3 168.6,140.9 169.3,141.6 170.0,142.2 170.6,142.9 171.3,143.5 172.0,144.2 172.7,144.8 173.3,145.5 174.0,146.1 174.7,146.7 175.4,147.4 176.1,148.0 176.7,148.6 177.4,149.3 178.1,149.9 178.8,150.5 179.5,151.2 180.1,151.8 180.8,152.4 181.5,153.0 182.2,153.6 182.9,154.3 183.5,154.9 184.2,155.5 184.9,156.1 185.6,156.7 186.3,157.2 186.9,157.8 187.6,158.4 188.3,159.0 189.0,159.6 189.6,160.1 190.3,160.7 191.0,161.2 191.7,161.8 192.4,162.3 193.0,162.8 193.7,163.4 194.4,163.9 195.1,164.4 195.8,164.9 196.4,165.4 197.1,165.9 197.8,166.4 198.5,166.9 199.2,167.3 199.8,167.8 200.5,168.3 201.2,168.7 201.9,169.1 202.5,169.6 203.2,170.0 203.9,170.4 204.6,170.8 205.3,171.2 205.9,171.6 206.6,172.0 207.3,172.3 208.0,172.7 208.7,173.0 209.3,173.4 210.0,173.7 210.7,174.0 211.4,174.3 212.1,174.6 212.7,174.9 213.4,175.2 214.1,175.5 214.8,175.7 215.4,176.0 216.1,176.2 216.8,176.4 217.5,176.6 218.2,176.8 218.8,177.0 219.5,177.2 220.2,177.4 220.9,177.5 221.6,177.7 222.2,177.8 222.9,177.9 223.6,178.1 224.3,178.2 225.0,178.3 225.6,178.3 226.3,178.4 227.0,178.5 227.7,178.5 228.4,178.5 229.0,178.6 229.7,178.6\" fill=\"none\" stroke=\"#ff5a69\" stroke-width=\"2.4\"/><polyline points=\"230.3,51.4 231.0,51.4 231.6,51.5 232.3,51.5 233.0,51.5 233.7,51.6 234.4,51.7 235.0,51.7 235.7,51.8 236.4,51.9 237.1,52.1 237.8,52.2 238.4,52.3 239.1,52.5 239.8,52.6 240.5,52.8 241.2,53.0 241.8,53.2 242.5,53.4 243.2,53.6 243.9,53.8 244.6,54.0 245.2,54.3 245.9,54.5 246.6,54.8 247.3,55.1 247.9,55.4 248.6,55.7 249.3,56.0 250.0,56.3 250.7,56.6 251.3,57.0 252.0,57.3 252.7,57.7 253.4,58.0 254.1,58.4 254.7,58.8 255.4,59.2 256.1,59.6 256.8,60.0 257.5,60.4 258.1,60.9 258.8,61.3 259.5,61.7 260.2,62.2 260.8,62.7 261.5,63.1 262.2,63.6 262.9,64.1 263.6,64.6 264.2,65.1 264.9,65.6 265.6,66.1 266.3,66.6 267.0,67.2 267.6,67.7 268.3,68.2 269.0,68.8 269.7,69.3 270.4,69.9 271.0,70.4 271.7,71.0 272.4,71.6 273.1,72.2 273.7,72.8 274.4,73.3 275.1,73.9 275.8,74.5 276.5,75.1 277.1,75.7 277.8,76.4 278.5,77.0 279.2,77.6 279.9,78.2 280.5,78.8 281.2,79.5 281.9,80.1 282.6,80.7 283.3,81.4 283.9,82.0 284.6,82.6 285.3,83.3 286.0,83.9 286.7,84.5 287.3,85.2 288.0,85.8 288.7,86.5 289.4,87.1 290.0,87.8 290.7,88.4 291.4,89.1 292.1,89.7 292.8,90.4 293.4,91.0 294.1,91.6 294.8,92.3 295.5,92.9 296.2,93.6 296.8,94.2 297.5,94.8 298.2,95.5 298.9,96.1 299.6,96.7 300.2,97.4 300.9,98.0 301.6,98.6 302.3,99.2 302.9,99.9 303.6,100.5 304.3,101.1 305.0,101.7 305.7,102.3 306.3,102.9 307.0,103.5 307.7,104.1 308.4,104.7 309.1,105.3 309.7,105.8 310.4,106.4 311.1,107.0 311.8,107.5 312.5,108.1 313.1,108.6 313.8,109.2 314.5,109.7 315.2,110.3 315.8,110.8 316.5,111.3 317.2,111.8 317.9,112.4 318.6,112.9 319.2,113.4 319.9,113.8 320.6,114.3 321.3,114.8 322.0,115.3 322.6,115.7 323.3,116.2 324.0,116.6 324.7,117.1 325.4,117.5 326.0,118.0 326.7,118.4 327.4,118.8 328.1,119.2 328.8,119.6 329.4,120.0 330.1,120.4 330.8,120.7 331.5,121.1 332.1,121.4 332.8,121.8 333.5,122.1 334.2,122.5 334.9,122.8 335.5,123.1 336.2,123.4 336.9,123.7 337.6,124.0 338.3,124.3 338.9,124.6 339.6,124.8 340.3,125.1 341.0,125.3 341.7,125.6 342.3,125.8 343.0,126.0 343.7,126.2 344.4,126.4 345.0,126.6 345.7,126.8 346.4,127.0 347.1,127.2 347.8,127.3 348.4,127.5 349.1,127.6 349.8,127.7 350.5,127.9 351.2,128.0 351.8,128.1 352.5,128.2 353.2,128.3 353.9,128.4 354.6,128.5 355.2,128.5 355.9,128.6 356.6,128.7 357.3,128.7 357.9,128.7 358.6,128.8 359.3,128.8 360.0,128.8 360.7,128.8 361.3,128.8 362.0,128.8 362.7,128.8 363.4,128.8 364.1,128.7 364.7,128.7 365.4,128.7 366.1,128.6 366.8,128.5 367.5,128.5 368.1,128.4 368.8,128.3 369.5,128.2 370.2,128.2 370.9,128.1 371.5,128.0 372.2,127.8 372.9,127.7 373.6,127.6 374.2,127.5 374.9,127.4 375.6,127.2 376.3,127.1 377.0,126.9 377.6,126.8 378.3,126.6 379.0,126.5 379.7,126.3 380.4,126.1 381.0,125.9 381.7,125.8 382.4,125.6 383.1,125.4 383.8,125.2 384.4,125.0 385.1,124.8 385.8,124.6 386.5,124.4 387.1,124.2 387.8,124.0 388.5,123.7 389.2,123.5 389.9,123.3 390.5,123.1 391.2,122.8 391.9,122.6 392.6,122.4 393.3,122.1 393.9,121.9 394.6,121.7 395.3,121.4 396.0,121.2 396.7,120.9 397.3,120.7 398.0,120.5 398.7,120.2 399.4,120.0 400.0,119.7 400.7,119.5 401.4,119.2 402.1,119.0 402.8,118.7 403.4,118.5 404.1,118.2 404.8,118.0 405.5,117.7 406.2,117.5 406.8,117.2 407.5,117.0 408.2,116.7 408.9,116.5 409.6,116.3 410.2,116.0 410.9,115.8 411.6,115.5 412.3,115.3 413.0,115.1 413.6,114.8 414.3,114.6 415.0,114.4 415.7,114.1 416.3,113.9 417.0,113.7 417.7,113.5 418.4,113.2 419.1,113.0 419.7,112.8 420.4,112.6 421.1,112.4 421.8,112.2 422.5,112.0 423.1,111.8 423.8,111.6 424.5,111.4 425.2,111.2 425.9,111.0 426.5,110.8 427.2,110.6 427.9,110.5 428.6,110.3 429.2,110.1 429.9,109.9 430.6,109.8 431.3,109.6 432.0,109.5 432.6,109.3 433.3,109.2 434.0,109.0\" fill=\"none\" stroke=\"#b98cff\" stroke-width=\"2.4\"/><g fill=\"#a8959a\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\"><text x=\"438.0\" y=\"119.0\">x</text><text x=\"227.0\" y=\"19.0\">y</text><text x=\"138.4\" y=\"132.0\" text-anchor=\"middle\">−π</text><text x=\"321.6\" y=\"132.0\" text-anchor=\"middle\">π</text><text x=\"224.0\" y=\"182.6\" text-anchor=\"end\">−1</text><text x=\"224.0\" y=\"55.4\" text-anchor=\"end\">1</text></g></svg><figcaption>Skok w punkcie x = 0</figcaption></figure>"
}
],
"wynik":"\\text{nieciągła w }x=0\\text{ (skok), poza tym ciągła}"
},
{
"id":"d",
"tresc":"$$f(x)=\\begin{cases}\\dfrac{\\sqrt{1+x}-1}{x}&\\text{gdy }x\\neq 0\\\\[1ex] 1&\\text{gdy }x=0\\end{cases}$$",
"kroki":[
{
"t":"Dziedzina",
"h":"<p>Pod pierwiastkiem nie może być liczby ujemnej: $1+x\\geq0$, czyli $x\\geq-1$. Funkcję badamy tylko dla $x\\ge-1$.</p>"
},
{
"t":"Gdzie może być problem",
"h":"<p>Tylko w $x=0$, bo tam zmienia się wzór.</p>"
},
{
"t":"Granica w $x=0$",
"h":"<p>Wychodzi $\\frac00$. Mnożymy przez sprzężenie $\\sqrt{1+x}+1$:</p>$$\\frac{\\sqrt{1+x}-1}{x}\\cdot\\frac{\\sqrt{1+x}+1}{\\sqrt{1+x}+1}=\\frac{(1+x)-1}{x(\\sqrt{1+x}+1)}=\\frac{x}{x(\\sqrt{1+x}+1)}=\\frac{1}{\\sqrt{1+x}+1}$$<p>Wstawiamy $x=0$:</p>$$\\frac{1}{\\sqrt{1+0}+1}=\\frac{1}{1+1}=\\frac12$$"
},
{
"t":"Porównujemy z wartością",
"h":"<p>Granica to $\\frac12$, ale $f(0)=1$. Różne, więc funkcja ma w zerze dziurę, a punkt leży nie tam, gdzie trzeba.</p><p>Gdyby w drugim wzorze zamiast $1$ było $\\frac12$, funkcja byłaby ciągła.</p>"
}
],
"wynik":"\\text{nieciągła w }x=0,\\ \\text{poza tym ciągła dla }x\\geq-1"
}
]
}
]
};
