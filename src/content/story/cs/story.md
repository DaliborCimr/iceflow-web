---
title: Příběh Ice Flow
description: Jak jeden vývojář ve spolupráci s AI navrhl a postavil online hokejového manažera pro mobil mezi dubnem a prosincem 2026.
lead: >-
  Ice Flow: Hockey Manager je online manažerská hra o ledním hokeji pro mobilní telefony, kterou vyvíjí jeden
  člověk. Kromě části grafiky, která byla dokončena ve Photoshopu, vzniklo zhruba 99 % práce -
  herní design, server, mobilní aplikace, nástroje i texty - v komunikaci s umělou inteligencí,
  z velké části během procházek s kočárkem. Projekt je praktickou zkouškou toho, kam až může jeden
  člověk s potřebnými znalostmi dotáhnout složitý produkt s dnešní AI.
stats:
  - value: '1'
    label: vývojář
  - value: '8'
    label: měsíců vývoje, duben - prosinec 2026
  - value: '4'
    label: kódové báze - prototyp enginu, server, mobilní aplikace, editor animací
  - value: '2 600+'
    label: commitů
  - value: '~370 000'
    label: řádků kódu
  - value: '11'
    label: jazyků v aplikaci i na webu
storyTitle: Jak hra vznikala
areasTitle: Co hra obsahuje
areasIntro: >-
  Přehled hlavních systémů ke stavu v prosinci 2026. Čísla odpovídají současnému nastavení hry a
  při balancování se mohou měnit.
