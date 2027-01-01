# Kétképernyős React applikáció dokumentáció

## Ötlet, tervezés
Minden jó alkalmazást érdemes alaposan megtervezni, hiszen konkrét elképzelésekkel a fejlesztési folyamat is gyorsabb: kevesebb például a felesleges próbálgatás, és a kinézet "csinosítása" is céltudatos, nem tart órákig.
Ebben például segítség az adatforrás kiválasztása. Magamhoz hűen a tanár úr Brawl Stars témájú statikus API-ját választottam; de ezúttal úgy döntöttem, hogy nem az online elérhető verzióval dolgozom, hanem kiegészítem az adattömböt más jellemzőkkel és további Brawlerekkel. Ezen a ponton ugyanis a fő elképzelésem a valódi játék karakterválasztó menüjének a replikálása volt.

A játék mostani állapotában a karakterválasztó menüben való navigálásra horizontális görgetéssel, egy görgetősávval, egy keresővel és még pár egyéb szűrővel van lehetőség.

<p align="center"><img src="https://files.catbox.moe/vv6mj8.png" alt="A karakterválasztó menü 2026 decemberében"></p>
<p align="center"><i>1. ábra: A karakterválasztó menü 2026 decemberében</i></p>

<p align="center"><img src="https://files.catbox.moe/trdyv4.png" alt="Keresés a karakterválasztó menüben"></p>
<p align="center"><i>2. ábra: Keresés a karakterválasztó menüben</i></p>

Korábbi verziókban a görgetősáv nem volt jelen, és vertikálisan lehetett görgetni. A platformot figyelembevéve én inkább az utóbbit vettem most alapul.

<p align="center"><img src="https://files.catbox.moe/aupm8g.png" alt="A karakterválasztó menü régen, 2024 novemberében"></p>
<p align="center"><i>3. ábra: A karakterválasztó menü régen, 2024 novemberében</i></p>

Minden karakternek van egy profil ikonja, az ikontól jobbra pedig az adott karakter szintje, és a már megszerzett képességek (unlockable abilities) láthatóak. Tehát ha egy Brawlernél például hiányozna mindkét Gadget, akkor a zöld ikon szürkés lenne. De az egyszerűség érdekében itt minden karakter "kimaxolt", szóval elég egy képet betennem a profilikon mellé, ami jelképezi ezt. 

Egy profilikonra rákattintva megjelennek a karakter részletesebb adatai. 

<p align="center"><img src="https://files.catbox.moe/bc52sf.png" alt="A karakter részletes képernyője (2026 december)"></p>
<p align="center"><i>4. ábra: A karakter részletes képernyője (2026 december)</i></p>

Itt még jobban el kell rugaszkodnom az eredeti kinézettől. Nálam például nincs forgatható 3D modell az adott karakternek, az adott karakteren lévő kupák sem jelennek meg, több (számunkra most felesleges) gomb hiányzik. De megjelenik a név, a leírás, két nem működő "Select" és "Favourite" gomb, végül pedig a Brawler statisztikái. **Az én verziómban a magentaszínű téglalap valójában egy range input, aminek jobbra húzásával megtekinthető a karakter statisztikája más szinteken.** Az adatok frissek (2026 decemberéhez képest), és a játékhoz hűen vannak kiszámolva.

A JSON tartalmát ezek alapján frissítenem kellett. 
## Az adatszerkezet
Az eredeti szerkezet eltárolta a Brawler nevét, típusát, gyorsaságát, hogy milyen fegyverrel lő, mennyi életereje van és hogy milyen népszerű egy 1-től 100-as skálán.

<p align="center"><img src="https://files.catbox.moe/borrix.png" alt="Az eredeti statikus API-ból egy részlet"></p>

<p align="center"><i>5. ábra: Az eredeti statikus API-ból egy részlet</i></p>
Az én adatszerkezetem ezeket a mezőket nagyjából meg is őrzi, ugyanakkor a "Type" mezőt átírtam "Class"-ra a pontosság érdekében. A mezők értékeit azonban frissítenem kellet, ugyanis vagy régi adatok voltak, vagy abszolút hamis információ. Ez a legtöbb esetben a használt fegyvernél (Weapon), a gyorsaságnál (Speed) és az életerőnél (Health) volt így. A népszerűséget nehéz objektíven meghatároznom, de néhány helyen próbálkoztam. Végül kiegészítettem további mezőkkel az adatszerkezetet: 
- Damage: objektum. Több karakternél több lövedék (projectile) adja ki a végső sebzést, ezért objektumban eltárolttam hogy mennyiszer (times) mennyit (raw) lő valaki. Ha valakinél nincs több projectile, akkor "times" egy üres string marad.
- Rarity: string. Egy színkódot tartalmaz az adott karakter ritkaságához. Lehetett volna ezt is objektumban tárolni, pédául a ritkaság (rarity) nevével együtt, de a megjelenítéshez felesleges, én meg lusta voltam.
- Description: string. A karakter leírása. A mai verziójában ez egy rövid háttérsztori ironikus nyelvezettel. Pár évvel ezelőtt pedig az adott karakter képességeit foglalta össze, de én az új leírást használtam fel.

