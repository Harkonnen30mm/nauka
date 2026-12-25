// Matematyka, temat 4: Macierze i wyznaczniki
window.NAUKA_MATEMATYKA_DANE = window.NAUKA_MATEMATYKA_DANE || {};
window.NAUKA_MATEMATYKA_DANE[4] = {
"tytul":"Macierze i wyznaczniki",
"opis":"Mnożenie macierzy, macierz odwrotna, wyznaczniki: Sarrus i Laplace.",
"sciaga":[
{
"t":"Co to jest macierz",
"h":"<p>Macierz to po prostu tabelka z liczbami. Rozmiar podaje się jako <b>wiersze × kolumny</b>. Wiersze leżą poziomo, kolumny stoją pionowo.</p>$$\\left[\\begin{array}{rrr}1 & 2 & 3\\\\ 4 & 5 & 6\\end{array}\\right]\\quad\\text{ma rozmiar }2\\times3$$"
},
{
"t":"Dodawanie i mnożenie przez liczbę",
"h":"<p>Dodajesz liczby z tych samych miejsc. Mnożąc przez liczbę, mnożysz każdą.</p>$$\\left[\\begin{array}{rr}1 & 2\\\\ 3 & 4\\end{array}\\right]+\\left[\\begin{array}{rr}5 & 0\\\\ 1 & 2\\end{array}\\right]=\\left[\\begin{array}{rr}6 & 2\\\\ 4 & 6\\end{array}\\right]$$$$3\\cdot \\left[\\begin{array}{rr}1 & 2\\\\ 3 & 4\\end{array}\\right]=\\left[\\begin{array}{rr}3 & 6\\\\ 9 & 12\\end{array}\\right]$$"
},
{
"t":"Mnożenie macierzy: wiersz razy kolumna",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 5 + 2\\cdot 7 = 5 + 14 = 19$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 6 + 2\\cdot 8 = 6 + 16 = 22$$$$\\text{wiersz 2, kolumna 1:}\\quad 3\\cdot 5 + 4\\cdot 7 = 15 + 28 = 43$$$$\\text{wiersz 2, kolumna 2:}\\quad 3\\cdot 6 + 4\\cdot 8 = 18 + 32 = 50$$$$\\left[\\begin{array}{rr}1 & 2\\\\ 3 & 4\\end{array}\\right]\\cdot \\left[\\begin{array}{rr}5 & 6\\\\ 7 & 8\\end{array}\\right]=\\left[\\begin{array}{rr}19 & 22\\\\ 43 & 50\\end{array}\\right]$$<ul><li>Mnożyć wolno tylko wtedy, gdy pierwsza ma tyle <b>kolumn</b>, ile druga ma <b>wierszy</b>.</li><li>Rozmiar wyniku: $(m\\times n)\\cdot(n\\times k)=m\\times k$.</li><li><b>Kolejność ma znaczenie!</b> Zwykle $A\\cdot B\\neq B\\cdot A$.</li></ul>"
},
{
"t":"Transpozycja $A^T$",
"h":"<p>Wiersze stają się kolumnami. Pierwszy wiersz idzie do pierwszej kolumny, drugi do drugiej.</p>$$\\left[\\begin{array}{rrr}1 & 2 & 3\\\\ 4 & 5 & 6\\end{array}\\right]^T=\\left[\\begin{array}{rr}1 & 4\\\\ 2 & 5\\\\ 3 & 6\\end{array}\\right]$$"
},
{
"t":"Wyznacznik $2\\times2$",
"h":"<p>Wyznacznik to <b>jedna liczba</b> policzona z kwadratowej tabelki. Mnożysz na krzyż i odejmujesz:</p>$$\\left|\\begin{array}{rr}a&b\\\\c&d\\end{array}\\right|=a\\cdot d-b\\cdot c$$$$\\left|\\begin{array}{rr}3&5\\\\2&4\\end{array}\\right|=3\\cdot4-5\\cdot2=12-10=2$$"
},
{
"t":"Wyznacznik $3\\times3$: schemat Sarrusa",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}1 & 2 & 0 & 1 & 2\\\\ 3 & 1 & 4 & 3 & 1\\\\ 2 & 0 & 5 & 2 & 0\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$1\\cdot 1\\cdot 5 = 5$$$$2\\cdot 4\\cdot 2 = 16$$$$0\\cdot 3\\cdot 0 = 0$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$0\\cdot 1\\cdot 2 = 0$$$$1\\cdot 4\\cdot 0 = 0$$$$2\\cdot 3\\cdot 5 = 30$$<p>Suma dodawanych:</p>$$5 + 16 + 0 = 21$$<p>Suma odejmowanych:</p>$$0 + 0 + 30 = 30$$<p>Odejmujemy jedno od drugiego:</p>$$21 - 30 = -9$$<p>Sarrus działa <b>tylko</b> dla $3\\times3$!</p>"
},
{
"t":"Większe wyznaczniki: zera i Laplace",
"h":"<ol><li>Znajdź w tabelce $1$ albo $-1$.</li><li>Z jej pomocą zrób zera w całej jej kolumnie (albo wierszu), odejmując wielokrotności jej wiersza (albo kolumny).</li><li>Skreśl jej wiersz i kolumnę. Został wyznacznik o jeden mniejszy.</li><li>Dopisz znak $(-1)^{\\text{wiersz}+\\text{kolumna}}$: gdy suma jest parzysta, plus, gdy nieparzysta, minus.</li><li>Powtarzaj, aż dojdziesz do $3\\times3$, i zrób Sarrusa.</li></ol>"
},
{
"t":"Co wolno robić z wyznacznikiem",
"h":"<div class=\"tw\"><table class=\"t\"><thead><tr><th>ruch</th><th>co się dzieje z wynikiem</th></tr></thead><tbody><tr><th>do wiersza dodajesz wielokrotność innego wiersza</th><td><b>nic</b>, wynik ten sam</td></tr><tr><th>zamieniasz dwa wiersze miejscami</th><td>zmienia się <b>znak</b></td></tr><tr><th>wyciągasz liczbę $k$ z jednego wiersza</th><td>przed wyznacznikiem stoi $k$</td></tr><tr><th>wiersz z samych zer</th><td>wyznacznik $=0$</td></tr><tr><th>dwa takie same albo proporcjonalne wiersze</th><td>wyznacznik $=0$</td></tr><tr><th>pod przekątną (albo nad nią) same zera</th><td>wynik to iloczyn liczb z przekątnej</td></tr></tbody></table></div><p>Z kolumnami działa dokładnie tak samo.</p>"
},
{
"t":"Macierz odwrotna $A^{-1}$",
"h":"<p>To macierz, która pomnożona przez $A$ daje macierz jednostkową $I$ (jedynki na przekątnej, zera poza nią). Istnieje tylko wtedy, gdy $\\det A\\neq0$.</p><p><b>Przepis:</b> zapisz obok siebie $[A\\,|\\,I]$ i działaniami na wierszach zamień lewą stronę w $I$. Wtedy po prawej stoi $A^{-1}$.</p><p>Dla $2\\times2$ jest gotowy wzór:</p>$$\\left[\\begin{array}{rr}a&b\\\\c&d\\end{array}\\right]^{-1}=\\frac{1}{ad-bc}\\left[\\begin{array}{rr}d&-b\\\\-c&a\\end{array}\\right]$$"
},
{
"t":"Na czym się ludzie wykładają",
"h":"<ul><li>Mnożą macierze „miejsce w miejsce”. Nie: zawsze wiersz razy kolumna.</li><li>Liczą $(A+B)^2$ jako $A^2+2AB+B^2$. Dla macierzy to na ogół nieprawda (patrz zadanie 2).</li><li>Gubią znak $(-1)^{i+j}$ przy skreślaniu.</li><li>Używają Sarrusa do $4\\times4$.</li><li>Mylą nawiasy: $[\\;]$ to macierz (tabelka), $|\\;|$ to wyznacznik (liczba).</li></ul>"
}
],
"zadania":[
{
"nr":1,
"tresc":"Obliczyć iloczyny macierzy.",
"podpunkty":[
{
"id":"a",
"tresc":"$\\left[\\begin{array}{rr}1 & 2\\\\ -2 & 3\\end{array}\\right]\\cdot \\left[\\begin{array}{rr}-4 & 0\\\\ -1 & 5\\end{array}\\right]$",
"kroki":[
{
"t":"Sprawdzamy rozmiary",
"h":"<p>Pierwsza ma rozmiar $2\\times2$, druga $2\\times2$. Środkowe liczby są równe ($2=2$), więc wolno mnożyć. Wynik będzie miał rozmiar $2\\times2$.</p>"
},
{
"t":"Liczymy każdą liczbę wyniku",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot (-4) + 2\\cdot (-1) = (-4) + (-2) = -6$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 0 + 2\\cdot 5 = 0 + 10 = 10$$$$\\text{wiersz 2, kolumna 1:}\\quad (-2)\\cdot (-4) + 3\\cdot (-1) = 8 + (-3) = 5$$$$\\text{wiersz 2, kolumna 2:}\\quad (-2)\\cdot 0 + 3\\cdot 5 = 0 + 15 = 15$$"
},
{
"t":"Składamy wynik",
"h":"$$\\left[\\begin{array}{rr}1 & 2\\\\ -2 & 3\\end{array}\\right]\\cdot \\left[\\begin{array}{rr}-4 & 0\\\\ -1 & 5\\end{array}\\right]=\\left[\\begin{array}{rr}-6 & 10\\\\ 5 & 15\\end{array}\\right]$$"
}
],
"wynik":"\\left[\\begin{array}{rr}-6 & 10\\\\ 5 & 15\\end{array}\\right]"
},
{
"id":"b",
"tresc":"$\\left[\\begin{array}{rr}6 & 4\\\\ -2 & 1\\\\ 7 & 9\\end{array}\\right]\\cdot \\left[\\begin{array}{rrr}0 & 1 & 2\\\\ 3 & 4 & 5\\end{array}\\right]$",
"kroki":[
{
"t":"Sprawdzamy rozmiary",
"h":"<p>Pierwsza ma rozmiar $3\\times2$, druga $2\\times3$. Środkowe liczby są równe ($2=2$), więc wolno mnożyć. Wynik będzie miał rozmiar $3\\times3$.</p>"
},
{
"t":"Liczymy każdą liczbę wyniku",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 6\\cdot 0 + 4\\cdot 3 = 0 + 12 = 12$$$$\\text{wiersz 1, kolumna 2:}\\quad 6\\cdot 1 + 4\\cdot 4 = 6 + 16 = 22$$$$\\text{wiersz 1, kolumna 3:}\\quad 6\\cdot 2 + 4\\cdot 5 = 12 + 20 = 32$$$$\\text{wiersz 2, kolumna 1:}\\quad (-2)\\cdot 0 + 1\\cdot 3 = 0 + 3 = 3$$$$\\text{wiersz 2, kolumna 2:}\\quad (-2)\\cdot 1 + 1\\cdot 4 = (-2) + 4 = 2$$$$\\text{wiersz 2, kolumna 3:}\\quad (-2)\\cdot 2 + 1\\cdot 5 = (-4) + 5 = 1$$$$\\text{wiersz 3, kolumna 1:}\\quad 7\\cdot 0 + 9\\cdot 3 = 0 + 27 = 27$$$$\\text{wiersz 3, kolumna 2:}\\quad 7\\cdot 1 + 9\\cdot 4 = 7 + 36 = 43$$$$\\text{wiersz 3, kolumna 3:}\\quad 7\\cdot 2 + 9\\cdot 5 = 14 + 45 = 59$$"
},
{
"t":"Składamy wynik",
"h":"$$\\left[\\begin{array}{rr}6 & 4\\\\ -2 & 1\\\\ 7 & 9\\end{array}\\right]\\cdot \\left[\\begin{array}{rrr}0 & 1 & 2\\\\ 3 & 4 & 5\\end{array}\\right]=\\left[\\begin{array}{rrr}12 & 22 & 32\\\\ 3 & 2 & 1\\\\ 27 & 43 & 59\\end{array}\\right]$$"
}
],
"wynik":"\\left[\\begin{array}{rrr}12 & 22 & 32\\\\ 3 & 2 & 1\\\\ 27 & 43 & 59\\end{array}\\right]"
},
{
"id":"c",
"tresc":"$\\left[\\begin{array}{rrr}-3 & 4 & 1\\\\ 0 & 2 & 8\\\\ 1 & 3 & -1\\end{array}\\right]^2$",
"kroki":[
{
"t":"Co znaczy kwadrat macierzy",
"h":"<p>To macierz razy ona sama: $A^2=A\\cdot A$. <b>Nie</b> podnosimy każdej liczby osobno do kwadratu.</p>"
},
{
"t":"Sprawdzamy rozmiary",
"h":"<p>Pierwsza ma rozmiar $3\\times3$, druga $3\\times3$. Środkowe liczby są równe ($3=3$), więc wolno mnożyć. Wynik będzie miał rozmiar $3\\times3$.</p>"
},
{
"t":"Liczymy każdą liczbę wyniku",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad (-3)\\cdot (-3) + 4\\cdot 0 + 1\\cdot 1 = 9 + 0 + 1 = 10$$$$\\text{wiersz 1, kolumna 2:}\\quad (-3)\\cdot 4 + 4\\cdot 2 + 1\\cdot 3 = (-12) + 8 + 3 = -1$$$$\\text{wiersz 1, kolumna 3:}\\quad (-3)\\cdot 1 + 4\\cdot 8 + 1\\cdot (-1) = (-3) + 32 + (-1) = 28$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot (-3) + 2\\cdot 0 + 8\\cdot 1 = 0 + 0 + 8 = 8$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot 4 + 2\\cdot 2 + 8\\cdot 3 = 0 + 4 + 24 = 28$$$$\\text{wiersz 2, kolumna 3:}\\quad 0\\cdot 1 + 2\\cdot 8 + 8\\cdot (-1) = 0 + 16 + (-8) = 8$$$$\\text{wiersz 3, kolumna 1:}\\quad 1\\cdot (-3) + 3\\cdot 0 + (-1)\\cdot 1 = (-3) + 0 + (-1) = -4$$$$\\text{wiersz 3, kolumna 2:}\\quad 1\\cdot 4 + 3\\cdot 2 + (-1)\\cdot 3 = 4 + 6 + (-3) = 7$$$$\\text{wiersz 3, kolumna 3:}\\quad 1\\cdot 1 + 3\\cdot 8 + (-1)\\cdot (-1) = 1 + 24 + 1 = 26$$"
},
{
"t":"Składamy wynik",
"h":"$$\\left[\\begin{array}{rrr}-3 & 4 & 1\\\\ 0 & 2 & 8\\\\ 1 & 3 & -1\\end{array}\\right]\\cdot \\left[\\begin{array}{rrr}-3 & 4 & 1\\\\ 0 & 2 & 8\\\\ 1 & 3 & -1\\end{array}\\right]=\\left[\\begin{array}{rrr}10 & -1 & 28\\\\ 8 & 28 & 8\\\\ -4 & 7 & 26\\end{array}\\right]$$"
}
],
"wynik":"\\left[\\begin{array}{rrr}10 & -1 & 28\\\\ 8 & 28 & 8\\\\ -4 & 7 & 26\\end{array}\\right]"
},
{
"id":"d",
"tresc":"$\\left[\\begin{array}{rr}2 & 1\\\\ 1 & 3\\end{array}\\right]^3$",
"kroki":[
{
"t":"Plan",
"h":"<p>$A^3=A\\cdot A\\cdot A$. Najpierw liczymy $A^2=A\\cdot A$, a potem $A^3=A^2\\cdot A$.</p>"
},
{
"t":"Liczymy $A^2$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 2\\cdot 2 + 1\\cdot 1 = 4 + 1 = 5$$$$\\text{wiersz 1, kolumna 2:}\\quad 2\\cdot 1 + 1\\cdot 3 = 2 + 3 = 5$$$$\\text{wiersz 2, kolumna 1:}\\quad 1\\cdot 2 + 3\\cdot 1 = 2 + 3 = 5$$$$\\text{wiersz 2, kolumna 2:}\\quad 1\\cdot 1 + 3\\cdot 3 = 1 + 9 = 10$$$$A^2=\\left[\\begin{array}{rr}5 & 5\\\\ 5 & 10\\end{array}\\right]$$"
},
{
"t":"Liczymy $A^3=A^2\\cdot A$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 5\\cdot 2 + 5\\cdot 1 = 10 + 5 = 15$$$$\\text{wiersz 1, kolumna 2:}\\quad 5\\cdot 1 + 5\\cdot 3 = 5 + 15 = 20$$$$\\text{wiersz 2, kolumna 1:}\\quad 5\\cdot 2 + 10\\cdot 1 = 10 + 10 = 20$$$$\\text{wiersz 2, kolumna 2:}\\quad 5\\cdot 1 + 10\\cdot 3 = 5 + 30 = 35$$$$A^3=\\left[\\begin{array}{rr}5 & 5\\\\ 5 & 10\\end{array}\\right]\\cdot \\left[\\begin{array}{rr}2 & 1\\\\ 1 & 3\\end{array}\\right]=\\left[\\begin{array}{rr}15 & 20\\\\ 20 & 35\\end{array}\\right]$$"
}
],
"wynik":"\\left[\\begin{array}{rr}15 & 20\\\\ 20 & 35\\end{array}\\right]"
},
{
"id":"e",
"tresc":"$\\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\end{array}\\right]^T\\cdot \\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\end{array}\\right]$",
"kroki":[
{
"t":"Transpozycja",
"h":"<p>Literka $T$ stawia wiersz do pionu, robi się kolumna:</p>$$\\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\end{array}\\right]^T=\\left[\\begin{array}{r}1\\\\ 2\\\\ 3\\\\ 4\\\\ 5\\end{array}\\right]$$"
},
{
"t":"Sprawdzamy rozmiary",
"h":"<p>Pierwsza ma rozmiar $5\\times1$, druga $1\\times5$. Środkowe liczby są równe ($1=1$), więc wolno mnożyć. Wynik będzie miał rozmiar $5\\times5$.</p>"
},
{
"t":"Liczymy każdą liczbę wyniku",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 2 = 2$$$$\\text{wiersz 1, kolumna 3:}\\quad 1\\cdot 3 = 3$$$$\\text{wiersz 1, kolumna 4:}\\quad 1\\cdot 4 = 4$$$$\\text{wiersz 1, kolumna 5:}\\quad 1\\cdot 5 = 5$$$$\\text{wiersz 2, kolumna 1:}\\quad 2\\cdot 1 = 2$$$$\\text{wiersz 2, kolumna 2:}\\quad 2\\cdot 2 = 4$$$$\\text{wiersz 2, kolumna 3:}\\quad 2\\cdot 3 = 6$$$$\\text{wiersz 2, kolumna 4:}\\quad 2\\cdot 4 = 8$$$$\\text{wiersz 2, kolumna 5:}\\quad 2\\cdot 5 = 10$$$$\\text{wiersz 3, kolumna 1:}\\quad 3\\cdot 1 = 3$$$$\\text{wiersz 3, kolumna 2:}\\quad 3\\cdot 2 = 6$$$$\\text{wiersz 3, kolumna 3:}\\quad 3\\cdot 3 = 9$$$$\\text{wiersz 3, kolumna 4:}\\quad 3\\cdot 4 = 12$$$$\\text{wiersz 3, kolumna 5:}\\quad 3\\cdot 5 = 15$$$$\\text{wiersz 4, kolumna 1:}\\quad 4\\cdot 1 = 4$$$$\\text{wiersz 4, kolumna 2:}\\quad 4\\cdot 2 = 8$$$$\\text{wiersz 4, kolumna 3:}\\quad 4\\cdot 3 = 12$$$$\\text{wiersz 4, kolumna 4:}\\quad 4\\cdot 4 = 16$$$$\\text{wiersz 4, kolumna 5:}\\quad 4\\cdot 5 = 20$$$$\\text{wiersz 5, kolumna 1:}\\quad 5\\cdot 1 = 5$$$$\\text{wiersz 5, kolumna 2:}\\quad 5\\cdot 2 = 10$$$$\\text{wiersz 5, kolumna 3:}\\quad 5\\cdot 3 = 15$$$$\\text{wiersz 5, kolumna 4:}\\quad 5\\cdot 4 = 20$$$$\\text{wiersz 5, kolumna 5:}\\quad 5\\cdot 5 = 25$$"
},
{
"t":"Składamy wynik",
"h":"$$\\left[\\begin{array}{r}1\\\\ 2\\\\ 3\\\\ 4\\\\ 5\\end{array}\\right]\\cdot \\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\end{array}\\right]=\\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\\\ 2 & 4 & 6 & 8 & 10\\\\ 3 & 6 & 9 & 12 & 15\\\\ 4 & 8 & 12 & 16 & 20\\\\ 5 & 10 & 15 & 20 & 25\\end{array}\\right]$$"
}
],
"wynik":"\\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\\\ 2 & 4 & 6 & 8 & 10\\\\ 3 & 6 & 9 & 12 & 15\\\\ 4 & 8 & 12 & 16 & 20\\\\ 5 & 10 & 15 & 20 & 25\\end{array}\\right]"
},
{
"id":"f",
"tresc":"$\\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\end{array}\\right]\\cdot \\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\end{array}\\right]^T$",
"kroki":[
{
"t":"Transpozycja",
"h":"<p>Literka $T$ stawia wiersz do pionu, robi się kolumna:</p>$$\\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\end{array}\\right]^T=\\left[\\begin{array}{r}1\\\\ 2\\\\ 3\\\\ 4\\\\ 5\\end{array}\\right]$$"
},
{
"t":"Sprawdzamy rozmiary",
"h":"<p>Pierwsza ma rozmiar $1\\times5$, druga $5\\times1$. Środkowe liczby są równe ($5=5$), więc wolno mnożyć. Wynik będzie miał rozmiar $1\\times1$.</p>"
},
{
"t":"Liczymy każdą liczbę wyniku",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 2\\cdot 2 + 3\\cdot 3 + 4\\cdot 4 + 5\\cdot 5 = 1 + 4 + 9 + 16 + 25 = 55$$"
},
{
"t":"Składamy wynik",
"h":"$$\\left[\\begin{array}{rrrrr}1 & 2 & 3 & 4 & 5\\end{array}\\right]\\cdot \\left[\\begin{array}{r}1\\\\ 2\\\\ 3\\\\ 4\\\\ 5\\end{array}\\right]=\\left[\\begin{array}{r}55\\end{array}\\right]$$"
}
],
"wynik":"\\left[\\begin{array}{r}55\\end{array}\\right]"
},
{
"id":"g",
"tresc":"$\\left[\\begin{array}{rr}2 & 0\\\\ 3 & 1\\\\ 3 & 2\\end{array}\\right]^T\\cdot \\left[\\begin{array}{rr}2 & 0\\\\ 3 & 1\\\\ 3 & 2\\end{array}\\right]$",
"kroki":[
{
"t":"Transpozycja",
"h":"<p>Wiersze zamieniamy w kolumny:</p>$$\\left[\\begin{array}{rr}2 & 0\\\\ 3 & 1\\\\ 3 & 2\\end{array}\\right]^T=\\left[\\begin{array}{rrr}2 & 3 & 3\\\\ 0 & 1 & 2\\end{array}\\right]$$"
},
{
"t":"Sprawdzamy rozmiary",
"h":"<p>Pierwsza ma rozmiar $2\\times3$, druga $3\\times2$. Środkowe liczby są równe ($3=3$), więc wolno mnożyć. Wynik będzie miał rozmiar $2\\times2$.</p>"
},
{
"t":"Liczymy każdą liczbę wyniku",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 2\\cdot 2 + 3\\cdot 3 + 3\\cdot 3 = 4 + 9 + 9 = 22$$$$\\text{wiersz 1, kolumna 2:}\\quad 2\\cdot 0 + 3\\cdot 1 + 3\\cdot 2 = 0 + 3 + 6 = 9$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot 2 + 1\\cdot 3 + 2\\cdot 3 = 0 + 3 + 6 = 9$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot 0 + 1\\cdot 1 + 2\\cdot 2 = 0 + 1 + 4 = 5$$"
},
{
"t":"Składamy wynik",
"h":"$$\\left[\\begin{array}{rrr}2 & 3 & 3\\\\ 0 & 1 & 2\\end{array}\\right]\\cdot \\left[\\begin{array}{rr}2 & 0\\\\ 3 & 1\\\\ 3 & 2\\end{array}\\right]=\\left[\\begin{array}{rr}22 & 9\\\\ 9 & 5\\end{array}\\right]$$"
}
],
"wynik":"\\left[\\begin{array}{rr}22 & 9\\\\ 9 & 5\\end{array}\\right]"
}
]
},
{
"nr":2,
"tresc":"Dla $A=\\left[\\begin{array}{rr}1 & 1\\\\ 0 & 1\\end{array}\\right]$ i $B=\\left[\\begin{array}{rr}0 & 1\\\\ 1 & 0\\end{array}\\right]$ obliczyć.",
"podpunkty":[
{
"id":"a",
"tresc":"$A^2+2AB+B^2$ i $(A+B)^2$",
"kroki":[
{
"t":"Liczymy $A^2$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 1\\cdot 0 = 1 + 0 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 1 + 1\\cdot 1 = 1 + 1 = 2$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot 1 + 1\\cdot 0 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot 1 + 1\\cdot 1 = 0 + 1 = 1$$$$A^2=\\left[\\begin{array}{rr}1 & 2\\\\ 0 & 1\\end{array}\\right]$$"
},
{
"t":"Liczymy $B^2$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 0\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 0\\cdot 1 + 1\\cdot 0 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad 1\\cdot 0 + 0\\cdot 1 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 1\\cdot 1 + 0\\cdot 0 = 1 + 0 = 1$$$$B^2=\\left[\\begin{array}{rr}1 & 0\\\\ 0 & 1\\end{array}\\right]$$"
},
{
"t":"Liczymy $A\\cdot B$ i $2AB$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 1 + 1\\cdot 0 = 1 + 0 = 1$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot 1 + 1\\cdot 0 = 0 + 0 = 0$$$$AB=\\left[\\begin{array}{rr}1 & 1\\\\ 1 & 0\\end{array}\\right]$$$$2AB=\\left[\\begin{array}{rr}2 & 2\\\\ 2 & 0\\end{array}\\right]$$"
},
{
"t":"Pierwsze wyrażenie",
"h":"$$A^2+2AB+B^2=\\left[\\begin{array}{rr}1 & 2\\\\ 0 & 1\\end{array}\\right]+\\left[\\begin{array}{rr}2 & 2\\\\ 2 & 0\\end{array}\\right]+\\left[\\begin{array}{rr}1 & 0\\\\ 0 & 1\\end{array}\\right]=\\left[\\begin{array}{rr}4 & 4\\\\ 2 & 2\\end{array}\\right]$$"
},
{
"t":"Drugie wyrażenie: najpierw $A+B$",
"h":"$$A+B=\\left[\\begin{array}{rr}1 & 1\\\\ 0 & 1\\end{array}\\right]+\\left[\\begin{array}{rr}0 & 1\\\\ 1 & 0\\end{array}\\right]=\\left[\\begin{array}{rr}1 & 2\\\\ 1 & 1\\end{array}\\right]$$<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 2\\cdot 1 = 1 + 2 = 3$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 2 + 2\\cdot 1 = 2 + 2 = 4$$$$\\text{wiersz 2, kolumna 1:}\\quad 1\\cdot 1 + 1\\cdot 1 = 1 + 1 = 2$$$$\\text{wiersz 2, kolumna 2:}\\quad 1\\cdot 2 + 1\\cdot 1 = 2 + 1 = 3$$$$(A+B)^2=\\left[\\begin{array}{rr}3 & 4\\\\ 2 & 3\\end{array}\\right]$$"
},
{
"t":"Dlaczego wyniki są różne",
"h":"<p>Przy liczbach byłoby to samo. Przy macierzach nie, bo $(A+B)^2=A^2+AB+BA+B^2$, a tutaj $AB\\neq BA$:</p>$$AB=\\left[\\begin{array}{rr}1 & 1\\\\ 1 & 0\\end{array}\\right]\\neq BA=\\left[\\begin{array}{rr}0 & 1\\\\ 1 & 1\\end{array}\\right]$$"
}
],
"wynik":"A^2+2AB+B^2=\\left[\\begin{array}{rr}4 & 4\\\\ 2 & 2\\end{array}\\right],\\qquad (A+B)^2=\\left[\\begin{array}{rr}3 & 4\\\\ 2 & 3\\end{array}\\right]"
},
{
"id":"b",
"tresc":"$A^2-2AB+B^2$ i $(A-B)^2$",
"kroki":[
{
"t":"Liczymy $A^2$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 1\\cdot 0 = 1 + 0 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 1 + 1\\cdot 1 = 1 + 1 = 2$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot 1 + 1\\cdot 0 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot 1 + 1\\cdot 1 = 0 + 1 = 1$$$$A^2=\\left[\\begin{array}{rr}1 & 2\\\\ 0 & 1\\end{array}\\right]$$"
},
{
"t":"Liczymy $B^2$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 0\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 0\\cdot 1 + 1\\cdot 0 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad 1\\cdot 0 + 0\\cdot 1 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 1\\cdot 1 + 0\\cdot 0 = 1 + 0 = 1$$$$B^2=\\left[\\begin{array}{rr}1 & 0\\\\ 0 & 1\\end{array}\\right]$$"
},
{
"t":"Liczymy $A\\cdot B$ i $2AB$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 1 + 1\\cdot 0 = 1 + 0 = 1$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot 1 + 1\\cdot 0 = 0 + 0 = 0$$$$AB=\\left[\\begin{array}{rr}1 & 1\\\\ 1 & 0\\end{array}\\right]$$$$2AB=\\left[\\begin{array}{rr}2 & 2\\\\ 2 & 0\\end{array}\\right]$$"
},
{
"t":"Pierwsze wyrażenie",
"h":"$$A^2-2AB+B^2=\\left[\\begin{array}{rr}1 & 2\\\\ 0 & 1\\end{array}\\right]-\\left[\\begin{array}{rr}2 & 2\\\\ 2 & 0\\end{array}\\right]+\\left[\\begin{array}{rr}1 & 0\\\\ 0 & 1\\end{array}\\right]=\\left[\\begin{array}{rr}0 & 0\\\\ -2 & 2\\end{array}\\right]$$"
},
{
"t":"Drugie wyrażenie: najpierw $A-B$",
"h":"$$A-B=\\left[\\begin{array}{rr}1 & 1\\\\ 0 & 1\\end{array}\\right]-\\left[\\begin{array}{rr}0 & 1\\\\ 1 & 0\\end{array}\\right]=\\left[\\begin{array}{rr}1 & 0\\\\ -1 & 1\\end{array}\\right]$$<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 0\\cdot (-1) = 1 + 0 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 0 + 0\\cdot 1 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad (-1)\\cdot 1 + 1\\cdot (-1) = (-1) + (-1) = -2$$$$\\text{wiersz 2, kolumna 2:}\\quad (-1)\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$(A-B)^2=\\left[\\begin{array}{rr}1 & 0\\\\ -2 & 1\\end{array}\\right]$$"
},
{
"t":"Dlaczego wyniki są różne",
"h":"<p>Bo $(A-B)^2=A^2-AB-BA+B^2$, a $AB\\neq BA$. Wzory skróconego mnożenia działają dla macierzy tylko wtedy, gdy $AB=BA$.</p>"
}
],
"wynik":"A^2-2AB+B^2=\\left[\\begin{array}{rr}0 & 0\\\\ -2 & 2\\end{array}\\right],\\qquad (A-B)^2=\\left[\\begin{array}{rr}1 & 0\\\\ -2 & 1\\end{array}\\right]"
},
{
"id":"c",
"tresc":"$A^2-B^2$, $(A-B)(A+B)$ i $(A+B)(A-B)$",
"kroki":[
{
"t":"Liczymy $A^2$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 1\\cdot 0 = 1 + 0 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 1 + 1\\cdot 1 = 1 + 1 = 2$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot 1 + 1\\cdot 0 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot 1 + 1\\cdot 1 = 0 + 1 = 1$$$$A^2=\\left[\\begin{array}{rr}1 & 2\\\\ 0 & 1\\end{array}\\right]$$"
},
{
"t":"Liczymy $B^2$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 0\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 0\\cdot 1 + 1\\cdot 0 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad 1\\cdot 0 + 0\\cdot 1 = 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 1\\cdot 1 + 0\\cdot 0 = 1 + 0 = 1$$$$B^2=\\left[\\begin{array}{rr}1 & 0\\\\ 0 & 1\\end{array}\\right]$$"
},
{
"t":"Pierwsze wyrażenie",
"h":"$$A^2-B^2=\\left[\\begin{array}{rr}1 & 2\\\\ 0 & 1\\end{array}\\right]-\\left[\\begin{array}{rr}1 & 0\\\\ 0 & 1\\end{array}\\right]=\\left[\\begin{array}{rr}0 & 2\\\\ 0 & 0\\end{array}\\right]$$"
},
{
"t":"Liczymy $A+B$ i $A-B$",
"h":"$$A+B=\\left[\\begin{array}{rr}1 & 1\\\\ 0 & 1\\end{array}\\right]+\\left[\\begin{array}{rr}0 & 1\\\\ 1 & 0\\end{array}\\right]=\\left[\\begin{array}{rr}1 & 2\\\\ 1 & 1\\end{array}\\right]$$$$A-B=\\left[\\begin{array}{rr}1 & 1\\\\ 0 & 1\\end{array}\\right]-\\left[\\begin{array}{rr}0 & 1\\\\ 1 & 0\\end{array}\\right]=\\left[\\begin{array}{rr}1 & 0\\\\ -1 & 1\\end{array}\\right]$$"
},
{
"t":"Drugie wyrażenie: $(A-B)(A+B)$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 0\\cdot 1 = 1 + 0 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 2 + 0\\cdot 1 = 2 + 0 = 2$$$$\\text{wiersz 2, kolumna 1:}\\quad (-1)\\cdot 1 + 1\\cdot 1 = (-1) + 1 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad (-1)\\cdot 2 + 1\\cdot 1 = (-2) + 1 = -1$$$$(A-B)(A+B)=\\left[\\begin{array}{rr}1 & 2\\\\ 0 & -1\\end{array}\\right]$$"
},
{
"t":"Trzecie wyrażenie: $(A+B)(A-B)$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 2\\cdot (-1) = 1 + (-2) = -1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot 0 + 2\\cdot 1 = 0 + 2 = 2$$$$\\text{wiersz 2, kolumna 1:}\\quad 1\\cdot 1 + 1\\cdot (-1) = 1 + (-1) = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 1\\cdot 0 + 1\\cdot 1 = 0 + 1 = 1$$$$(A+B)(A-B)=\\left[\\begin{array}{rr}-1 & 2\\\\ 0 & 1\\end{array}\\right]$$"
},
{
"t":"Wniosek",
"h":"<p>Wyszły trzy różne wyniki. Dla macierzy kolejność mnożenia naprawdę ma znaczenie.</p>"
}
],
"wynik":"A^2-B^2=\\left[\\begin{array}{rr}0 & 2\\\\ 0 & 0\\end{array}\\right],\\quad (A-B)(A+B)=\\left[\\begin{array}{rr}1 & 2\\\\ 0 & -1\\end{array}\\right],\\quad (A+B)(A-B)=\\left[\\begin{array}{rr}-1 & 2\\\\ 0 & 1\\end{array}\\right]"
}
]
},
{
"nr":3,
"tresc":"Sprawdzić, czy następujące macierze są odwracalne, oraz w przypadku pozytywnej odpowiedzi obliczyć macierz odwrotną.",
"podpunkty":[
{
"id":"a",
"tresc":"$\\left[\\begin{array}{rr}1 & 2\\\\ 2 & 5\\end{array}\\right]$",
"kroki":[
{
"t":"Czy jest odwracalna? Liczymy wyznacznik",
"h":"$$\\det A=1\\cdot5-2\\cdot2=5-4=1$$<p>$1\\neq0$, więc <b>tak</b>.</p>"
},
{
"t":"Dopisujemy macierz jednostkową",
"h":"<p>Po lewej nasza macierz, po prawej macierz jednostkowa $I$ (jedynki na przekątnej, reszta zera). Działaniami na wierszach zrobimy $I$ <b>po lewej</b>. Wtedy po prawej samo pojawi się $A^{-1}$.</p>$$\\left[\\begin{array}{rr|rr}1 & 2 & 1 & 0\\\\ 2 & 5 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{1}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 2\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$2$</td><td>$5$</td><td>$0$</td><td>$1$</td></tr><tr><th>$2\\cdot W_{1}$</th><td>$2\\cdot 1=2$</td><td>$2\\cdot 2=4$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 0=0$</td></tr><tr class=\"res\"><th>$W_{2} - 2\\cdot W_{1}$</th><td>$2 - 2 = 0$</td><td>$5 - 4 = 1$</td><td>$0 - 2 = -2$</td><td>$1 - 0 = 1$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rr|rr}1 & 2 & 1 & 0\\\\ 0 & 1 & -2 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{2}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - 2\\cdot W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$2$</td><td>$1$</td><td>$0$</td></tr><tr><th>$2\\cdot W_{2}$</th><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot (-2)=-4$</td><td>$2\\cdot 1=2$</td></tr><tr class=\"res\"><th>$W_{1} - 2\\cdot W_{2}$</th><td>$1 - 0 = 1$</td><td>$2 - 2 = 0$</td><td>$1 - (-4) = 5$</td><td>$0 - 2 = -2$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rr|rr}1 & 0 & 5 & -2\\\\ 0 & 1 & -2 & 1\\end{array}\\right]$$"
},
{
"t":"Odczytujemy wynik",
"h":"<p>Po lewej stoi macierz jednostkowa, więc macierz <b>jest odwracalna</b>, a po prawej mamy odwrotną:</p>$$A^{-1} = \\left[\\begin{array}{rr}5 & -2\\\\ -2 & 1\\end{array}\\right]$$"
},
{
"t":"Sprawdzenie: $A\\cdot A^{-1}$ ma dać $I$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 5 + 2\\cdot (-2) = 5 + (-4) = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot (-2) + 2\\cdot 1 = (-2) + 2 = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad 2\\cdot 5 + 5\\cdot (-2) = 10 + (-10) = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 2\\cdot (-2) + 5\\cdot 1 = (-4) + 5 = 1$$$$\\left[\\begin{array}{rr}1 & 2\\\\ 2 & 5\\end{array}\\right]\\cdot \\left[\\begin{array}{rr}5 & -2\\\\ -2 & 1\\end{array}\\right] = \\left[\\begin{array}{rr}1 & 0\\\\ 0 & 1\\end{array}\\right] = I\\ \\checkmark$$"
}
],
"wynik":"A^{-1}=\\left[\\begin{array}{rr}5 & -2\\\\ -2 & 1\\end{array}\\right]"
},
{
"id":"b",
"tresc":"$\\left[\\begin{array}{rrr}1 & 2 & -3\\\\ 0 & 1 & 2\\\\ 0 & 0 & 1\\end{array}\\right]$",
"kroki":[
{
"t":"Czy jest odwracalna?",
"h":"<p>Pod przekątną są same zera, więc wyznacznik to iloczyn liczb z przekątnej:</p>$$\\det A=1\\cdot 1\\cdot 1=1$$<p>$1\\neq0$, więc <b>tak</b>.</p>"
},
{
"t":"Dopisujemy macierz jednostkową",
"h":"<p>Po lewej nasza macierz, po prawej macierz jednostkowa $I$ (jedynki na przekątnej, reszta zera). Działaniami na wierszach zrobimy $I$ <b>po lewej</b>. Wtedy po prawej samo pojawi się $A^{-1}$.</p>$$\\left[\\begin{array}{rrr|rrr}1 & 2 & -3 & 1 & 0 & 0\\\\ 0 & 1 & 2 & 0 & 1 & 0\\\\ 0 & 0 & 1 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{2}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - 2\\cdot W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$2$</td><td>$-3$</td><td>$1$</td><td>$0$</td><td>$0$</td></tr><tr><th>$2\\cdot W_{2}$</th><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 2=4$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 0=0$</td></tr><tr class=\"res\"><th>$W_{1} - 2\\cdot W_{2}$</th><td>$1 - 0 = 1$</td><td>$2 - 2 = 0$</td><td>$-3 - 4 = -7$</td><td>$1 - 0 = 1$</td><td>$0 - 2 = -2$</td><td>$0 - 0 = 0$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrr|rrr}1 & 0 & -7 & 1 & -2 & 0\\\\ 0 & 1 & 2 & 0 & 1 & 0\\\\ 0 & 0 & 1 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{3}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} + 7\\cdot W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$0$</td><td>$-7$</td><td>$1$</td><td>$-2$</td><td>$0$</td></tr><tr><th>$7\\cdot W_{3}$</th><td>$7\\cdot 0=0$</td><td>$7\\cdot 0=0$</td><td>$7\\cdot 1=7$</td><td>$7\\cdot 0=0$</td><td>$7\\cdot 0=0$</td><td>$7\\cdot 1=7$</td></tr><tr class=\"res\"><th>$W_{1} + 7\\cdot W_{3}$</th><td>$1 + 0 = 1$</td><td>$0 + 0 = 0$</td><td>$-7 + 7 = 0$</td><td>$1 + 0 = 1$</td><td>$-2 + 0 = -2$</td><td>$0 + 7 = 7$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 2\\cdot W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$0$</td><td>$1$</td><td>$0$</td></tr><tr><th>$2\\cdot W_{3}$</th><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td></tr><tr class=\"res\"><th>$W_{2} - 2\\cdot W_{3}$</th><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$2 - 2 = 0$</td><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$0 - 2 = -2$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrr|rrr}1 & 0 & 0 & 1 & -2 & 7\\\\ 0 & 1 & 0 & 0 & 1 & -2\\\\ 0 & 0 & 1 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Odczytujemy wynik",
"h":"<p>Po lewej stoi macierz jednostkowa, więc macierz <b>jest odwracalna</b>, a po prawej mamy odwrotną:</p>$$A^{-1} = \\left[\\begin{array}{rrr}1 & -2 & 7\\\\ 0 & 1 & -2\\\\ 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Sprawdzenie: $A\\cdot A^{-1}$ ma dać $I$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 2\\cdot 0 + (-3)\\cdot 0 = 1 + 0 + 0 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot (-2) + 2\\cdot 1 + (-3)\\cdot 0 = (-2) + 2 + 0 = 0$$$$\\text{wiersz 1, kolumna 3:}\\quad 1\\cdot 7 + 2\\cdot (-2) + (-3)\\cdot 1 = 7 + (-4) + (-3) = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot 1 + 1\\cdot 0 + 2\\cdot 0 = 0 + 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot (-2) + 1\\cdot 1 + 2\\cdot 0 = 0 + 1 + 0 = 1$$$$\\text{wiersz 2, kolumna 3:}\\quad 0\\cdot 7 + 1\\cdot (-2) + 2\\cdot 1 = 0 + (-2) + 2 = 0$$$$\\text{wiersz 3, kolumna 1:}\\quad 0\\cdot 1 + 0\\cdot 0 + 1\\cdot 0 = 0 + 0 + 0 = 0$$$$\\text{wiersz 3, kolumna 2:}\\quad 0\\cdot (-2) + 0\\cdot 1 + 1\\cdot 0 = 0 + 0 + 0 = 0$$$$\\text{wiersz 3, kolumna 3:}\\quad 0\\cdot 7 + 0\\cdot (-2) + 1\\cdot 1 = 0 + 0 + 1 = 1$$$$\\left[\\begin{array}{rrr}1 & 2 & -3\\\\ 0 & 1 & 2\\\\ 0 & 0 & 1\\end{array}\\right]\\cdot \\left[\\begin{array}{rrr}1 & -2 & 7\\\\ 0 & 1 & -2\\\\ 0 & 0 & 1\\end{array}\\right] = \\left[\\begin{array}{rrr}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1\\end{array}\\right] = I\\ \\checkmark$$"
}
],
"wynik":"A^{-1}=\\left[\\begin{array}{rrr}1 & -2 & 7\\\\ 0 & 1 & -2\\\\ 0 & 0 & 1\\end{array}\\right]"
},
{
"id":"c",
"tresc":"$\\left[\\begin{array}{rrrr}1 & 3 & -5 & 7\\\\ 0 & 1 & 2 & -3\\\\ 0 & 0 & 1 & 2\\\\ 0 & 0 & 0 & 1\\end{array}\\right]$",
"kroki":[
{
"t":"Czy jest odwracalna?",
"h":"<p>Pod przekątną są same zera, więc wyznacznik to iloczyn liczb z przekątnej:</p>$$\\det A=1\\cdot 1\\cdot 1\\cdot 1=1$$<p>$1\\neq0$, więc <b>tak</b>.</p>"
},
{
"t":"Dopisujemy macierz jednostkową",
"h":"<p>Po lewej nasza macierz, po prawej macierz jednostkowa $I$ (jedynki na przekątnej, reszta zera). Działaniami na wierszach zrobimy $I$ <b>po lewej</b>. Wtedy po prawej samo pojawi się $A^{-1}$.</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 3 & -5 & 7 & 1 & 0 & 0 & 0\\\\ 0 & 1 & 2 & -3 & 0 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 2 & 0 & 0 & 1 & 0\\\\ 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{2}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - 3\\cdot W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$3$</td><td>$-5$</td><td>$7$</td><td>$1$</td><td>$0$</td><td>$0$</td><td>$0$</td></tr><tr><th>$3\\cdot W_{2}$</th><td>$3\\cdot 0=0$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot 2=6$</td><td>$3\\cdot (-3)=-9$</td><td>$3\\cdot 0=0$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot 0=0$</td><td>$3\\cdot 0=0$</td></tr><tr class=\"res\"><th>$W_{1} - 3\\cdot W_{2}$</th><td>$1 - 0 = 1$</td><td>$3 - 3 = 0$</td><td>$-5 - 6 = -11$</td><td>$7 - (-9) = 16$</td><td>$1 - 0 = 1$</td><td>$0 - 3 = -3$</td><td>$0 - 0 = 0$</td><td>$0 - 0 = 0$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 0 & -11 & 16 & 1 & -3 & 0 & 0\\\\ 0 & 1 & 2 & -3 & 0 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 2 & 0 & 0 & 1 & 0\\\\ 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{3}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} + 11\\cdot W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$0$</td><td>$-11$</td><td>$16$</td><td>$1$</td><td>$-3$</td><td>$0$</td><td>$0$</td></tr><tr><th>$11\\cdot W_{3}$</th><td>$11\\cdot 0=0$</td><td>$11\\cdot 0=0$</td><td>$11\\cdot 1=11$</td><td>$11\\cdot 2=22$</td><td>$11\\cdot 0=0$</td><td>$11\\cdot 0=0$</td><td>$11\\cdot 1=11$</td><td>$11\\cdot 0=0$</td></tr><tr class=\"res\"><th>$W_{1} + 11\\cdot W_{3}$</th><td>$1 + 0 = 1$</td><td>$0 + 0 = 0$</td><td>$-11 + 11 = 0$</td><td>$16 + 22 = 38$</td><td>$1 + 0 = 1$</td><td>$-3 + 0 = -3$</td><td>$0 + 11 = 11$</td><td>$0 + 0 = 0$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 2\\cdot W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$-3$</td><td>$0$</td><td>$1$</td><td>$0$</td><td>$0$</td></tr><tr><th>$2\\cdot W_{3}$</th><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 2=4$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 0=0$</td></tr><tr class=\"res\"><th>$W_{2} - 2\\cdot W_{3}$</th><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$2 - 2 = 0$</td><td>$-3 - 4 = -7$</td><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$0 - 2 = -2$</td><td>$0 - 0 = 0$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 0 & 0 & 38 & 1 & -3 & 11 & 0\\\\ 0 & 1 & 0 & -7 & 0 & 1 & -2 & 0\\\\ 0 & 0 & 1 & 2 & 0 & 0 & 1 & 0\\\\ 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{4}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - 38\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$0$</td><td>$0$</td><td>$38$</td><td>$1$</td><td>$-3$</td><td>$11$</td><td>$0$</td></tr><tr><th>$38\\cdot W_{4}$</th><td>$38\\cdot 0=0$</td><td>$38\\cdot 0=0$</td><td>$38\\cdot 0=0$</td><td>$38\\cdot 1=38$</td><td>$38\\cdot 0=0$</td><td>$38\\cdot 0=0$</td><td>$38\\cdot 0=0$</td><td>$38\\cdot 1=38$</td></tr><tr class=\"res\"><th>$W_{1} - 38\\cdot W_{4}$</th><td>$1 - 0 = 1$</td><td>$0 - 0 = 0$</td><td>$0 - 0 = 0$</td><td>$38 - 38 = 0$</td><td>$1 - 0 = 1$</td><td>$-3 - 0 = -3$</td><td>$11 - 0 = 11$</td><td>$0 - 38 = -38$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} + 7\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$0$</td><td>$1$</td><td>$0$</td><td>$-7$</td><td>$0$</td><td>$1$</td><td>$-2$</td><td>$0$</td></tr><tr><th>$7\\cdot W_{4}$</th><td>$7\\cdot 0=0$</td><td>$7\\cdot 0=0$</td><td>$7\\cdot 0=0$</td><td>$7\\cdot 1=7$</td><td>$7\\cdot 0=0$</td><td>$7\\cdot 0=0$</td><td>$7\\cdot 0=0$</td><td>$7\\cdot 1=7$</td></tr><tr class=\"res\"><th>$W_{2} + 7\\cdot W_{4}$</th><td>$0 + 0 = 0$</td><td>$1 + 0 = 1$</td><td>$0 + 0 = 0$</td><td>$-7 + 7 = 0$</td><td>$0 + 0 = 0$</td><td>$1 + 0 = 1$</td><td>$-2 + 0 = -2$</td><td>$0 + 7 = 7$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - 2\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$0$</td><td>$0$</td><td>$1$</td><td>$2$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$0$</td></tr><tr><th>$2\\cdot W_{4}$</th><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td></tr><tr class=\"res\"><th>$W_{3} - 2\\cdot W_{4}$</th><td>$0 - 0 = 0$</td><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$2 - 2 = 0$</td><td>$0 - 0 = 0$</td><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$0 - 2 = -2$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 0 & 0 & 0 & 1 & -3 & 11 & -38\\\\ 0 & 1 & 0 & 0 & 0 & 1 & -2 & 7\\\\ 0 & 0 & 1 & 0 & 0 & 0 & 1 & -2\\\\ 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Odczytujemy wynik",
"h":"<p>Po lewej stoi macierz jednostkowa, więc macierz <b>jest odwracalna</b>, a po prawej mamy odwrotną:</p>$$A^{-1} = \\left[\\begin{array}{rrrr}1 & -3 & 11 & -38\\\\ 0 & 1 & -2 & 7\\\\ 0 & 0 & 1 & -2\\\\ 0 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Sprawdzenie: $A\\cdot A^{-1}$ ma dać $I$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot 1 + 3\\cdot 0 + (-5)\\cdot 0 + 7\\cdot 0 = 1 + 0 + 0 + 0 = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot (-3) + 3\\cdot 1 + (-5)\\cdot 0 + 7\\cdot 0 = (-3) + 3 + 0 + 0 = 0$$$$\\text{wiersz 1, kolumna 3:}\\quad 1\\cdot 11 + 3\\cdot (-2) + (-5)\\cdot 1 + 7\\cdot 0 = 11 + (-6) + (-5) + 0 = 0$$$$\\text{wiersz 1, kolumna 4:}\\quad 1\\cdot (-38) + 3\\cdot 7 + (-5)\\cdot (-2) + 7\\cdot 1 = (-38) + 21 + 10 + 7 = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad 0\\cdot 1 + 1\\cdot 0 + 2\\cdot 0 + (-3)\\cdot 0 = 0 + 0 + 0 + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 0\\cdot (-3) + 1\\cdot 1 + 2\\cdot 0 + (-3)\\cdot 0 = 0 + 1 + 0 + 0 = 1$$$$\\text{wiersz 2, kolumna 3:}\\quad 0\\cdot 11 + 1\\cdot (-2) + 2\\cdot 1 + (-3)\\cdot 0 = 0 + (-2) + 2 + 0 = 0$$$$\\text{wiersz 2, kolumna 4:}\\quad 0\\cdot (-38) + 1\\cdot 7 + 2\\cdot (-2) + (-3)\\cdot 1 = 0 + 7 + (-4) + (-3) = 0$$$$\\text{wiersz 3, kolumna 1:}\\quad 0\\cdot 1 + 0\\cdot 0 + 1\\cdot 0 + 2\\cdot 0 = 0 + 0 + 0 + 0 = 0$$$$\\text{wiersz 3, kolumna 2:}\\quad 0\\cdot (-3) + 0\\cdot 1 + 1\\cdot 0 + 2\\cdot 0 = 0 + 0 + 0 + 0 = 0$$$$\\text{wiersz 3, kolumna 3:}\\quad 0\\cdot 11 + 0\\cdot (-2) + 1\\cdot 1 + 2\\cdot 0 = 0 + 0 + 1 + 0 = 1$$$$\\text{wiersz 3, kolumna 4:}\\quad 0\\cdot (-38) + 0\\cdot 7 + 1\\cdot (-2) + 2\\cdot 1 = 0 + 0 + (-2) + 2 = 0$$$$\\text{wiersz 4, kolumna 1:}\\quad 0\\cdot 1 + 0\\cdot 0 + 0\\cdot 0 + 1\\cdot 0 = 0 + 0 + 0 + 0 = 0$$$$\\text{wiersz 4, kolumna 2:}\\quad 0\\cdot (-3) + 0\\cdot 1 + 0\\cdot 0 + 1\\cdot 0 = 0 + 0 + 0 + 0 = 0$$$$\\text{wiersz 4, kolumna 3:}\\quad 0\\cdot 11 + 0\\cdot (-2) + 0\\cdot 1 + 1\\cdot 0 = 0 + 0 + 0 + 0 = 0$$$$\\text{wiersz 4, kolumna 4:}\\quad 0\\cdot (-38) + 0\\cdot 7 + 0\\cdot (-2) + 1\\cdot 1 = 0 + 0 + 0 + 1 = 1$$$$\\left[\\begin{array}{rrrr}1 & 3 & -5 & 7\\\\ 0 & 1 & 2 & -3\\\\ 0 & 0 & 1 & 2\\\\ 0 & 0 & 0 & 1\\end{array}\\right]\\cdot \\left[\\begin{array}{rrrr}1 & -3 & 11 & -38\\\\ 0 & 1 & -2 & 7\\\\ 0 & 0 & 1 & -2\\\\ 0 & 0 & 0 & 1\\end{array}\\right] = \\left[\\begin{array}{rrrr}1 & 0 & 0 & 0\\\\ 0 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 0\\\\ 0 & 0 & 0 & 1\\end{array}\\right] = I\\ \\checkmark$$"
}
],
"wynik":"A^{-1}=\\left[\\begin{array}{rrrr}1 & -3 & 11 & -38\\\\ 0 & 1 & -2 & 7\\\\ 0 & 0 & 1 & -2\\\\ 0 & 0 & 0 & 1\\end{array}\\right]"
},
{
"id":"d",
"tresc":"$\\left[\\begin{array}{rrrr}1 & 1 & 1 & 1\\\\ 1 & 1 & -1 & -1\\\\ 1 & -1 & 1 & -1\\\\ 1 & -1 & -1 & 1\\end{array}\\right]$",
"kroki":[
{
"t":"Czy jest odwracalna? Liczymy wyznacznik",
"h":"<h4>Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$</h4><p>Wybieramy liczbę $1$ z wiersza $W_{1}$ i kolumny $K_{1}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{1}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$1$</td><td>$1$</td><td>$-1$</td><td>$-1$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{2} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$1 - 1 = 0$</td><td>$-1 - 1 = -2$</td><td>$-1 - 1 = -2$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$1$</td><td>$-1$</td><td>$1$</td><td>$-1$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{3} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$-1 - 1 = -2$</td><td>$1 - 1 = 0$</td><td>$-1 - 1 = -2$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$1$</td><td>$-1$</td><td>$-1$</td><td>$1$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{4} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$-1 - 1 = -2$</td><td>$-1 - 1 = -2$</td><td>$1 - 1 = 0$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrr}1 & 1 & 1 & 1\\\\ 0 & 0 & -2 & -2\\\\ 0 & -2 & 0 & -2\\\\ 0 & -2 & -2 & 0\\end{array}\\right|$$<p>W kolumnie $K_{1}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{1}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{1+1}\\cdot \\left|\\begin{array}{rrr}0 & -2 & -2\\\\ -2 & 0 & -2\\\\ -2 & -2 & 0\\end{array}\\right| = \\left|\\begin{array}{rrr}0 & -2 & -2\\\\ -2 & 0 & -2\\\\ -2 & -2 & 0\\end{array}\\right|$$<h4>Wyciągamy wspólny czynnik przed wyznacznik</h4><p>W wierszu $W_{1}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$2\\cdot \\left|\\begin{array}{rrr}0 & -1 & -1\\\\ -2 & 0 & -2\\\\ -2 & -2 & 0\\end{array}\\right|$$<h4>Wyciągamy wspólny czynnik przed wyznacznik</h4><p>W wierszu $W_{2}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$2\\cdot 2\\cdot \\left|\\begin{array}{rrr}0 & -1 & -1\\\\ -1 & 0 & -1\\\\ -2 & -2 & 0\\end{array}\\right| = 4\\cdot \\left|\\begin{array}{rrr}0 & -1 & -1\\\\ -1 & 0 & -1\\\\ -2 & -2 & 0\\end{array}\\right|$$<h4>Wyciągamy wspólny czynnik przed wyznacznik</h4><p>W wierszu $W_{3}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$4\\cdot 2\\cdot \\left|\\begin{array}{rrr}0 & -1 & -1\\\\ -1 & 0 & -1\\\\ -1 & -1 & 0\\end{array}\\right| = 8\\cdot \\left|\\begin{array}{rrr}0 & -1 & -1\\\\ -1 & 0 & -1\\\\ -1 & -1 & 0\\end{array}\\right|$$<h4>Liczymy wyznacznik $3\\times 3$</h4><p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}0 & -1 & -1 & 0 & -1\\\\ -1 & 0 & -1 & -1 & 0\\\\ -1 & -1 & 0 & -1 & -1\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$0\\cdot 0\\cdot 0 = 0$$$$(-1)\\cdot (-1)\\cdot (-1) = -1$$$$(-1)\\cdot (-1)\\cdot (-1) = -1$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$(-1)\\cdot 0\\cdot (-1) = 0$$$$0\\cdot (-1)\\cdot (-1) = 0$$$$(-1)\\cdot (-1)\\cdot 0 = 0$$<p>Suma dodawanych:</p>$$0 + (-1) + (-1) = -2$$<p>Suma odejmowanych:</p>$$0 + 0 + 0 = 0$$<p>Odejmujemy jedno od drugiego:</p>$$-2 - 0 = -2$$<h4>Mnożymy przez to, co stało przed wyznacznikiem</h4>$$8\\cdot (-2) = -16$$<p>$\\det A=-16\\neq0$, więc <b>tak</b>.</p>"
},
{
"t":"Dopisujemy macierz jednostkową",
"h":"<p>Po lewej nasza macierz, po prawej macierz jednostkowa $I$ (jedynki na przekątnej, reszta zera). Działaniami na wierszach zrobimy $I$ <b>po lewej</b>. Wtedy po prawej samo pojawi się $A^{-1}$.</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 1 & 1 & 1 & 1 & 0 & 0 & 0\\\\ 1 & 1 & -1 & -1 & 0 & 1 & 0 & 0\\\\ 1 & -1 & 1 & -1 & 0 & 0 & 1 & 0\\\\ 1 & -1 & -1 & 1 & 0 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{1}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$1$</td><td>$1$</td><td>$-1$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$0$</td><td>$0$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$0$</td><td>$0$</td><td>$0$</td></tr><tr class=\"res\"><th>$W_{2} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$1 - 1 = 0$</td><td>$-1 - 1 = -2$</td><td>$-1 - 1 = -2$</td><td>$0 - 1 = -1$</td><td>$1 - 0 = 1$</td><td>$0 - 0 = 0$</td><td>$0 - 0 = 0$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$1$</td><td>$-1$</td><td>$1$</td><td>$-1$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$0$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$0$</td><td>$0$</td><td>$0$</td></tr><tr class=\"res\"><th>$W_{3} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$-1 - 1 = -2$</td><td>$1 - 1 = 0$</td><td>$-1 - 1 = -2$</td><td>$0 - 1 = -1$</td><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$0 - 0 = 0$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$1$</td><td>$-1$</td><td>$-1$</td><td>$1$</td><td>$0$</td><td>$0$</td><td>$0$</td><td>$1$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$0$</td><td>$0$</td><td>$0$</td></tr><tr class=\"res\"><th>$W_{4} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$-1 - 1 = -2$</td><td>$-1 - 1 = -2$</td><td>$1 - 1 = 0$</td><td>$0 - 1 = -1$</td><td>$0 - 0 = 0$</td><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 1 & 1 & 1 & 1 & 0 & 0 & 0\\\\ 0 & 0 & -2 & -2 & -1 & 1 & 0 & 0\\\\ 0 & -2 & 0 & -2 & -1 & 0 & 1 & 0\\\\ 0 & -2 & -2 & 0 & -1 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{2}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p>Zamieniamy wiersze $W_{2}$ i $W_{3}$, żeby na przekątnej stała wygodna liczba:</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 1 & 1 & 1 & 1 & 0 & 0 & 0\\\\ 0 & -2 & 0 & -2 & -1 & 0 & 1 & 0\\\\ 0 & 0 & -2 & -2 & -1 & 1 & 0 & 0\\\\ 0 & -2 & -2 & 0 & -1 & 0 & 0 & 1\\end{array}\\right]$$<p>Na przekątnej ma być $1$, więc dzielimy cały wiersz $W_{2}$ przez $-2$:</p>$$(-2):(-2)=1,\\quad (-2):(-2)=1,\\quad (-1):(-2)=\\frac{1}{2},\\quad 1:(-2)=-\\frac{1}{2}$$$$\\left[\\begin{array}{rrrr|rrrr}1 & 1 & 1 & 1 & 1 & 0 & 0 & 0\\\\ 0 & 1 & 0 & 1 & \\frac{1}{2} & 0 & -\\frac{1}{2} & 0\\\\ 0 & 0 & -2 & -2 & -1 & 1 & 0 & 0\\\\ 0 & -2 & -2 & 0 & -1 & 0 & 0 & 1\\end{array}\\right]$$<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$0$</td><td>$0$</td><td>$0$</td></tr><tr><th>$W_{2}$</th><td>$0$</td><td>$1$</td><td>$0$</td><td>$1$</td><td>$\\frac{1}{2}$</td><td>$0$</td><td>$-\\frac{1}{2}$</td><td>$0$</td></tr><tr class=\"res\"><th>$W_{1} - W_{2}$</th><td>$1 - 0 = 1$</td><td>$1 - 1 = 0$</td><td>$1 - 0 = 1$</td><td>$1 - 1 = 0$</td><td>$1 - \\frac{1}{2} = \\frac{1}{2}$</td><td>$0 - 0 = 0$</td><td>$0 - (-\\frac{1}{2}) = \\frac{1}{2}$</td><td>$0 - 0 = 0$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} + 2\\cdot W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$0$</td><td>$-2$</td><td>$-2$</td><td>$0$</td><td>$-1$</td><td>$0$</td><td>$0$</td><td>$1$</td></tr><tr><th>$2\\cdot W_{2}$</th><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot \\frac{1}{2}=1$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot (-\\frac{1}{2})=-1$</td><td>$2\\cdot 0=0$</td></tr><tr class=\"res\"><th>$W_{4} + 2\\cdot W_{2}$</th><td>$0 + 0 = 0$</td><td>$-2 + 2 = 0$</td><td>$-2 + 0 = -2$</td><td>$0 + 2 = 2$</td><td>$-1 + 1 = 0$</td><td>$0 + 0 = 0$</td><td>$0 + (-1) = -1$</td><td>$1 + 0 = 1$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 0 & 1 & 0 & \\frac{1}{2} & 0 & \\frac{1}{2} & 0\\\\ 0 & 1 & 0 & 1 & \\frac{1}{2} & 0 & -\\frac{1}{2} & 0\\\\ 0 & 0 & -2 & -2 & -1 & 1 & 0 & 0\\\\ 0 & 0 & -2 & 2 & 0 & 0 & -1 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{3}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p>Na przekątnej ma być $1$, więc dzielimy cały wiersz $W_{3}$ przez $-2$:</p>$$(-2):(-2)=1,\\quad (-2):(-2)=1,\\quad (-1):(-2)=\\frac{1}{2},\\quad 1:(-2)=-\\frac{1}{2}$$$$\\left[\\begin{array}{rrrr|rrrr}1 & 0 & 1 & 0 & \\frac{1}{2} & 0 & \\frac{1}{2} & 0\\\\ 0 & 1 & 0 & 1 & \\frac{1}{2} & 0 & -\\frac{1}{2} & 0\\\\ 0 & 0 & 1 & 1 & \\frac{1}{2} & -\\frac{1}{2} & 0 & 0\\\\ 0 & 0 & -2 & 2 & 0 & 0 & -1 & 1\\end{array}\\right]$$<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$0$</td><td>$1$</td><td>$0$</td><td>$\\frac{1}{2}$</td><td>$0$</td><td>$\\frac{1}{2}$</td><td>$0$</td></tr><tr><th>$W_{3}$</th><td>$0$</td><td>$0$</td><td>$1$</td><td>$1$</td><td>$\\frac{1}{2}$</td><td>$-\\frac{1}{2}$</td><td>$0$</td><td>$0$</td></tr><tr class=\"res\"><th>$W_{1} - W_{3}$</th><td>$1 - 0 = 1$</td><td>$0 - 0 = 0$</td><td>$1 - 1 = 0$</td><td>$0 - 1 = -1$</td><td>$\\frac{1}{2} - \\frac{1}{2} = 0$</td><td>$0 - (-\\frac{1}{2}) = \\frac{1}{2}$</td><td>$\\frac{1}{2} - 0 = \\frac{1}{2}$</td><td>$0 - 0 = 0$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} + 2\\cdot W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$0$</td><td>$0$</td><td>$-2$</td><td>$2$</td><td>$0$</td><td>$0$</td><td>$-1$</td><td>$1$</td></tr><tr><th>$2\\cdot W_{3}$</th><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot \\frac{1}{2}=1$</td><td>$2\\cdot (-\\frac{1}{2})=-1$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td></tr><tr class=\"res\"><th>$W_{4} + 2\\cdot W_{3}$</th><td>$0 + 0 = 0$</td><td>$0 + 0 = 0$</td><td>$-2 + 2 = 0$</td><td>$2 + 2 = 4$</td><td>$0 + 1 = 1$</td><td>$0 + (-1) = -1$</td><td>$-1 + 0 = -1$</td><td>$1 + 0 = 1$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 0 & 0 & -1 & 0 & \\frac{1}{2} & \\frac{1}{2} & 0\\\\ 0 & 1 & 0 & 1 & \\frac{1}{2} & 0 & -\\frac{1}{2} & 0\\\\ 0 & 0 & 1 & 1 & \\frac{1}{2} & -\\frac{1}{2} & 0 & 0\\\\ 0 & 0 & 0 & 4 & 1 & -1 & -1 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{4}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p>Na przekątnej ma być $1$, więc dzielimy cały wiersz $W_{4}$ przez $4$:</p>$$4:4=1,\\quad 1:4=\\frac{1}{4},\\quad (-1):4=-\\frac{1}{4},\\quad (-1):4=-\\frac{1}{4},\\quad 1:4=\\frac{1}{4}$$$$\\left[\\begin{array}{rrrr|rrrr}1 & 0 & 0 & -1 & 0 & \\frac{1}{2} & \\frac{1}{2} & 0\\\\ 0 & 1 & 0 & 1 & \\frac{1}{2} & 0 & -\\frac{1}{2} & 0\\\\ 0 & 0 & 1 & 1 & \\frac{1}{2} & -\\frac{1}{2} & 0 & 0\\\\ 0 & 0 & 0 & 1 & \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4}\\end{array}\\right]$$<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} + W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$0$</td><td>$0$</td><td>$-1$</td><td>$0$</td><td>$\\frac{1}{2}$</td><td>$\\frac{1}{2}$</td><td>$0$</td></tr><tr><th>$W_{4}$</th><td>$0$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$\\frac{1}{4}$</td><td>$-\\frac{1}{4}$</td><td>$-\\frac{1}{4}$</td><td>$\\frac{1}{4}$</td></tr><tr class=\"res\"><th>$W_{1} + W_{4}$</th><td>$1 + 0 = 1$</td><td>$0 + 0 = 0$</td><td>$0 + 0 = 0$</td><td>$-1 + 1 = 0$</td><td>$0 + \\frac{1}{4} = \\frac{1}{4}$</td><td>$\\frac{1}{2} + (-\\frac{1}{4}) = \\frac{1}{4}$</td><td>$\\frac{1}{2} + (-\\frac{1}{4}) = \\frac{1}{4}$</td><td>$0 + \\frac{1}{4} = \\frac{1}{4}$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$0$</td><td>$1$</td><td>$0$</td><td>$1$</td><td>$\\frac{1}{2}$</td><td>$0$</td><td>$-\\frac{1}{2}$</td><td>$0$</td></tr><tr><th>$W_{4}$</th><td>$0$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$\\frac{1}{4}$</td><td>$-\\frac{1}{4}$</td><td>$-\\frac{1}{4}$</td><td>$\\frac{1}{4}$</td></tr><tr class=\"res\"><th>$W_{2} - W_{4}$</th><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$0 - 0 = 0$</td><td>$1 - 1 = 0$</td><td>$\\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$</td><td>$0 - (-\\frac{1}{4}) = \\frac{1}{4}$</td><td>$-\\frac{1}{2} - (-\\frac{1}{4}) = -\\frac{1}{4}$</td><td>$0 - \\frac{1}{4} = -\\frac{1}{4}$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th><th>$K_{7}$</th><th>$K_{8}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$0$</td><td>$0$</td><td>$1$</td><td>$1$</td><td>$\\frac{1}{2}$</td><td>$-\\frac{1}{2}$</td><td>$0$</td><td>$0$</td></tr><tr><th>$W_{4}$</th><td>$0$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$\\frac{1}{4}$</td><td>$-\\frac{1}{4}$</td><td>$-\\frac{1}{4}$</td><td>$\\frac{1}{4}$</td></tr><tr class=\"res\"><th>$W_{3} - W_{4}$</th><td>$0 - 0 = 0$</td><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$1 - 1 = 0$</td><td>$\\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$</td><td>$-\\frac{1}{2} - (-\\frac{1}{4}) = -\\frac{1}{4}$</td><td>$0 - (-\\frac{1}{4}) = \\frac{1}{4}$</td><td>$0 - \\frac{1}{4} = -\\frac{1}{4}$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrrr|rrrr}1 & 0 & 0 & 0 & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4}\\\\ 0 & 1 & 0 & 0 & \\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4}\\\\ 0 & 0 & 1 & 0 & \\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4}\\\\ 0 & 0 & 0 & 1 & \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4}\\end{array}\\right]$$"
},
{
"t":"Odczytujemy wynik",
"h":"<p>Po lewej stoi macierz jednostkowa, więc macierz <b>jest odwracalna</b>, a po prawej mamy odwrotną:</p>$$A^{-1} = \\left[\\begin{array}{rrrr}\\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4}\\\\ \\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4}\\\\ \\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4}\\\\ \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4}\\end{array}\\right]$$"
},
{
"t":"Sprawdzenie: $A\\cdot A^{-1}$ ma dać $I$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 1\\cdot \\frac{1}{4} + 1\\cdot \\frac{1}{4} + 1\\cdot \\frac{1}{4} + 1\\cdot \\frac{1}{4} = \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 1\\cdot \\frac{1}{4} + 1\\cdot \\frac{1}{4} + 1\\cdot (-\\frac{1}{4}) + 1\\cdot (-\\frac{1}{4}) = \\frac{1}{4} + \\frac{1}{4} + (-\\frac{1}{4}) + (-\\frac{1}{4}) = 0$$$$\\text{wiersz 1, kolumna 3:}\\quad 1\\cdot \\frac{1}{4} + 1\\cdot (-\\frac{1}{4}) + 1\\cdot \\frac{1}{4} + 1\\cdot (-\\frac{1}{4}) = \\frac{1}{4} + (-\\frac{1}{4}) + \\frac{1}{4} + (-\\frac{1}{4}) = 0$$$$\\text{wiersz 1, kolumna 4:}\\quad 1\\cdot \\frac{1}{4} + 1\\cdot (-\\frac{1}{4}) + 1\\cdot (-\\frac{1}{4}) + 1\\cdot \\frac{1}{4} = \\frac{1}{4} + (-\\frac{1}{4}) + (-\\frac{1}{4}) + \\frac{1}{4} = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad 1\\cdot \\frac{1}{4} + 1\\cdot \\frac{1}{4} + (-1)\\cdot \\frac{1}{4} + (-1)\\cdot \\frac{1}{4} = \\frac{1}{4} + \\frac{1}{4} + (-\\frac{1}{4}) + (-\\frac{1}{4}) = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 1\\cdot \\frac{1}{4} + 1\\cdot \\frac{1}{4} + (-1)\\cdot (-\\frac{1}{4}) + (-1)\\cdot (-\\frac{1}{4}) = \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} = 1$$$$\\text{wiersz 2, kolumna 3:}\\quad 1\\cdot \\frac{1}{4} + 1\\cdot (-\\frac{1}{4}) + (-1)\\cdot \\frac{1}{4} + (-1)\\cdot (-\\frac{1}{4}) = \\frac{1}{4} + (-\\frac{1}{4}) + (-\\frac{1}{4}) + \\frac{1}{4} = 0$$$$\\text{wiersz 2, kolumna 4:}\\quad 1\\cdot \\frac{1}{4} + 1\\cdot (-\\frac{1}{4}) + (-1)\\cdot (-\\frac{1}{4}) + (-1)\\cdot \\frac{1}{4} = \\frac{1}{4} + (-\\frac{1}{4}) + \\frac{1}{4} + (-\\frac{1}{4}) = 0$$$$\\text{wiersz 3, kolumna 1:}\\quad 1\\cdot \\frac{1}{4} + (-1)\\cdot \\frac{1}{4} + 1\\cdot \\frac{1}{4} + (-1)\\cdot \\frac{1}{4} = \\frac{1}{4} + (-\\frac{1}{4}) + \\frac{1}{4} + (-\\frac{1}{4}) = 0$$$$\\text{wiersz 3, kolumna 2:}\\quad 1\\cdot \\frac{1}{4} + (-1)\\cdot \\frac{1}{4} + 1\\cdot (-\\frac{1}{4}) + (-1)\\cdot (-\\frac{1}{4}) = \\frac{1}{4} + (-\\frac{1}{4}) + (-\\frac{1}{4}) + \\frac{1}{4} = 0$$$$\\text{wiersz 3, kolumna 3:}\\quad 1\\cdot \\frac{1}{4} + (-1)\\cdot (-\\frac{1}{4}) + 1\\cdot \\frac{1}{4} + (-1)\\cdot (-\\frac{1}{4}) = \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} = 1$$$$\\text{wiersz 3, kolumna 4:}\\quad 1\\cdot \\frac{1}{4} + (-1)\\cdot (-\\frac{1}{4}) + 1\\cdot (-\\frac{1}{4}) + (-1)\\cdot \\frac{1}{4} = \\frac{1}{4} + \\frac{1}{4} + (-\\frac{1}{4}) + (-\\frac{1}{4}) = 0$$$$\\text{wiersz 4, kolumna 1:}\\quad 1\\cdot \\frac{1}{4} + (-1)\\cdot \\frac{1}{4} + (-1)\\cdot \\frac{1}{4} + 1\\cdot \\frac{1}{4} = \\frac{1}{4} + (-\\frac{1}{4}) + (-\\frac{1}{4}) + \\frac{1}{4} = 0$$$$\\text{wiersz 4, kolumna 2:}\\quad 1\\cdot \\frac{1}{4} + (-1)\\cdot \\frac{1}{4} + (-1)\\cdot (-\\frac{1}{4}) + 1\\cdot (-\\frac{1}{4}) = \\frac{1}{4} + (-\\frac{1}{4}) + \\frac{1}{4} + (-\\frac{1}{4}) = 0$$$$\\text{wiersz 4, kolumna 3:}\\quad 1\\cdot \\frac{1}{4} + (-1)\\cdot (-\\frac{1}{4}) + (-1)\\cdot \\frac{1}{4} + 1\\cdot (-\\frac{1}{4}) = \\frac{1}{4} + \\frac{1}{4} + (-\\frac{1}{4}) + (-\\frac{1}{4}) = 0$$$$\\text{wiersz 4, kolumna 4:}\\quad 1\\cdot \\frac{1}{4} + (-1)\\cdot (-\\frac{1}{4}) + (-1)\\cdot (-\\frac{1}{4}) + 1\\cdot \\frac{1}{4} = \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} + \\frac{1}{4} = 1$$$$\\left[\\begin{array}{rrrr}1 & 1 & 1 & 1\\\\ 1 & 1 & -1 & -1\\\\ 1 & -1 & 1 & -1\\\\ 1 & -1 & -1 & 1\\end{array}\\right]\\cdot \\left[\\begin{array}{rrrr}\\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4}\\\\ \\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4}\\\\ \\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4}\\\\ \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4}\\end{array}\\right] = \\left[\\begin{array}{rrrr}1 & 0 & 0 & 0\\\\ 0 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 0\\\\ 0 & 0 & 0 & 1\\end{array}\\right] = I\\ \\checkmark$$"
}
],
"wynik":"A^{-1}=\\left[\\begin{array}{rrrr}\\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4}\\\\ \\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4}\\\\ \\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4} & -\\frac{1}{4}\\\\ \\frac{1}{4} & -\\frac{1}{4} & -\\frac{1}{4} & \\frac{1}{4}\\end{array}\\right]"
},
{
"id":"e",
"tresc":"$\\left[\\begin{array}{rrr}2 & 3 & 2\\\\ 1 & -1 & 0\\\\ -1 & 2 & 1\\end{array}\\right]$",
"kroki":[
{
"t":"Czy jest odwracalna? Liczymy wyznacznik",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}2 & 3 & 2 & 2 & 3\\\\ 1 & -1 & 0 & 1 & -1\\\\ -1 & 2 & 1 & -1 & 2\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$2\\cdot (-1)\\cdot 1 = -2$$$$3\\cdot 0\\cdot (-1) = 0$$$$2\\cdot 1\\cdot 2 = 4$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$2\\cdot (-1)\\cdot (-1) = 2$$$$2\\cdot 0\\cdot 2 = 0$$$$3\\cdot 1\\cdot 1 = 3$$<p>Suma dodawanych:</p>$$(-2) + 0 + 4 = 2$$<p>Suma odejmowanych:</p>$$2 + 0 + 3 = 5$$<p>Odejmujemy jedno od drugiego:</p>$$2 - 5 = -3$$<p>$\\det A=-3\\neq0$, więc <b>tak</b>.</p>"
},
{
"t":"Dopisujemy macierz jednostkową",
"h":"<p>Po lewej nasza macierz, po prawej macierz jednostkowa $I$ (jedynki na przekątnej, reszta zera). Działaniami na wierszach zrobimy $I$ <b>po lewej</b>. Wtedy po prawej samo pojawi się $A^{-1}$.</p>$$\\left[\\begin{array}{rrr|rrr}2 & 3 & 2 & 1 & 0 & 0\\\\ 1 & -1 & 0 & 0 & 1 & 0\\\\ -1 & 2 & 1 & 0 & 0 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{1}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p>Zamieniamy wiersze $W_{1}$ i $W_{2}$, żeby na przekątnej stała wygodna liczba:</p>$$\\left[\\begin{array}{rrr|rrr}1 & -1 & 0 & 0 & 1 & 0\\\\ 2 & 3 & 2 & 1 & 0 & 0\\\\ -1 & 2 & 1 & 0 & 0 & 1\\end{array}\\right]$$<p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 2\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$2$</td><td>$3$</td><td>$2$</td><td>$1$</td><td>$0$</td><td>$0$</td></tr><tr><th>$2\\cdot W_{1}$</th><td>$2\\cdot 1=2$</td><td>$2\\cdot (-1)=-2$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 0=0$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 0=0$</td></tr><tr class=\"res\"><th>$W_{2} - 2\\cdot W_{1}$</th><td>$2 - 2 = 0$</td><td>$3 - (-2) = 5$</td><td>$2 - 0 = 2$</td><td>$1 - 0 = 1$</td><td>$0 - 2 = -2$</td><td>$0 - 0 = 0$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} + W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$-1$</td><td>$2$</td><td>$1$</td><td>$0$</td><td>$0$</td><td>$1$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$-1$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$0$</td></tr><tr class=\"res\"><th>$W_{3} + W_{1}$</th><td>$-1 + 1 = 0$</td><td>$2 + (-1) = 1$</td><td>$1 + 0 = 1$</td><td>$0 + 0 = 0$</td><td>$0 + 1 = 1$</td><td>$1 + 0 = 1$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrr|rrr}1 & -1 & 0 & 0 & 1 & 0\\\\ 0 & 5 & 2 & 1 & -2 & 0\\\\ 0 & 1 & 1 & 0 & 1 & 1\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{2}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p>Zamieniamy wiersze $W_{2}$ i $W_{3}$, żeby na przekątnej stała wygodna liczba:</p>$$\\left[\\begin{array}{rrr|rrr}1 & -1 & 0 & 0 & 1 & 0\\\\ 0 & 1 & 1 & 0 & 1 & 1\\\\ 0 & 5 & 2 & 1 & -2 & 0\\end{array}\\right]$$<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} + W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$-1$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$0$</td></tr><tr><th>$W_{2}$</th><td>$0$</td><td>$1$</td><td>$1$</td><td>$0$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{1} + W_{2}$</th><td>$1 + 0 = 1$</td><td>$-1 + 1 = 0$</td><td>$0 + 1 = 1$</td><td>$0 + 0 = 0$</td><td>$1 + 1 = 2$</td><td>$0 + 1 = 1$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - 5\\cdot W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$0$</td><td>$5$</td><td>$2$</td><td>$1$</td><td>$-2$</td><td>$0$</td></tr><tr><th>$5\\cdot W_{2}$</th><td>$5\\cdot 0=0$</td><td>$5\\cdot 1=5$</td><td>$5\\cdot 1=5$</td><td>$5\\cdot 0=0$</td><td>$5\\cdot 1=5$</td><td>$5\\cdot 1=5$</td></tr><tr class=\"res\"><th>$W_{3} - 5\\cdot W_{2}$</th><td>$0 - 0 = 0$</td><td>$5 - 5 = 0$</td><td>$2 - 5 = -3$</td><td>$1 - 0 = 1$</td><td>$-2 - 5 = -7$</td><td>$0 - 5 = -5$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrr|rrr}1 & 0 & 1 & 0 & 2 & 1\\\\ 0 & 1 & 1 & 0 & 1 & 1\\\\ 0 & 0 & -3 & 1 & -7 & -5\\end{array}\\right]$$"
},
{
"t":"Robimy kolumnę $K_{3}$: jedynka na przekątnej, zera nad i pod nią",
"h":"<p>Na przekątnej ma być $1$, więc dzielimy cały wiersz $W_{3}$ przez $-3$:</p>$$(-3):(-3)=1,\\quad 1:(-3)=-\\frac{1}{3},\\quad (-7):(-3)=\\frac{7}{3},\\quad (-5):(-3)=\\frac{5}{3}$$$$\\left[\\begin{array}{rrr|rrr}1 & 0 & 1 & 0 & 2 & 1\\\\ 0 & 1 & 1 & 0 & 1 & 1\\\\ 0 & 0 & 1 & -\\frac{1}{3} & \\frac{7}{3} & \\frac{5}{3}\\end{array}\\right]$$<p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1$</td><td>$0$</td><td>$1$</td><td>$0$</td><td>$2$</td><td>$1$</td></tr><tr><th>$W_{3}$</th><td>$0$</td><td>$0$</td><td>$1$</td><td>$-\\frac{1}{3}$</td><td>$\\frac{7}{3}$</td><td>$\\frac{5}{3}$</td></tr><tr class=\"res\"><th>$W_{1} - W_{3}$</th><td>$1 - 0 = 1$</td><td>$0 - 0 = 0$</td><td>$1 - 1 = 0$</td><td>$0 - (-\\frac{1}{3}) = \\frac{1}{3}$</td><td>$2 - \\frac{7}{3} = -\\frac{1}{3}$</td><td>$1 - \\frac{5}{3} = -\\frac{2}{3}$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$0$</td><td>$1$</td><td>$1$</td><td>$0$</td><td>$1$</td><td>$1$</td></tr><tr><th>$W_{3}$</th><td>$0$</td><td>$0$</td><td>$1$</td><td>$-\\frac{1}{3}$</td><td>$\\frac{7}{3}$</td><td>$\\frac{5}{3}$</td></tr><tr class=\"res\"><th>$W_{2} - W_{3}$</th><td>$0 - 0 = 0$</td><td>$1 - 0 = 1$</td><td>$1 - 1 = 0$</td><td>$0 - (-\\frac{1}{3}) = \\frac{1}{3}$</td><td>$1 - \\frac{7}{3} = -\\frac{4}{3}$</td><td>$1 - \\frac{5}{3} = -\\frac{2}{3}$</td></tr></tbody></table></div><p>Tabelka po tym kroku:</p>$$\\left[\\begin{array}{rrr|rrr}1 & 0 & 0 & \\frac{1}{3} & -\\frac{1}{3} & -\\frac{2}{3}\\\\ 0 & 1 & 0 & \\frac{1}{3} & -\\frac{4}{3} & -\\frac{2}{3}\\\\ 0 & 0 & 1 & -\\frac{1}{3} & \\frac{7}{3} & \\frac{5}{3}\\end{array}\\right]$$"
},
{
"t":"Odczytujemy wynik",
"h":"<p>Po lewej stoi macierz jednostkowa, więc macierz <b>jest odwracalna</b>, a po prawej mamy odwrotną:</p>$$A^{-1} = \\left[\\begin{array}{rrr}\\frac{1}{3} & -\\frac{1}{3} & -\\frac{2}{3}\\\\ \\frac{1}{3} & -\\frac{4}{3} & -\\frac{2}{3}\\\\ -\\frac{1}{3} & \\frac{7}{3} & \\frac{5}{3}\\end{array}\\right]$$"
},
{
"t":"Sprawdzenie: $A\\cdot A^{-1}$ ma dać $I$",
"h":"<p>Liczba w wierszu $i$ i kolumnie $j$ wyniku powstaje tak: bierzesz $i$-ty <b>wiersz</b> pierwszej macierzy i $j$-tą <b>kolumnę</b> drugiej, mnożysz pary (pierwsza z pierwszą, druga z drugą…) i dodajesz.</p>$$\\text{wiersz 1, kolumna 1:}\\quad 2\\cdot \\frac{1}{3} + 3\\cdot \\frac{1}{3} + 2\\cdot (-\\frac{1}{3}) = \\frac{2}{3} + 1 + (-\\frac{2}{3}) = 1$$$$\\text{wiersz 1, kolumna 2:}\\quad 2\\cdot (-\\frac{1}{3}) + 3\\cdot (-\\frac{4}{3}) + 2\\cdot \\frac{7}{3} = (-\\frac{2}{3}) + (-4) + \\frac{14}{3} = 0$$$$\\text{wiersz 1, kolumna 3:}\\quad 2\\cdot (-\\frac{2}{3}) + 3\\cdot (-\\frac{2}{3}) + 2\\cdot \\frac{5}{3} = (-\\frac{4}{3}) + (-2) + \\frac{10}{3} = 0$$$$\\text{wiersz 2, kolumna 1:}\\quad 1\\cdot \\frac{1}{3} + (-1)\\cdot \\frac{1}{3} + 0\\cdot (-\\frac{1}{3}) = \\frac{1}{3} + (-\\frac{1}{3}) + 0 = 0$$$$\\text{wiersz 2, kolumna 2:}\\quad 1\\cdot (-\\frac{1}{3}) + (-1)\\cdot (-\\frac{4}{3}) + 0\\cdot \\frac{7}{3} = (-\\frac{1}{3}) + \\frac{4}{3} + 0 = 1$$$$\\text{wiersz 2, kolumna 3:}\\quad 1\\cdot (-\\frac{2}{3}) + (-1)\\cdot (-\\frac{2}{3}) + 0\\cdot \\frac{5}{3} = (-\\frac{2}{3}) + \\frac{2}{3} + 0 = 0$$$$\\text{wiersz 3, kolumna 1:}\\quad (-1)\\cdot \\frac{1}{3} + 2\\cdot \\frac{1}{3} + 1\\cdot (-\\frac{1}{3}) = (-\\frac{1}{3}) + \\frac{2}{3} + (-\\frac{1}{3}) = 0$$$$\\text{wiersz 3, kolumna 2:}\\quad (-1)\\cdot (-\\frac{1}{3}) + 2\\cdot (-\\frac{4}{3}) + 1\\cdot \\frac{7}{3} = \\frac{1}{3} + (-\\frac{8}{3}) + \\frac{7}{3} = 0$$$$\\text{wiersz 3, kolumna 3:}\\quad (-1)\\cdot (-\\frac{2}{3}) + 2\\cdot (-\\frac{2}{3}) + 1\\cdot \\frac{5}{3} = \\frac{2}{3} + (-\\frac{4}{3}) + \\frac{5}{3} = 1$$$$\\left[\\begin{array}{rrr}2 & 3 & 2\\\\ 1 & -1 & 0\\\\ -1 & 2 & 1\\end{array}\\right]\\cdot \\left[\\begin{array}{rrr}\\frac{1}{3} & -\\frac{1}{3} & -\\frac{2}{3}\\\\ \\frac{1}{3} & -\\frac{4}{3} & -\\frac{2}{3}\\\\ -\\frac{1}{3} & \\frac{7}{3} & \\frac{5}{3}\\end{array}\\right] = \\left[\\begin{array}{rrr}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1\\end{array}\\right] = I\\ \\checkmark$$"
}
],
"wynik":"A^{-1}=\\left[\\begin{array}{rrr}\\frac{1}{3} & -\\frac{1}{3} & -\\frac{2}{3}\\\\ \\frac{1}{3} & -\\frac{4}{3} & -\\frac{2}{3}\\\\ -\\frac{1}{3} & \\frac{7}{3} & \\frac{5}{3}\\end{array}\\right]"
}
]
},
{
"nr":4,
"tresc":"Obliczyć wyznaczniki następujących macierzy.",
"podpunkty":[
{
"id":"a",
"tresc":"$\\left[\\begin{array}{rrr}1 & 2 & 3\\\\ 5 & 1 & 4\\\\ 3 & 2 & 5\\end{array}\\right]$",
"kroki":[
{
"t":"Schemat Sarrusa",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}1 & 2 & 3 & 1 & 2\\\\ 5 & 1 & 4 & 5 & 1\\\\ 3 & 2 & 5 & 3 & 2\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$1\\cdot 1\\cdot 5 = 5$$$$2\\cdot 4\\cdot 3 = 24$$$$3\\cdot 5\\cdot 2 = 30$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$3\\cdot 1\\cdot 3 = 9$$$$1\\cdot 4\\cdot 2 = 8$$$$2\\cdot 5\\cdot 5 = 50$$<p>Suma dodawanych:</p>$$5 + 24 + 30 = 59$$<p>Suma odejmowanych:</p>$$9 + 8 + 50 = 67$$<p>Odejmujemy jedno od drugiego:</p>$$59 - 67 = -8$$"
}
],
"wynik":"\\det=-8"
},
{
"id":"b",
"tresc":"$\\left[\\begin{array}{rrr}-1 & 5 & 4\\\\ 3 & -2 & 0\\\\ -1 & 3 & 6\\end{array}\\right]$",
"kroki":[
{
"t":"Schemat Sarrusa",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}-1 & 5 & 4 & -1 & 5\\\\ 3 & -2 & 0 & 3 & -2\\\\ -1 & 3 & 6 & -1 & 3\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$(-1)\\cdot (-2)\\cdot 6 = 12$$$$5\\cdot 0\\cdot (-1) = 0$$$$4\\cdot 3\\cdot 3 = 36$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$4\\cdot (-2)\\cdot (-1) = 8$$$$(-1)\\cdot 0\\cdot 3 = 0$$$$5\\cdot 3\\cdot 6 = 90$$<p>Suma dodawanych:</p>$$12 + 0 + 36 = 48$$<p>Suma odejmowanych:</p>$$8 + 0 + 90 = 98$$<p>Odejmujemy jedno od drugiego:</p>$$48 - 98 = -50$$"
}
],
"wynik":"\\det=-50"
},
{
"id":"c",
"tresc":"$\\left[\\begin{array}{rrr}0 & 2 & 2\\\\ 2 & 0 & 2\\\\ 2 & 2 & 0\\end{array}\\right]$",
"kroki":[
{
"t":"Schemat Sarrusa",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}0 & 2 & 2 & 0 & 2\\\\ 2 & 0 & 2 & 2 & 0\\\\ 2 & 2 & 0 & 2 & 2\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$0\\cdot 0\\cdot 0 = 0$$$$2\\cdot 2\\cdot 2 = 8$$$$2\\cdot 2\\cdot 2 = 8$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$2\\cdot 0\\cdot 2 = 0$$$$0\\cdot 2\\cdot 2 = 0$$$$2\\cdot 2\\cdot 0 = 0$$<p>Suma dodawanych:</p>$$0 + 8 + 8 = 16$$<p>Suma odejmowanych:</p>$$0 + 0 + 0 = 0$$<p>Odejmujemy jedno od drugiego:</p>$$16 - 0 = 16$$"
}
],
"wynik":"\\det=16"
},
{
"id":"d",
"tresc":"$\\left[\\begin{array}{rrr}1 & 2 & 3\\\\ 4 & 5 & 6\\\\ 7 & 8 & 9\\end{array}\\right]$",
"kroki":[
{
"t":"Schemat Sarrusa",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}1 & 2 & 3 & 1 & 2\\\\ 4 & 5 & 6 & 4 & 5\\\\ 7 & 8 & 9 & 7 & 8\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$1\\cdot 5\\cdot 9 = 45$$$$2\\cdot 6\\cdot 7 = 84$$$$3\\cdot 4\\cdot 8 = 96$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$3\\cdot 5\\cdot 7 = 105$$$$1\\cdot 6\\cdot 8 = 48$$$$2\\cdot 4\\cdot 9 = 72$$<p>Suma dodawanych:</p>$$45 + 84 + 96 = 225$$<p>Suma odejmowanych:</p>$$105 + 48 + 72 = 225$$<p>Odejmujemy jedno od drugiego:</p>$$225 - 225 = 0$$"
}
],
"wynik":"\\det=0"
},
{
"id":"e",
"tresc":"$\\left[\\begin{array}{ccc}a&b&c\\\\b&c&a\\\\c&a&b\\end{array}\\right]$",
"kroki":[
{
"t":"Schemat Sarrusa na literkach",
"h":"<p>Dopisujemy dwie pierwsze kolumny:</p>$$\\begin{array}{ccc|cc}a&b&c&a&b\\\\b&c&a&b&c\\\\c&a&b&c&a\\end{array}$$<p>Ukosy w prawo w dół (dodajemy):</p>$$a\\cdot c\\cdot b=abc$$$$b\\cdot a\\cdot c=abc$$$$c\\cdot b\\cdot a=abc$$<p>Ukosy w lewo w dół (odejmujemy):</p>$$c\\cdot c\\cdot c=c^3$$$$a\\cdot a\\cdot a=a^3$$$$b\\cdot b\\cdot b=b^3$$"
},
{
"t":"Składamy",
"h":"$$abc+abc+abc-(a^3+b^3+c^3)=3abc-a^3-b^3-c^3$$"
}
],
"wynik":"\\det=3abc-a^3-b^3-c^3"
},
{
"id":"f",
"tresc":"$\\left[\\begin{array}{ccc}\\sin\\alpha&\\cos\\alpha&1\\\\ \\sin\\beta&\\cos\\beta&1\\\\ \\sin\\gamma&\\cos\\gamma&1\\end{array}\\right]$, gdzie $\\alpha,\\beta,\\gamma$ są miarami kątów trójkąta",
"kroki":[
{
"t":"Schemat Sarrusa",
"h":"<p>Ukosy w prawo w dół (dodajemy):</p>$$\\sin\\alpha\\cdot\\cos\\beta\\cdot1=\\sin\\alpha\\cos\\beta$$$$\\cos\\alpha\\cdot1\\cdot\\sin\\gamma=\\sin\\gamma\\cos\\alpha$$$$1\\cdot\\sin\\beta\\cdot\\cos\\gamma=\\sin\\beta\\cos\\gamma$$<p>Ukosy w lewo w dół (odejmujemy):</p>$$1\\cdot\\cos\\beta\\cdot\\sin\\gamma=\\sin\\gamma\\cos\\beta$$$$\\sin\\alpha\\cdot1\\cdot\\cos\\gamma=\\sin\\alpha\\cos\\gamma$$$$\\cos\\alpha\\cdot\\sin\\beta\\cdot1=\\sin\\beta\\cos\\alpha$$"
},
{
"t":"Grupujemy w pary",
"h":"$$(\\sin\\alpha\\cos\\beta-\\sin\\beta\\cos\\alpha)+(\\sin\\beta\\cos\\gamma-\\sin\\gamma\\cos\\beta)+(\\sin\\gamma\\cos\\alpha-\\sin\\alpha\\cos\\gamma)$$<p>Każdy nawias to wzór na sinus różnicy: $\\sin(x-y)=\\sin x\\cos y-\\sin y\\cos x$.</p>$$\\det=\\sin(\\alpha-\\beta)+\\sin(\\beta-\\gamma)+\\sin(\\gamma-\\alpha)$$"
},
{
"t":"Ładniejsza postać (iloczyn)",
"h":"<p>Te trzy różnice dodane do siebie dają $0$. Dla takich kątów zachodzi wzór:</p>$$\\sin u+\\sin v+\\sin w=-4\\sin\\frac u2\\sin\\frac v2\\sin\\frac w2\\qquad(u+v+w=0)$$<p>Stąd:</p>$$\\det=-4\\sin\\frac{\\alpha-\\beta}{2}\\sin\\frac{\\beta-\\gamma}{2}\\sin\\frac{\\gamma-\\alpha}{2}$$"
},
{
"t":"Po co wzmianka o trójkącie",
"h":"<p>W trójkącie każdy kąt jest między $0$ a $\\pi$, więc połowa różnicy dwóch kątów jest między $-\\frac\\pi2$ a $\\frac\\pi2$. Tam sinus jest zerem tylko dla zera. Wyznacznik jest więc równy $0$ dokładnie wtedy, gdy <b>dwa kąty są równe</b>, czyli gdy trójkąt jest równoramienny.</p>"
}
],
"wynik":"\\det=\\sin(\\alpha-\\beta)+\\sin(\\beta-\\gamma)+\\sin(\\gamma-\\alpha)=-4\\sin\\frac{\\alpha-\\beta}{2}\\sin\\frac{\\beta-\\gamma}{2}\\sin\\frac{\\gamma-\\alpha}{2}"
},
{
"id":"g",
"tresc":"$\\left[\\begin{array}{ccc}1&\\varepsilon&\\varepsilon^2\\\\ \\varepsilon^2&1&\\varepsilon\\\\ \\varepsilon&\\varepsilon^2&1\\end{array}\\right]$, gdzie $\\varepsilon=-\\frac12+i\\frac{\\sqrt3}{2}$",
"kroki":[
{
"t":"Najpierw potęgi $\\varepsilon$",
"h":"$$\\varepsilon^2=\\left(-\\frac12+\\frac{\\sqrt3}{2}i\\right)^2=\\frac14-2\\cdot\\frac12\\cdot\\frac{\\sqrt3}{2}i+\\frac34i^2=\\frac14-\\frac{\\sqrt3}{2}i-\\frac34=-\\frac12-\\frac{\\sqrt3}{2}i$$$$\\varepsilon^3=\\varepsilon^2\\cdot\\varepsilon=\\left(-\\frac12-\\frac{\\sqrt3}{2}i\\right)\\left(-\\frac12+\\frac{\\sqrt3}{2}i\\right)=\\frac14-\\frac34i^2=\\frac14+\\frac34=1$$<p>Zapamiętaj: $\\varepsilon^3=1$. Dlatego też $\\varepsilon^6=\\varepsilon^3\\cdot\\varepsilon^3=1$.</p>"
},
{
"t":"Schemat Sarrusa",
"h":"<p>Dodajemy:</p>$$1\\cdot1\\cdot1=1$$$$\\varepsilon\\cdot\\varepsilon\\cdot\\varepsilon=\\varepsilon^3=1$$$$\\varepsilon^2\\cdot\\varepsilon^2\\cdot\\varepsilon^2=\\varepsilon^6=1$$<p>Odejmujemy:</p>$$\\varepsilon^2\\cdot1\\cdot\\varepsilon=\\varepsilon^3=1$$$$1\\cdot\\varepsilon\\cdot\\varepsilon^2=\\varepsilon^3=1$$$$\\varepsilon\\cdot\\varepsilon^2\\cdot1=\\varepsilon^3=1$$$$(1+1+1)-(1+1+1)=3-3=0$$"
}
],
"wynik":"\\det=0"
},
{
"id":"h",
"tresc":"$\\left[\\begin{array}{ccc}1&1&1\\\\1&\\varepsilon&\\varepsilon^2\\\\1&\\varepsilon^2&\\varepsilon^3\\end{array}\\right]$, gdzie $\\varepsilon=\\cos\\frac{4\\pi}{3}+i\\sin\\frac{4\\pi}{3}$",
"kroki":[
{
"t":"Zapisujemy $\\varepsilon$ zwykłymi liczbami",
"h":"<p>$\\frac{4\\pi}{3}$ to $240^\\circ$, a $\\cos240^\\circ=-\\frac12$, $\\sin240^\\circ=-\\frac{\\sqrt3}{2}$.</p>$$\\varepsilon=-\\frac12-\\frac{\\sqrt3}{2}i$$"
},
{
"t":"Potęgi $\\varepsilon$",
"h":"<p>Przy potęgowaniu kąt się mnoży (wzór de Moivre’a):</p>$$\\varepsilon^2=\\cos\\frac{8\\pi}{3}+i\\sin\\frac{8\\pi}{3}=-\\frac12+\\frac{\\sqrt3}{2}i$$$$\\varepsilon^3=\\cos4\\pi+i\\sin4\\pi=1$$$$\\varepsilon^4=\\varepsilon^3\\cdot\\varepsilon=\\varepsilon$$"
},
{
"t":"Schemat Sarrusa",
"h":"<p>Dodajemy:</p>$$1\\cdot\\varepsilon\\cdot\\varepsilon^3=\\varepsilon^4=\\varepsilon$$$$1\\cdot\\varepsilon^2\\cdot1=\\varepsilon^2$$$$1\\cdot1\\cdot\\varepsilon^2=\\varepsilon^2$$<p>Odejmujemy:</p>$$1\\cdot\\varepsilon\\cdot1=\\varepsilon$$$$1\\cdot\\varepsilon^2\\cdot\\varepsilon^2=\\varepsilon^4=\\varepsilon$$$$1\\cdot1\\cdot\\varepsilon^3=1$$$$\\det=(\\varepsilon+\\varepsilon^2+\\varepsilon^2)-(\\varepsilon+\\varepsilon+1)=2\\varepsilon^2-\\varepsilon-1$$"
},
{
"t":"Wstawiamy liczby",
"h":"$$2\\varepsilon^2=-1+\\sqrt3\\,i$$$$-\\varepsilon=\\frac12+\\frac{\\sqrt3}{2}i$$$$\\det=-1+\\sqrt3\\,i+\\frac12+\\frac{\\sqrt3}{2}i-1=-\\frac32+\\frac{3\\sqrt3}{2}i$$"
}
],
"wynik":"\\det=-\\frac32+\\frac{3\\sqrt3}{2}i"
},
{
"id":"i",
"tresc":"$\\left[\\begin{array}{ccc}\\cos\\alpha\\cos\\beta&-r\\sin\\alpha\\cos\\beta&-r\\cos\\alpha\\sin\\beta\\\\ \\sin\\alpha\\cos\\beta&r\\cos\\alpha\\cos\\beta&-r\\sin\\alpha\\sin\\beta\\\\ \\sin\\beta&0&r\\cos\\beta\\end{array}\\right]$",
"kroki":[
{
"t":"Pomysł",
"h":"<p>W trzecim wierszu jest zero, więc rozwijamy (Laplace) względem <b>trzeciego wiersza</b>. Kawałek z zerem znika. Zostają dwa: z $\\sin\\beta$ (miejsce $3,1$) i z $r\\cos\\beta$ (miejsce $3,3$).</p>$$\\det=\\sin\\beta\\cdot(-1)^{3+1}\\cdot M_{31}+r\\cos\\beta\\cdot(-1)^{3+3}\\cdot M_{33}$$<p>Oba znaki to plus, bo $4$ i $6$ są parzyste.</p>"
},
{
"t":"Liczymy $M_{31}$ (skreślamy wiersz 3 i kolumnę 1)",
"h":"$$M_{31}=\\left|\\begin{array}{cc}-r\\sin\\alpha\\cos\\beta&-r\\cos\\alpha\\sin\\beta\\\\ r\\cos\\alpha\\cos\\beta&-r\\sin\\alpha\\sin\\beta\\end{array}\\right|$$<p>Na krzyż:</p>$$(-r\\sin\\alpha\\cos\\beta)(-r\\sin\\alpha\\sin\\beta)=r^2\\sin^2\\alpha\\sin\\beta\\cos\\beta$$$$(-r\\cos\\alpha\\sin\\beta)(r\\cos\\alpha\\cos\\beta)=-r^2\\cos^2\\alpha\\sin\\beta\\cos\\beta$$<p>Odejmujemy (minus i minus daje plus) i wyciągamy wspólny kawałek:</p>$$M_{31}=r^2\\sin\\beta\\cos\\beta(\\sin^2\\alpha+\\cos^2\\alpha)=r^2\\sin\\beta\\cos\\beta$$<p>Użyliśmy jedynki trygonometrycznej: $\\sin^2\\alpha+\\cos^2\\alpha=1$.</p>"
},
{
"t":"Liczymy $M_{33}$ (skreślamy wiersz 3 i kolumnę 3)",
"h":"$$M_{33}=\\left|\\begin{array}{cc}\\cos\\alpha\\cos\\beta&-r\\sin\\alpha\\cos\\beta\\\\ \\sin\\alpha\\cos\\beta&r\\cos\\alpha\\cos\\beta\\end{array}\\right|$$$$M_{33}=r\\cos^2\\alpha\\cos^2\\beta+r\\sin^2\\alpha\\cos^2\\beta=r\\cos^2\\beta(\\cos^2\\alpha+\\sin^2\\alpha)=r\\cos^2\\beta$$"
},
{
"t":"Składamy",
"h":"$$\\det=\\sin\\beta\\cdot r^2\\sin\\beta\\cos\\beta+r\\cos\\beta\\cdot r\\cos^2\\beta$$$$=r^2\\sin^2\\beta\\cos\\beta+r^2\\cos^3\\beta=r^2\\cos\\beta(\\sin^2\\beta+\\cos^2\\beta)=r^2\\cos\\beta$$"
}
],
"wynik":"\\det=r^2\\cos\\beta"
}
]
},
{
"nr":5,
"tresc":"Obliczyć następujące wyznaczniki (nad $\\mathbb{R}$).",
"podpunkty":[
{
"id":"a",
"tresc":"$\\left|\\begin{array}{rrrr}1 & 2 & 3 & 4\\\\ -3 & 2 & -5 & 13\\\\ 1 & -2 & 10 & 4\\\\ -2 & 9 & -8 & 25\\end{array}\\right|$",
"kroki":[
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{1}$ i kolumny $K_{1}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{1}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} + 3\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$-3$</td><td>$2$</td><td>$-5$</td><td>$13$</td></tr><tr><th>$3\\cdot W_{1}$</th><td>$3\\cdot 1=3$</td><td>$3\\cdot 2=6$</td><td>$3\\cdot 3=9$</td><td>$3\\cdot 4=12$</td></tr><tr class=\"res\"><th>$W_{2} + 3\\cdot W_{1}$</th><td>$-3 + 3 = 0$</td><td>$2 + 6 = 8$</td><td>$-5 + 9 = 4$</td><td>$13 + 12 = 25$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$1$</td><td>$-2$</td><td>$10$</td><td>$4$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr class=\"res\"><th>$W_{3} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$-2 - 2 = -4$</td><td>$10 - 3 = 7$</td><td>$4 - 4 = 0$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} + 2\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$-2$</td><td>$9$</td><td>$-8$</td><td>$25$</td></tr><tr><th>$2\\cdot W_{1}$</th><td>$2\\cdot 1=2$</td><td>$2\\cdot 2=4$</td><td>$2\\cdot 3=6$</td><td>$2\\cdot 4=8$</td></tr><tr class=\"res\"><th>$W_{4} + 2\\cdot W_{1}$</th><td>$-2 + 2 = 0$</td><td>$9 + 4 = 13$</td><td>$-8 + 6 = -2$</td><td>$25 + 8 = 33$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrr}1 & 2 & 3 & 4\\\\ 0 & 8 & 4 & 25\\\\ 0 & -4 & 7 & 0\\\\ 0 & 13 & -2 & 33\\end{array}\\right|$$<p>W kolumnie $K_{1}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{1}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{1+1}\\cdot \\left|\\begin{array}{rrr}8 & 4 & 25\\\\ -4 & 7 & 0\\\\ 13 & -2 & 33\\end{array}\\right| = \\left|\\begin{array}{rrr}8 & 4 & 25\\\\ -4 & 7 & 0\\\\ 13 & -2 & 33\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}8 & 4 & 25 & 8 & 4\\\\ -4 & 7 & 0 & -4 & 7\\\\ 13 & -2 & 33 & 13 & -2\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$8\\cdot 7\\cdot 33 = 1848$$$$4\\cdot 0\\cdot 13 = 0$$$$25\\cdot (-4)\\cdot (-2) = 200$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$25\\cdot 7\\cdot 13 = 2275$$$$8\\cdot 0\\cdot (-2) = 0$$$$4\\cdot (-4)\\cdot 33 = -528$$<p>Suma dodawanych:</p>$$1848 + 0 + 200 = 2048$$<p>Suma odejmowanych:</p>$$2275 + 0 + (-528) = 1747$$<p>Odejmujemy jedno od drugiego:</p>$$2048 - 1747 = 301$$"
}
],
"wynik":"301"
},
{
"id":"b",
"tresc":"$\\left|\\begin{array}{rrrr}1 & -1 & 1 & -2\\\\ 1 & 3 & -1 & 3\\\\ -1 & -1 & 4 & 3\\\\ -3 & 0 & -8 & -13\\end{array}\\right|$",
"kroki":[
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $-1$ z wiersza $W_{1}$ i kolumny $K_{2}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{2}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} + 3\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$1$</td><td>$3$</td><td>$-1$</td><td>$3$</td></tr><tr><th>$3\\cdot W_{1}$</th><td>$3\\cdot 1=3$</td><td>$3\\cdot (-1)=-3$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot (-2)=-6$</td></tr><tr class=\"res\"><th>$W_{2} + 3\\cdot W_{1}$</th><td>$1 + 3 = 4$</td><td>$3 + (-3) = 0$</td><td>$-1 + 3 = 2$</td><td>$3 + (-6) = -3$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$-1$</td><td>$-1$</td><td>$4$</td><td>$3$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$-1$</td><td>$1$</td><td>$-2$</td></tr><tr class=\"res\"><th>$W_{3} - W_{1}$</th><td>$-1 - 1 = -2$</td><td>$-1 - (-1) = 0$</td><td>$4 - 1 = 3$</td><td>$3 - (-2) = 5$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrr}1 & -1 & 1 & -2\\\\ 4 & 0 & 2 & -3\\\\ -2 & 0 & 3 & 5\\\\ -3 & 0 & -8 & -13\\end{array}\\right|$$<p>W kolumnie $K_{2}$ została tylko jedna liczba różna od zera: $-1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{2}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$(-1)\\cdot(-1)^{1+2}\\cdot \\left|\\begin{array}{rrr}4 & 2 & -3\\\\ -2 & 3 & 5\\\\ -3 & -8 & -13\\end{array}\\right| = \\left|\\begin{array}{rrr}4 & 2 & -3\\\\ -2 & 3 & 5\\\\ -3 & -8 & -13\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}4 & 2 & -3 & 4 & 2\\\\ -2 & 3 & 5 & -2 & 3\\\\ -3 & -8 & -13 & -3 & -8\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$4\\cdot 3\\cdot (-13) = -156$$$$2\\cdot 5\\cdot (-3) = -30$$$$(-3)\\cdot (-2)\\cdot (-8) = -48$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$(-3)\\cdot 3\\cdot (-3) = 27$$$$4\\cdot 5\\cdot (-8) = -160$$$$2\\cdot (-2)\\cdot (-13) = 52$$<p>Suma dodawanych:</p>$$(-156) + (-30) + (-48) = -234$$<p>Suma odejmowanych:</p>$$27 + (-160) + 52 = -81$$<p>Odejmujemy jedno od drugiego:</p>$$-234 - (-81) = -153$$"
}
],
"wynik":"-153"
},
{
"id":"c",
"tresc":"$\\left|\\begin{array}{rrrrr}7 & 6 & 9 & 4 & -4\\\\ 1 & 0 & -2 & 6 & 6\\\\ 1 & -1 & -2 & 4 & 5\\\\ 1 & -1 & -2 & 4 & 4\\\\ -7 & 0 & -9 & 2 & -2\\end{array}\\right|$",
"kroki":[
{
"t":"Wyciągamy wspólny czynnik przed wyznacznik",
"h":"<p>W kolumnie $K_{4}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$2\\cdot \\left|\\begin{array}{rrrrr}7 & 6 & 9 & 2 & -4\\\\ 1 & 0 & -2 & 3 & 6\\\\ 1 & -1 & -2 & 2 & 5\\\\ 1 & -1 & -2 & 2 & 4\\\\ -7 & 0 & -9 & 1 & -2\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $5\\times5$ do $4\\times4$",
"h":"<p>Wybieramy liczbę $-1$ z wiersza $W_{4}$ i kolumny $K_{2}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{2}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{1}$</b> $= W_{1} + 6\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$7$</td><td>$6$</td><td>$9$</td><td>$2$</td><td>$-4$</td></tr><tr><th>$6\\cdot W_{4}$</th><td>$6\\cdot 1=6$</td><td>$6\\cdot (-1)=-6$</td><td>$6\\cdot (-2)=-12$</td><td>$6\\cdot 2=12$</td><td>$6\\cdot 4=24$</td></tr><tr class=\"res\"><th>$W_{1} + 6\\cdot W_{4}$</th><td>$7 + 6 = 13$</td><td>$6 + (-6) = 0$</td><td>$9 + (-12) = -3$</td><td>$2 + 12 = 14$</td><td>$-4 + 24 = 20$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$1$</td><td>$-1$</td><td>$-2$</td><td>$2$</td><td>$5$</td></tr><tr><th>$W_{4}$</th><td>$1$</td><td>$-1$</td><td>$-2$</td><td>$2$</td><td>$4$</td></tr><tr class=\"res\"><th>$W_{3} - W_{4}$</th><td>$1 - 1 = 0$</td><td>$-1 - (-1) = 0$</td><td>$-2 - (-2) = 0$</td><td>$2 - 2 = 0$</td><td>$5 - 4 = 1$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$2\\cdot \\left|\\begin{array}{rrrrr}13 & 0 & -3 & 14 & 20\\\\ 1 & 0 & -2 & 3 & 6\\\\ 0 & 0 & 0 & 0 & 1\\\\ 1 & -1 & -2 & 2 & 4\\\\ -7 & 0 & -9 & 1 & -2\\end{array}\\right|$$<p>W kolumnie $K_{2}$ została tylko jedna liczba różna od zera: $-1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{4}$) i jej kolumnę ($K_{2}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$2\\cdot (-1)\\cdot(-1)^{4+2}\\cdot \\left|\\begin{array}{rrrr}13 & -3 & 14 & 20\\\\ 1 & -2 & 3 & 6\\\\ 0 & 0 & 0 & 1\\\\ -7 & -9 & 1 & -2\\end{array}\\right| = (-2)\\cdot \\left|\\begin{array}{rrrr}13 & -3 & 14 & 20\\\\ 1 & -2 & 3 & 6\\\\ 0 & 0 & 0 & 1\\\\ -7 & -9 & 1 & -2\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>W wierszu $W_{3}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{3}$) i jej kolumnę ($K_{4}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$(-2)\\cdot 1\\cdot(-1)^{3+4}\\cdot \\left|\\begin{array}{rrr}13 & -3 & 14\\\\ 1 & -2 & 3\\\\ -7 & -9 & 1\\end{array}\\right| = 2\\cdot \\left|\\begin{array}{rrr}13 & -3 & 14\\\\ 1 & -2 & 3\\\\ -7 & -9 & 1\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}13 & -3 & 14 & 13 & -3\\\\ 1 & -2 & 3 & 1 & -2\\\\ -7 & -9 & 1 & -7 & -9\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$13\\cdot (-2)\\cdot 1 = -26$$$$(-3)\\cdot 3\\cdot (-7) = 63$$$$14\\cdot 1\\cdot (-9) = -126$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$14\\cdot (-2)\\cdot (-7) = 196$$$$13\\cdot 3\\cdot (-9) = -351$$$$(-3)\\cdot 1\\cdot 1 = -3$$<p>Suma dodawanych:</p>$$(-26) + 63 + (-126) = -89$$<p>Suma odejmowanych:</p>$$196 + (-351) + (-3) = -158$$<p>Odejmujemy jedno od drugiego:</p>$$-89 - (-158) = 69$$"
},
{
"t":"Mnożymy przez to, co stało przed wyznacznikiem",
"h":"$$2\\cdot 69 = 138$$"
}
],
"wynik":"138"
},
{
"id":"d",
"tresc":"$\\left|\\begin{array}{rrrrr}1 & 1 & 0 & 0 & 0\\\\ 0 & 1 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 1 & 0\\\\ 0 & 0 & 0 & 1 & 1\\\\ 1 & 0 & 0 & 0 & 1\\end{array}\\right|$",
"kroki":[
{
"t":"Pomysł",
"h":"<p>W pierwszej kolumnie są tylko dwie jedynki: na górze i na samym dole. Robimy rozwinięcie Laplace’a względem <b>pierwszej kolumny</b>. Zera dają zero, więc zostają dwa kawałki:</p>$$1\\cdot(-1)^{1+1}\\cdot\\left|\\begin{array}{rrrr}1 & 1 & 0 & 0\\\\ 0 & 1 & 1 & 0\\\\ 0 & 0 & 1 & 1\\\\ 0 & 0 & 0 & 1\\end{array}\\right|+1\\cdot(-1)^{5+1}\\cdot\\left|\\begin{array}{rrrr}1 & 0 & 0 & 0\\\\ 1 & 1 & 0 & 0\\\\ 0 & 1 & 1 & 0\\\\ 0 & 0 & 1 & 1\\end{array}\\right|$$"
},
{
"t":"Oba małe wyznaczniki są trójkątne",
"h":"<p>W pierwszym pod przekątną są same zera, w drugim same zera są nad przekątną. Taki wyznacznik to iloczyn liczb z przekątnej, a na przekątnych stoją same jedynki:</p>$$1\\cdot 1\\cdot 1\\cdot 1=1$$"
},
{
"t":"Znaki",
"h":"$$(-1)^{1+1}=(-1)^2=1$$$$(-1)^{5+1}=(-1)^{6}=1$$"
},
{
"t":"Składamy",
"h":"$$1\\cdot1\\cdot1+1\\cdot(1)\\cdot1=1+1=2$$"
}
],
"wynik":"2"
},
{
"id":"e",
"tresc":"$\\left|\\begin{array}{rrrrrr}1 & 1 & 0 & 0 & 0 & 0\\\\ 0 & 1 & 1 & 0 & 0 & 0\\\\ 0 & 0 & 1 & 1 & 0 & 0\\\\ 0 & 0 & 0 & 1 & 1 & 0\\\\ 0 & 0 & 0 & 0 & 1 & 1\\\\ 1 & 0 & 0 & 0 & 0 & 1\\end{array}\\right|$",
"kroki":[
{
"t":"Pomysł",
"h":"<p>W pierwszej kolumnie są tylko dwie jedynki: na górze i na samym dole. Robimy rozwinięcie Laplace’a względem <b>pierwszej kolumny</b>. Zera dają zero, więc zostają dwa kawałki:</p>$$1\\cdot(-1)^{1+1}\\cdot\\left|\\begin{array}{rrrrr}1 & 1 & 0 & 0 & 0\\\\ 0 & 1 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 1 & 0\\\\ 0 & 0 & 0 & 1 & 1\\\\ 0 & 0 & 0 & 0 & 1\\end{array}\\right|+1\\cdot(-1)^{6+1}\\cdot\\left|\\begin{array}{rrrrr}1 & 0 & 0 & 0 & 0\\\\ 1 & 1 & 0 & 0 & 0\\\\ 0 & 1 & 1 & 0 & 0\\\\ 0 & 0 & 1 & 1 & 0\\\\ 0 & 0 & 0 & 1 & 1\\end{array}\\right|$$"
},
{
"t":"Oba małe wyznaczniki są trójkątne",
"h":"<p>W pierwszym pod przekątną są same zera, w drugim same zera są nad przekątną. Taki wyznacznik to iloczyn liczb z przekątnej, a na przekątnych stoją same jedynki:</p>$$1\\cdot 1\\cdot 1\\cdot 1\\cdot 1=1$$"
},
{
"t":"Znaki",
"h":"$$(-1)^{1+1}=(-1)^2=1$$$$(-1)^{6+1}=(-1)^{7}=-1$$"
},
{
"t":"Składamy",
"h":"$$1\\cdot1\\cdot1+1\\cdot(-1)\\cdot1=1-1=0$$"
}
],
"wynik":"0"
},
{
"id":"f",
"tresc":"$\\left|\\begin{array}{rrrrrr}4 & 4 & -1 & 0 & -1 & 8\\\\ 2 & 3 & 7 & 5 & 2 & 3\\\\ 3 & 2 & 5 & 7 & 3 & 2\\\\ 1 & 2 & 2 & 1 & 1 & 2\\\\ 1 & 7 & 6 & 6 & 5 & 7\\\\ 2 & 1 & 1 & 2 & 2 & 1\\end{array}\\right|$",
"kroki":[
{
"t":"Zmniejszamy wyznacznik z $6\\times6$ do $5\\times5$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{4}$ i kolumny $K_{4}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{4}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 5\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$2$</td><td>$3$</td><td>$7$</td><td>$5$</td><td>$2$</td><td>$3$</td></tr><tr><th>$5\\cdot W_{4}$</th><td>$5\\cdot 1=5$</td><td>$5\\cdot 2=10$</td><td>$5\\cdot 2=10$</td><td>$5\\cdot 1=5$</td><td>$5\\cdot 1=5$</td><td>$5\\cdot 2=10$</td></tr><tr class=\"res\"><th>$W_{2} - 5\\cdot W_{4}$</th><td>$2 - 5 = -3$</td><td>$3 - 10 = -7$</td><td>$7 - 10 = -3$</td><td>$5 - 5 = 0$</td><td>$2 - 5 = -3$</td><td>$3 - 10 = -7$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - 7\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$3$</td><td>$2$</td><td>$5$</td><td>$7$</td><td>$3$</td><td>$2$</td></tr><tr><th>$7\\cdot W_{4}$</th><td>$7\\cdot 1=7$</td><td>$7\\cdot 2=14$</td><td>$7\\cdot 2=14$</td><td>$7\\cdot 1=7$</td><td>$7\\cdot 1=7$</td><td>$7\\cdot 2=14$</td></tr><tr class=\"res\"><th>$W_{3} - 7\\cdot W_{4}$</th><td>$3 - 7 = -4$</td><td>$2 - 14 = -12$</td><td>$5 - 14 = -9$</td><td>$7 - 7 = 0$</td><td>$3 - 7 = -4$</td><td>$2 - 14 = -12$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{5}$</b> $= W_{5} - 6\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{5}$</th><td>$1$</td><td>$7$</td><td>$6$</td><td>$6$</td><td>$5$</td><td>$7$</td></tr><tr><th>$6\\cdot W_{4}$</th><td>$6\\cdot 1=6$</td><td>$6\\cdot 2=12$</td><td>$6\\cdot 2=12$</td><td>$6\\cdot 1=6$</td><td>$6\\cdot 1=6$</td><td>$6\\cdot 2=12$</td></tr><tr class=\"res\"><th>$W_{5} - 6\\cdot W_{4}$</th><td>$1 - 6 = -5$</td><td>$7 - 12 = -5$</td><td>$6 - 12 = -6$</td><td>$6 - 6 = 0$</td><td>$5 - 6 = -1$</td><td>$7 - 12 = -5$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{6}$</b> $= W_{6} - 2\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{6}$</th><td>$2$</td><td>$1$</td><td>$1$</td><td>$2$</td><td>$2$</td><td>$1$</td></tr><tr><th>$2\\cdot W_{4}$</th><td>$2\\cdot 1=2$</td><td>$2\\cdot 2=4$</td><td>$2\\cdot 2=4$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 2=4$</td></tr><tr class=\"res\"><th>$W_{6} - 2\\cdot W_{4}$</th><td>$2 - 2 = 0$</td><td>$1 - 4 = -3$</td><td>$1 - 4 = -3$</td><td>$2 - 2 = 0$</td><td>$2 - 2 = 0$</td><td>$1 - 4 = -3$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrrrr}4 & 4 & -1 & 0 & -1 & 8\\\\ -3 & -7 & -3 & 0 & -3 & -7\\\\ -4 & -12 & -9 & 0 & -4 & -12\\\\ 1 & 2 & 2 & 1 & 1 & 2\\\\ -5 & -5 & -6 & 0 & -1 & -5\\\\ 0 & -3 & -3 & 0 & 0 & -3\\end{array}\\right|$$<p>W kolumnie $K_{4}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{4}$) i jej kolumnę ($K_{4}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{4+4}\\cdot \\left|\\begin{array}{rrrrr}4 & 4 & -1 & -1 & 8\\\\ -3 & -7 & -3 & -3 & -7\\\\ -4 & -12 & -9 & -4 & -12\\\\ -5 & -5 & -6 & -1 & -5\\\\ 0 & -3 & -3 & 0 & -3\\end{array}\\right| = \\left|\\begin{array}{rrrrr}4 & 4 & -1 & -1 & 8\\\\ -3 & -7 & -3 & -3 & -7\\\\ -4 & -12 & -9 & -4 & -12\\\\ -5 & -5 & -6 & -1 & -5\\\\ 0 & -3 & -3 & 0 & -3\\end{array}\\right|$$"
},
{
"t":"Wyciągamy wspólny czynnik przed wyznacznik",
"h":"<p>W wierszu $W_{5}$ wszystkie liczby dzielą się przez $3$. Wyciągamy $3$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$3\\cdot \\left|\\begin{array}{rrrrr}4 & 4 & -1 & -1 & 8\\\\ -3 & -7 & -3 & -3 & -7\\\\ -4 & -12 & -9 & -4 & -12\\\\ -5 & -5 & -6 & -1 & -5\\\\ 0 & -1 & -1 & 0 & -1\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $5\\times5$ do $4\\times4$",
"h":"<p>Wybieramy liczbę $-1$ z wiersza $W_{5}$ i kolumny $K_{2}$. Z jej pomocą robimy zera w całej reszcie wiersza $W_{5}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowa kolumna $K_{3}$</b> $= K_{3} - K_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$W_{1}$</th><th>$W_{2}$</th><th>$W_{3}$</th><th>$W_{4}$</th><th>$W_{5}$</th></tr></thead><tbody><tr><th>$K_{3}$</th><td>$-1$</td><td>$-3$</td><td>$-9$</td><td>$-6$</td><td>$-1$</td></tr><tr><th>$K_{2}$</th><td>$4$</td><td>$-7$</td><td>$-12$</td><td>$-5$</td><td>$-1$</td></tr><tr class=\"res\"><th>$K_{3} - K_{2}$</th><td>$-1 - 4 = -5$</td><td>$-3 - (-7) = 4$</td><td>$-9 - (-12) = 3$</td><td>$-6 - (-5) = -1$</td><td>$-1 - (-1) = 0$</td></tr></tbody></table></div><p><b>Nowa kolumna $K_{5}$</b> $= K_{5} - K_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$W_{1}$</th><th>$W_{2}$</th><th>$W_{3}$</th><th>$W_{4}$</th><th>$W_{5}$</th></tr></thead><tbody><tr><th>$K_{5}$</th><td>$8$</td><td>$-7$</td><td>$-12$</td><td>$-5$</td><td>$-1$</td></tr><tr><th>$K_{2}$</th><td>$4$</td><td>$-7$</td><td>$-12$</td><td>$-5$</td><td>$-1$</td></tr><tr class=\"res\"><th>$K_{5} - K_{2}$</th><td>$8 - 4 = 4$</td><td>$-7 - (-7) = 0$</td><td>$-12 - (-12) = 0$</td><td>$-5 - (-5) = 0$</td><td>$-1 - (-1) = 0$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$3\\cdot \\left|\\begin{array}{rrrrr}4 & 4 & -5 & -1 & 4\\\\ -3 & -7 & 4 & -3 & 0\\\\ -4 & -12 & 3 & -4 & 0\\\\ -5 & -5 & -1 & -1 & 0\\\\ 0 & -1 & 0 & 0 & 0\\end{array}\\right|$$<p>W wierszu $W_{5}$ została tylko jedna liczba różna od zera: $-1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{5}$) i jej kolumnę ($K_{2}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$3\\cdot (-1)\\cdot(-1)^{5+2}\\cdot \\left|\\begin{array}{rrrr}4 & -5 & -1 & 4\\\\ -3 & 4 & -3 & 0\\\\ -4 & 3 & -4 & 0\\\\ -5 & -1 & -1 & 0\\end{array}\\right| = 3\\cdot \\left|\\begin{array}{rrrr}4 & -5 & -1 & 4\\\\ -3 & 4 & -3 & 0\\\\ -4 & 3 & -4 & 0\\\\ -5 & -1 & -1 & 0\\end{array}\\right|$$"
},
{
"t":"Wyciągamy wspólny czynnik przed wyznacznik",
"h":"<p>W kolumnie $K_{4}$ wszystkie liczby dzielą się przez $4$. Wyciągamy $4$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$3\\cdot 4\\cdot \\left|\\begin{array}{rrrr}4 & -5 & -1 & 1\\\\ -3 & 4 & -3 & 0\\\\ -4 & 3 & -4 & 0\\\\ -5 & -1 & -1 & 0\\end{array}\\right| = 12\\cdot \\left|\\begin{array}{rrrr}4 & -5 & -1 & 1\\\\ -3 & 4 & -3 & 0\\\\ -4 & 3 & -4 & 0\\\\ -5 & -1 & -1 & 0\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>W kolumnie $K_{4}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{4}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$12\\cdot 1\\cdot(-1)^{1+4}\\cdot \\left|\\begin{array}{rrr}-3 & 4 & -3\\\\ -4 & 3 & -4\\\\ -5 & -1 & -1\\end{array}\\right| = (-12)\\cdot \\left|\\begin{array}{rrr}-3 & 4 & -3\\\\ -4 & 3 & -4\\\\ -5 & -1 & -1\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}-3 & 4 & -3 & -3 & 4\\\\ -4 & 3 & -4 & -4 & 3\\\\ -5 & -1 & -1 & -5 & -1\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$(-3)\\cdot 3\\cdot (-1) = 9$$$$4\\cdot (-4)\\cdot (-5) = 80$$$$(-3)\\cdot (-4)\\cdot (-1) = -12$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$(-3)\\cdot 3\\cdot (-5) = 45$$$$(-3)\\cdot (-4)\\cdot (-1) = -12$$$$4\\cdot (-4)\\cdot (-1) = 16$$<p>Suma dodawanych:</p>$$9 + 80 + (-12) = 77$$<p>Suma odejmowanych:</p>$$45 + (-12) + 16 = 49$$<p>Odejmujemy jedno od drugiego:</p>$$77 - 49 = 28$$"
},
{
"t":"Mnożymy przez to, co stało przed wyznacznikiem",
"h":"$$(-12)\\cdot 28 = -336$$"
}
],
"wynik":"-336"
},
{
"id":"g",
"tresc":"$\\left|\\begin{array}{rrrr}1001 & 1002 & 1003 & 1004\\\\ 1002 & 1003 & 1001 & 1002\\\\ 1001 & 1001 & 1001 & 999\\\\ 1001 & 1000 & 998 & 999\\end{array}\\right|$",
"kroki":[
{
"t":"Zmniejszamy liczby",
"h":"<p>Nie ma tu żadnej $1$ ani $-1$, na której wygodnie robi się zera, więc najpierw zmniejszamy liczby. Dodanie albo odjęcie wielokrotności innego wiersza <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$1001$</td><td>$1002$</td><td>$1003$</td><td>$1004$</td></tr><tr><th>$W_{2}$</th><td>$1002$</td><td>$1003$</td><td>$1001$</td><td>$1002$</td></tr><tr class=\"res\"><th>$W_{1} - W_{2}$</th><td>$1001 - 1002 = -1$</td><td>$1002 - 1003 = -1$</td><td>$1003 - 1001 = 2$</td><td>$1004 - 1002 = 2$</td></tr></tbody></table></div>$$\\left|\\begin{array}{rrrr}-1 & -1 & 2 & 2\\\\ 1002 & 1003 & 1001 & 1002\\\\ 1001 & 1001 & 1001 & 999\\\\ 1001 & 1000 & 998 & 999\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $-1$ z wiersza $W_{1}$ i kolumny $K_{1}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{1}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} + 1002\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$1002$</td><td>$1003$</td><td>$1001$</td><td>$1002$</td></tr><tr><th>$1002\\cdot W_{1}$</th><td>$1002\\cdot (-1)=-1002$</td><td>$1002\\cdot (-1)=-1002$</td><td>$1002\\cdot 2=2004$</td><td>$1002\\cdot 2=2004$</td></tr><tr class=\"res\"><th>$W_{2} + 1002\\cdot W_{1}$</th><td>$1002 + (-1002) = 0$</td><td>$1003 + (-1002) = 1$</td><td>$1001 + 2004 = 3005$</td><td>$1002 + 2004 = 3006$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} + 1001\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$1001$</td><td>$1001$</td><td>$1001$</td><td>$999$</td></tr><tr><th>$1001\\cdot W_{1}$</th><td>$1001\\cdot (-1)=-1001$</td><td>$1001\\cdot (-1)=-1001$</td><td>$1001\\cdot 2=2002$</td><td>$1001\\cdot 2=2002$</td></tr><tr class=\"res\"><th>$W_{3} + 1001\\cdot W_{1}$</th><td>$1001 + (-1001) = 0$</td><td>$1001 + (-1001) = 0$</td><td>$1001 + 2002 = 3003$</td><td>$999 + 2002 = 3001$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} + 1001\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$1001$</td><td>$1000$</td><td>$998$</td><td>$999$</td></tr><tr><th>$1001\\cdot W_{1}$</th><td>$1001\\cdot (-1)=-1001$</td><td>$1001\\cdot (-1)=-1001$</td><td>$1001\\cdot 2=2002$</td><td>$1001\\cdot 2=2002$</td></tr><tr class=\"res\"><th>$W_{4} + 1001\\cdot W_{1}$</th><td>$1001 + (-1001) = 0$</td><td>$1000 + (-1001) = -1$</td><td>$998 + 2002 = 3000$</td><td>$999 + 2002 = 3001$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrr}-1 & -1 & 2 & 2\\\\ 0 & 1 & 3005 & 3006\\\\ 0 & 0 & 3003 & 3001\\\\ 0 & -1 & 3000 & 3001\\end{array}\\right|$$<p>W kolumnie $K_{1}$ została tylko jedna liczba różna od zera: $-1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{1}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$(-1)\\cdot(-1)^{1+1}\\cdot \\left|\\begin{array}{rrr}1 & 3005 & 3006\\\\ 0 & 3003 & 3001\\\\ -1 & 3000 & 3001\\end{array}\\right| = -\\left|\\begin{array}{rrr}1 & 3005 & 3006\\\\ 0 & 3003 & 3001\\\\ -1 & 3000 & 3001\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}1 & 3005 & 3006 & 1 & 3005\\\\ 0 & 3003 & 3001 & 0 & 3003\\\\ -1 & 3000 & 3001 & -1 & 3000\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$1\\cdot 3003\\cdot 3001 = 9012003$$$$3005\\cdot 3001\\cdot (-1) = -9018005$$$$3006\\cdot 0\\cdot 3000 = 0$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$3006\\cdot 3003\\cdot (-1) = -9027018$$$$1\\cdot 3001\\cdot 3000 = 9003000$$$$3005\\cdot 0\\cdot 3001 = 0$$<p>Suma dodawanych:</p>$$9012003 + (-9018005) + 0 = -6002$$<p>Suma odejmowanych:</p>$$(-9027018) + 9003000 + 0 = -24018$$<p>Odejmujemy jedno od drugiego:</p>$$-6002 - (-24018) = 18016$$"
},
{
"t":"Mnożymy przez to, co stało przed wyznacznikiem",
"h":"$$(-1)\\cdot 18016 = -18016$$"
}
],
"wynik":"-18016"
},
{
"id":"h",
"tresc":"$\\left|\\begin{array}{rrrr}30 & 20 & 15 & 12\\\\ 20 & 15 & 12 & 15\\\\ 15 & 12 & 15 & 20\\\\ 12 & 15 & 20 & 30\\end{array}\\right|$",
"kroki":[
{
"t":"Zmniejszamy liczby",
"h":"<p>Nie ma tu żadnej $1$ ani $-1$, na której wygodnie robi się zera, więc najpierw zmniejszamy liczby. Dodanie albo odjęcie wielokrotności innego wiersza <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{1}$</b> $= W_{1} - W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$30$</td><td>$20$</td><td>$15$</td><td>$12$</td></tr><tr><th>$W_{2}$</th><td>$20$</td><td>$15$</td><td>$12$</td><td>$15$</td></tr><tr class=\"res\"><th>$W_{1} - W_{2}$</th><td>$30 - 20 = 10$</td><td>$20 - 15 = 5$</td><td>$15 - 12 = 3$</td><td>$12 - 15 = -3$</td></tr></tbody></table></div>$$\\left|\\begin{array}{rrrr}10 & 5 & 3 & -3\\\\ 20 & 15 & 12 & 15\\\\ 15 & 12 & 15 & 20\\\\ 12 & 15 & 20 & 30\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy liczby",
"h":"<p>Nie ma tu żadnej $1$ ani $-1$, na której wygodnie robi się zera, więc najpierw zmniejszamy liczby. Dodanie albo odjęcie wielokrotności innego kolumny <b>nie zmienia</b> wyznacznika.</p><p><b>Nowa kolumna $K_{2}$</b> $= K_{2} - 2\\cdot K_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$W_{1}$</th><th>$W_{2}$</th><th>$W_{3}$</th><th>$W_{4}$</th></tr></thead><tbody><tr><th>$K_{2}$</th><td>$5$</td><td>$15$</td><td>$12$</td><td>$15$</td></tr><tr><th>$2\\cdot K_{3}$</th><td>$2\\cdot 3=6$</td><td>$2\\cdot 12=24$</td><td>$2\\cdot 15=30$</td><td>$2\\cdot 20=40$</td></tr><tr class=\"res\"><th>$K_{2} - 2\\cdot K_{3}$</th><td>$5 - 6 = -1$</td><td>$15 - 24 = -9$</td><td>$12 - 30 = -18$</td><td>$15 - 40 = -25$</td></tr></tbody></table></div>$$\\left|\\begin{array}{rrrr}10 & -1 & 3 & -3\\\\ 20 & -9 & 12 & 15\\\\ 15 & -18 & 15 & 20\\\\ 12 & -25 & 20 & 30\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $-1$ z wiersza $W_{1}$ i kolumny $K_{2}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{2}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 9\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$20$</td><td>$-9$</td><td>$12$</td><td>$15$</td></tr><tr><th>$9\\cdot W_{1}$</th><td>$9\\cdot 10=90$</td><td>$9\\cdot (-1)=-9$</td><td>$9\\cdot 3=27$</td><td>$9\\cdot (-3)=-27$</td></tr><tr class=\"res\"><th>$W_{2} - 9\\cdot W_{1}$</th><td>$20 - 90 = -70$</td><td>$-9 - (-9) = 0$</td><td>$12 - 27 = -15$</td><td>$15 - (-27) = 42$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - 18\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$15$</td><td>$-18$</td><td>$15$</td><td>$20$</td></tr><tr><th>$18\\cdot W_{1}$</th><td>$18\\cdot 10=180$</td><td>$18\\cdot (-1)=-18$</td><td>$18\\cdot 3=54$</td><td>$18\\cdot (-3)=-54$</td></tr><tr class=\"res\"><th>$W_{3} - 18\\cdot W_{1}$</th><td>$15 - 180 = -165$</td><td>$-18 - (-18) = 0$</td><td>$15 - 54 = -39$</td><td>$20 - (-54) = 74$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} - 25\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$12$</td><td>$-25$</td><td>$20$</td><td>$30$</td></tr><tr><th>$25\\cdot W_{1}$</th><td>$25\\cdot 10=250$</td><td>$25\\cdot (-1)=-25$</td><td>$25\\cdot 3=75$</td><td>$25\\cdot (-3)=-75$</td></tr><tr class=\"res\"><th>$W_{4} - 25\\cdot W_{1}$</th><td>$12 - 250 = -238$</td><td>$-25 - (-25) = 0$</td><td>$20 - 75 = -55$</td><td>$30 - (-75) = 105$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrr}10 & -1 & 3 & -3\\\\ -70 & 0 & -15 & 42\\\\ -165 & 0 & -39 & 74\\\\ -238 & 0 & -55 & 105\\end{array}\\right|$$<p>W kolumnie $K_{2}$ została tylko jedna liczba różna od zera: $-1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{2}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$(-1)\\cdot(-1)^{1+2}\\cdot \\left|\\begin{array}{rrr}-70 & -15 & 42\\\\ -165 & -39 & 74\\\\ -238 & -55 & 105\\end{array}\\right| = \\left|\\begin{array}{rrr}-70 & -15 & 42\\\\ -165 & -39 & 74\\\\ -238 & -55 & 105\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}-70 & -15 & 42 & -70 & -15\\\\ -165 & -39 & 74 & -165 & -39\\\\ -238 & -55 & 105 & -238 & -55\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$(-70)\\cdot (-39)\\cdot 105 = 286650$$$$(-15)\\cdot 74\\cdot (-238) = 264180$$$$42\\cdot (-165)\\cdot (-55) = 381150$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$42\\cdot (-39)\\cdot (-238) = 389844$$$$(-70)\\cdot 74\\cdot (-55) = 284900$$$$(-15)\\cdot (-165)\\cdot 105 = 259875$$<p>Suma dodawanych:</p>$$286650 + 264180 + 381150 = 931980$$<p>Suma odejmowanych:</p>$$389844 + 284900 + 259875 = 934619$$<p>Odejmujemy jedno od drugiego:</p>$$931980 - 934619 = -2639$$"
}
],
"wynik":"-2639"
},
{
"id":"i",
"tresc":"$\\left|\\begin{array}{rrrrrr}5 & -4 & 4 & 0 & 0 & 0\\\\ 9 & -7 & 6 & 0 & 0 & 0\\\\ 3 & -2 & 1 & 0 & 0 & 0\\\\ 1 & -1 & 2 & 0 & 0 & 1\\\\ 0 & 1 & -3 & 0 & 1 & 0\\\\ -2 & 1 & 0 & 1 & 0 & 0\\end{array}\\right|$",
"kroki":[
{
"t":"Zmniejszamy wyznacznik z $6\\times6$ do $5\\times5$",
"h":"<p>W kolumnie $K_{6}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{4}$) i jej kolumnę ($K_{6}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{4+6}\\cdot \\left|\\begin{array}{rrrrr}5 & -4 & 4 & 0 & 0\\\\ 9 & -7 & 6 & 0 & 0\\\\ 3 & -2 & 1 & 0 & 0\\\\ 0 & 1 & -3 & 0 & 1\\\\ -2 & 1 & 0 & 1 & 0\\end{array}\\right| = \\left|\\begin{array}{rrrrr}5 & -4 & 4 & 0 & 0\\\\ 9 & -7 & 6 & 0 & 0\\\\ 3 & -2 & 1 & 0 & 0\\\\ 0 & 1 & -3 & 0 & 1\\\\ -2 & 1 & 0 & 1 & 0\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $5\\times5$ do $4\\times4$",
"h":"<p>W kolumnie $K_{5}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{4}$) i jej kolumnę ($K_{5}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{4+5}\\cdot \\left|\\begin{array}{rrrr}5 & -4 & 4 & 0\\\\ 9 & -7 & 6 & 0\\\\ 3 & -2 & 1 & 0\\\\ -2 & 1 & 0 & 1\\end{array}\\right| = -\\left|\\begin{array}{rrrr}5 & -4 & 4 & 0\\\\ 9 & -7 & 6 & 0\\\\ 3 & -2 & 1 & 0\\\\ -2 & 1 & 0 & 1\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>W kolumnie $K_{4}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{4}$) i jej kolumnę ($K_{4}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$(-1)\\cdot 1\\cdot(-1)^{4+4}\\cdot \\left|\\begin{array}{rrr}5 & -4 & 4\\\\ 9 & -7 & 6\\\\ 3 & -2 & 1\\end{array}\\right| = -\\left|\\begin{array}{rrr}5 & -4 & 4\\\\ 9 & -7 & 6\\\\ 3 & -2 & 1\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}5 & -4 & 4 & 5 & -4\\\\ 9 & -7 & 6 & 9 & -7\\\\ 3 & -2 & 1 & 3 & -2\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$5\\cdot (-7)\\cdot 1 = -35$$$$(-4)\\cdot 6\\cdot 3 = -72$$$$4\\cdot 9\\cdot (-2) = -72$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$4\\cdot (-7)\\cdot 3 = -84$$$$5\\cdot 6\\cdot (-2) = -60$$$$(-4)\\cdot 9\\cdot 1 = -36$$<p>Suma dodawanych:</p>$$(-35) + (-72) + (-72) = -179$$<p>Suma odejmowanych:</p>$$(-84) + (-60) + (-36) = -180$$<p>Odejmujemy jedno od drugiego:</p>$$-179 - (-180) = 1$$"
},
{
"t":"Mnożymy przez to, co stało przed wyznacznikiem",
"h":"$$(-1)\\cdot 1 = -1$$"
}
],
"wynik":"-1"
},
{
"id":"j",
"tresc":"$\\left|\\begin{array}{rrrrrr}1 & 6 & 20 & 50 & 140 & 140\\\\ 0 & -16 & -70 & -195 & -560 & -560\\\\ 0 & 26 & 125 & 366 & 1064 & 1064\\\\ 0 & -31 & -154 & -460 & -1344 & -1344\\\\ 0 & 4 & 20 & 60 & 176 & 175\\\\ 0 & 4 & 20 & 60 & 175 & 176\\end{array}\\right|$",
"kroki":[
{
"t":"Zmniejszamy wyznacznik z $6\\times6$ do $5\\times5$",
"h":"<p>W kolumnie $K_{1}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{1}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{1+1}\\cdot \\left|\\begin{array}{rrrrr}-16 & -70 & -195 & -560 & -560\\\\ 26 & 125 & 366 & 1064 & 1064\\\\ -31 & -154 & -460 & -1344 & -1344\\\\ 4 & 20 & 60 & 176 & 175\\\\ 4 & 20 & 60 & 175 & 176\\end{array}\\right| = \\left|\\begin{array}{rrrrr}-16 & -70 & -195 & -560 & -560\\\\ 26 & 125 & 366 & 1064 & 1064\\\\ -31 & -154 & -460 & -1344 & -1344\\\\ 4 & 20 & 60 & 176 & 175\\\\ 4 & 20 & 60 & 175 & 176\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy liczby",
"h":"<p>Nie ma tu żadnej $1$ ani $-1$, na której wygodnie robi się zera, więc najpierw zmniejszamy liczby. Dodanie albo odjęcie wielokrotności innego kolumny <b>nie zmienia</b> wyznacznika.</p><p><b>Nowa kolumna $K_{4}$</b> $= K_{4} - K_{5}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$W_{1}$</th><th>$W_{2}$</th><th>$W_{3}$</th><th>$W_{4}$</th><th>$W_{5}$</th></tr></thead><tbody><tr><th>$K_{4}$</th><td>$-560$</td><td>$1064$</td><td>$-1344$</td><td>$176$</td><td>$175$</td></tr><tr><th>$K_{5}$</th><td>$-560$</td><td>$1064$</td><td>$-1344$</td><td>$175$</td><td>$176$</td></tr><tr class=\"res\"><th>$K_{4} - K_{5}$</th><td>$-560 - (-560) = 0$</td><td>$1064 - 1064 = 0$</td><td>$-1344 - (-1344) = 0$</td><td>$176 - 175 = 1$</td><td>$175 - 176 = -1$</td></tr></tbody></table></div>$$\\left|\\begin{array}{rrrrr}-16 & -70 & -195 & 0 & -560\\\\ 26 & 125 & 366 & 0 & 1064\\\\ -31 & -154 & -460 & 0 & -1344\\\\ 4 & 20 & 60 & 1 & 175\\\\ 4 & 20 & 60 & -1 & 176\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $5\\times5$ do $4\\times4$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{4}$ i kolumny $K_{4}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{4}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{5}$</b> $= W_{5} + W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th></tr></thead><tbody><tr><th>$W_{5}$</th><td>$4$</td><td>$20$</td><td>$60$</td><td>$-1$</td><td>$176$</td></tr><tr><th>$W_{4}$</th><td>$4$</td><td>$20$</td><td>$60$</td><td>$1$</td><td>$175$</td></tr><tr class=\"res\"><th>$W_{5} + W_{4}$</th><td>$4 + 4 = 8$</td><td>$20 + 20 = 40$</td><td>$60 + 60 = 120$</td><td>$-1 + 1 = 0$</td><td>$176 + 175 = 351$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrrr}-16 & -70 & -195 & 0 & -560\\\\ 26 & 125 & 366 & 0 & 1064\\\\ -31 & -154 & -460 & 0 & -1344\\\\ 4 & 20 & 60 & 1 & 175\\\\ 8 & 40 & 120 & 0 & 351\\end{array}\\right|$$<p>W kolumnie $K_{4}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{4}$) i jej kolumnę ($K_{4}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{4+4}\\cdot \\left|\\begin{array}{rrrr}-16 & -70 & -195 & -560\\\\ 26 & 125 & 366 & 1064\\\\ -31 & -154 & -460 & -1344\\\\ 8 & 40 & 120 & 351\\end{array}\\right| = \\left|\\begin{array}{rrrr}-16 & -70 & -195 & -560\\\\ 26 & 125 & 366 & 1064\\\\ -31 & -154 & -460 & -1344\\\\ 8 & 40 & 120 & 351\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy liczby",
"h":"<p>Nie ma tu żadnej $1$ ani $-1$, na której wygodnie robi się zera, więc najpierw zmniejszamy liczby. Dodanie albo odjęcie wielokrotności innego wiersza <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} + 4\\cdot W_{4}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$-31$</td><td>$-154$</td><td>$-460$</td><td>$-1344$</td></tr><tr><th>$4\\cdot W_{4}$</th><td>$4\\cdot 8=32$</td><td>$4\\cdot 40=160$</td><td>$4\\cdot 120=480$</td><td>$4\\cdot 351=1404$</td></tr><tr class=\"res\"><th>$W_{3} + 4\\cdot W_{4}$</th><td>$-31 + 32 = 1$</td><td>$-154 + 160 = 6$</td><td>$-460 + 480 = 20$</td><td>$-1344 + 1404 = 60$</td></tr></tbody></table></div>$$\\left|\\begin{array}{rrrr}-16 & -70 & -195 & -560\\\\ 26 & 125 & 366 & 1064\\\\ 1 & 6 & 20 & 60\\\\ 8 & 40 & 120 & 351\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{3}$ i kolumny $K_{1}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{1}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{1}$</b> $= W_{1} + 16\\cdot W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$-16$</td><td>$-70$</td><td>$-195$</td><td>$-560$</td></tr><tr><th>$16\\cdot W_{3}$</th><td>$16\\cdot 1=16$</td><td>$16\\cdot 6=96$</td><td>$16\\cdot 20=320$</td><td>$16\\cdot 60=960$</td></tr><tr class=\"res\"><th>$W_{1} + 16\\cdot W_{3}$</th><td>$-16 + 16 = 0$</td><td>$-70 + 96 = 26$</td><td>$-195 + 320 = 125$</td><td>$-560 + 960 = 400$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 26\\cdot W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$26$</td><td>$125$</td><td>$366$</td><td>$1064$</td></tr><tr><th>$26\\cdot W_{3}$</th><td>$26\\cdot 1=26$</td><td>$26\\cdot 6=156$</td><td>$26\\cdot 20=520$</td><td>$26\\cdot 60=1560$</td></tr><tr class=\"res\"><th>$W_{2} - 26\\cdot W_{3}$</th><td>$26 - 26 = 0$</td><td>$125 - 156 = -31$</td><td>$366 - 520 = -154$</td><td>$1064 - 1560 = -496$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} - 8\\cdot W_{3}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$8$</td><td>$40$</td><td>$120$</td><td>$351$</td></tr><tr><th>$8\\cdot W_{3}$</th><td>$8\\cdot 1=8$</td><td>$8\\cdot 6=48$</td><td>$8\\cdot 20=160$</td><td>$8\\cdot 60=480$</td></tr><tr class=\"res\"><th>$W_{4} - 8\\cdot W_{3}$</th><td>$8 - 8 = 0$</td><td>$40 - 48 = -8$</td><td>$120 - 160 = -40$</td><td>$351 - 480 = -129$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrr}0 & 26 & 125 & 400\\\\ 0 & -31 & -154 & -496\\\\ 1 & 6 & 20 & 60\\\\ 0 & -8 & -40 & -129\\end{array}\\right|$$<p>W kolumnie $K_{1}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{3}$) i jej kolumnę ($K_{1}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{3+1}\\cdot \\left|\\begin{array}{rrr}26 & 125 & 400\\\\ -31 & -154 & -496\\\\ -8 & -40 & -129\\end{array}\\right| = \\left|\\begin{array}{rrr}26 & 125 & 400\\\\ -31 & -154 & -496\\\\ -8 & -40 & -129\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}26 & 125 & 400 & 26 & 125\\\\ -31 & -154 & -496 & -31 & -154\\\\ -8 & -40 & -129 & -8 & -40\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$26\\cdot (-154)\\cdot (-129) = 516516$$$$125\\cdot (-496)\\cdot (-8) = 496000$$$$400\\cdot (-31)\\cdot (-40) = 496000$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$400\\cdot (-154)\\cdot (-8) = 492800$$$$26\\cdot (-496)\\cdot (-40) = 515840$$$$125\\cdot (-31)\\cdot (-129) = 499875$$<p>Suma dodawanych:</p>$$516516 + 496000 + 496000 = 1508516$$<p>Suma odejmowanych:</p>$$492800 + 515840 + 499875 = 1508515$$<p>Odejmujemy jedno od drugiego:</p>$$1508516 - 1508515 = 1$$"
}
],
"wynik":"1"
},
{
"id":"k",
"tresc":"$\\left|\\begin{array}{rrrrrr}3 & 1 & 1 & 1 & 1 & 1\\\\ -1 & 3 & 1 & 1 & 1 & 1\\\\ -1 & -1 & 3 & 1 & 1 & 1\\\\ -1 & -1 & -1 & 3 & 1 & 1\\\\ -1 & -1 & -1 & -1 & 3 & 1\\\\ -1 & -1 & -1 & -1 & -1 & 3\\end{array}\\right|$",
"kroki":[
{
"t":"Zmniejszamy wyznacznik z $6\\times6$ do $5\\times5$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{1}$ i kolumny $K_{2}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{2}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 3\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$-1$</td><td>$3$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr><th>$3\\cdot W_{1}$</th><td>$3\\cdot 3=9$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot 1=3$</td></tr><tr class=\"res\"><th>$W_{2} - 3\\cdot W_{1}$</th><td>$-1 - 9 = -10$</td><td>$3 - 3 = 0$</td><td>$1 - 3 = -2$</td><td>$1 - 3 = -2$</td><td>$1 - 3 = -2$</td><td>$1 - 3 = -2$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} + W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$-1$</td><td>$-1$</td><td>$3$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr><th>$W_{1}$</th><td>$3$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{3} + W_{1}$</th><td>$-1 + 3 = 2$</td><td>$-1 + 1 = 0$</td><td>$3 + 1 = 4$</td><td>$1 + 1 = 2$</td><td>$1 + 1 = 2$</td><td>$1 + 1 = 2$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} + W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$-1$</td><td>$-1$</td><td>$-1$</td><td>$3$</td><td>$1$</td><td>$1$</td></tr><tr><th>$W_{1}$</th><td>$3$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{4} + W_{1}$</th><td>$-1 + 3 = 2$</td><td>$-1 + 1 = 0$</td><td>$-1 + 1 = 0$</td><td>$3 + 1 = 4$</td><td>$1 + 1 = 2$</td><td>$1 + 1 = 2$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{5}$</b> $= W_{5} + W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{5}$</th><td>$-1$</td><td>$-1$</td><td>$-1$</td><td>$-1$</td><td>$3$</td><td>$1$</td></tr><tr><th>$W_{1}$</th><td>$3$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{5} + W_{1}$</th><td>$-1 + 3 = 2$</td><td>$-1 + 1 = 0$</td><td>$-1 + 1 = 0$</td><td>$-1 + 1 = 0$</td><td>$3 + 1 = 4$</td><td>$1 + 1 = 2$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{6}$</b> $= W_{6} + W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th><th>$K_{6}$</th></tr></thead><tbody><tr><th>$W_{6}$</th><td>$-1$</td><td>$-1$</td><td>$-1$</td><td>$-1$</td><td>$-1$</td><td>$3$</td></tr><tr><th>$W_{1}$</th><td>$3$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{6} + W_{1}$</th><td>$-1 + 3 = 2$</td><td>$-1 + 1 = 0$</td><td>$-1 + 1 = 0$</td><td>$-1 + 1 = 0$</td><td>$-1 + 1 = 0$</td><td>$3 + 1 = 4$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrrrr}3 & 1 & 1 & 1 & 1 & 1\\\\ -10 & 0 & -2 & -2 & -2 & -2\\\\ 2 & 0 & 4 & 2 & 2 & 2\\\\ 2 & 0 & 0 & 4 & 2 & 2\\\\ 2 & 0 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 0 & 4\\end{array}\\right|$$<p>W kolumnie $K_{2}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{2}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{1+2}\\cdot \\left|\\begin{array}{rrrrr}-10 & -2 & -2 & -2 & -2\\\\ 2 & 4 & 2 & 2 & 2\\\\ 2 & 0 & 4 & 2 & 2\\\\ 2 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right| = -\\left|\\begin{array}{rrrrr}-10 & -2 & -2 & -2 & -2\\\\ 2 & 4 & 2 & 2 & 2\\\\ 2 & 0 & 4 & 2 & 2\\\\ 2 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right|$$"
},
{
"t":"Wyciągamy wspólny czynnik przed wyznacznik",
"h":"<p>W wierszu $W_{1}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$(-1)\\cdot 2\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 2 & 4 & 2 & 2 & 2\\\\ 2 & 0 & 4 & 2 & 2\\\\ 2 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right| = (-2)\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 2 & 4 & 2 & 2 & 2\\\\ 2 & 0 & 4 & 2 & 2\\\\ 2 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right|$$"
},
{
"t":"Wyciągamy wspólny czynnik przed wyznacznik",
"h":"<p>W wierszu $W_{2}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$(-2)\\cdot 2\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1 & 1\\\\ 2 & 0 & 4 & 2 & 2\\\\ 2 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right| = (-4)\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1 & 1\\\\ 2 & 0 & 4 & 2 & 2\\\\ 2 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right|$$"
},
{
"t":"Wyciągamy wspólny czynnik przed wyznacznik",
"h":"<p>W wierszu $W_{3}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$(-4)\\cdot 2\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1 & 1\\\\ 1 & 0 & 2 & 1 & 1\\\\ 2 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right| = (-8)\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1 & 1\\\\ 1 & 0 & 2 & 1 & 1\\\\ 2 & 0 & 0 & 4 & 2\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right|$$"
},
{
"t":"Wyciągamy wspólny czynnik przed wyznacznik",
"h":"<p>W wierszu $W_{4}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$(-8)\\cdot 2\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1 & 1\\\\ 1 & 0 & 2 & 1 & 1\\\\ 1 & 0 & 0 & 2 & 1\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right| = (-16)\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1 & 1\\\\ 1 & 0 & 2 & 1 & 1\\\\ 1 & 0 & 0 & 2 & 1\\\\ 2 & 0 & 0 & 0 & 4\\end{array}\\right|$$"
},
{
"t":"Wyciągamy wspólny czynnik przed wyznacznik",
"h":"<p>W wierszu $W_{5}$ wszystkie liczby dzielą się przez $2$. Wyciągamy $2$ przed wyznacznik (z <b>jednego</b> wiersza albo kolumny naraz):</p>$$(-16)\\cdot 2\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1 & 1\\\\ 1 & 0 & 2 & 1 & 1\\\\ 1 & 0 & 0 & 2 & 1\\\\ 1 & 0 & 0 & 0 & 2\\end{array}\\right| = (-32)\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1 & 1\\\\ 1 & 0 & 2 & 1 & 1\\\\ 1 & 0 & 0 & 2 & 1\\\\ 1 & 0 & 0 & 0 & 2\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $5\\times5$ do $4\\times4$",
"h":"<p>Wybieramy liczbę $-1$ z wiersza $W_{1}$ i kolumny $K_{2}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{2}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} + 2\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th><th>$K_{5}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$1$</td><td>$2$</td><td>$1$</td><td>$1$</td><td>$1$</td></tr><tr><th>$2\\cdot W_{1}$</th><td>$2\\cdot (-5)=-10$</td><td>$2\\cdot (-1)=-2$</td><td>$2\\cdot (-1)=-2$</td><td>$2\\cdot (-1)=-2$</td><td>$2\\cdot (-1)=-2$</td></tr><tr class=\"res\"><th>$W_{2} + 2\\cdot W_{1}$</th><td>$1 + (-10) = -9$</td><td>$2 + (-2) = 0$</td><td>$1 + (-2) = -1$</td><td>$1 + (-2) = -1$</td><td>$1 + (-2) = -1$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$(-32)\\cdot \\left|\\begin{array}{rrrrr}-5 & -1 & -1 & -1 & -1\\\\ -9 & 0 & -1 & -1 & -1\\\\ 1 & 0 & 2 & 1 & 1\\\\ 1 & 0 & 0 & 2 & 1\\\\ 1 & 0 & 0 & 0 & 2\\end{array}\\right|$$<p>W kolumnie $K_{2}$ została tylko jedna liczba różna od zera: $-1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{2}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$(-32)\\cdot (-1)\\cdot(-1)^{1+2}\\cdot \\left|\\begin{array}{rrrr}-9 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1\\\\ 1 & 0 & 2 & 1\\\\ 1 & 0 & 0 & 2\\end{array}\\right| = (-32)\\cdot \\left|\\begin{array}{rrrr}-9 & -1 & -1 & -1\\\\ 1 & 2 & 1 & 1\\\\ 1 & 0 & 2 & 1\\\\ 1 & 0 & 0 & 2\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{2}$ i kolumny $K_{3}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{3}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{1}$</b> $= W_{1} + W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{1}$</th><td>$-9$</td><td>$-1$</td><td>$-1$</td><td>$-1$</td></tr><tr><th>$W_{2}$</th><td>$1$</td><td>$2$</td><td>$1$</td><td>$1$</td></tr><tr class=\"res\"><th>$W_{1} + W_{2}$</th><td>$-9 + 1 = -8$</td><td>$-1 + 2 = 1$</td><td>$-1 + 1 = 0$</td><td>$-1 + 1 = 0$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - 2\\cdot W_{2}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$1$</td><td>$0$</td><td>$2$</td><td>$1$</td></tr><tr><th>$2\\cdot W_{2}$</th><td>$2\\cdot 1=2$</td><td>$2\\cdot 2=4$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 1=2$</td></tr><tr class=\"res\"><th>$W_{3} - 2\\cdot W_{2}$</th><td>$1 - 2 = -1$</td><td>$0 - 4 = -4$</td><td>$2 - 2 = 0$</td><td>$1 - 2 = -1$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$(-32)\\cdot \\left|\\begin{array}{rrrr}-8 & 1 & 0 & 0\\\\ 1 & 2 & 1 & 1\\\\ -1 & -4 & 0 & -1\\\\ 1 & 0 & 0 & 2\\end{array}\\right|$$<p>W kolumnie $K_{3}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{2}$) i jej kolumnę ($K_{3}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$(-32)\\cdot 1\\cdot(-1)^{2+3}\\cdot \\left|\\begin{array}{rrr}-8 & 1 & 0\\\\ -1 & -4 & -1\\\\ 1 & 0 & 2\\end{array}\\right| = 32\\cdot \\left|\\begin{array}{rrr}-8 & 1 & 0\\\\ -1 & -4 & -1\\\\ 1 & 0 & 2\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}-8 & 1 & 0 & -8 & 1\\\\ -1 & -4 & -1 & -1 & -4\\\\ 1 & 0 & 2 & 1 & 0\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$(-8)\\cdot (-4)\\cdot 2 = 64$$$$1\\cdot (-1)\\cdot 1 = -1$$$$0\\cdot (-1)\\cdot 0 = 0$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$0\\cdot (-4)\\cdot 1 = 0$$$$(-8)\\cdot (-1)\\cdot 0 = 0$$$$1\\cdot (-1)\\cdot 2 = -2$$<p>Suma dodawanych:</p>$$64 + (-1) + 0 = 63$$<p>Suma odejmowanych:</p>$$0 + 0 + (-2) = -2$$<p>Odejmujemy jedno od drugiego:</p>$$63 - (-2) = 65$$"
},
{
"t":"Mnożymy przez to, co stało przed wyznacznikiem",
"h":"$$32\\cdot 65 = 2080$$"
}
],
"wynik":"2080"
}
],
"wstep":"Wszędzie ten sam przepis: robimy zera, skreślamy wiersz i kolumnę, aż zostanie $3\\times3$."
},
{
"nr":6,
"tresc":"Obliczyć wyznaczniki nad $\\mathbb{Z}_p$.",
"podpunkty":[
{
"id":"a",
"tresc":"$\\left|\\begin{array}{rrrr}1 & 2 & 3 & 4\\\\ 3 & 2 & 5 & 3\\\\ 1 & 2 & 3 & 5\\\\ 2 & 2 & 1 & 4\\end{array}\\right|$ nad $\\mathbb{Z}_{7}$",
"kroki":[
{
"t":"Zasada",
"h":"<p>Liczymy tak samo jak zwykły wyznacznik, tylko po każdym działaniu bierzemy resztę z dzielenia przez $7$.</p>"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{1}$ i kolumny $K_{1}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{1}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 3\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$3$</td><td>$2$</td><td>$5$</td><td>$3$</td></tr><tr><th>$3\\cdot W_{1}$</th><td>$3\\cdot 1=3$</td><td>$3\\cdot 2=6$</td><td>$3\\cdot 3=9$</td><td>$3\\cdot 4=12$</td></tr><tr class=\"res\"><th>$W_{2} - 3\\cdot W_{1}$</th><td>$3 - 3 = 0$</td><td>$2 - 6 = -4 \\equiv 3$</td><td>$5 - 9 = -4 \\equiv 3$</td><td>$3 - 12 = -9 \\equiv 5$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$5$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr class=\"res\"><th>$W_{3} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$2 - 2 = 0$</td><td>$3 - 3 = 0$</td><td>$5 - 4 = 1$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} - 2\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$2$</td><td>$2$</td><td>$1$</td><td>$4$</td></tr><tr><th>$2\\cdot W_{1}$</th><td>$2\\cdot 1=2$</td><td>$2\\cdot 2=4$</td><td>$2\\cdot 3=6$</td><td>$2\\cdot 4=8$</td></tr><tr class=\"res\"><th>$W_{4} - 2\\cdot W_{1}$</th><td>$2 - 2 = 0$</td><td>$2 - 4 = -2 \\equiv 5$</td><td>$1 - 6 = -5 \\equiv 2$</td><td>$4 - 8 = -4 \\equiv 3$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrr}1 & 2 & 3 & 4\\\\ 0 & 3 & 3 & 5\\\\ 0 & 0 & 0 & 1\\\\ 0 & 5 & 2 & 3\\end{array}\\right|$$<p>W kolumnie $K_{1}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{1}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{1+1}\\cdot \\left|\\begin{array}{rrr}3 & 3 & 5\\\\ 0 & 0 & 1\\\\ 5 & 2 & 3\\end{array}\\right| = \\left|\\begin{array}{rrr}3 & 3 & 5\\\\ 0 & 0 & 1\\\\ 5 & 2 & 3\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}3 & 3 & 5 & 3 & 3\\\\ 0 & 0 & 1 & 0 & 0\\\\ 5 & 2 & 3 & 5 & 2\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$3\\cdot 0\\cdot 3 = 0$$$$3\\cdot 1\\cdot 5 = 15$$$$5\\cdot 0\\cdot 2 = 0$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$5\\cdot 0\\cdot 5 = 0$$$$3\\cdot 1\\cdot 2 = 6$$$$3\\cdot 0\\cdot 3 = 0$$<p>Suma dodawanych:</p>$$0 + 15 + 0 = 15$$<p>Suma odejmowanych:</p>$$0 + 6 + 0 = 6$$<p>Odejmujemy jedno od drugiego:</p>$$15 - 6 = 9\\equiv 2 \\pmod{7}$$"
}
],
"wynik":"2\\ \\text{ w }\\mathbb{Z}_{7}"
},
{
"id":"b",
"tresc":"$\\left|\\begin{array}{rrrr}1 & 1 & 1 & 2\\\\ 1 & 3 & 1 & 3\\\\ 1 & 1 & 4 & 3\\\\ 3 & 0 & 8 & 10\\end{array}\\right|$ nad $\\mathbb{Z}_{11}$",
"kroki":[
{
"t":"Zasada",
"h":"<p>Liczymy tak samo jak zwykły wyznacznik, tylko po każdym działaniu bierzemy resztę z dzielenia przez $11$.</p>"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{1}$ i kolumny $K_{2}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{2}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 3\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$1$</td><td>$3$</td><td>$1$</td><td>$3$</td></tr><tr><th>$3\\cdot W_{1}$</th><td>$3\\cdot 1=3$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot 1=3$</td><td>$3\\cdot 2=6$</td></tr><tr class=\"res\"><th>$W_{2} - 3\\cdot W_{1}$</th><td>$1 - 3 = -2 \\equiv 9$</td><td>$3 - 3 = 0$</td><td>$1 - 3 = -2 \\equiv 9$</td><td>$3 - 6 = -3 \\equiv 8$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$1$</td><td>$1$</td><td>$4$</td><td>$3$</td></tr><tr><th>$W_{1}$</th><td>$1$</td><td>$1$</td><td>$1$</td><td>$2$</td></tr><tr class=\"res\"><th>$W_{3} - W_{1}$</th><td>$1 - 1 = 0$</td><td>$1 - 1 = 0$</td><td>$4 - 1 = 3$</td><td>$3 - 2 = 1$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrr}1 & 1 & 1 & 2\\\\ 9 & 0 & 9 & 8\\\\ 0 & 0 & 3 & 1\\\\ 3 & 0 & 8 & 10\\end{array}\\right|$$<p>W kolumnie $K_{2}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{2}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{1+2}\\cdot \\left|\\begin{array}{rrr}9 & 9 & 8\\\\ 0 & 3 & 1\\\\ 3 & 8 & 10\\end{array}\\right| = 10\\cdot \\left|\\begin{array}{rrr}9 & 9 & 8\\\\ 0 & 3 & 1\\\\ 3 & 8 & 10\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}9 & 9 & 8 & 9 & 9\\\\ 0 & 3 & 1 & 0 & 3\\\\ 3 & 8 & 10 & 3 & 8\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$9\\cdot 3\\cdot 10 = 270$$$$9\\cdot 1\\cdot 3 = 27$$$$8\\cdot 0\\cdot 8 = 0$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$8\\cdot 3\\cdot 3 = 72$$$$9\\cdot 1\\cdot 8 = 72$$$$9\\cdot 0\\cdot 10 = 0$$<p>Suma dodawanych:</p>$$270 + 27 + 0 = 297$$<p>Suma odejmowanych:</p>$$72 + 72 + 0 = 144$$<p>Odejmujemy jedno od drugiego:</p>$$297 - 144 = 153\\equiv 10 \\pmod{11}$$"
},
{
"t":"Mnożymy przez to, co stało przed wyznacznikiem",
"h":"$$10\\cdot 10 = 100\\equiv 1 \\pmod{11}$$"
}
],
"wynik":"1\\ \\text{ w }\\mathbb{Z}_{11}"
},
{
"id":"c",
"tresc":"$\\left|\\begin{array}{rrrrr}7 & 6 & 11 & 4 & 4\\\\ 1 & 0 & 2 & 6 & 6\\\\ 7 & 8 & 9 & 1 & 6\\\\ 1 & 10 & 2 & 4 & 5\\\\ 7 & 0 & 9 & 2 & 2\\end{array}\\right|$ nad $\\mathbb{Z}_{13}$",
"kroki":[
{
"t":"Zasada",
"h":"<p>Liczymy tak samo jak zwykły wyznacznik, tylko po każdym działaniu bierzemy resztę z dzielenia przez $13$.</p>"
},
{
"t":"Zmniejszamy wyznacznik z $5\\times5$ do $4\\times4$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{2}$ i kolumny $K_{1}$. Z jej pomocą robimy zera w całej reszcie wiersza $W_{2}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowa kolumna $K_{3}$</b> $= K_{3} - 2\\cdot K_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$W_{1}$</th><th>$W_{2}$</th><th>$W_{3}$</th><th>$W_{4}$</th><th>$W_{5}$</th></tr></thead><tbody><tr><th>$K_{3}$</th><td>$11$</td><td>$2$</td><td>$9$</td><td>$2$</td><td>$9$</td></tr><tr><th>$2\\cdot K_{1}$</th><td>$2\\cdot 7=14$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 7=14$</td><td>$2\\cdot 1=2$</td><td>$2\\cdot 7=14$</td></tr><tr class=\"res\"><th>$K_{3} - 2\\cdot K_{1}$</th><td>$11 - 14 = -3 \\equiv 10$</td><td>$2 - 2 = 0$</td><td>$9 - 14 = -5 \\equiv 8$</td><td>$2 - 2 = 0$</td><td>$9 - 14 = -5 \\equiv 8$</td></tr></tbody></table></div><p><b>Nowa kolumna $K_{4}$</b> $= K_{4} - 6\\cdot K_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$W_{1}$</th><th>$W_{2}$</th><th>$W_{3}$</th><th>$W_{4}$</th><th>$W_{5}$</th></tr></thead><tbody><tr><th>$K_{4}$</th><td>$4$</td><td>$6$</td><td>$1$</td><td>$4$</td><td>$2$</td></tr><tr><th>$6\\cdot K_{1}$</th><td>$6\\cdot 7=42$</td><td>$6\\cdot 1=6$</td><td>$6\\cdot 7=42$</td><td>$6\\cdot 1=6$</td><td>$6\\cdot 7=42$</td></tr><tr class=\"res\"><th>$K_{4} - 6\\cdot K_{1}$</th><td>$4 - 42 = -38 \\equiv 1$</td><td>$6 - 6 = 0$</td><td>$1 - 42 = -41 \\equiv 11$</td><td>$4 - 6 = -2 \\equiv 11$</td><td>$2 - 42 = -40 \\equiv 12$</td></tr></tbody></table></div><p><b>Nowa kolumna $K_{5}$</b> $= K_{5} - 6\\cdot K_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$W_{1}$</th><th>$W_{2}$</th><th>$W_{3}$</th><th>$W_{4}$</th><th>$W_{5}$</th></tr></thead><tbody><tr><th>$K_{5}$</th><td>$4$</td><td>$6$</td><td>$6$</td><td>$5$</td><td>$2$</td></tr><tr><th>$6\\cdot K_{1}$</th><td>$6\\cdot 7=42$</td><td>$6\\cdot 1=6$</td><td>$6\\cdot 7=42$</td><td>$6\\cdot 1=6$</td><td>$6\\cdot 7=42$</td></tr><tr class=\"res\"><th>$K_{5} - 6\\cdot K_{1}$</th><td>$4 - 42 = -38 \\equiv 1$</td><td>$6 - 6 = 0$</td><td>$6 - 42 = -36 \\equiv 3$</td><td>$5 - 6 = -1 \\equiv 12$</td><td>$2 - 42 = -40 \\equiv 12$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$\\left|\\begin{array}{rrrrr}7 & 6 & 10 & 1 & 1\\\\ 1 & 0 & 0 & 0 & 0\\\\ 7 & 8 & 8 & 11 & 3\\\\ 1 & 10 & 0 & 11 & 12\\\\ 7 & 0 & 8 & 12 & 12\\end{array}\\right|$$<p>W wierszu $W_{2}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{2}$) i jej kolumnę ($K_{1}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$1\\cdot(-1)^{2+1}\\cdot \\left|\\begin{array}{rrrr}6 & 10 & 1 & 1\\\\ 8 & 8 & 11 & 3\\\\ 10 & 0 & 11 & 12\\\\ 0 & 8 & 12 & 12\\end{array}\\right| = 12\\cdot \\left|\\begin{array}{rrrr}6 & 10 & 1 & 1\\\\ 8 & 8 & 11 & 3\\\\ 10 & 0 & 11 & 12\\\\ 0 & 8 & 12 & 12\\end{array}\\right|$$"
},
{
"t":"Zmniejszamy wyznacznik z $4\\times4$ do $3\\times3$",
"h":"<p>Wybieramy liczbę $1$ z wiersza $W_{1}$ i kolumny $K_{3}$. Z jej pomocą robimy zera w całej reszcie kolumny $K_{3}$. To <b>nie zmienia</b> wyznacznika.</p><p><b>Nowy wiersz $W_{2}$</b> $= W_{2} - 11\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{2}$</th><td>$8$</td><td>$8$</td><td>$11$</td><td>$3$</td></tr><tr><th>$11\\cdot W_{1}$</th><td>$11\\cdot 6=66$</td><td>$11\\cdot 10=110$</td><td>$11\\cdot 1=11$</td><td>$11\\cdot 1=11$</td></tr><tr class=\"res\"><th>$W_{2} - 11\\cdot W_{1}$</th><td>$8 - 66 = -58 \\equiv 7$</td><td>$8 - 110 = -102 \\equiv 2$</td><td>$11 - 11 = 0$</td><td>$3 - 11 = -8 \\equiv 5$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{3}$</b> $= W_{3} - 11\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{3}$</th><td>$10$</td><td>$0$</td><td>$11$</td><td>$12$</td></tr><tr><th>$11\\cdot W_{1}$</th><td>$11\\cdot 6=66$</td><td>$11\\cdot 10=110$</td><td>$11\\cdot 1=11$</td><td>$11\\cdot 1=11$</td></tr><tr class=\"res\"><th>$W_{3} - 11\\cdot W_{1}$</th><td>$10 - 66 = -56 \\equiv 9$</td><td>$0 - 110 = -110 \\equiv 7$</td><td>$11 - 11 = 0$</td><td>$12 - 11 = 1$</td></tr></tbody></table></div><p><b>Nowy wiersz $W_{4}$</b> $= W_{4} - 12\\cdot W_{1}$:</p><div class=\"tw\"><table class=\"op\"><thead><tr><th></th><th>$K_{1}$</th><th>$K_{2}$</th><th>$K_{3}$</th><th>$K_{4}$</th></tr></thead><tbody><tr><th>$W_{4}$</th><td>$0$</td><td>$8$</td><td>$12$</td><td>$12$</td></tr><tr><th>$12\\cdot W_{1}$</th><td>$12\\cdot 6=72$</td><td>$12\\cdot 10=120$</td><td>$12\\cdot 1=12$</td><td>$12\\cdot 1=12$</td></tr><tr class=\"res\"><th>$W_{4} - 12\\cdot W_{1}$</th><td>$0 - 72 = -72 \\equiv 6$</td><td>$8 - 120 = -112 \\equiv 5$</td><td>$12 - 12 = 0$</td><td>$12 - 12 = 0$</td></tr></tbody></table></div><p>Po tych działaniach:</p>$$12\\cdot \\left|\\begin{array}{rrrr}6 & 10 & 1 & 1\\\\ 7 & 2 & 0 & 5\\\\ 9 & 7 & 0 & 1\\\\ 6 & 5 & 0 & 0\\end{array}\\right|$$<p>W kolumnie $K_{3}$ została tylko jedna liczba różna od zera: $1$. Robimy <b>rozwinięcie Laplace’a</b>: skreślamy jej wiersz ($W_{1}$) i jej kolumnę ($K_{3}$), a przed mniejszy wyznacznik wychodzi ta liczba ze znakiem $(-1)^{\\text{wiersz}+\\text{kolumna}}$:</p>$$12\\cdot 1\\cdot(-1)^{1+3}\\cdot \\left|\\begin{array}{rrr}7 & 2 & 5\\\\ 9 & 7 & 1\\\\ 6 & 5 & 0\\end{array}\\right| = 12\\cdot \\left|\\begin{array}{rrr}7 & 2 & 5\\\\ 9 & 7 & 1\\\\ 6 & 5 & 0\\end{array}\\right|$$"
},
{
"t":"Liczymy wyznacznik $3\\times 3$",
"h":"<p>Wyznacznik $3\\times 3$ liczymy <b>schematem Sarrusa</b>: dopisujemy obok dwie pierwsze kolumny.</p>$$\\begin{array}{rrr|rr}7 & 2 & 5 & 7 & 2\\\\ 9 & 7 & 1 & 9 & 7\\\\ 6 & 5 & 0 & 6 & 5\\end{array}$$<p>Trzy ukosy <b>w prawo w dół</b> (te dodajemy):</p>$$7\\cdot 7\\cdot 0 = 0$$$$2\\cdot 1\\cdot 6 = 12$$$$5\\cdot 9\\cdot 5 = 225$$<p>Trzy ukosy <b>w lewo w dół</b> (te odejmujemy):</p>$$5\\cdot 7\\cdot 6 = 210$$$$7\\cdot 1\\cdot 5 = 35$$$$2\\cdot 9\\cdot 0 = 0$$<p>Suma dodawanych:</p>$$0 + 12 + 225 = 237$$<p>Suma odejmowanych:</p>$$210 + 35 + 0 = 245$$<p>Odejmujemy jedno od drugiego:</p>$$237 - 245 = -8\\equiv 5 \\pmod{13}$$"
},
{
"t":"Mnożymy przez to, co stało przed wyznacznikiem",
"h":"$$12\\cdot 5 = 60\\equiv 8 \\pmod{13}$$"
}
],
"wynik":"8\\ \\text{ w }\\mathbb{Z}_{13}"
}
]
}
]
};