areas:
  - title: Živé koučování
    text: >-
      Zápasy se simulují na serveru a do aplikace se přenášejí průběžně. Trenér může zasáhnout
      kdykoli, nejen mezi třetinami.
    facts:
      - Čtyři kompletní formace, základní a náhradní brankář, dvě přesilovkové a dvě oslabené formace
      - 6 útočných a 6 obranných taktik a 5 úrovní rizika, nastavitelné pro každou formaci
      - Energie během střídání klesá a na střídačce se obnovuje; nahromaděná únava omezuje startovní energii
      - Střídání, míchání formací a speciální formace lze měnit i v prodloužení. Ruční odvolání brankáře je dostupné v posledních pěti minutách třetí třetiny při ztrátě jednoho až tří gólů.
      - Odložené vyloučení, prodloužení 3 na 3 a prázdná branka jsou skutečné herní stavy
      - Stav zápasu posílá server každou sekundu přes SSE
      - Přítomnost manažera u živého zápasu - i od rozcvičky a o přestávkách - dává týmu malou výhodu
  - title: Prezentace zápasu
    text: >-
      Góly a vybrané šance se zobrazují jako animované záběry odvozené ze skutečných událostí
      zápasu. Nejde o fyzikální záznam, ale zachovávají herní kontext.
    facts:
      - Všechny góly a další šance rovnoměrně rozložené v průběhu zápasu
      - Přes 100 různých gólových akcí ve 314 klipech v šesti druzích útoku - od brejku po objetí branky
      - Akce se vybírá podle skutečného početního stavu, brankářů a počtu asistencí (5 na 5, 6 na 5 s prázdnou brankou, přesilovka 5 na 3 a další)
      - Šance končí podle skutečné střely - zákrokem, dorážkou nebo ranou mimo branku - a obránci se v záběrech snaží akci zastavit, i zákrokem holí
      - Záběry vznikají ve vlastním editoru animací vytvořeném pro tento projekt
  - title: Hráč jako dlouhodobý systém
    text: >-
      Hodnotu hráče neurčuje jediné číslo. Ratingy, zkušenosti, forma a předpoklady se během
      kariéry vyvíjejí různým tempem, takže dva hráči se stejnými ratingy se mohou výrazně lišit.
    facts:
      - Junioři se skautují v 17 letech; ratingy a předpoklady (TRT) se zobrazují jako rozsah, který skautské reporty zpřesňují
      - Vývoj od 18 let přes týmový a individuální trénink, na farmě s menšími přírůstky
      - Zkušenosti stabilizují výkon a hospodaření s energií; forma odráží zhruba posledních 10-20 zápasů
      - Mentalita roste s vystavením důležitým zápasům; disciplína ovlivňuje vyloučení a bitky
      - Odolnost proti zraněním klesá s věkem a po vážných zraněních
      - Ambice a loajalita rozhodují, jak hráč přijme nabídku smlouvy
      - Veteráni hrají stabilněji, ale ztrácejí rychlost a kondici, až ukončí kariéru
  - title: Řízení klubu
    text: >-
      Trénink, farma, smlouvy, přestupový trh, zázemí a finance jsou propojené, takže rozhodnutí
      v jedné oblasti má důsledky v ostatních.
    facts:
      - Farma hraje vlastní soutěž souběžně s prvním týmem
      - Smlouvy až na 5 sezón; plat se vyjednává (podle plánu od 4. sezóny) a není to pevný ceník - hráč na nabídku reaguje podle své ambice a loajality
      - Na každého hráče 3 pokusy; po odmítnutí se manažer dozví jen přibližně, jak daleko byla nabídka od hráčovy představy
      - Sehranost vzniká mezi konkrétními dvojicemi spoluhráčů na ledě - roste se společnými minutami a bez nich slábne; vedle atributů, vhodnosti taktiky, zkušeností a stavu hráčů je další částí síly formace (podle plánu od 5. sezóny)
      - Hledání na trhu nabídne až pět karet, o které můžou soutěžit i ostatní manažeři
      - Přestupový trh s vyvolávací cenou 80-110 % a aukcí nejméně 24 hodin od vystavení a 30 minut po prvním příhozu; příhoz v posledních 5 minutách vrátí zbývající čas na 5 minut
      - Dvě měny - Flow na provoz klubu, Gold Pucks na trh, skauting a juniory
      - Jeden sponzor na peníze a jeden na gold pucky za sezónu, každý vybraný ze tří druhů nabídek
      - Aréna se stavem a opravami a personál - trenéři, zdravotníci, skauting, vedení a rozvoj hráčů
      - Volitelné výdaje (podle plánu od 3. sezóny) - soustředění a školení pro trénink, VIP logistika na zápas venku, prémie do kabiny, která roste s důležitostí zápasu, a speciální regenerace zraněného hráče; manažer volí, kdy utratit Flow za krátkodobou výhodu a kdy je nechat na platy a dlouhodobý rozvoj
  - title: Sezóna a soutěže
    text: >-
      Sezóna trvá 21 skutečných dní. Kalendář je krátký, ale každý blok dne přináší rozhodnutí.
    facts:
      - 63 bloků za sezónu - 21 dní, každý rozdělený na tři části
      - Ligy po 12 týmech, každý s každým čtyřikrát - 44 ligových zápasů
      - Play-off - čtvrtfinále na dvě vítězství, semifinále a finále na jeden zápas
      - Elite liga - 24 týmů, 6 kol švýcarským systémem, nejlepších 16 do play-off, ve stejném kalendáři jako liga
      - Rapid liga - 4 týmy, každý s každým ve třech vylosovaných kolech, hraná živě dvakrát rychleji než ligový zápas, celá zhruba za čtvrt hodiny, bez únavy, zranění a vlivu na ligové statistiky
      - Důležitost zápasu vychází ze skutečné situace v tabulce a pro každý tým může být jiná
      - Plán postupného odemykání podle sezón klubu - 2. Elite a podpis juniorů, 3. herní předpoklady (talent, profesionalita, odolnost vůči zranění, disciplína, mentalita) a volitelné výdaje, 4. ambice, loajalita a vyjednávání smluv, 5. sehranost formací; od 3. sezóny jen po aktivních sezónách s přihlášením aspoň ve 14 herních dnech z 21. Testovací verze odemyká rychleji, ve 2. a 3. sezóně
  - title: Kalibrace simulace
    text: >-
      Zápasový engine je kalibrovaný na dlouhodobé průměry skutečného hokeje a ověřovaný dlouhými
      simulacemi.
    facts:
      - Cíle na tým a zápas - zhruba 30 střel na branku, 3,1 gólu, úspěšnost zákroků 89,7 %, 2,8 přesilovky
      - Samostatné kontroly rozdílu síly týmů, vlivu brankáře, rizika, diváků, formy, únavy, sehranosti a vhodnosti taktiky
      - Patnáctisezónní simulace hlídají, aby vývoj, mentalita a disciplína neujížděly
      - Stejný zápas se z uložených snapshotů přehraje za stejných podmínek