<p align="center"><img src="https://files.catbox.moe/1d0ewt.png" alt="Kiegészítő ábra: A régi leírások egy része"></p>
<p align="center"><i>Kiegészítő ábra: A régi leírások egy része</i></p>

A programban szinte minden tárolt adat vizuális megjelenítést kap a második képernyőn, a kulcs és a használt fegyver kivételével.

<p align="center"><img src="https://files.catbox.moe/3lzccy.png" alt="Az én statikus adataimból egy részlet (JSON)"></p>
<p align="center"><i>6. ábra: Az én statikus adataimból egy részlet (JSON)</i></p>

Az adatszerkezet emellett kiegészült új karakterekkel. Sokan közülük újak, főleg a régi adatokhoz képest amit feltehetőleg 2020 májusában készült: ilyen például Edgar, Fang, Melodie vagy Kenji. Páran azonban régebbi, de valamiért kihagyott karakterek, ilyen például El Primo, Mortis vagy Piper.
Végül manuálisan sorrendbe tettem a karaktereket ritkaság, majd kiadási dátum alapján, és megkértem az AI-t, hogy frissítse a kulcsokat (ID-kat) ennek megfelelően.

## Fejlesztési folyamat
A fejlesztést még a szünet előtti csütörtökön elkezdtem... ez általában így van nálam, ha a szívemhez közeli témájú valami. Fő motivációm emellett pedig a MAUI-s projekt traumájából való gyógyulás, illetve annak a túlszárnyalása volt. 
Azon a héten a szerdai napon hiányoztam a sikertelen forgalmi vizsgám miatt. Arra számítottam, hogy visszatérésem után többet tudok meg a React-en belüli routingról, de az osztálytársam nem voltak túl segítőkészek ebben. Ezért a legelső Google keresésre hagyatkoztam, amivel megtaláltam a React Router csomagot.

<p align="center"><img src="https://files.catbox.moe/reiena.png" alt="A React Router dokumentácójának landing oldala"></p>
<p align="center"><i>7. ábra: A React Router dokumentácójának landing oldala</i></p>

Ez egy lassan 10 éves(?) megoldás, amit a hivatalos weboldal alapján a mai napig sok React fejlesztő használ. Miután elolvastam a kezdő dokumentációt, meg is értettem, hogy miért: iszonyat egyszerű használni. Életemben először a dokumentáció alapján elsőre sikerült valami! AI nélkül!! Ráadásul fél óra alatt!

<p align="center"><img src="https://files.catbox.moe/so80h5.png" alt="Az alkalmazás kinézete a fejlesztés ezen szakaszában"></p>
<p align="center"><i>8.1. ábra: Az alkalmazás kinézete a fejlesztés ezen szakaszában (Githubon ez a Commit e3c6785)</i></p>

<p align="center"><img src="https://files.catbox.moe/vvsulf.png" alt="Az alkalmazás kinézete a fejlesztés ezen szakaszában"></p>
<p align="center"><i>8.2. ábra: Az alkalmazás kinézete a fejlesztés ezen szakaszában</i></p>

Az alapok letétele után következhetett a csinosítás, illetve az elépzelt "funcionaliások" beépítése. Először a listanézettel kezdtem. Minden ikon egy külön Icon komponens, ami a háttérszínt és a (háttér)képet az átadott Brawler objektumnak megfelelően választja meg. A képek egy dedikált "icons" mappában vannak tárolva a public forrásmappában, {Brawler neve}_ Portrait.webp névformátumban. Ezt inline stílusok használatával oldottam meg, hogy tényleg minden kártyának egyedi kombinációja legyen. Emellett minden ikon jobb szélén ott van jelképesen a bar.PNG nevezetű szekció, ami a fentebb említett megszerzett képességeket mutatja. A karakterek nevei abszolút vannak pozícionálva a kártyán belül.

<p align="center"><img src="https://files.catbox.moe/pbpm5u.png" alt="Az alkalmazás kinézete a fejlesztés ezen szakaszában"></p>
<p align="center"><i>9.1. ábra: Az alkalmazás kinézete a fejlesztés ezen szakaszában</i></p>

<p align="center"><img src="https://files.catbox.moe/q90y0l.png" alt="Az alkalmazás kinézete a fejlesztés ezen szakaszában"></p>
<p align="center"><i>9.2. ábra: Az alkalmazás kinézete a fejlesztés ezen szakaszában; ha rákeresel a "B" betűre</i></p>

