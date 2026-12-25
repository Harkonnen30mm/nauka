// Matematyka, temat 6: Pochodne
window.NAUKA_MATEMATYKA_DANE = window.NAUKA_MATEMATYKA_DANE || {};
window.NAUKA_MATEMATYKA_DANE[6] = {
"tytul":"Pochodne",
"opis":"Wzory, funkcja w funkcji, przebieg zmienności i zadania „na największe”.",
"sciaga":[
{
"t":"Co to jest pochodna",
"h":"<p>Pochodna mówi, <b>jak szybko funkcja rośnie lub maleje</b> w danym miejscu. Zapisujesz ją kreską: $y^{\\prime}$ albo $f^{\\prime}(x)$.</p><ul><li>$f^{\\prime}(x)>0$: funkcja rośnie,</li><li>$f^{\\prime}(x)<0$: funkcja maleje,</li><li>$f^{\\prime}(x)=0$: na chwilę jest płasko, może tu być szczyt albo dołek.</li></ul>"
},
{
"t":"Wzory, które trzeba znać na pamięć",
"h":"<div class=\"tw\"><table class=\"t\"><thead><tr><th>funkcja</th><th>pochodna</th></tr></thead><tbody><tr><th>$c$ (sama liczba)</th><td>$0$</td></tr><tr><th>$x$</th><td>$1$</td></tr><tr><th>$x^n$</th><td>$nx^{n-1}$</td></tr><tr><th>$\\sqrt x$</th><td>$\\frac{1}{2\\sqrt x}$</td></tr><tr><th>$\\frac1x$</th><td>$-\\frac1{x^2}$</td></tr><tr><th>$e^x$</th><td>$e^x$</td></tr><tr><th>$a^x$</th><td>$a^x\\ln a$</td></tr><tr><th>$\\ln x$</th><td>$\\frac1x$</td></tr><tr><th>$\\sin x$</th><td>$\\cos x$</td></tr><tr><th>$\\cos x$</th><td>$-\\sin x$</td></tr><tr><th>$\\tg x$</th><td>$\\frac{1}{\\cos^2x}$</td></tr><tr><th>$\\ctg x$</th><td>$-\\frac{1}{\\sin^2x}$</td></tr><tr><th>$\\arcsin x$</th><td>$\\frac{1}{\\sqrt{1-x^2}}$</td></tr><tr><th>$\\arccos x$</th><td>$-\\frac{1}{\\sqrt{1-x^2}}$</td></tr><tr><th>$\\arctg x$</th><td>$\\frac1{1+x^2}$</td><td></td></tr></tbody></table></div><ul><li>Sama liczba nigdy się nie zmienia, więc jej pochodna to $0$.</li><li>$x^n$: potęga spada na przód, a u góry zostaje o $1$ mniej. Np. $(x^5)^{\\prime}=5x^4$.</li><li>Cosinus, cotangens i arcus cosinus mają w pochodnej <b>minus</b>.</li></ul>"
},
{
"t":"Potęgi: zamień pierwiastek, zanim zaczniesz",
"h":"$$\\sqrt x=x^{\\frac12},\\qquad\\sqrt[3]{x}=x^{\\frac13},\\qquad\\sqrt[n]{x^m}=x^{\\frac mn},\\qquad\\frac1{x^n}=x^{-n}$$"
},
{
"t":"Zasady łączenia",
"h":"<p><b>Liczba z przodu</b> zostaje:</p>$$(5x^3)^{\\prime}=5\\cdot3x^2=15x^2$$<p><b>Dodawanie i odejmowanie:</b> każdy kawałek osobno.</p>$$(x^3+x^2)^{\\prime}=3x^2+2x$$<p><b>Mnożenie</b> (pochodna pierwszego razy drugie plus pierwsze razy pochodna drugiego):</p>$$(f\\cdot g)^{\\prime}=f^{\\prime}\\cdot g+f\\cdot g^{\\prime}$$<p><b>Dzielenie:</b></p>$$\\left(\\frac fg\\right)^{\\prime}=\\frac{f^{\\prime}\\cdot g-f\\cdot g^{\\prime}}{g^2}$$"
},
{
"t":"Funkcja w funkcji (złożona), czyli cebula",
"h":"<p>Gdy zamiast samego $x$ siedzi coś większego, robisz to warstwami: <b>pochodna zewnętrznej</b> (środek przepisujesz bez zmian) <b>razy pochodna środka</b>.</p>$$\\bigl(f(g(x))\\bigr)^{\\prime}=f^{\\prime}(g(x))\\cdot g^{\\prime}(x)$$<p>Przykład: $(\\sin 5x)^{\\prime}$. Na zewnątrz sinus, w środku $5x$:</p>$$(\\sin5x)^{\\prime}=\\cos5x\\cdot5=5\\cos5x$$"
},
{
"t":"Potęga z $x$ na dole i na górze: $f(x)^{g(x)}$",
"h":"<p>Żaden zwykły wzór nie pasuje. Sztuczka: zapisz to przez $e$ i $\\ln$:</p>$$f^g=e^{g\\cdot\\ln f}$$<p>i licz jak cebulę. Wychodzi: $f^g$ razy pochodna z $(g\\cdot\\ln f)$.</p>"
},
{
"t":"Badanie przebiegu zmienności, przepis",
"h":"<ol><li><b>Dziedzina</b>: jakie $x$ wolno wstawić.</li><li><b>Miejsca zerowe</b> ($y=0$) i przecięcie z osią $Oy$ ($x=0$).</li><li><b>Granice</b> na końcach dziedziny i <b>asymptoty</b>.</li><li><b>Pierwsza pochodna</b>: gdzie rośnie, gdzie maleje, szczyty (maksima) i dołki (minima).</li><li><b>Druga pochodna</b>: $y^{\\prime\\prime}>0$ wykres jak uśmiech (wypukła), $y^{\\prime\\prime}<0$ jak smutna buźka (wklęsła). Gdzie się zmienia, tam jest <b>punkt przegięcia</b>.</li><li>Tabelka i rysunek.</li></ol>"
},
{
"t":"Zadania typu „największe pole”",
"h":"<ol><li>Oznacz niewiadomą jako $x$.</li><li>Zapisz to, co ma być największe, jako funkcję $x$.</li><li>Policz pochodną i przyrównaj do zera.</li><li>Sprawdź, że przed tym punktem funkcja rośnie, a po nim maleje.</li></ol>"
},
{
"t":"Na czym się ludzie wykładają",
"h":"<ul><li>Zapominają o pochodnej środka: $(\\sin3x)^{\\prime}$ to $3\\cos3x$, a nie $\\cos3x$.</li><li>Liczą $(f\\cdot g)^{\\prime}$ jako $f^{\\prime}\\cdot g^{\\prime}$. Tak nie wolno.</li><li>Traktują $7^{\\frac32}$ jak funkcję. To zwykła liczba, jej pochodna to $0$.</li></ul>"
}
],
"zadania":[
{
"nr":1,
"tresc":"Obliczyć pochodne następujących funkcji.",
"podpunkty":[
{
"id":"a",
"tresc":"$y=\\frac13x^3-\\frac32x^4+\\frac{13}5x^5-2x^6$",
"kroki":[
{
"t":"Co robimy",
"h":"<p>To suma potęg. Każdy kawałek osobno wzorem $(x^n)^{\\prime}=nx^{n-1}$, a liczba z przodu zostaje.</p>"
},
{
"t":"Każdy kawałek po kolei",
"h":"$$\\left(\\frac13x^3\\right)^{\\prime}=\\frac13\\cdot3x^2=x^2$$$$\\left(\\frac32x^4\\right)^{\\prime}=\\frac32\\cdot4x^3=\\frac{12}{2}x^3=6x^3$$$$\\left(\\frac{13}5x^5\\right)^{\\prime}=\\frac{13}5\\cdot5x^4=13x^4$$$$\\left(2x^6\\right)^{\\prime}=2\\cdot6x^5=12x^5$$"
},
{
"t":"Składamy ze znakami z treści",
"h":"$$y^{\\prime}=x^2-6x^3+13x^4-12x^5$$"
}
],
"wynik":"y^{\\prime}=x^2-6x^3+13x^4-12x^5"
},
{
"id":"b",
"tresc":"$y=3x^{\\frac73}-4x^{\\frac{13}4}+\\frac47x^{-\\frac12}+7^{\\frac32}$",
"kroki":[
{
"t":"Co robimy",
"h":"<p>Znowu suma potęg. Wykładniki to ułamki, ale wzór ten sam: potęga na przód, a w wykładniku odejmujemy $1$.</p>"
},
{
"t":"Każdy kawałek po kolei",
"h":"$$\\left(3x^{\\frac73}\\right)^{\\prime}=3\\cdot\\frac73x^{\\frac73-1}=7x^{\\frac73-\\frac33}=7x^{\\frac43}$$$$\\left(4x^{\\frac{13}4}\\right)^{\\prime}=4\\cdot\\frac{13}4x^{\\frac{13}4-\\frac44}=13x^{\\frac94}$$$$\\left(\\frac47x^{-\\frac12}\\right)^{\\prime}=\\frac47\\cdot\\left(-\\frac12\\right)x^{-\\frac12-\\frac22}=-\\frac{4}{14}x^{-\\frac32}=-\\frac27x^{-\\frac32}$$<p>$7^{\\frac32}$ nie ma w sobie $x$. To zwykła liczba, więc jej pochodna to $0$.</p>"
},
{
"t":"Składamy",
"h":"$$y^{\\prime}=7x^{\\frac43}-13x^{\\frac94}-\\frac27x^{-\\frac32}$$"
}
],
"wynik":"y^{\\prime}=7x^{\\frac43}-13x^{\\frac94}-\\frac27x^{-\\frac32}"
},
{
"id":"c",
"tresc":"$y=\\sqrt x-\\frac56\\sqrt[5]{x^3}-2\\sqrt{x^3}$",
"kroki":[
{
"t":"Zamieniamy pierwiastki na potęgi",
"h":"$$\\sqrt x=x^{\\frac12},\\qquad\\sqrt[5]{x^3}=x^{\\frac35},\\qquad\\sqrt{x^3}=x^{\\frac32}$$$$y=x^{\\frac12}-\\frac56x^{\\frac35}-2x^{\\frac32}$$"
},
{
"t":"Każdy kawałek po kolei",
"h":"$$\\left(x^{\\frac12}\\right)^{\\prime}=\\frac12x^{\\frac12-1}=\\frac12x^{-\\frac12}=\\frac1{2\\sqrt x}$$$$\\left(\\frac56x^{\\frac35}\\right)^{\\prime}=\\frac56\\cdot\\frac35x^{\\frac35-1}=\\frac{15}{30}x^{-\\frac25}=\\frac12x^{-\\frac25}=\\frac1{2\\sqrt[5]{x^2}}$$$$\\left(2x^{\\frac32}\\right)^{\\prime}=2\\cdot\\frac32x^{\\frac32-1}=3x^{\\frac12}=3\\sqrt x$$"
},
{
"t":"Składamy",
"h":"$$y^{\\prime}=\\frac1{2\\sqrt x}-\\frac1{2\\sqrt[5]{x^2}}-3\\sqrt x$$"
}
],
"wynik":"y^{\\prime}=\\frac1{2\\sqrt x}-\\frac1{2\\sqrt[5]{x^2}}-3\\sqrt x"
},
{
"id":"d",
"tresc":"$y=\\frac3{3x-2}$",
"kroki":[
{
"t":"Rozpoznajemy",
"h":"<p>Wzór na iloraz: $\\left(\\frac fg\\right)^{\\prime}=\\frac{f^{\\prime}g-fg^{\\prime}}{g^2}$.</p>$$f=3,\\quad f^{\\prime}=0,\\qquad g=3x-2,\\quad g^{\\prime}=3$$"
},
{
"t":"Wstawiamy do wzoru",
"h":"$$y^{\\prime}=\\frac{0\\cdot(3x-2)-3\\cdot3}{(3x-2)^2}=\\frac{0-9}{(3x-2)^2}$$"
}
],
"wynik":"y^{\\prime}=-\\frac{9}{(3x-2)^2}"
},
{
"id":"e",
"tresc":"$y=\\frac{3x^2}{7x^5-x+2}$",
"kroki":[
{
"t":"Rozpoznajemy",
"h":"<p>Wzór na iloraz: $\\left(\\frac fg\\right)^{\\prime}=\\frac{f^{\\prime}g-fg^{\\prime}}{g^2}$.</p>$$f=3x^2,\\quad f^{\\prime}=3\\cdot2x=6x$$$$g=7x^5-x+2,\\quad g^{\\prime}=7\\cdot5x^4-1=35x^4-1$$"
},
{
"t":"Wstawiamy do wzoru",
"h":"$$y^{\\prime}=\\frac{6x(7x^5-x+2)-3x^2(35x^4-1)}{(7x^5-x+2)^2}$$"
},
{
"t":"Porządkujemy górę",
"h":"$$6x(7x^5-x+2)=42x^6-6x^2+12x$$$$3x^2(35x^4-1)=105x^6-3x^2$$<p>Odejmujemy. Minus przed nawiasem zmienia oba znaki:</p>$$42x^6-6x^2+12x-105x^6+3x^2=-63x^6-3x^2+12x$$"
}
],
"wynik":"y^{\\prime}=\\frac{-63x^6-3x^2+12x}{(7x^5-x+2)^2}"
},
{
"id":"f",
"tresc":"$y=\\frac{\\sqrt[3]x}{1-\\sqrt[3]x}$",
"kroki":[
{
"t":"Zamieniamy na potęgi i rozpoznajemy",
"h":"<p>Wzór na iloraz: $\\left(\\frac fg\\right)^{\\prime}=\\frac{f^{\\prime}g-fg^{\\prime}}{g^2}$.</p>$$f=x^{\\frac13},\\quad f^{\\prime}=\\frac13x^{-\\frac23}$$$$g=1-x^{\\frac13},\\quad g^{\\prime}=-\\frac13x^{-\\frac23}$$"
},
{
"t":"Wstawiamy do wzoru",
"h":"$$y^{\\prime}=\\frac{\\frac13x^{-\\frac23}\\left(1-x^{\\frac13}\\right)-x^{\\frac13}\\cdot\\left(-\\frac13x^{-\\frac23}\\right)}{\\left(1-x^{\\frac13}\\right)^2}$$"
},
{
"t":"Porządkujemy górę",
"h":"<p>Wyciągamy $\\frac13x^{-\\frac23}$ przed nawias:</p>$$\\frac13x^{-\\frac23}\\left(1-x^{\\frac13}+x^{\\frac13}\\right)=\\frac13x^{-\\frac23}\\cdot1=\\frac{1}{3\\sqrt[3]{x^2}}$$"
}
],
"wynik":"y^{\\prime}=\\frac{1}{3\\sqrt[3]{x^2}\\left(1-\\sqrt[3]x\\right)^2}"
},
{
"id":"g",
"tresc":"$y=(4z^2-5z+13)^5$",
"kroki":[
{
"t":"Cebula: co na zewnątrz, co w środku",
"h":"<p>Tutaj zmienna nazywa się $z$ zamiast $x$, ale to niczego nie zmienia. Na zewnątrz jest „coś do potęgi $5$”, w środku $4z^2-5z+13$.</p>"
},
{
"t":"Pochodna zewnętrznej",
"h":"<p>$(\\text{coś}^5)^{\\prime}=5\\cdot\\text{coś}^4$, środek przepisujemy:</p>$$5(4z^2-5z+13)^4$$"
},
{
"t":"Pochodna środka",
"h":"$$\\left(4z^2-5z+13\\right)^{\\prime}=8z-5$$"
},
{
"t":"Mnożymy",
"h":"$$y^{\\prime}=5(4z^2-5z+13)^4\\cdot(8z-5)$$"
}
],
"wynik":"y^{\\prime}=5(8z-5)(4z^2-5z+13)^4"
},
{
"id":"h",
"tresc":"$y=\\sqrt{\\frac{x^2-3x+2}{x^2-7x+12}}$",
"kroki":[
{
"t":"Cebula",
"h":"<p>Na zewnątrz pierwiastek, w środku ułamek. Oznaczmy środek przez $u=\\frac{x^2-3x+2}{x^2-7x+12}$. Pochodna pierwiastka to $\\frac1{2\\sqrt u}$, więc:</p>$$y^{\\prime}=\\frac{1}{2\\sqrt u}\\cdot u^{\\prime}$$"
},
{
"t":"Liczymy $u^{\\prime}$ wzorem na iloraz",
"h":"$$f=x^2-3x+2,\\quad f^{\\prime}=2x-3$$$$g=x^2-7x+12,\\quad g^{\\prime}=2x-7$$$$u^{\\prime}=\\frac{(2x-3)(x^2-7x+12)-(x^2-3x+2)(2x-7)}{(x^2-7x+12)^2}$$"
},
{
"t":"Pierwszy iloczyn w liczniku",
"h":"$$(2x-3)(x^2-7x+12)=2x^3-14x^2+24x-3x^2+21x-36=2x^3-17x^2+45x-36$$"
},
{
"t":"Drugi iloczyn w liczniku",
"h":"$$(x^2-3x+2)(2x-7)=2x^3-7x^2-6x^2+21x+4x-14=2x^3-13x^2+25x-14$$"
},
{
"t":"Odejmujemy",
"h":"$$2x^3-17x^2+45x-36-2x^3+13x^2-25x+14=-4x^2+20x-22$$$$u^{\\prime}=\\frac{-4x^2+20x-22}{(x^2-7x+12)^2}$$"
},
{
"t":"Składamy całość",
"h":"<p>$\\frac1{\\sqrt u}$ to odwrócony ułamek pod pierwiastkiem, a $-4x^2+20x-22$ dzieli się przez $2$:</p>$$y^{\\prime}=\\frac12\\sqrt{\\frac{x^2-7x+12}{x^2-3x+2}}\\cdot\\frac{-4x^2+20x-22}{(x^2-7x+12)^2}=\\sqrt{\\frac{x^2-7x+12}{x^2-3x+2}}\\cdot\\frac{-2x^2+10x-11}{(x^2-7x+12)^2}$$"
}
],
"wynik":"y^{\\prime}=\\sqrt{\\frac{x^2-7x+12}{x^2-3x+2}}\\cdot\\frac{-2x^2+10x-11}{(x^2-7x+12)^2}"
},
{
"id":"i",
"tresc":"$y=\\sin^23t$",
"kroki":[
{
"t":"Cebula ma tu trzy warstwy",
"h":"<p>$\\sin^23t$ to inaczej $(\\sin3t)^2$. Warstwy: potęga $2$, potem sinus, potem $3t$.</p>"
},
{
"t":"Warstwa po warstwie",
"h":"$$\\text{potęga:}\\quad 2\\sin3t$$$$\\text{sinus:}\\quad\\cos3t$$$$\\text{środek:}\\quad(3t)^{\\prime}=3$$"
},
{
"t":"Mnożymy",
"h":"$$y^{\\prime}=2\\sin3t\\cdot\\cos3t\\cdot3=6\\sin3t\\cos3t$$<p>Można skrócić wzorem $2\\sin a\\cos a=\\sin2a$, dla $a=3t$:</p>$$6\\sin3t\\cos3t=3\\cdot2\\sin3t\\cos3t=3\\sin6t$$"
}
],
"wynik":"y^{\\prime}=6\\sin3t\\cos3t=3\\sin6t"
},
{
"id":"j",
"tresc":"$y=\\frac{\\sin t+\\cos t}{2\\sin2t}$",
"kroki":[
{
"t":"Rozpoznajemy",
"h":"<p>Wzór na iloraz: $\\left(\\frac fg\\right)^{\\prime}=\\frac{f^{\\prime}g-fg^{\\prime}}{g^2}$.</p>$$f=\\sin t+\\cos t,\\quad f^{\\prime}=\\cos t-\\sin t$$<p>Mianownik to cebula: na zewnątrz sinus, w środku $2t$:</p>$$g=2\\sin2t,\\quad g^{\\prime}=2\\cos2t\\cdot2=4\\cos2t$$"
},
{
"t":"Wstawiamy do wzoru",
"h":"$$y^{\\prime}=\\frac{(\\cos t-\\sin t)\\cdot2\\sin2t-(\\sin t+\\cos t)\\cdot4\\cos2t}{(2\\sin2t)^2}$$"
},
{
"t":"Skracamy przez $2$",
"h":"<p>$(2\\sin2t)^2=4\\sin^22t$. Na górze wyciągamy $2$ i skracamy z $4$:</p>$$\\frac{2\\left[(\\cos t-\\sin t)\\sin2t-2(\\sin t+\\cos t)\\cos2t\\right]}{4\\sin^22t}=\\frac{(\\cos t-\\sin t)\\sin2t-2(\\sin t+\\cos t)\\cos2t}{2\\sin^22t}$$"
}
],
"wynik":"y^{\\prime}=\\frac{(\\cos t-\\sin t)\\sin2t-2(\\sin t+\\cos t)\\cos2t}{2\\sin^22t}"
},
{
"id":"k",
"tresc":"$y=x^2e^{2x}\\sin x$",
"kroki":[
{
"t":"Trzy czynniki",
"h":"<p>Dla trzech czynników po kolei liczymy pochodną jednego, a dwa pozostałe przepisujemy:</p>$$(fgh)^{\\prime}=f^{\\prime}gh+fg^{\\prime}h+fgh^{\\prime}$$"
},
{
"t":"Pochodne każdego",
"h":"$$(x^2)^{\\prime}=2x$$$$(e^{2x})^{\\prime}=e^{2x}\\cdot2=2e^{2x}$$$$(\\sin x)^{\\prime}=\\cos x$$"
},
{
"t":"Składamy",
"h":"$$y^{\\prime}=2x\\cdot e^{2x}\\sin x+x^2\\cdot2e^{2x}\\cdot\\sin x+x^2e^{2x}\\cos x$$"
},
{
"t":"Wyciągamy $xe^{2x}$ przed nawias",
"h":"$$y^{\\prime}=xe^{2x}(2\\sin x+2x\\sin x+x\\cos x)$$"
}
],
"wynik":"y^{\\prime}=xe^{2x}(2\\sin x+2x\\sin x+x\\cos x)"
},
{
"id":"l",
"tresc":"$y=\\frac{3\\cos^2x}{\\sin^3x}$",
"kroki":[
{
"t":"Rozpoznajemy",
"h":"<p>Wzór na iloraz: $\\left(\\frac fg\\right)^{\\prime}=\\frac{f^{\\prime}g-fg^{\\prime}}{g^2}$.</p><p>Obie części to cebule (potęga na zewnątrz, funkcja trygonometryczna w środku):</p>$$f=3\\cos^2x,\\quad f^{\\prime}=3\\cdot2\\cos x\\cdot(-\\sin x)=-6\\sin x\\cos x$$$$g=\\sin^3x,\\quad g^{\\prime}=3\\sin^2x\\cdot\\cos x$$"
},
{
"t":"Wstawiamy do wzoru",
"h":"$$y^{\\prime}=\\frac{-6\\sin x\\cos x\\cdot\\sin^3x-3\\cos^2x\\cdot3\\sin^2x\\cos x}{(\\sin^3x)^2}=\\frac{-6\\sin^4x\\cos x-9\\sin^2x\\cos^3x}{\\sin^6x}$$"
},
{
"t":"Skracamy",
"h":"<p>Wyciągamy na górze $-3\\sin^2x\\cos x$ i skracamy $\\sin^2x$:</p>$$\\frac{-3\\sin^2x\\cos x(2\\sin^2x+3\\cos^2x)}{\\sin^6x}=\\frac{-3\\cos x(2\\sin^2x+3\\cos^2x)}{\\sin^4x}$$<p>Jeszcze jedynka trygonometryczna: $2\\sin^2x+3\\cos^2x=2(\\sin^2x+\\cos^2x)+\\cos^2x=2+\\cos^2x$.</p>"
}
],
"wynik":"y^{\\prime}=-\\frac{3\\cos x\\,(2+\\cos^2x)}{\\sin^4x}"
},
{
"id":"m",
"tresc":"$y=\\arctg3x$",
"kroki":[
{
"t":"Cebula",
"h":"<p>Na zewnątrz $\\arctg$, w środku $3x$. Pochodna: $(\\arctg u)^{\\prime}=\\frac1{1+u^2}$.</p>"
},
{
"t":"Liczymy",
"h":"$$\\frac1{1+(3x)^2}\\cdot(3x)^{\\prime}=\\frac1{1+9x^2}\\cdot3$$"
}
],
"wynik":"y^{\\prime}=\\frac3{1+9x^2}"
},
{
"id":"n",
"tresc":"$y=\\arcsin\\frac1t$",
"kroki":[
{
"t":"Cebula",
"h":"<p>Na zewnątrz $\\arcsin$, w środku $\\frac1t$.</p>$$(\\arcsin u)^{\\prime}=\\frac1{\\sqrt{1-u^2}},\\qquad\\left(\\frac1t\\right)^{\\prime}=-\\frac1{t^2}$$"
},
{
"t":"Mnożymy",
"h":"$$y^{\\prime}=\\frac1{\\sqrt{1-\\frac1{t^2}}}\\cdot\\left(-\\frac1{t^2}\\right)$$"
},
{
"t":"Upraszczamy pierwiastek",
"h":"$$\\sqrt{1-\\frac1{t^2}}=\\sqrt{\\frac{t^2-1}{t^2}}=\\frac{\\sqrt{t^2-1}}{|t|}$$<p>Wartość bezwzględna jest potrzebna, bo $\\sqrt{t^2}=|t|$ (a $t$ może być ujemne).</p>$$y^{\\prime}=\\frac{|t|}{\\sqrt{t^2-1}}\\cdot\\left(-\\frac1{t^2}\\right)=-\\frac{1}{|t|\\sqrt{t^2-1}}$$<p>Skróciliśmy, bo $t^2=|t|\\cdot|t|$. Wzór działa dla $|t|>1$.</p>"
}
],
"wynik":"y^{\\prime}=-\\frac{1}{|t|\\sqrt{t^2-1}}"
},
{
"id":"o",
"tresc":"$y=e^{\\sin x}$",
"kroki":[
{
"t":"Cebula",
"h":"<p>Na zewnątrz $e^{\\text{coś}}$, którego pochodna to dalej $e^{\\text{coś}}$. W środku $\\sin x$ z pochodną $\\cos x$.</p>"
},
{
"t":"Mnożymy",
"h":"$$y^{\\prime}=e^{\\sin x}\\cdot\\cos x$$"
}
],
"wynik":"y^{\\prime}=e^{\\sin x}\\cos x"
},
{
"id":"p",
"tresc":"$y=\\ln\\sqrt{\\frac{1+t}{1-t}}$",
"kroki":[
{
"t":"Najpierw upraszczamy logarytm",
"h":"<p>Pierwiastek to potęga $\\frac12$, a potęgę wolno wynieść przed logarytm. Logarytm ilorazu to różnica logarytmów:</p>$$\\ln\\sqrt{\\frac{1+t}{1-t}}=\\frac12\\ln\\frac{1+t}{1-t}=\\frac12\\bigl[\\ln(1+t)-\\ln(1-t)\\bigr]$$<p>Dzięki temu nie trzeba liczyć trzech warstw cebuli.</p>"
},
{
"t":"Pochodne kawałków",
"h":"$$\\bigl(\\ln(1+t)\\bigr)^{\\prime}=\\frac1{1+t}\\cdot1=\\frac1{1+t}$$$$\\bigl(\\ln(1-t)\\bigr)^{\\prime}=\\frac1{1-t}\\cdot(-1)=-\\frac1{1-t}$$"
},
{
"t":"Składamy",
"h":"$$y^{\\prime}=\\frac12\\left[\\frac1{1+t}+\\frac1{1-t}\\right]$$<p>Wspólny mianownik:</p>$$\\frac12\\cdot\\frac{(1-t)+(1+t)}{(1+t)(1-t)}=\\frac12\\cdot\\frac{2}{1-t^2}=\\frac1{1-t^2}$$"
}
],
"wynik":"y^{\\prime}=\\frac1{1-t^2}"
},
{
"id":"q",
"tresc":"$y=(\\arctg x)^x$",
"kroki":[
{
"t":"Dlaczego zwykłe wzory nie działają",
"h":"<p>$x$ jest i w podstawie, i w wykładniku. Zapisujemy funkcję przez $e$ i $\\ln$:</p>$$(\\arctg x)^x=e^{x\\ln(\\arctg x)}$$"
},
{
"t":"Pochodna zewnętrznej",
"h":"<p>Pochodna $e^{\\text{coś}}$ to $e^{\\text{coś}}$, czyli znowu nasza funkcja $(\\arctg x)^x$. Trzeba ją pomnożyć przez pochodną wykładnika.</p>"
},
{
"t":"Pochodna wykładnika $x\\cdot\\ln(\\arctg x)$",
"h":"<p>To mnożenie, więc wzór na iloczyn:</p>$$(x)^{\\prime}\\cdot\\ln(\\arctg x)+x\\cdot\\bigl(\\ln(\\arctg x)\\bigr)^{\\prime}$$<p>Drugi kawałek to cebula: logarytm, w środku $\\arctg x$:</p>$$\\bigl(\\ln(\\arctg x)\\bigr)^{\\prime}=\\frac1{\\arctg x}\\cdot\\frac1{1+x^2}$$<p>Razem:</p>$$\\ln(\\arctg x)+\\frac{x}{(1+x^2)\\arctg x}$$"
},
{
"t":"Mnożymy",
"h":"$$y^{\\prime}=(\\arctg x)^x\\left[\\ln(\\arctg x)+\\frac{x}{(1+x^2)\\arctg x}\\right]$$<p>Wzór działa dla $x>0$, bo wtedy $\\arctg x>0$ i logarytm istnieje.</p>"
}
],
"wynik":"y^{\\prime}=(\\arctg x)^x\\left[\\ln(\\arctg x)+\\frac{x}{(1+x^2)\\arctg x}\\right]"
},
{
"id":"r",
"tresc":"$y=x^{x^x}$",
"kroki":[
{
"t":"Czytamy od góry",
"h":"<p>To $x$ do potęgi $(x^x)$. Funkcja działa dla $x>0$. Zapisujemy przez $e$:</p>$$x^{x^x}=e^{x^x\\cdot\\ln x}$$<p>Potrzebna będzie pochodna $x^x$, więc zaczynamy od niej.</p>"
},
{
"t":"Pochodna $x^x$",
"h":"$$x^x=e^{x\\ln x}$$$$(x\\ln x)^{\\prime}=1\\cdot\\ln x+x\\cdot\\frac1x=\\ln x+1$$$$(x^x)^{\\prime}=x^x(\\ln x+1)$$"
},
{
"t":"Pochodna wykładnika $x^x\\cdot\\ln x$",
"h":"<p>Wzór na iloczyn:</p>$$x^x(\\ln x+1)\\cdot\\ln x+x^x\\cdot\\frac1x$$<p>Wyciągamy $x^x$ przed nawias:</p>$$x^x\\left[(\\ln x+1)\\ln x+\\frac1x\\right]$$"
},
{
"t":"Mnożymy przez funkcję",
"h":"$$y^{\\prime}=x^{x^x}\\cdot x^x\\left[(\\ln x+1)\\ln x+\\frac1x\\right]$$"
}
],
"wynik":"y^{\\prime}=x^{x^x}\\cdot x^x\\left[(\\ln x+1)\\ln x+\\frac1x\\right]"
}
]
},
{
"nr":2,
"tresc":"Zbadać przebieg zmienności następujących funkcji.",
"podpunkty":[
{
"id":"a",
"tresc":"$y=x^3+x^2-16x-16$",
"kroki":[
{
"t":"Dziedzina",
"h":"<p>Wielomian, więc wolno wstawić każdą liczbę: $x\\in\\mathbb{R}$.</p>"
},
{
"t":"Miejsca zerowe i przecięcie z osią $Oy$",
"h":"<p>Grupujemy po dwa wyrazy:</p>$$x^3+x^2-16x-16=x^2(x+1)-16(x+1)=(x+1)(x^2-16)=(x+1)(x-4)(x+4)$$<p>Iloczyn jest zerem, gdy któryś nawias jest zerem: $x=-4$, $x=-1$, $x=4$.</p><p>Przecięcie z osią $Oy$: wstawiamy $x=0$ i mamy $y=-16$.</p>"
},
{
"t":"Granice na końcach i asymptoty",
"h":"<p>Dla ogromnych $x$ liczy się tylko najwyższa potęga, czyli $x^3$:</p>$$\\lim_{x\\to-\\infty}y=-\\infty,\\qquad\\lim_{x\\to+\\infty}y=+\\infty$$<p>Wielomian stopnia $3$ nie ma asymptot.</p>"
},
{
"t":"Pierwsza pochodna: gdzie rośnie, gdzie maleje",
"h":"$$y^{\\prime}=3x^2+2x-16$$<p>Przyrównujemy do zera:</p>$$\\Delta=2^2-4\\cdot3\\cdot(-16)=4+192=196,\\qquad\\sqrt\\Delta=14$$$$x_1=\\frac{-2-14}{6}=-\\frac{16}6=-\\frac83,\\qquad x_2=\\frac{-2+14}{6}=\\frac{12}6=2$$<p>Przy $x^2$ stoi plus, więc parabola pochodnej ma ramiona w górę: poza miejscami zerowymi jest dodatnia, a między nimi ujemna. Funkcja rośnie, potem maleje, potem znowu rośnie.</p>"
},
{
"t":"Wartości w szczycie i dołku",
"h":"<p>Szczyt (maksimum) w $x=-\\frac83$:</p>$$y=\\left(-\\frac83\\right)^3+\\left(-\\frac83\\right)^2-16\\cdot\\left(-\\frac83\\right)-16=-\\frac{512}{27}+\\frac{64}9+\\frac{128}3-16$$$$=\\frac{-512+192+1152-432}{27}=\\frac{400}{27}\\approx14{,}8$$<p>Dołek (minimum) w $x=2$:</p>$$y=8+4-32-16=-36$$"
},
{
"t":"Druga pochodna: uśmiech czy smutna buźka",
"h":"$$y^{\\prime\\prime}=6x+2=0\\quad\\Rightarrow\\quad x=-\\frac26=-\\frac13$$<p>Dla $x<-\\frac13$ jest ujemna (wklęsła, $\\cap$), dla $x>-\\frac13$ dodatnia (wypukła, $\\cup$). Punkt przegięcia:</p>$$y=-\\frac1{27}+\\frac19+\\frac{16}3-16=\\frac{-1+3+144-432}{27}=-\\frac{286}{27}\\approx-10{,}6$$"
},
{
"t":"Tabelka i wykres",
"h":"<div class=\"tw\"><table class=\"t\"><thead><tr><th>$x$</th><th>$(-\\infty,-\\frac83)$</th><th>$-\\frac83$</th><th>$(-\\frac83,-\\frac13)$</th><th>$-\\frac13$</th><th>$(-\\frac13,2)$</th><th>$2$</th><th>$(2,+\\infty)$</th></tr></thead><tbody><tr><th>$y^{\\prime}$</th><td>+</td><td>0</td><td>−</td><td>−</td><td>−</td><td>0</td><td>+</td></tr><tr><th>$y^{\\prime\\prime}$</th><td>−</td><td>−</td><td>−</td><td>0</td><td>+</td><td>+</td><td>+</td></tr><tr class=\"res\"><th>$y$</th><td>↗ ∩</td><td>max $\\frac{400}{27}$</td><td>↘ ∩</td><td>przegięcie $-\\frac{286}{27}$</td><td>↘ ∪</td><td>min $-36$</td><td>↗ ∪</td></tr></tbody></table></div><figure><svg viewBox=\"0 0 460 360\" role=\"img\" aria-label=\"y = x³ + x² − 16x − 16\"><g stroke=\"#8a6f76\" stroke-width=\"1.2\"><line x1=\"26.0\" y1=\"149.2\" x2=\"434.0\" y2=\"149.2\"/><line x1=\"230.0\" y1=\"334.0\" x2=\"230.0\" y2=\"26.0\"/></g><line x1=\"94.0\" x2=\"94.0\" y1=\"146.2\" y2=\"152.2\" stroke=\"#8a6f76\"/><line x1=\"196.0\" x2=\"196.0\" y1=\"146.2\" y2=\"152.2\" stroke=\"#8a6f76\"/><line x1=\"366.0\" x2=\"366.0\" y1=\"146.2\" y2=\"152.2\" stroke=\"#8a6f76\"/><line y1=\"272.4\" y2=\"272.4\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><line y1=\"214.9\" y2=\"214.9\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><line y1=\"87.6\" y2=\"87.6\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><polyline points=\"54.6,330.7 55.9,322.0 57.3,313.5 58.6,305.2 60.0,297.0 61.4,289.1 62.7,281.3 64.1,273.7 65.4,266.3 66.8,259.1 68.2,252.0 69.5,245.1 70.9,238.4 72.2,231.9 73.6,225.5 75.0,219.3 76.3,213.2 77.7,207.4 79.0,201.7 80.4,196.1 81.8,190.7 83.1,185.5 84.5,180.4 85.8,175.5 87.2,170.8 88.6,166.1 89.9,161.7 91.3,157.4 92.6,153.2 94.0,149.2 95.4,145.3 96.7,141.6 98.1,138.0 99.4,134.6 100.8,131.3 102.2,128.1 103.5,125.1 104.9,122.2 106.2,119.4 107.6,116.7 109.0,114.2 110.3,111.8 111.7,109.6 113.0,107.5 114.4,105.4 115.8,103.5 117.1,101.8 118.5,100.1 119.8,98.6 121.2,97.2 122.6,95.8 123.9,94.7 125.3,93.6 126.6,92.6 128.0,91.7 129.4,90.9 130.7,90.3 132.1,89.7 133.4,89.2 134.8,88.9 136.2,88.6 137.5,88.4 138.9,88.4 140.2,88.4 141.6,88.5 143.0,88.7 144.3,89.0 145.7,89.3 147.0,89.8 148.4,90.3 149.8,90.9 151.1,91.6 152.5,92.4 153.8,93.3 155.2,94.2 156.6,95.2 157.9,96.3 159.3,97.4 160.6,98.6 162.0,99.9 163.4,101.3 164.7,102.7 166.1,104.2 167.4,105.7 168.8,107.3 170.2,108.9 171.5,110.6 172.9,112.4 174.2,114.2 175.6,116.1 177.0,118.0 178.3,120.0 179.7,122.0 181.0,124.0 182.4,126.1 183.8,128.3 185.1,130.5 186.5,132.7 187.8,134.9 189.2,137.2 190.6,139.6 191.9,141.9 193.3,144.3 194.6,146.7 196.0,149.2 197.4,151.7 198.7,154.2 200.1,156.7 201.4,159.2 202.8,161.8 204.2,164.4 205.5,167.0 206.9,169.6 208.2,172.2 209.6,174.9 211.0,177.5 212.3,180.2 213.7,182.9 215.0,185.6 216.4,188.2 217.8,190.9 219.1,193.6 220.5,196.3 221.8,199.0 223.2,201.6 224.6,204.3 225.9,207.0 227.3,209.6 228.6,212.3 230.0,214.9 231.4,217.5 232.7,220.1 234.1,222.7 235.4,225.3 236.8,227.9 238.2,230.4 239.5,232.9 240.9,235.4 242.2,237.8 243.6,240.3 245.0,242.7 246.3,245.0 247.7,247.4 249.0,249.7 250.4,252.0 251.8,254.2 253.1,256.4 254.5,258.6 255.8,260.7 257.2,262.7 258.6,264.8 259.9,266.7 261.3,268.7 262.6,270.6 264.0,272.4 265.4,274.2 266.7,275.9 268.1,277.6 269.4,279.2 270.8,280.7 272.2,282.2 273.5,283.7 274.9,285.0 276.2,286.3 277.6,287.6 279.0,288.7 280.3,289.8 281.7,290.9 283.0,291.8 284.4,292.7 285.8,293.5 287.1,294.2 288.5,294.9 289.8,295.4 291.2,295.9 292.6,296.3 293.9,296.6 295.3,296.9 296.6,297.0 298.0,297.0 299.4,297.0 300.7,296.9 302.1,296.6 303.4,296.3 304.8,295.9 306.2,295.3 307.5,294.7 308.9,294.0 310.2,293.1 311.6,292.2 313.0,291.1 314.3,290.0 315.7,288.7 317.0,287.3 318.4,285.8 319.8,284.2 321.1,282.5 322.5,280.6 323.8,278.6 325.2,276.5 326.6,274.3 327.9,272.0 329.3,269.5 330.6,266.9 332.0,264.2 333.4,261.3 334.7,258.3 336.1,255.2 337.4,251.9 338.8,248.5 340.2,245.0 341.5,241.3 342.9,237.5 344.2,233.5 345.6,229.4 347.0,225.2 348.3,220.8 349.7,216.2 351.0,211.5 352.4,206.6 353.8,201.6 355.1,196.4 356.5,191.1 357.8,185.6 359.2,180.0 360.6,174.1 361.9,168.2 363.3,162.0 364.6,155.7 366.0,149.2 367.4,142.5 368.7,135.7 370.1,128.7 371.4,121.5 372.8,114.2 374.2,106.6 375.5,98.9 376.9,91.0 378.2,83.0 379.6,74.7 381.0,66.2 382.3,57.6 383.7,48.8 385.0,39.7 386.4,30.5\" fill=\"none\" stroke=\"#ff5a69\" stroke-width=\"2.4\"/><g fill=\"#a8959a\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\"><text x=\"438.0\" y=\"153.2\">x</text><text x=\"227.0\" y=\"19.0\">y</text><text x=\"94.0\" y=\"166.2\" text-anchor=\"middle\">−4</text><text x=\"196.0\" y=\"166.2\" text-anchor=\"middle\">−1</text><text x=\"366.0\" y=\"166.2\" text-anchor=\"middle\">4</text><text x=\"224.0\" y=\"276.4\" text-anchor=\"end\">−30</text><text x=\"224.0\" y=\"218.9\" text-anchor=\"end\">−16</text><text x=\"224.0\" y=\"91.6\" text-anchor=\"end\">15</text></g><circle cx=\"139.3\" cy=\"88.4\" r=\"4\" fill=\"#eee3e4\"/><text x=\"125.3\" y=\"78.4\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\">max</text><circle cx=\"298.0\" cy=\"297.0\" r=\"4\" fill=\"#eee3e4\"/><text x=\"306.0\" y=\"311.0\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\">min (2, −36)</text><circle cx=\"218.7\" cy=\"192.7\" r=\"4\" fill=\"#eee3e4\"/><text x=\"228.7\" y=\"188.7\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\">przegięcie</text></svg><figcaption>y = x³ + x² − 16x − 16</figcaption></figure>"
}
],
"wynik":"\\text{max: }\\left(-\\frac83,\\frac{400}{27}\\right),\\quad\\text{min: }(2,-36),\\quad\\text{przegięcie: }\\left(-\\frac13,-\\frac{286}{27}\\right)"
},
{
"id":"b",
"tresc":"$y=\\frac{3x-1}{2x+1}$",
"kroki":[
{
"t":"Dziedzina",
"h":"<p>Mianownik nie może być zerem:</p>$$2x+1\\neq0\\quad\\Rightarrow\\quad x\\neq-\\frac12$$"
},
{
"t":"Miejsca zerowe i przecięcie z osią $Oy$",
"h":"$$3x-1=0\\quad\\Rightarrow\\quad x=\\frac13$$$$x=0:\\quad y=\\frac{0-1}{0+1}=-1$$"
},
{
"t":"Asymptota pozioma",
"h":"<p>Dla ogromnych $x$ dzielimy górę i dół przez $x$:</p>$$\\lim_{x\\to\\pm\\infty}\\frac{3x-1}{2x+1}=\\lim_{x\\to\\pm\\infty}\\frac{3-\\frac1x}{2+\\frac1x}=\\frac{3-0}{2+0}=\\frac32$$<p>Wykres przykleja się do prostej $y=\\frac32$.</p>"
},
{
"t":"Asymptota pionowa",
"h":"<p>Przy $x=-\\frac12$ góra to $3\\cdot(-\\frac12)-1=-\\frac52$, a dół to zero.</p>$$x\\to-\\tfrac12^+:\\ \\frac{-\\frac52}{\\text{malutka dodatnia}}\\to-\\infty$$$$x\\to-\\tfrac12^-:\\ \\frac{-\\frac52}{\\text{malutka ujemna}}\\to+\\infty$$<p>Prosta $x=-\\frac12$ jest asymptotą pionową.</p>"
},
{
"t":"Pierwsza pochodna",
"h":"<p>Wzór na iloraz:</p>$$y^{\\prime}=\\frac{3(2x+1)-(3x-1)\\cdot2}{(2x+1)^2}=\\frac{6x+3-6x+2}{(2x+1)^2}=\\frac5{(2x+1)^2}$$<p>Góra to $5$, a dół to kwadrat, więc pochodna jest <b>zawsze dodatnia</b>. Funkcja rośnie na każdym z dwóch kawałków i nie ma ani szczytu, ani dołka.</p>"
},
{
"t":"Druga pochodna",
"h":"$$y^{\\prime}=5(2x+1)^{-2}$$$$y^{\\prime\\prime}=5\\cdot(-2)(2x+1)^{-3}\\cdot2=-\\frac{20}{(2x+1)^3}$$<p>Dla $x<-\\frac12$ mianownik jest ujemny, więc całość dodatnia ($\\cup$). Dla $x>-\\frac12$ całość ujemna ($\\cap$). Przegięcia nie ma, bo $x=-\\frac12$ nie należy do dziedziny.</p>"
},
{
"t":"Tabelka i wykres",
"h":"<div class=\"tw\"><table class=\"t\"><thead><tr><th>$x$</th><th>$(-\\infty,-\\frac12)$</th><th>$-\\frac12$</th><th>$(-\\frac12,+\\infty)$</th></tr></thead><tbody><tr><th>$y^{\\prime}$</th><td>+</td><td>brak</td><td>+</td></tr><tr><th>$y^{\\prime\\prime}$</th><td>+</td><td>brak</td><td>−</td></tr><tr class=\"res\"><th>$y$</th><td>↗ ∪, od $\\frac32$ do $+\\infty$</td><td>brak</td><td>↗ ∩, od $-\\infty$ do $\\frac32$</td></tr></tbody></table></div><figure><svg viewBox=\"0 0 460 320\" role=\"img\" aria-label=\"Przerywane linie to asymptoty x = −½ i y = 3/2\"><g stroke=\"#8a6f76\" stroke-width=\"1.2\"><line x1=\"26.0\" y1=\"179.1\" x2=\"434.0\" y2=\"179.1\"/><line x1=\"230.0\" y1=\"294.0\" x2=\"230.0\" y2=\"26.0\"/></g><line x1=\"94.0\" x2=\"94.0\" y1=\"176.1\" y2=\"182.1\" stroke=\"#8a6f76\"/><line x1=\"162.0\" x2=\"162.0\" y1=\"176.1\" y2=\"182.1\" stroke=\"#8a6f76\"/><line x1=\"298.0\" x2=\"298.0\" y1=\"176.1\" y2=\"182.1\" stroke=\"#8a6f76\"/><line x1=\"366.0\" x2=\"366.0\" y1=\"176.1\" y2=\"182.1\" stroke=\"#8a6f76\"/><line y1=\"255.7\" y2=\"255.7\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><line y1=\"102.6\" y2=\"102.6\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><line y1=\"64.3\" y2=\"64.3\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><line x1=\"213.0\" x2=\"213.0\" y1=\"294.0\" y2=\"26.0\" stroke=\"#e0a13a\" stroke-dasharray=\"5 4\"/><line y1=\"150.4\" y2=\"150.4\" x1=\"26.0\" x2=\"434.0\" stroke=\"#e0a13a\" stroke-dasharray=\"5 4\"/><polyline points=\"26.0,146.1 26.6,146.1 27.2,146.0 27.9,146.0 28.5,146.0 29.1,146.0 29.7,146.0 30.4,146.0 31.0,146.0 31.6,145.9 32.2,145.9 32.9,145.9 33.5,145.9 34.1,145.9 34.7,145.9 35.3,145.8 36.0,145.8 36.6,145.8 37.2,145.8 37.8,145.8 38.5,145.8 39.1,145.8 39.7,145.7 40.3,145.7 41.0,145.7 41.6,145.7 42.2,145.7 42.8,145.6 43.5,145.6 44.1,145.6 44.7,145.6 45.3,145.6 45.9,145.6 46.6,145.5 47.2,145.5 47.8,145.5 48.4,145.5 49.1,145.5 49.7,145.4 50.3,145.4 50.9,145.4 51.6,145.4 52.2,145.4 52.8,145.4 53.4,145.3 54.0,145.3 54.7,145.3 55.3,145.3 55.9,145.2 56.5,145.2 57.2,145.2 57.8,145.2 58.4,145.2 59.0,145.1 59.7,145.1 60.3,145.1 60.9,145.1 61.5,145.1 62.2,145.0 62.8,145.0 63.4,145.0 64.0,145.0 64.6,144.9 65.3,144.9 65.9,144.9 66.5,144.9 67.1,144.9 67.8,144.8 68.4,144.8 69.0,144.8 69.6,144.8 70.3,144.7 70.9,144.7 71.5,144.7 72.1,144.7 72.7,144.6 73.4,144.6 74.0,144.6 74.6,144.5 75.2,144.5 75.9,144.5 76.5,144.5 77.1,144.4 77.7,144.4 78.4,144.4 79.0,144.4 79.6,144.3 80.2,144.3 80.9,144.3 81.5,144.2 82.1,144.2 82.7,144.2 83.3,144.2 84.0,144.1 84.6,144.1 85.2,144.1 85.8,144.0 86.5,144.0 87.1,144.0 87.7,143.9 88.3,143.9 89.0,143.9 89.6,143.8 90.2,143.8 90.8,143.8 91.4,143.7 92.1,143.7 92.7,143.7 93.3,143.6 93.9,143.6 94.6,143.6 95.2,143.5 95.8,143.5 96.4,143.4 97.1,143.4 97.7,143.4 98.3,143.3 98.9,143.3 99.6,143.3 100.2,143.2 100.8,143.2 101.4,143.1 102.0,143.1 102.7,143.1 103.3,143.0 103.9,143.0 104.5,142.9 105.2,142.9 105.8,142.8 106.4,142.8 107.0,142.8 107.7,142.7 108.3,142.7 108.9,142.6 109.5,142.6 110.1,142.5 110.8,142.5 111.4,142.4 112.0,142.4 112.6,142.3 113.3,142.3 113.9,142.2 114.5,142.2 115.1,142.1 115.8,142.1 116.4,142.0 117.0,142.0 117.6,141.9 118.3,141.8 118.9,141.8 119.5,141.7 120.1,141.7 120.7,141.6 121.4,141.5 122.0,141.5 122.6,141.4 123.2,141.4 123.9,141.3 124.5,141.2 125.1,141.2 125.7,141.1 126.4,141.0 127.0,141.0 127.6,140.9 128.2,140.8 128.8,140.8 129.5,140.7 130.1,140.6 130.7,140.5 131.3,140.5 132.0,140.4 132.6,140.3 133.2,140.2 133.8,140.2 134.5,140.1 135.1,140.0 135.7,139.9 136.3,139.8 137.0,139.7 137.6,139.6 138.2,139.6 138.8,139.5 139.4,139.4 140.1,139.3 140.7,139.2 141.3,139.1 141.9,139.0 142.6,138.9 143.2,138.8 143.8,138.7 144.4,138.6 145.1,138.5 145.7,138.3 146.3,138.2 146.9,138.1 147.5,138.0 148.2,137.9 148.8,137.8 149.4,137.6 150.0,137.5 150.7,137.4 151.3,137.2 151.9,137.1 152.5,137.0 153.2,136.8 153.8,136.7 154.4,136.5 155.0,136.4 155.7,136.2 156.3,136.1 156.9,135.9 157.5,135.8 158.1,135.6 158.8,135.4 159.4,135.3 160.0,135.1 160.6,134.9 161.3,134.7 161.9,134.5 162.5,134.3 163.1,134.1 163.8,133.9 164.4,133.7 165.0,133.5 165.6,133.3 166.2,133.0 166.9,132.8 167.5,132.6 168.1,132.3 168.7,132.0 169.4,131.8 170.0,131.5 170.6,131.2 171.2,130.9 171.9,130.7 172.5,130.3 173.1,130.0 173.7,129.7 174.4,129.4 175.0,129.0 175.6,128.7 176.2,128.3 176.8,127.9 177.5,127.5 178.1,127.1 178.7,126.7 179.3,126.3 180.0,125.8 180.6,125.3 181.2,124.8 181.8,124.3 182.5,123.8 183.1,123.2 183.7,122.7 184.3,122.1 184.9,121.4 185.6,120.8 186.2,120.1 186.8,119.4 187.4,118.6 188.1,117.8 188.7,117.0 189.3,116.1 189.9,115.2 190.6,114.2 191.2,113.1 191.8,112.0 192.4,110.9 193.1,109.6 193.7,108.3 194.3,106.9 194.9,105.4 195.5,103.8 196.2,102.1 196.8,100.2 197.4,98.2 198.0,96.1 198.7,93.7 199.3,91.1 199.9,88.3 200.5,85.2 201.2,81.8 201.8,77.9 202.4,73.7 203.0,68.9 203.6,63.4 204.3,57.2 204.9,50.1 205.5,41.7 206.1,31.8\" fill=\"none\" stroke=\"#ff5a69\" stroke-width=\"2.4\"/><polyline points=\"218.9,288.4 219.6,273.1 220.4,260.8 221.1,250.8 221.8,242.4 222.6,235.4 223.3,229.3 224.1,224.0 224.8,219.4 225.5,215.4 226.3,211.8 227.0,208.5 227.7,205.6 228.5,203.0 229.2,200.6 229.9,198.4 230.7,196.4 231.4,194.6 232.2,192.9 232.9,191.3 233.6,189.9 234.4,188.5 235.1,187.2 235.8,186.0 236.6,184.9 237.3,183.9 238.0,182.9 238.8,182.0 239.5,181.1 240.3,180.3 241.0,179.5 241.7,178.7 242.5,178.0 243.2,177.4 243.9,176.7 244.7,176.1 245.4,175.5 246.2,175.0 246.9,174.4 247.6,173.9 248.4,173.4 249.1,173.0 249.8,172.5 250.6,172.1 251.3,171.7 252.0,171.3 252.8,170.9 253.5,170.5 254.3,170.1 255.0,169.8 255.7,169.5 256.5,169.1 257.2,168.8 257.9,168.5 258.7,168.2 259.4,168.0 260.1,167.7 260.9,167.4 261.6,167.2 262.4,166.9 263.1,166.7 263.8,166.4 264.6,166.2 265.3,166.0 266.0,165.8 266.8,165.6 267.5,165.4 268.3,165.2 269.0,165.0 269.7,164.8 270.5,164.6 271.2,164.4 271.9,164.2 272.7,164.1 273.4,163.9 274.1,163.7 274.9,163.6 275.6,163.4 276.4,163.3 277.1,163.1 277.8,163.0 278.6,162.8 279.3,162.7 280.0,162.6 280.8,162.4 281.5,162.3 282.2,162.2 283.0,162.1 283.7,161.9 284.5,161.8 285.2,161.7 285.9,161.6 286.7,161.5 287.4,161.4 288.1,161.3 288.9,161.2 289.6,161.0 290.4,160.9 291.1,160.8 291.8,160.7 292.6,160.7 293.3,160.6 294.0,160.5 294.8,160.4 295.5,160.3 296.2,160.2 297.0,160.1 297.7,160.0 298.5,159.9 299.2,159.9 299.9,159.8 300.7,159.7 301.4,159.6 302.1,159.6 302.9,159.5 303.6,159.4 304.3,159.3 305.1,159.3 305.8,159.2 306.6,159.1 307.3,159.1 308.0,159.0 308.8,158.9 309.5,158.9 310.2,158.8 311.0,158.7 311.7,158.7 312.5,158.6 313.2,158.5 313.9,158.5 314.7,158.4 315.4,158.4 316.1,158.3 316.9,158.3 317.6,158.2 318.3,158.2 319.1,158.1 319.8,158.0 320.6,158.0 321.3,157.9 322.0,157.9 322.8,157.8 323.5,157.8 324.2,157.7 325.0,157.7 325.7,157.6 326.4,157.6 327.2,157.6 327.9,157.5 328.7,157.5 329.4,157.4 330.1,157.4 330.9,157.3 331.6,157.3 332.3,157.2 333.1,157.2 333.8,157.2 334.6,157.1 335.3,157.1 336.0,157.0 336.8,157.0 337.5,157.0 338.2,156.9 339.0,156.9 339.7,156.8 340.4,156.8 341.2,156.8 341.9,156.7 342.7,156.7 343.4,156.7 344.1,156.6 344.9,156.6 345.6,156.6 346.3,156.5 347.1,156.5 347.8,156.5 348.5,156.4 349.3,156.4 350.0,156.4 350.8,156.3 351.5,156.3 352.2,156.3 353.0,156.2 353.7,156.2 354.4,156.2 355.2,156.2 355.9,156.1 356.7,156.1 357.4,156.1 358.1,156.0 358.9,156.0 359.6,156.0 360.3,156.0 361.1,155.9 361.8,155.9 362.5,155.9 363.3,155.8 364.0,155.8 364.8,155.8 365.5,155.8 366.2,155.7 367.0,155.7 367.7,155.7 368.4,155.7 369.2,155.6 369.9,155.6 370.6,155.6 371.4,155.6 372.1,155.5 372.9,155.5 373.6,155.5 374.3,155.5 375.1,155.4 375.8,155.4 376.5,155.4 377.3,155.4 378.0,155.4 378.8,155.3 379.5,155.3 380.2,155.3 381.0,155.3 381.7,155.3 382.4,155.2 383.2,155.2 383.9,155.2 384.6,155.2 385.4,155.1 386.1,155.1 386.9,155.1 387.6,155.1 388.3,155.1 389.1,155.0 389.8,155.0 390.5,155.0 391.3,155.0 392.0,155.0 392.7,155.0 393.5,154.9 394.2,154.9 395.0,154.9 395.7,154.9 396.4,154.9 397.2,154.8 397.9,154.8 398.6,154.8 399.4,154.8 400.1,154.8 400.9,154.8 401.6,154.7 402.3,154.7 403.1,154.7 403.8,154.7 404.5,154.7 405.3,154.7 406.0,154.6 406.7,154.6 407.5,154.6 408.2,154.6 409.0,154.6 409.7,154.6 410.4,154.5 411.2,154.5 411.9,154.5 412.6,154.5 413.4,154.5 414.1,154.5 414.8,154.5 415.6,154.4 416.3,154.4 417.1,154.4 417.8,154.4 418.5,154.4 419.3,154.4 420.0,154.4 420.7,154.3 421.5,154.3 422.2,154.3 423.0,154.3 423.7,154.3 424.4,154.3 425.2,154.3 425.9,154.3 426.6,154.2 427.4,154.2 428.1,154.2 428.8,154.2 429.6,154.2 430.3,154.2 431.1,154.2 431.8,154.1 432.5,154.1 433.3,154.1 434.0,154.1\" fill=\"none\" stroke=\"#b98cff\" stroke-width=\"2.4\"/><g fill=\"#a8959a\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\"><text x=\"438.0\" y=\"183.1\">x</text><text x=\"227.0\" y=\"19.0\">y</text><text x=\"94.0\" y=\"196.1\" text-anchor=\"middle\">−4</text><text x=\"162.0\" y=\"196.1\" text-anchor=\"middle\">−2</text><text x=\"298.0\" y=\"196.1\" text-anchor=\"middle\">2</text><text x=\"366.0\" y=\"196.1\" text-anchor=\"middle\">4</text><text x=\"224.0\" y=\"259.7\" text-anchor=\"end\">−4</text><text x=\"224.0\" y=\"106.6\" text-anchor=\"end\">4</text><text x=\"224.0\" y=\"68.3\" text-anchor=\"end\">6</text></g><circle cx=\"230.0\" cy=\"198.3\" r=\"4\" fill=\"#eee3e4\"/><text x=\"240.0\" y=\"204.3\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\">(0, −1)</text><circle cx=\"241.3\" cy=\"179.1\" r=\"4\" fill=\"#eee3e4\"/><text x=\"243.3\" y=\"171.1\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\">⅓</text></svg><figcaption>Przerywane linie to asymptoty x = −½ i y = 3/2</figcaption></figure>"
}
],
"wynik":"\\text{zawsze rosnąca na }\\left(-\\infty,-\\tfrac12\\right)\\text{ i }\\left(-\\tfrac12,+\\infty\\right),\\ \\text{asymptoty: }x=-\\frac12,\\ y=\\frac32"
},
{
"id":"c",
"tresc":"$y=x+2\\sqrt{-x}$",
"kroki":[
{
"t":"Dziedzina",
"h":"<p>Pod pierwiastkiem nie może być liczby ujemnej: $-x\\geq0$, czyli $x\\leq0$. Dziedzina to $(-\\infty,0]$.</p>"
},
{
"t":"Miejsca zerowe",
"h":"$$x+2\\sqrt{-x}=0\\quad\\Rightarrow\\quad2\\sqrt{-x}=-x$$<p>Obie strony są nieujemne, więc wolno podnieść do kwadratu:</p>$$4\\cdot(-x)=x^2$$$$x^2+4x=0$$$$x(x+4)=0\\quad\\Rightarrow\\quad x=0\\ \\text{ lub }\\ x=-4$$"
},
{
"t":"Granica i asymptoty",
"h":"<p>Wyciągamy $x$. Dla $x<0$ mamy $\\sqrt{-x}=\\frac{-x}{\\sqrt{-x}}$, więc:</p>$$x+2\\sqrt{-x}=x\\left(1-\\frac{2}{\\sqrt{-x}}\\right)\\to-\\infty\\cdot(1-0)=-\\infty$$<p>Asymptoty pionowej nie ma (w $x=0$ jest zwykła wartość $0$). Ukośnej też nie: nachylenie byłoby $\\frac yx\\to1$, ale wtedy $y-x=2\\sqrt{-x}\\to+\\infty$ zamiast do liczby.</p>"
},
{
"t":"Pierwsza pochodna",
"h":"<p>Pochodna $\\sqrt{-x}$ to cebula: $\\frac1{2\\sqrt{-x}}\\cdot(-1)$.</p>$$y^{\\prime}=1+2\\cdot\\frac{-1}{2\\sqrt{-x}}=1-\\frac1{\\sqrt{-x}}$$<p>Przyrównujemy do zera:</p>$$1=\\frac1{\\sqrt{-x}}\\quad\\Rightarrow\\quad\\sqrt{-x}=1\\quad\\Rightarrow\\quad x=-1$$<p>Dla $x=-4$: $1-\\frac12=\\frac12>0$, więc przed $-1$ rośnie. Dla $x=-\\frac14$: $1-2=-1<0$, więc za $-1$ maleje. W $x=-1$ jest szczyt:</p>$$y(-1)=-1+2\\sqrt1=1$$"
},
{
"t":"Druga pochodna",
"h":"$$y^{\\prime}=1-(-x)^{-\\frac12}$$$$y^{\\prime\\prime}=-\\left(-\\frac12\\right)(-x)^{-\\frac32}\\cdot(-1)=-\\frac{1}{2\\sqrt{(-x)^3}}$$<p>Zawsze ujemna, więc funkcja wszędzie jest wklęsła ($\\cap$), bez przegięć.</p>"
},
{
"t":"Tabelka i wykres",
"h":"<div class=\"tw\"><table class=\"t\"><thead><tr><th>$x$</th><th>$(-\\infty,-1)$</th><th>$-1$</th><th>$(-1,0)$</th><th>$0$</th></tr></thead><tbody><tr><th>$y^{\\prime}$</th><td>+</td><td>0</td><td>−</td><td>brak</td></tr><tr><th>$y^{\\prime\\prime}$</th><td>−</td><td>−</td><td>−</td><td>brak</td></tr><tr class=\"res\"><th>$y$</th><td>↗ ∩</td><td>max $1$</td><td>↘ ∩</td><td>$0$ (koniec)</td></tr></tbody></table></div><figure><svg viewBox=\"0 0 460 320\" role=\"img\" aria-label=\"y = x + 2√(−x)\"><g stroke=\"#8a6f76\" stroke-width=\"1.2\"><line x1=\"26.0\" y1=\"115.3\" x2=\"434.0\" y2=\"115.3\"/><line x1=\"359.8\" y1=\"294.0\" x2=\"359.8\" y2=\"26.0\"/></g><line x1=\"63.1\" x2=\"63.1\" y1=\"112.3\" y2=\"118.3\" stroke=\"#8a6f76\"/><line x1=\"137.3\" x2=\"137.3\" y1=\"112.3\" y2=\"118.3\" stroke=\"#8a6f76\"/><line x1=\"211.5\" x2=\"211.5\" y1=\"112.3\" y2=\"118.3\" stroke=\"#8a6f76\"/><line x1=\"285.6\" x2=\"285.6\" y1=\"112.3\" y2=\"118.3\" stroke=\"#8a6f76\"/><line y1=\"249.3\" y2=\"249.3\" x1=\"356.8\" x2=\"362.8\" stroke=\"#8a6f76\"/><line y1=\"70.7\" y2=\"70.7\" x1=\"356.8\" x2=\"362.8\" stroke=\"#8a6f76\"/><polyline points=\"26.0,249.3 27.1,248.4 28.2,247.5 29.3,246.7 30.5,245.8 31.6,244.9 32.7,244.0 33.8,243.1 34.9,242.2 36.0,241.3 37.1,240.4 38.2,239.6 39.4,238.7 40.5,237.8 41.6,236.9 42.7,236.0 43.8,235.1 44.9,234.3 46.0,233.4 47.1,232.5 48.3,231.6 49.4,230.7 50.5,229.9 51.6,229.0 52.7,228.1 53.8,227.2 54.9,226.4 56.0,225.5 57.2,224.6 58.3,223.8 59.4,222.9 60.5,222.0 61.6,221.1 62.7,220.3 63.8,219.4 64.9,218.6 66.1,217.7 67.2,216.8 68.3,216.0 69.4,215.1 70.5,214.2 71.6,213.4 72.7,212.5 73.8,211.7 75.0,210.8 76.1,209.9 77.2,209.1 78.3,208.2 79.4,207.4 80.5,206.5 81.6,205.7 82.7,204.8 83.9,204.0 85.0,203.1 86.1,202.3 87.2,201.4 88.3,200.6 89.4,199.8 90.5,198.9 91.7,198.1 92.8,197.2 93.9,196.4 95.0,195.5 96.1,194.7 97.2,193.9 98.3,193.0 99.4,192.2 100.6,191.4 101.7,190.5 102.8,189.7 103.9,188.9 105.0,188.0 106.1,187.2 107.2,186.4 108.3,185.6 109.5,184.7 110.6,183.9 111.7,183.1 112.8,182.3 113.9,181.5 115.0,180.6 116.1,179.8 117.2,179.0 118.4,178.2 119.5,177.4 120.6,176.6 121.7,175.7 122.8,174.9 123.9,174.1 125.0,173.3 126.1,172.5 127.3,171.7 128.4,170.9 129.5,170.1 130.6,169.3 131.7,168.5 132.8,167.7 133.9,166.9 135.0,166.1 136.2,165.3 137.3,164.5 138.4,163.7 139.5,162.9 140.6,162.1 141.7,161.4 142.8,160.6 143.9,159.8 145.1,159.0 146.2,158.2 147.3,157.4 148.4,156.7 149.5,155.9 150.6,155.1 151.7,154.3 152.9,153.5 154.0,152.8 155.1,152.0 156.2,151.2 157.3,150.5 158.4,149.7 159.5,148.9 160.6,148.2 161.8,147.4 162.9,146.7 164.0,145.9 165.1,145.1 166.2,144.4 167.3,143.6 168.4,142.9 169.5,142.1 170.7,141.4 171.8,140.6 172.9,139.9 174.0,139.2 175.1,138.4 176.2,137.7 177.3,136.9 178.4,136.2 179.6,135.5 180.7,134.7 181.8,134.0 182.9,133.3 184.0,132.6 185.1,131.8 186.2,131.1 187.3,130.4 188.5,129.7 189.6,129.0 190.7,128.2 191.8,127.5 192.9,126.8 194.0,126.1 195.1,125.4 196.2,124.7 197.4,124.0 198.5,123.3 199.6,122.6 200.7,121.9 201.8,121.2 202.9,120.5 204.0,119.9 205.1,119.2 206.3,118.5 207.4,117.8 208.5,117.1 209.6,116.5 210.7,115.8 211.8,115.1 212.9,114.4 214.1,113.8 215.2,113.1 216.3,112.5 217.4,111.8 218.5,111.1 219.6,110.5 220.7,109.8 221.8,109.2 223.0,108.5 224.1,107.9 225.2,107.3 226.3,106.6 227.4,106.0 228.5,105.4 229.6,104.7 230.7,104.1 231.9,103.5 233.0,102.9 234.1,102.3 235.2,101.7 236.3,101.1 237.4,100.5 238.5,99.9 239.6,99.3 240.8,98.7 241.9,98.1 243.0,97.5 244.1,96.9 245.2,96.3 246.3,95.7 247.4,95.2 248.5,94.6 249.7,94.0 250.8,93.5 251.9,92.9 253.0,92.4 254.1,91.8 255.2,91.3 256.3,90.7 257.4,90.2 258.6,89.7 259.7,89.1 260.8,88.6 261.9,88.1 263.0,87.6 264.1,87.1 265.2,86.6 266.3,86.1 267.5,85.6 268.6,85.1 269.7,84.6 270.8,84.1 271.9,83.7 273.0,83.2 274.1,82.7 275.3,82.3 276.4,81.8 277.5,81.4 278.6,81.0 279.7,80.5 280.8,80.1 281.9,79.7 283.0,79.3 284.2,78.9 285.3,78.5 286.4,78.1 287.5,77.7 288.6,77.3 289.7,76.9 290.8,76.6 291.9,76.2 293.1,75.9 294.2,75.5 295.3,75.2 296.4,74.9 297.5,74.6 298.6,74.3 299.7,74.0 300.8,73.7 302.0,73.4 303.1,73.2 304.2,72.9 305.3,72.7 306.4,72.5 307.5,72.2 308.6,72.0 309.7,71.8 310.9,71.7 312.0,71.5 313.1,71.3 314.2,71.2 315.3,71.1 316.4,71.0 317.5,70.9 318.6,70.8 319.8,70.7 320.9,70.7 322.0,70.7 323.1,70.7 324.2,70.7 325.3,70.7 326.4,70.8 327.5,70.9 328.7,71.0 329.8,71.1 330.9,71.3 332.0,71.5 333.1,71.7 334.2,71.9 335.3,72.2 336.5,72.6 337.6,72.9 338.7,73.3 339.8,73.8 340.9,74.3 342.0,74.9 343.1,75.5 344.2,76.2 345.4,77.0 346.5,77.8 347.6,78.8 348.7,79.8 349.8,81.0 350.9,82.3 352.0,83.8 353.1,85.5 354.3,87.4 355.4,89.7 356.5,92.6 357.6,96.1 358.7,101.2 359.8,115.3\" fill=\"none\" stroke=\"#ff5a69\" stroke-width=\"2.4\"/><g fill=\"#a8959a\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\"><text x=\"438.0\" y=\"119.3\">x</text><text x=\"356.8\" y=\"19.0\">y</text><text x=\"63.1\" y=\"132.3\" text-anchor=\"middle\">−8</text><text x=\"137.3\" y=\"132.3\" text-anchor=\"middle\">−6</text><text x=\"211.5\" y=\"132.3\" text-anchor=\"middle\">−4</text><text x=\"285.6\" y=\"132.3\" text-anchor=\"middle\">−2</text><text x=\"353.8\" y=\"253.3\" text-anchor=\"end\">−3</text><text x=\"353.8\" y=\"74.7\" text-anchor=\"end\">1</text></g><circle cx=\"322.7\" cy=\"70.7\" r=\"4\" fill=\"#eee3e4\"/><text x=\"282.7\" y=\"60.7\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\">max (−1, 1)</text><circle cx=\"359.8\" cy=\"115.3\" r=\"4\" fill=\"#eee3e4\"/><text x=\"359.8\" y=\"115.3\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\"></text></svg><figcaption>y = x + 2√(−x)</figcaption></figure>"
}
],
"wynik":"D=(-\\infty,0],\\quad\\text{max: }(-1,1),\\quad\\text{miejsca zerowe: }-4,\\ 0,\\quad\\text{wszędzie wklęsła}"
},
{
"id":"d",
"tresc":"$y=\\cos^2x+2\\sin^2x$",
"kroki":[
{
"t":"Najpierw upraszczamy",
"h":"<p>$2\\sin^2x=\\sin^2x+\\sin^2x$, a $\\cos^2x+\\sin^2x=1$:</p>$$y=\\cos^2x+\\sin^2x+\\sin^2x=1+\\sin^2x$$"
},
{
"t":"Dziedzina, okres, parzystość",
"h":"<p>Dziedzina: $\\mathbb{R}$. Kwadrat sinusa powtarza się co $\\pi$, więc wystarczy zbadać przedział $[0,\\pi]$, a dalej wykres się kopiuje. Funkcja jest parzysta (symetryczna względem osi $Oy$), bo $\\sin^2(-x)=\\sin^2x$.</p>"
},
{
"t":"Miejsca zerowe",
"h":"<p>$\\sin^2x\\geq0$, więc $y\\geq1$. Miejsc zerowych nie ma. Wartości leżą między $1$ a $2$. Dla $x=0$: $y=1$.</p>"
},
{
"t":"Asymptoty",
"h":"<p>Nie ma. Funkcja bez końca faluje między $1$ a $2$.</p>"
},
{
"t":"Pierwsza pochodna",
"h":"$$y^{\\prime}=2\\sin x\\cos x=\\sin2x$$<p>Zera: $\\sin2x=0$ dla $2x=k\\pi$, czyli $x=\\frac{k\\pi}2$. W przedziale $[0,\\pi]$ to $0,\\frac\\pi2,\\pi$.</p><ul><li>Na $(0,\\frac\\pi2)$ $\\sin2x>0$: rośnie.</li><li>Na $(\\frac\\pi2,\\pi)$ $\\sin2x<0$: maleje.</li></ul>$$y(0)=1+0=1\\ \\text{(min)},\\qquad y\\left(\\frac\\pi2\\right)=1+1=2\\ \\text{(max)}$$"
},
{
"t":"Druga pochodna",
"h":"$$y^{\\prime\\prime}=\\cos2x\\cdot2=2\\cos2x$$<p>Zera dla $2x=\\frac\\pi2+k\\pi$, czyli $x=\\frac\\pi4+\\frac{k\\pi}2$. W $[0,\\pi]$: $\\frac\\pi4$ i $\\frac{3\\pi}4$. Wartość w tych punktach:</p>$$y=1+\\left(\\frac{\\sqrt2}2\\right)^2=1+\\frac12=\\frac32$$"
},
{
"t":"Tabelka i wykres",
"h":"<div class=\"tw\"><table class=\"t\"><thead><tr><th>$x$</th><th>$0$</th><th>$(0,\\frac\\pi4)$</th><th>$\\frac\\pi4$</th><th>$(\\frac\\pi4,\\frac\\pi2)$</th><th>$\\frac\\pi2$</th><th>$(\\frac\\pi2,\\frac{3\\pi}4)$</th><th>$\\frac{3\\pi}4$</th><th>$(\\frac{3\\pi}4,\\pi)$</th><th>$\\pi$</th></tr></thead><tbody><tr><th>$y^{\\prime}$</th><td>0</td><td>+</td><td>+</td><td>+</td><td>0</td><td>−</td><td>−</td><td>−</td><td>0</td></tr><tr><th>$y^{\\prime\\prime}$</th><td>+</td><td>+</td><td>0</td><td>−</td><td>−</td><td>−</td><td>0</td><td>+</td><td>+</td></tr><tr class=\"res\"><th>$y$</th><td>min $1$</td><td>↗ ∪</td><td>$\\frac32$</td><td>↗ ∩</td><td>max $2$</td><td>↘ ∩</td><td>$\\frac32$</td><td>↘ ∪</td><td>min $1$</td></tr></tbody></table></div><figure><svg viewBox=\"0 0 460 250\" role=\"img\" aria-label=\"y = 1 + sin²x\"><g stroke=\"#8a6f76\" stroke-width=\"1.2\"><line x1=\"26.0\" y1=\"224.0\" x2=\"434.0\" y2=\"224.0\"/><line x1=\"230.0\" y1=\"224.0\" x2=\"230.0\" y2=\"26.0\"/></g><line x1=\"60.0\" x2=\"60.0\" y1=\"221.0\" y2=\"227.0\" stroke=\"#8a6f76\"/><line x1=\"145.0\" x2=\"145.0\" y1=\"221.0\" y2=\"227.0\" stroke=\"#8a6f76\"/><line x1=\"315.0\" x2=\"315.0\" y1=\"221.0\" y2=\"227.0\" stroke=\"#8a6f76\"/><line x1=\"400.0\" x2=\"400.0\" y1=\"221.0\" y2=\"227.0\" stroke=\"#8a6f76\"/><line y1=\"141.5\" y2=\"141.5\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><line y1=\"59.0\" y2=\"59.0\" x1=\"227.0\" x2=\"233.0\" stroke=\"#8a6f76\"/><polyline points=\"26.0,113.0 27.4,115.0 28.7,116.9 30.1,118.7 31.4,120.6 32.8,122.4 34.2,124.1 35.5,125.7 36.9,127.3 38.2,128.9 39.6,130.3 41.0,131.7 42.3,133.0 43.7,134.2 45.0,135.4 46.4,136.4 47.8,137.4 49.1,138.2 50.5,139.0 51.8,139.6 53.2,140.2 54.6,140.7 55.9,141.0 57.3,141.3 58.6,141.4 60.0,141.5 61.4,141.4 62.7,141.3 64.1,141.0 65.4,140.7 66.8,140.2 68.2,139.6 69.5,139.0 70.9,138.2 72.2,137.4 73.6,136.4 75.0,135.4 76.3,134.2 77.7,133.0 79.0,131.7 80.4,130.3 81.8,128.9 83.1,127.3 84.5,125.7 85.8,124.1 87.2,122.4 88.6,120.6 89.9,118.7 91.3,116.9 92.6,115.0 94.0,113.0 95.4,111.0 96.7,109.0 98.1,107.0 99.4,104.9 100.8,102.8 102.2,100.8 103.5,98.7 104.9,96.6 106.2,94.6 107.6,92.5 109.0,90.5 110.3,88.5 111.7,86.5 113.0,84.6 114.4,82.7 115.8,80.8 117.1,79.0 118.5,77.3 119.8,75.6 121.2,74.0 122.6,72.4 123.9,70.9 125.3,69.5 126.6,68.1 128.0,66.9 129.4,65.7 130.7,64.6 132.1,63.6 133.4,62.7 134.8,61.9 136.2,61.2 137.5,60.6 138.9,60.1 140.2,59.6 141.6,59.3 143.0,59.1 144.3,59.0 145.7,59.0 147.0,59.1 148.4,59.3 149.8,59.6 151.1,60.1 152.5,60.6 153.8,61.2 155.2,61.9 156.6,62.7 157.9,63.6 159.3,64.6 160.6,65.7 162.0,66.9 163.4,68.1 164.7,69.5 166.1,70.9 167.4,72.4 168.8,74.0 170.2,75.6 171.5,77.3 172.9,79.0 174.2,80.8 175.6,82.7 177.0,84.6 178.3,86.5 179.7,88.5 181.0,90.5 182.4,92.5 183.8,94.6 185.1,96.6 186.5,98.7 187.8,100.8 189.2,102.8 190.6,104.9 191.9,107.0 193.3,109.0 194.6,111.0 196.0,113.0 197.4,115.0 198.7,116.9 200.1,118.7 201.4,120.6 202.8,122.4 204.2,124.1 205.5,125.7 206.9,127.3 208.2,128.9 209.6,130.3 211.0,131.7 212.3,133.0 213.7,134.2 215.0,135.4 216.4,136.4 217.8,137.4 219.1,138.2 220.5,139.0 221.8,139.6 223.2,140.2 224.6,140.7 225.9,141.0 227.3,141.3 228.6,141.4 230.0,141.5 231.4,141.4 232.7,141.3 234.1,141.0 235.4,140.7 236.8,140.2 238.2,139.6 239.5,139.0 240.9,138.2 242.2,137.4 243.6,136.4 245.0,135.4 246.3,134.2 247.7,133.0 249.0,131.7 250.4,130.3 251.8,128.9 253.1,127.3 254.5,125.7 255.8,124.1 257.2,122.4 258.6,120.6 259.9,118.7 261.3,116.9 262.6,115.0 264.0,113.0 265.4,111.0 266.7,109.0 268.1,107.0 269.4,104.9 270.8,102.8 272.2,100.8 273.5,98.7 274.9,96.6 276.2,94.6 277.6,92.5 279.0,90.5 280.3,88.5 281.7,86.5 283.0,84.6 284.4,82.7 285.8,80.8 287.1,79.0 288.5,77.3 289.8,75.6 291.2,74.0 292.6,72.4 293.9,70.9 295.3,69.5 296.6,68.1 298.0,66.9 299.4,65.7 300.7,64.6 302.1,63.6 303.4,62.7 304.8,61.9 306.2,61.2 307.5,60.6 308.9,60.1 310.2,59.6 311.6,59.3 313.0,59.1 314.3,59.0 315.7,59.0 317.0,59.1 318.4,59.3 319.8,59.6 321.1,60.1 322.5,60.6 323.8,61.2 325.2,61.9 326.6,62.7 327.9,63.6 329.3,64.6 330.6,65.7 332.0,66.9 333.4,68.1 334.7,69.5 336.1,70.9 337.4,72.4 338.8,74.0 340.2,75.6 341.5,77.3 342.9,79.0 344.2,80.8 345.6,82.7 347.0,84.6 348.3,86.5 349.7,88.5 351.0,90.5 352.4,92.5 353.8,94.6 355.1,96.6 356.5,98.7 357.8,100.8 359.2,102.8 360.6,104.9 361.9,107.0 363.3,109.0 364.6,111.0 366.0,113.0 367.4,115.0 368.7,116.9 370.1,118.7 371.4,120.6 372.8,122.4 374.2,124.1 375.5,125.7 376.9,127.3 378.2,128.9 379.6,130.3 381.0,131.7 382.3,133.0 383.7,134.2 385.0,135.4 386.4,136.4 387.8,137.4 389.1,138.2 390.5,139.0 391.8,139.6 393.2,140.2 394.6,140.7 395.9,141.0 397.3,141.3 398.6,141.4 400.0,141.5 401.4,141.4 402.7,141.3 404.1,141.0 405.4,140.7 406.8,140.2 408.2,139.6 409.5,139.0 410.9,138.2 412.2,137.4 413.6,136.4 415.0,135.4 416.3,134.2 417.7,133.0 419.0,131.7 420.4,130.3 421.8,128.9 423.1,127.3 424.5,125.7 425.8,124.1 427.2,122.4 428.6,120.6 429.9,118.7 431.3,116.9 432.6,115.0 434.0,113.0\" fill=\"none\" stroke=\"#ff5a69\" stroke-width=\"2.4\"/><g fill=\"#a8959a\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\"><text x=\"438.0\" y=\"228.0\">x</text><text x=\"227.0\" y=\"19.0\">y</text><text x=\"60.0\" y=\"241.0\" text-anchor=\"middle\">−π</text><text x=\"145.0\" y=\"241.0\" text-anchor=\"middle\">−π/2</text><text x=\"315.0\" y=\"241.0\" text-anchor=\"middle\">π/2</text><text x=\"400.0\" y=\"241.0\" text-anchor=\"middle\">π</text><text x=\"224.0\" y=\"145.5\" text-anchor=\"end\">1</text><text x=\"224.0\" y=\"63.0\" text-anchor=\"end\">2</text></g><circle cx=\"315.0\" cy=\"59.0\" r=\"4\" fill=\"#eee3e4\"/><text x=\"303.0\" y=\"49.0\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\">max</text><circle cx=\"230.0\" cy=\"141.5\" r=\"4\" fill=\"#eee3e4\"/><text x=\"238.0\" y=\"157.5\" fill=\"#eee3e4\" font-size=\"13\" paint-order=\"stroke\" stroke=\"#12080c\" stroke-width=\"4\">min</text></svg><figcaption>y = 1 + sin²x</figcaption></figure>"
}
],
"wynik":"\\text{min }1\\text{ dla }x=k\\pi,\\quad\\text{max }2\\text{ dla }x=\\frac\\pi2+k\\pi,\\quad\\text{przegięcia dla }x=\\frac\\pi4+\\frac{k\\pi}2"
}
]
},
{
"nr":3,
"tresc":"Dany odcinek $a$ podzielić na takie dwa odcinki, żeby pole prostokąta zbudowanego z tych odcinków było największe.",
"podpunkty":[
{
"id":"",
"tresc":"Podział odcinka",
"kroki":[
{
"t":"Oznaczenia",
"h":"<p>Jeden kawałek nazywamy $x$. Drugi to to, co zostało: $a-x$. Oczywiście $0<x<a$.</p>"
},
{
"t":"Zapisujemy pole",
"h":"<p>Pole prostokąta to bok razy bok:</p>$$P(x)=x\\cdot(a-x)=ax-x^2$$"
},
{
"t":"Pochodna",
"h":"<p>$a$ to stała liczba, więc $(ax)^{\\prime}=a$:</p>$$P^{\\prime}(x)=a-2x$$<p>Przyrównujemy do zera:</p>$$a-2x=0\\quad\\Rightarrow\\quad2x=a\\quad\\Rightarrow\\quad x=\\frac a2$$"
},
{
"t":"Sprawdzamy, że to największe, a nie najmniejsze",
"h":"<p>Dla $x<\\frac a2$ jest $P^{\\prime}>0$ (pole rośnie), a dla $x>\\frac a2$ jest $P^{\\prime}<0$ (pole maleje). Czyli to szczyt.</p>"
},
{
"t":"Wynik",
"h":"<p>Drugi kawałek: $a-\\frac a2=\\frac a2$. Oba są równe, więc najlepszy prostokąt to <b>kwadrat</b>.</p>$$P=\\frac a2\\cdot\\frac a2=\\frac{a^2}4$$"
}
],
"wynik":"\\text{podzielić na pół: }\\frac a2\\text{ i }\\frac a2,\\quad P_{\\max}=\\frac{a^2}4"
}
]
},
{
"nr":4,
"tresc":"Jeżeli punktowe źródło światła $S$ znajduje się w odległości $r$ od powierzchni oświetlonej $D$ i promienie światła tworzą z tą powierzchnią kąt $\\alpha$, to ilość światła padającego na jednostkę powierzchni jest proporcjonalna do $\\frac{\\sin\\alpha}{r^2}$. Nad stojącym na podłodze stolikiem należy powiesić lampę. Na jakiej wysokości należy to zrobić, aby na fotelu stojącym w odległości $2$ metrów od stolika wygodnie czytało się gazety?",
"podpunkty":[
{
"id":"",
"tresc":"Lampa nad stolikiem",
"kroki":[
{
"t":"O co chodzi",
"h":"<p>„Wygodnie się czyta” znaczy: na fotel ma padać <b>jak najwięcej światła</b>. Szukamy wysokości $h$, dla której $\\frac{\\sin\\alpha}{r^2}$ jest największe. Lampa za nisko świeci płasko z boku, za wysoko jest po prostu daleko. Gdzieś pośrodku jest najlepiej.</p><figure><svg viewBox=\"0 0 420 260\" role=\"img\" aria-label=\"Lampa nad stolikiem\"><g stroke=\"#8a6f76\" stroke-width=\"2\"><line x1=\"40\" y1=\"215\" x2=\"390\" y2=\"215\"/></g><line x1=\"110\" y1=\"45\" x2=\"110\" y2=\"215\" stroke=\"#b98cff\" stroke-width=\"2.4\"/><line x1=\"110\" y1=\"45\" x2=\"340\" y2=\"215\" stroke=\"#ff5a69\" stroke-width=\"2.4\"/><circle cx=\"110\" cy=\"45\" r=\"9\" fill=\"#e0a13a\"/><path d=\"M300 215 A40 40 0 0 1 308 191\" fill=\"none\" stroke=\"#eee3e4\"/><g fill=\"#eee3e4\" font-size=\"15\"><text x=\"125\" y=\"42\">lampa S</text><text x=\"90\" y=\"135\" font-style=\"italic\">h</text><text x=\"235\" y=\"118\" font-style=\"italic\">r</text><text x=\"282\" y=\"205\" font-style=\"italic\">α</text><text x=\"205\" y=\"236\">2 m</text><text x=\"82\" y=\"236\">stolik</text><text x=\"325\" y=\"236\">fotel</text></g></svg><figcaption>h to wysokość lampy nad poziomem gazety</figcaption></figure>"
},
{
"t":"Zapisujemy wszystko przez $h$",
"h":"<p>Z twierdzenia Pitagorasa:</p>$$r^2=h^2+2^2=h^2+4\\quad\\Rightarrow\\quad r=\\sqrt{h^2+4}$$<p>Sinus to bok naprzeciw kąta przez najdłuższy bok:</p>$$\\sin\\alpha=\\frac hr$$<p>Wstawiamy:</p>$$E(h)=\\frac{\\sin\\alpha}{r^2}=\\frac{h}{r\\cdot r^2}=\\frac h{r^3}=\\frac{h}{(h^2+4)^{\\frac32}}$$"
},
{
"t":"Pochodna",
"h":"<p>Wzór na iloraz. Góra: $f=h$, $f^{\\prime}=1$. Dół to cebula:</p>$$g=(h^2+4)^{\\frac32},\\qquad g^{\\prime}=\\frac32(h^2+4)^{\\frac12}\\cdot2h=3h(h^2+4)^{\\frac12}$$$$E^{\\prime}(h)=\\frac{1\\cdot(h^2+4)^{\\frac32}-h\\cdot3h(h^2+4)^{\\frac12}}{(h^2+4)^3}$$<p>Wyciągamy na górze $(h^2+4)^{\\frac12}$:</p>$$E^{\\prime}(h)=\\frac{(h^2+4)^{\\frac12}\\left[(h^2+4)-3h^2\\right]}{(h^2+4)^3}=\\frac{4-2h^2}{(h^2+4)^{\\frac52}}$$"
},
{
"t":"Przyrównujemy do zera",
"h":"<p>Ułamek jest zerem, gdy góra jest zerem:</p>$$4-2h^2=0\\quad\\Rightarrow\\quad h^2=2\\quad\\Rightarrow\\quad h=\\sqrt2\\approx1{,}41$$<p>Ujemne $h$ odrzucamy, bo lampa nie wisi pod podłogą.</p>"
},
{
"t":"Sprawdzamy, że to szczyt",
"h":"<p>Dla $h=1$: $4-2=2>0$, światła przybywa. Dla $h=2$: $4-8=-4<0$, światła ubywa. Czyli $h=\\sqrt2$ daje najwięcej.</p>"
},
{
"t":"Uwaga praktyczna",
"h":"<p>$h$ liczymy od poziomu gazety. Jeśli gazetę trzymasz np. $0{,}7$ m nad podłogą, lampa powinna wisieć około $1{,}41+0{,}7=2{,}11$ m nad podłogą.</p>"
}
],
"wynik":"h=\\sqrt2\\approx1{,}41\\ \\text{m nad poziomem gazety}"
}
]
}
]
};