timelineTitle: Časová osa
milestones:
  - date: Duben 2026
    phase: idea
    phaseLabel: Koncept
    title: Koncept v rozhovorech
    text: >-
      Návrh začíná bez kódu: co má mobilní hokejový manažer nabízet, jak má fungovat živé koučování
      a dlouhodobý vývoj hráčů a jak udržet ekonomiku v rovnováze.
  - date: 27. dubna 2026
    phase: engine
    phaseLabel: Prototyp enginu
    title: První prototyp zápasového enginu
    text: >-
      Prototyp v Pythonu simuluje zápasy po třetinách - střídání, výměny formací, hru v pásmech a
      góly. Slouží jako prostředí pro ladění herních pravidel.
  - date: Květen 2026
    phase: engine
    phaseLabel: Prototyp enginu
    title: Hloubka simulace
    text: >-
      Pokročilé statistiky, model brankáře, vliv stavu skóre a zápasová forma. Engine se přepisuje
      a kalibruje proti skutečným číslům.
  - date: Začátek června 2026
    phase: engine
    phaseLabel: Prototyp enginu
    title: Model řízení klubu a ekonomiky
    text: >-
      Prototyp získává manažerský modul - platy, údržbu zázemí, příjmy ze zápasů, únavu a zranění -
      a ekonomiku testovanou přes mnoho sezón.
  - date: 10. června 2026
    phase: server
    phaseLabel: Server
    title: Herní server
    text: >-
      Začíná vývoj produkčního serveru v Kotlinu a Quarkusu s PostgreSQL - generátor klubů, vývoj
      tréninkem a během čtyř dnů celá nasimulovaná ligová sezóna.
  - date: Konec června 2026
    phase: mobile
    phaseLabel: Mobilní aplikace
    title: Mobilní aplikace a přestupový trh
    text: >-
      Aplikace ve Flutteru vzniká 24. června a o dva dny později je lokalizovaná. Na serveru
      přibývá skauting juniorů, přestupový trh, Redis, zázemí klubu a formace s taktikou.
  - date: Červenec 2026
    phase: server
    phaseLabel: Server
    title: Základní systémy
    text: >-
      Nejintenzivnější měsíc s přibližně 600 commity na serveru a v aplikaci - play-off, trh
      v reálném čase přes SSE, sponzoři, národnosti, klubová loga a barvy dresů, Elite liga, aréna,
      botí kluby a zápasová forma z prototypu přenesená do serverového enginu.
  - date: Srpen 2026
    phase: animation
    phaseLabel: Animace
    title: Živý zápas a editor animací
    text: >-
      Režim živého zápasu se změnami sestavy, taktiky a brankáře během hry. 24. srpna vzniká
      samostatný editor animací a jeho gólové animace jsou ještě týž den v aplikaci.
  - date: Září 2026
    phase: server
    phaseLabel: Server
    title: Stabilita online provozu
    text: >-
      Jeden autoritativní serverový čas, zamykání klubu během jeho zápasu, zátěžové testy s bot
      runnerem, opravy deadlocků, optimalizace dotazů a farmářská soutěž v aplikaci.
  - date: Říjen 2026
    phase: engine
    phaseLabel: Engine a ekonomika
    title: Kalibrace, onboarding a monetizace
    text: >-
      Nová kalibrace enginu podle dat z NHL a zdokumentovaný model taktik. Registrace a provázený
      tutoriál, potom měna Stars, denní a sezónní úkoly, Rapid liga, obchod a 25 celoživotních
      achievementů.
  - date: Listopad 2026
    phase: server
    phaseLabel: Server
    title: Smlouvy, přítomnost a animace
    text: >-
      Mentalita, disciplína a forma, důležitost zápasu podle tabulky, vyjednávání smluv s ambicí
      a loajalitou, sehranost dvojic na ledě, volitelné výdaje klubu, bonus za manažera u živého
      zápasu, 71 gólových animací ve 194 klipech, přihlášení přes Google, push notifikace,
      slovenština jako jedenáctý jazyk, regionální časy dne se společným trhem a Elite, nastavení hry se zvukem a automatickým odvoláním brankáře a nezávislý
      audit serveru.
  - date: Prosinec 2026
    phase: server
    phaseLabel: Server
    title: Rapid naživo, výkon a audity
    text: >-
      Rapid liga hraná živě s vylosovaným kalendářem, animace střel od modré čáry, krátkých her bez
      brankáře a zákroků holí, rychlejší trh a živé změny, zátěžové testy a od 6. prosince opakovaný
      společný audit serveru a mobilu v 16 oblastech s opravami. Do konce měsíce ověřování herní
      matematiky - ekonomiky, vývoje hráčů a zápasů - a dolaďování balancu.
  - date: Leden 2027
    phase: launch
    phaseLabel: Plán
    title: Testování v cloudu
    text: >-
      Provoz na cloudových serverech s napojením na skutečné knihovny pro platby a reklamy.
  - date: Únor 2027
    phase: launch
    phaseLabel: Plán
    title: Vydání
    text: >-
      Vydání Ice Flow: Hockey Manager.
  - date: Po spuštění
    phase: launch
    phaseLabel: Plány
    title: Co přijde dál
    text: Plánované, zatím bez termínu.
    todo:
      - All-Star - nová soutěž vedle Rapid ligy, hraná na principu asociací klubů
      - Výzkum taktik pro přesilovku, oslabení, hru 3 na 3 a hru bez brankáře - dnes taktika platí jen při 5 na 5 a 4 na 4; nové systémy přibudou, až budou podložené zdroji a vyvážené
      - Trestná střílení během zápasu
      - Vylepšování animací a grafiky zápasu
      - Servery pro Evropu, Asii a Ameriku