Következett a részletes karaktermenü. Az adott Brawlert a React Router által átadott ID-ból fetcheli le a program ezen része. Sajnos nem találtam olyan megoldást, ami nem tette volna szükségessé a kétszeri fetchelést. Ugyanakkor mivelhogy statikus adatokról van szó, ráadásul kevés adatról, a programot szinte nem is lassítja ez a megoldás.
Ezután már csak az adatok színes-szagos megjelenítése volt hátra, ezt 80%-ban a CSS fedi le. 

<p align="center"><img src="https://files.catbox.moe/90diyc.png" alt="Az alkalmazás kinézete a fejlesztés ezen szakaszában"></p>
<p align="center"><i>10. ábra: Az alkalmazás kinézete a fejlesztés ezen szakaszában</i></p>

Itt egyedül a range input stilizálásával gyűlt meg a bajom. Végül egy külön komponenst kellett építenem hozzá, hogy az input tudja frissíteni a szintenkénti sebzés-matekot. Ez hosszútávon a readonly mezők értékének megadásához is jól jött. A BrawlerScreen komponensből odaadtam a szükséges value-t, és nem kellett se az egész Brawler objektumot, se a change event függvényt átadni neki. Tudom hogy okosnak tűnök, de a readonly megoldást az AI-nak köszönhetjük. Emelett már csak a Brawler neve mögötti SVG AI generált, semmi más. Esküszöm.

<p align="center"><img src="https://files.catbox.moe/720f4k.png" alt="Az alkalmazás által kiszámolt adatok összehasonlítása a valódi adatokkal"></p>
<p align="center"><i>11. ábra: Az alkalmazás által kiszámolt adatok összehasonlítása a valódi adatokkal</i></p>

## Reszponzivitás
Külön kérés volt a feladatleírásban, hogy az applikáció legyen reszponzív. Ehhez tényleg saját kreativitásra volt szükség, ugyanis a Brawl Stars fejlesztői nem gondolkoztak hasonlóban: a telefont mindenképp vízszintesen kell tartani, és a játék a teljes képernyőt kitölti. Még tableten sem engedi a játék azt, hogy teljesen lekicsinyítsük az ablakot.
A listanézet alapból CSS flex-xel volt megoldva, így ott sok dolgom nem volt. A tetején lévő aside is alapból flex-et használ, de kicsi szélességnél már eléggé összecsúszott sajnos, így 825px-nél oszlopos irányúvá vált (flex-direction: column).
A részletes Brawler képernyőnél azonban bonyolultabb az elrendezés: itt egy 3x3-as CSS Grid lett alkalmazva, aminek felső és alsó sora ugyanolyan széles (1fr), a közepének a magassága pedig automatikusan a maximum tartalomhoz igazodik (auto). Tehát itt nem csak két sor a megoldás, hanem valami igazán felfoghatatlan és professzionális. Éreztem, hogy valami forradalmit, valami korszakalkotót kell kitalálnom. Valamit, amivel bizonyíthatok Önnek. Valamit, amivel átmehetek a szakmai vizsgán. Valamit, amivel egyből felvesznek a Supercell cégébe. 
Végül meglett a tökéletes megoldás: 
825px töréspontnál oszlop irányú flex kinézetre vált a BrawlerScreen.
Mivel a grid elrendezés is a HTML elemek alap sorrendjét használta, ezért elsőre szinte tökéletesre sikerült a kinézet. Pár helyen kellett plusz beállításokat használnom, és kész is lett.

<p align="center"><img src="https://files.catbox.moe/x3wnlv.png" alt="Reszponzív kinézet"></p>
<p align="center"><i>12. ábra: Reszponzív kinézet</i></p>

## Összegzés, konklúzió
A projektem a Brawl Stars nevű mobiljáték karaktereinek egy részét listázza ki, illetve jeleníti meg a valódi játék karakterválasztó menüjét alapul véve. 
Elégedett vagyok a munkámmal, mert pontosan ez volt a célom. Ugyanakkor rejlik még továbbfejlesztési lehetőség ebben a programban, de az az adatszerkezet újraírását is követelné.

## Források
- [Brawl Stars Fankit](https://fankit.supercell.com/d/YvtsWV4pUQVm) - Favourite ikon, adatok ikonjai
- [Brawl Stars Fandom Wiki](https://brawlstars.fandom.com/wiki/Brawl_Stars_Wiki) - Brawler adatok
- Saját képernyőképek - bar.PNG, abilities.PNG, powercircle.PNG, dokumentáció képei
- [React Router Official Documentation](https://reactrouter.com/start/declarative/installation)
- [Range Input CSS inspiráció](https://codepen.io/ibaslogic/pen/KKBLMxy)