notes:
  - title: Obchodní model
    paragraphs:
      - >-
        Hráče, Flow ani Gold Pucks nelze koupit za peníze. Prémiová měna Stars se získává hraním -
        za denní úkoly (10 denně, až 210 za sezónu), sezónní úkoly (130 za sezónu), celoživotní
        achievementy (25 oblastí po 5 úrovních) a umístění v Rapid lize (1-5 hvězd, jedna reklama za
        vstup, nejvýše 10 denně).
      - >-
        Za Stars lze získat nový název nebo klubové barvy, logo, nové jméno nebo vzhled hráče a dva
        passy platné 21 dní. Platby skutečnými penězi nejsou v aktuální aplikaci zapnuté; plánovaná
        jsou placená loga a passy a příspěvek Podpořit hru, který je jen poděkováním bez herní
        výhody. Ads Pass odstraní reklamy, ale denní limity nemění. Sponsor Pass zvyšuje po dobu
        platnosti jen příjmy od sponzorů ve Flow i Gold Pucks, a to o 10 %. Je to ekonomické
        urychlení, ne exkluzivní síla: stejný pass jde získat i za Stars vydělané hraním. Obnovitelný
        příjem hvězd sám ale nestačí na to, aby byl aktivní každou sezónu, takže až bude placení
        zapnuté, platící hráč ho bude moct mít častěji a získá tím malou dlouhodobou ekonomickou
        výhodu. Ice Flow tedy není pay-to-win ve smyslu nákupu hráčů nebo síly.
      - >-
        Protože hru vyvíjí jeden člověk, jsou náklady na provoz nízké a hra nepotřebuje agresivní
        monetizaci, aby se udržela.
  - title: Současný stav
    paragraphs:
      - >-
        Technický základ je připravený na uzavřené nebo postupné spuštění - přihlášení přes Google,
        zátěžové testy s 288 botími kluby, živý zápas řízený serverem a deterministické přehrávání
        zápasů. Chybí zatím data ze skutečného provozu - opětovná připojení, hlášení pádů, retence
        a chování ekonomiky se skutečnými hráči. Další fází proto není přidávání funkcí, ale
        postupné spuštění, sběr telemetrie a balancování.
---

Nápad na Ice Flow vznikl v dubnu 2026, ještě než byl napsán první řádek kódu. První týdny
probíhaly v rozhovorech s AI, ve kterých se definovalo, čím má hra být: mobilní hokejový manažer,
ve kterém rozhodování pokračuje i během zápasu, hráči se vyvíjejí celou kariéru a online svět
běží dál i mezi hraním. Většina těchto rozhovorů probíhala na procházkách s kočárkem - v čase,
který by jinak na vývoj využít nešel.

Role byly od začátku jasně rozdělené. Autor vystupoval jako produktový vlastník a architekt:
rozhodoval o herním designu, prioritách a kompromisech a kontroloval výsledky. AI psala
implementaci, testy, kalibrační experimenty i dokumentaci. Typická iterace byla písemná
specifikace, implementace, automatické testy a vyhodnocení výsledků proti zamýšlenému chování.

### Od prototypu k online hře

Prvním funkčním kódem byl na konci dubna prototyp zápasového enginu v Pythonu. Sloužil jako
laboratoř: střídání, výměny formací, hra v pásmech, brankáři, forma i ekonomika se v něm
modelovaly a kalibrovaly dřív, než se cokoli dostalo do skutečné hry. V červnu začal vývoj
produkčního serveru v Kotlinu s Quarkusem, PostgreSQL a Redisem a o dva týdny později mobilní
aplikace ve Flutteru. Ověřené modely z prototypu se pak přenesly do serverového enginu.

Když živý zápas potřeboval vizuální záběry, vznikl v srpnu v Pythonu samostatný editor animací.
Aplikace jeho záběry používá přímo a ke každé události vybírá variantu podle početní situace a
počtu asistencí.

### Kvalita a ověřování

Jeden vývojář nemá k dispozici QA tým, proto je ověřování součástí samotného projektu. Server má
přes 1 500 automatizovaných testovacích případů, zápasový engine se kontroluje kalibračními běhy přes tisíce zápasů
a vícesezónními simulacemi a botí kluby zaplňují ligy a vytvářejí zátěž. Cílem je, aby šla každá
změna ověřit objektivně, nejen hraním. Texty nápovědy v aplikaci se navíc porovnávají s tím, co
server skutečně dělá - audit v říjnu 2026 našel a opravil 14 nesouladů ve všech deseti jazycích. V listopadu
prošel server nezávislý audit ve 13 sekcích a každý závažný nález má teď svůj test.
