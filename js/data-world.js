// ============================================================================
// CIUSZKI DLA MAMUSI — WORLD DATA, QUESTS, PET FOOD, INSTAGRAM & 5-HORSE RACE
// ============================================================================
// Sugar Mommy: 22 lata, fryzura wolf cut (ukryty opis w kodzie)
// Gertruda: Zła matka Roszpunki (ukryty opis w kodzie)
// Caitlyn: Piltover — Arcane (ukryty opis w kodzie)
// Joe: Stalker wzorowany na Joe Goldbergu z serialu „You” na Netflixie — tajemniczy księgarz z obsesją (ukryty opis w kodzie)
// Violet: Vi z serialu „Arcane” — tajna postać odblokowywana przy 100 reputacji z Caitlyn (ukryty opis w kodzie)
// Leon: Leon S. Kennedy z Resident Evil Requiem — odblokowywany przy 5 poziomie ogólnym (ukryty opis w kodzie)

window.GameWorld = (function () {
  const GAME_VERSION = '2.17.2';

  const CHANGELOG = [
    {
      version: '2.17.2',
      date: '2026-12-16, 12:12',
      title: 'Aktywacja Kanału Discord w Formularzu „💡 Pomysły”',
      changes: [
        'Formularz „💡 Pomysły” jest teraz na stałe połączony z bezpiecznym kanałem Discorda — każda wysłana propozycja zmiany, nowego ubrania, dialogu lub zgłoszenie błędu trafia od razu na Discorda bez żadnej dodatkowej konfiguracji!'
      ]
    },
    {
      version: '2.17.1',
      date: '2026-12-16, 00:30',
      title: 'Obsługa Google Apps Script dla Formularza „💡 Pomysły”',
      changes: [
        'Formularz „💡 Pomysły” obsługuje teraz bezproblemowo darmowe proxy Google Apps Script (https://script.google.com/macros/s/.../exec) bez błędów CORS — wystarczy zwykłe konto Google, bez Cloudflare i bez podawania karty!'
      ]
    },
    {
      version: '2.17.0',
      date: '2026-12-15, 23:40',
      title: 'Formularz „💡 Pomysły” — Wysyłanie Propozycji i Zgłoszeń na Discorda',
      changes: [
        'Dodano przycisk „💡 Pomysły” na górnym pasku HUD oraz w menu „⚙️ Ustawienia” — możesz teraz bezpośrednio z gry zgłaszać pomysły na nowe ubrania, funkcje, dialogi, zmiany balansu lub błędy!',
        'Formularz obsługuje wybór kategorii, opcjonalny podpis, automatyczne dołączanie wersji gry i typu urządzenia, historię wysłanych propozycji, limit anty-spamowy oraz bezpieczną wysyłkę przez proxy (Cloudflare Worker) prosto na kanał Discorda.'
      ]
    },
    {
      version: '2.16.0',
      date: '2026-12-11, 18:15',
      title: 'Creepy Komentarze na Instagramie, Niepokojące SMS-y & Adekwatne Odpowiedzi',
      changes: [
        'Dodano 12 mrocznych, niepokojących komentarzy od anonimowych podejrzanych kont na Instagramie oraz 10 nowych, przyprawiających o ciarki komentarzy od Joe — każdy z kilkoma adekwatnymi opcjami odpowiedzi (wezwanie ochrony, blokada, twarda granica lub ostrożna reakcja)!',
        'Dodano 14 nowych, przerażających wiadomości SMS w Królewskim Telefonie (zarówno z numerów zastrzeżonych / nieznanych, jak i od Joe) wraz z wieloma dopasowanymi przyciskami odpowiedzi zamiast jednego standardowego tekstu!',
        'Ulepszono także zabezpieczenie zapisanych i importowanych wiadomości SMS, aby nigdy nie wyświetlał się błąd „Odpowiedz: undefined”.'
      ]
    },
    {
      version: '2.15.1',
      date: '2026-12-11, 18:05',
      title: 'Cooldown 10–15 Minut dla Eventów Popularności na Instagramie',
      changes: [
        'Eventy Popularności na Instagramie nie pojawiają się już jeden bezpośrednio po drugim — po każdym zakończonym evencie (również przy przekroczeniu kilku progów naraz) obowiązuje losowy cooldown 10–15 minut!'
      ]
    },
    {
      version: '2.15.0',
      date: '2026-12-11, 18:05',
      title: 'Złe Zakończenia Wydarzenia Specjalnego Joe 100% Obsesji (Szklana Klatka!)',
      changes: [
        'Dodano możliwość trafienia na 💀 Złe Zakończenie we wszystkich 3 wariantach wydarzenia specjalnego Joe 100% Obsesji (Księgarnia, Opuszczona Oranżeria oraz Zatrzymana Winda)!',
        'Zbyt lekkomyślne wybory — takie jak zbytnie zaufanie Joe i wejście na zaplecze, zbyt wczesne zdradzenie wezwania pomocy lub chciwość podczas ucieczki — mogą zakończyć się uwięzieniem w słynnej Szklanej Klatce!',
        'Złe zakończenie ma realne konsekwencje: strata monet i biletu kasyna, spadek reputacji, utrzymanie wysokiej obsesji Joe (80%+), przerażający SMS oraz skandal w Plotkarze Pałacowej.'
      ]
    },
    {
      version: '2.14.0',
      date: '2026-12-11, 17:50',
      title: 'Złote Prezenty Specjalne dla Każdej Postaci & +33 Nowe Dialogi',
      changes: [
        'Zamieniono wszystkie prezenty otrzymywane od postaci z różowego złota na klasyczne, lśniące złoto!',
        'Każda postać w grze ma teraz własny specjalny złoty prezent, który odblokowuje się w Garderobie po spełnieniu jej warunku — w zakładce każdej postaci widać też aktualny status jej specjalnego prezentu!',
        'Dodano 33 zupełnie nowe dialogi rozłożone na wszystkie postacie w pałacu (rozmowy na każdym etapie znajomości, nowe riposty i nowe wątki!).'
      ]
    },
    {
      version: '2.13.1',
      date: '2026-12-11, 17:42',
      title: 'Naturalne, Wyraziste Odcienie Blondu (Bez Siwizny i Bez Jaskrawej Żółci)',
      changes: [
        'Skalibrowano paletę wszystkich fryzur blond oraz ich wariantów kolorystycznych (Szampański, Waniliowy, Miodowy, Karmelowy, Piaskowy i Truskawkowy Blond) dokładnie pod naturalny odcień włosów lalki — włosy są teraz wyraźnie i szlachetnie blond, bez białego/siwego odcienia i bez przesadnej żółci!'
      ]
    },
    {
      version: '2.13.0',
      date: '2026-12-11, 17:35',
      title: 'Kozaki, Welony, Biżuteria z Różowego Złota, +90 Nowych Kreacji, Eventy Popularności, Nowe Scenariusze Joe & Ulepszone Zwierzaki',
      changes: [
        'Ogromna rozbudowa Garderoby: dodano po 5 zupełnie nowych przedmiotów do KAŻDEJ z 18 kategorii (łącznie +90 nowych kreacji!) oraz rozbudowano warianty kolorystyczne tak, aby żaden kolor ani odcień się na sobie nie pokrywał!',
        'Nowe kategorie graficzne Haute Couture: dodano dopasowane kozaki za kolano i sznurowane botki na szpilce w Butach, a także katedralne koronkowe welony w Dodatkach do włosów!',
        'Biżuteria w kolorze Różowego Złota: dodano nowe ozdoby z różowego złota w Garderobie oraz 3 ekskluzywne klejnoty z różowego złota otrzymywane w prezencie od postaci po osiągnięciu wysokiej relacji lub Oficjalnego Związku!',
        'Poprawiono grafikę sukien balowych i spódnic midi (usunięto wcięcia po dłoniach po bokach materiału — teraz suknie mają idealnie ciągłe fałdy!) oraz ochłodzono odcienie blond włosów, aby wyglądały znacznie naturalniej i mniej żółto.',
        'Rozbudowano wątek Joe: dodano 10 nowych, bardziej zachęcających i intrygujących dialogów z atrakcyjnymi nagrodami (monety, bilety i diamenty) oraz 2 zupełnie nowe, w pełni rozgałęzione warianty wydarzenia specjalnego 100% Obsesji (Nocna Burza w Opuszczonej Oranżerii oraz Zatrzymana Winda na 40. Piętrze)!',
        'Dodano interaktywne Eventy Popularności związane z rozwojem Instagrama (sesje okładkowe, Paryski Tydzień Mody, kontrakty ambasadorskie, czerwony dywan, paparazzi i ekskluzywne afterparty).',
        'Zadania specjalne Pełnia Uczuć (VIP) pojawiają się teraz tylko JEDEN raz przy wejściu na dany próg relacji (i mogą wrócić jedynie po ponownym wejściu na ten próg). Usunięto też wszystkie podpowiedzi ujawniające, kiedy pojawiają się Tajne Spotkania w Ciemno.',
        'Ulepszono mechanikę zwierzaków: nakarmienie do pełna (100%) nigdy nie wywołuje już choroby — przekarmienie ostrzega najpierw przy próbie karmienia zupełnie najedzonego pupila! Dodano również możliwość nadawania zwierzakom własnych imion.'
      ]
    },
    {
      version: '2.12.5',
      date: '2026-12-08, 21:05',
      title: 'Zbalansowana Zazdrość Rywali (10% Szans na Wykrycie Mniejszych Interakcji)',
      changes: [
        'Zmieniono mechanikę zazdrości rywali przy mniej ważnych flirciarskich interakcjach (wręczenie róży, flirciarska odpowiedź w dialogu, wyjście na randkę czy wyjście VIP): zamiast automatycznej utraty reputacji za każdym razem, zazdrosna postać ma teraz 10% szans, że w ogóle się o tym dowie — i dopiero wtedy tracisz reputację (z czytelnym powiadomieniem)!',
        'Zaktualizowano opisy zazdrości na ekranach postaci, aby jasno informowały o 10% szansie na wykrycie.'
      ]
    },
    {
      version: '2.12.4',
      date: '2026-12-08, 20:48',
      title: 'Głęboka Optymalizacja Garderoby: 60 FPS Przełączanie Kategorii, Natychmiastowe Miniatury i Zero Zacięć',
      changes: [
        'Oddzielono szybkie kolorowanie miniatur Garderoby (bezpośrednio w rozmiarze HiDPI 280×224 = 17× mniej pikseli niż 848×1264!) od pełnej sceny lalki — koniec z zacinaniem podczas otwierania kategorii i przewijania!',
        'Dodano kolejkę generowania miniatur z limitem 5,5 ms na klatkę (60 FPS) oraz własny cache gotowych miniatur (powrót do kategorii jest natychmiastowy: ~0,04 ms na kartę!).',
        'Przyspieszono wykrywanie granic ubrań 64-krotnie (wspólny miniaturowy bufor 106×158 zamiast pełnoekranowego odczytu 848×1264 przy każdej karcie).',
        'Pasek kategorii Garderoby nie przebudowuje się już przy każdej zmianie kategorii (zachowuje pozycję przewijania na telefonie i tablecie), kliknięta karta podświetla się w tej samej klatce co lalka, a na kartach usunięto przeskoki przewijania content-visibility.'
      ]
    },
    {
      version: '2.12.3',
      date: '2026-12-08, 20:35',
      title: 'Jakość HiDPI Retina dla Miniatur i Ubrań + Ciasny Cache Pamięci Canvas (Komputer, Tablet & Telefon)',
      changes: [
        'Przywrócono pełną, oryginalną rozdzielczość 848×1264 dla wszystkich ubrań, fryzur, butów, biżuterii, okularów i baz lalki przy bezstratnej kompresji Gray+Alpha — koniec z rozmytymi miniaturkami kolczyków, naszyjników, okularów i szpilek!',
        'Ulepszono silnik Canvas 2D do pełnej ostrości HiDPI Retina (skalowanie devicePixelRatio aż do 2×: scena 720×1080 / 600×900 oraz miniatury 280×224 z filtrowaniem high-quality smoothing).',
        'Wprowadzono automatyczne wykrywanie ciasnych granic obiektu (auto tight-bounds) przy kolorowaniu warstw — kolczyki, buty, okulary i naszyjniki zajmują teraz 30×–80× mniej pamięci RAM w cache Canvas i kolorują się błyskawicznie nawet na słabszych telefonach i tabletach!'
      ]
    },
    {
      version: '2.12.2',
      date: '2026-12-08, 20:18',
      title: 'Nowy Silnik Canvas 2D do Ubierania Lalki — Koniec Lagów w Garderobie!',
      changes: [
        'Przepisano renderowanie głównej lalki oraz miniatur w Garderobie na sprzętowo akcelerowany silnik Canvas 2D ze wspólnym cache pokolorowanych warstw (tintedCache) — zamiast 15–21 ciężkich filtrów SVG przeliczanych przez CPU przy każdym kliknięciu!',
        'Każda widoczna miniatura w Garderobie automatycznie rozgrzewa gotową warstwę w pamięci RAM, dzięki czemu kliknięcie ubrania, fryzury, butów lub wariantu koloru maluje lalkę natychmiast w tej samej klatce (< 2 ms) bez zacięć na telefonach, tabletach i komputerach!',
        'Usunięto pełnoekranowe rozmycia <feDropShadow> na pojedynczych warstwach ubrań i zastąpiono 50+ osobnych listenerów w Garderobie jedną szybką delegacją zdarzeń.'
      ]
    },
    {
      version: '2.12.1',
      date: '2026-12-08, 20:05',
      title: 'Optymalizacja Mobilna (Telefony & Tablety): 4× Mniejsze Zasoby, Natychmiastowy Dotyk i Płynne 60 FPS',
      changes: [
        'Zmniejszono łączny rozmiar wszystkich grafik gry o 75,6% (z 25,9 MB do 6,3 MB!) przy zachowaniu pełnej ostrości Retina: tła pałacowe zamieniono na lekkie progresywne JPEG (-87%), zoptymalizowano portrety postaci (-93%) oraz wszystkie stroje, fryzury, skrzydła i pupile (-41% do -70%).',
        'Usunięto blokujące pobieranie wszystkich 6 teł naraz przy starcie gry — najpierw ładuje się wyłącznie aktywna scena i lalka, a pozostałe tła doczytują się w tle po bezczynności.',
        'Dodano natychmiastową reakcję na dotyk na telefonach i tabletach (touch-action: manipulation, brak 300ms opóźnienia, brak zacinających się efektów hover, szybki efekt naciśnięcia oraz wygodne poziomo przewijane paski zakładek i kategorii garderoby).',
        'Wprowadzono leniwe dogrywanie miniatur garderoby (IntersectionObserver), paginację starszych postów na Instagramie, wstrzymywanie ciężkich timerów w nieaktywnej karcie oraz wyłączenie ciężkich efektów rozmycia GPU (backdrop-filter, cienie SVG, pływające iskierki) na ekranach dotykowych i mobilnych.'
      ]
    },
    {
      version: '2.12.0',
      date: '2026-12-08, 16:15',
      title: 'Losowe Opisy na Instagramie, Uniwersalny Podwójny Ratunek u Joe, Nowe Scenki Tajnych Spotkań & Detale Warkoczy',
      changes: [
        'Instagram: jeśli opublikujesz zdjęcie bez własnego opisu, gra automatycznie wylosuje stylowy opis z nowej puli, a część postaci w komentarzach odniesie się bezpośrednio do tego wylosowanego opisu!',
        'Wydarzenie 100% Obsesji Joe: rozszerzono mechanikę podwójnej odsieczy na WSZYSTKIE odblokowane postacie ratujące (Mamusia, Caitlyn oraz kolejne postacie — również wszystkie, które pojawią się w przyszłości)! Wybór dwóch różnych osób w kroku 1 i 2 sprawi, że na miejscu pojawią się obie jednocześnie, a niewybrana osoba straci -5 reputacji.',
        'Tajne Spotkania w Ciemno: dodano nową opcję rozczarowania („liczyłam, że to zaproszenie od kogoś innego”) z unikalnymi rozgałęzieniami dialogowymi dla każdej postaci (od czułego rozładowania napięcia aż po chłodne odejście ze spadkiem reputacji).',
        'Tajne Spotkania w Ciemno: Joe może teraz pojawić się jako niespodziewany autor zaproszenia (zawsze po odblokowaniu), ale wtedy znikają wszystkie romantyczne opcje — zamiast nich pojawiają się wyłącznie przerażone, nieufne i niezadowolone reakcje z napiętym finałem ucieczki!',
        'Ulepszono detale włosów w obu warkoczach (Warkocz Roszpunki oraz Dwa Długie Warkocze): drobniejsze jedwabiste pasma, trójwymiarowy splot, naturalny przedziałek na czubku głowy, miękkie kosmyki przy twarzy oraz puszyste, cieniowane końcówki pod kokardami.'
      ]
    },
    {
      version: '2.11.1',
      date: '2026-12-08, 14:05',
      title: 'Optymalizacja Wydajności SVG, Szybsze Zakładanie Ubrań & Poprawki UI/Pauzy',
      changes: [
        'Wprowadzono globalny współdzielony bank filtrów SVG oraz cache pełnych stylizacji — koniec z powielaniem filtrów w Instagramie, Lookbooku i Garderobie (ogromna redukcja obciążenia przeglądarki i płynniejsze przewijanie)!',
        'Przebudowano odświeżanie lalki na scenie: przy zakładaniu ubrań aktualizowane są wyłącznie zmienione warstwy zamiast przeładowywania całej lalki, a Lookbook ładuje zapisane stylizacje w jednym kroku.',
        'Dodano inteligentne pomijanie zbędnych przerysowań zakładek przy tickach w tle oraz CSS content-visibility dla kart w Garderobie, Lookbooku, Butiku i na Instagramie.',
        'Poprawiono drobne usterki wykryte w testach: ucinanie plakietki pupila przy prawej krawędzi sceny, nakładanie się stosu powiadomień (limit 2 widocznych toastów), brakującą kropkę na zakładce przy Wydarzeniach VIP, etykiety dialogów stopni VIP oraz pełne zamrażanie wszystkich timerów podczas Pauzy.'
      ]
    },
    {
      version: '2.11.0',
      date: '2026-12-08, 13:20',
      title: 'Stopnie Związku VIP (Dialogi, Eventy i Zadania), Podwójny Finał u Joe, Diamentowy Salon & Balans Cen',
      changes: [
        'Stopnie oficjalnego związku VIP (💕 Oficjalna Para 250+, 💍 Bratnie Dusze 340+, 👑 Wieczna Miłość 450+) odblokowują teraz własne unikalne kwestie dialogowe, specjalne interaktywne Wydarzenia VIP oraz ekskluzywne zadania przypisane wyłącznie do odblokowanego stopnia!',
        'Awans na Bratnie Dusze i Wieczną Miłość wywiera teraz jeszcze wyraźniejszy wpływ na pozostałe postacie w pałacu (nowe zazdrosne kwestie odnoszące się do tego stopnia, fale emocji, reakcje w Plotkarze Pałacowej, SMS-ach i wzrost obsesji Joe)!',
        'Wydarzenie 100% Obsesji Joe: jeśli w 1. i 2. kroku wyślesz sygnał zarówno do Mamusi, jak i do drugiego ratownika, na miejscu pojawiają się OBOJE jednocześnie — musisz wybrać, do kogo pobiegniesz, a niewybrana osoba traci -5 reputacji!',
        'Dodano nowe sposoby wydawania Diamentów 💎: wybrane najbardziej luksusowe akcesoria w Garderobie (tiary, kolie, korony, żyrandole, okulary couture) kosztują teraz zarówno monety, jak i diamenty, a w zakładce 🥂 Spa & Butik otwarto zupełnie nowy 💎 Diamentowy Salon VIP!',
        'Lekko zwiększono ceny ubrań, akcesoriów, pupili, karmy oraz usług w Spa & Butiku dla jeszcze bardziej satysfakcjonującej ekonomii.'
      ]
    },
    {
      version: '2.10.0',
      date: '2026-12-08, 12:25',
      title: 'Nowe Zasady Związku VIP (< 200 Rep), Cooldown Prezentów & Rywalizacja o Serce Caitlyn',
      changes: [
        'Oficjalny związek (VIP) wygasa automatycznie, jeśli reputacja z partnerem spadnie poniżej 200 pkt — w odróżnieniu od ręcznego zerwania lub odmowy, reputacja NIE spada poniżej zera! Gdy znów osiągniesz 250 rep, postać ponownie zapyta Cię o zostanie parą.',
        'Gdy nie jesteś już w oficjalnym związku, pozostałe postacie przestają okazywać zazdrość o oficjalny związek!',
        'W Luksusowym Butiku Prezentów wprowadzono wspólny 5-minutowy cooldown na zakup prezentów — po kupieniu dowolnego prezentu trzeba odczekać 5 minut przed kolejnym.',
        'Rozbudowano wątek rywalizacji o serce Caitlyn: dodano nowe kwestie radości, gdy jesteś w oficjalnym związku z Mamusią, dialogi o pocieszaniu Caitlyn oraz regularne interakcje między nimi ujawniane w powiadomieniach i Plotkarze Pałacowej!'
      ]
    },
    {
      version: '2.9.0',
      date: '2026-12-08, 12:00',
      title: 'Królewska Ruletka w Kasynie, Nakrycie przez Caitlyn, Nowe Tajne Spotkania (od Poz. 10) & Balans Prezentów',
      changes: [
        'Dodano zupełnie nową grę w Kasynie: 🎯 Królewska Ruletka z animowanym europejskim kołem i wirującą kulką! Wejście kosztuje 1 bilet kasyna, a wygrane i przegrane są identyczne jak w Wyścigach Konnych (+30 / -30 monet z bonusem pupila)!',
        'Dodano mechanikę nakrywania nas na flircie przez Caitlyn! Gdy Caitlyn nakryje Cię na czułościach z kimś innym, tracisz reputację — jeśli jednak przyłapie Cię na flircie z Mamusią, kara reputacji jest wyraźnie łagodniejsza!',
        'Rozbudowano Tajne Spotkania w Ciemno o 5 zupełnie nowych luksusowych lokalizacji (łącznie 8 miejsc: Prywatny Jacht, Biblioteka z Kominkiem, Złota Karuzela, Galeria przy Świecach, Królewska Winnica i więcej), bogatsze dialogi dla każdej postaci oraz po 4 wybory na każde spotkanie!',
        'Odświeżono zasady Tajnych Spotkań w Ciemno — teraz pojawiają się niespodziewanie i całkowicie z zaskoczenia!',
        'Lekko zmniejszono przyrost reputacji z prezentów kupowanych w Luksusowym Butiku Prezentów (+8 / +15 / +24 rep) dla jeszcze lepszego balansu rozgrywki.'
      ]
    },
    {
      version: '2.8.2',
      date: '2026-12-08, 11:38',
      title: 'Poprawka Przycisków Odpowiedzi w Telefonie',
      changes: [
        'Naprawiono wyświetlanie „Odpowiedz: undefined” w nowych wiadomościach SMS (po prezentach ze Spa & Butiku, Wielkim Geście Pojednania i akcjach ratunkowych) — teraz każda wiadomość ma właściwą treść odpowiedzi i działa także dla już zapisanych SMS-ów!'
      ]
    },
    {
      version: '2.8.1',
      date: '2026-12-08, 11:33',
      title: 'Usunięcie Fryzury Krótki Francuski Bob',
      changes: [
        'Usunięto fryzurę Krótki Francuski Bob z Garderoby (u graczy, którzy mieli ją założoną, następuje automatyczne bezpieczne przełączenie na Platynowe Fale Hollywood).'
      ]
    },
    {
      version: '2.8.0',
      date: '2026-12-08, 11:20',
      title: 'Nowy Francuski Bob, Spa & Butik na Monety, Nowe Ścieżki Wydarzenia Joe, Plotki & Odbudowa Reputacji',
      changes: [
        'Przebudowano fryzurę Krótki Francuski Bob do lekkiego, warstwowego paryskiego cięcia z naturalnym ruchem i piórkowanymi końcówkami (zero efektu hełmu)!',
        'Dodano zupełnie nową zakładkę 🥂 Spa & Butik — luksusowe aktywności pozwalające wydawać zgromadzone monety na zabiegi Spa, sesje okładkowe Vogue, prezenty zwiększające reputację wybranej postaci, wymianę monet na diamenty/bilety kasyna oraz organizację Królewskiego Balu Charytatywnego!',
        'Rozbudowano wydarzenie specjalne przy 100% Obsesji Joe o nowe wybory i pełne rozgałęzione ścieżki fabularne prowadzące do dramatycznej akcji ratunkowej Mamusi oraz tajnego agenta!',
        'Rozdzielono dodawanie i odejmowanie reputacji w panelu God Mode osobno dla każdej postaci!',
        'Gdy wybierzesz inną postać niż Mamusia na swojego aktualnego Faworyta, mechanika nakrycia przez Mamusię podczas flirtu nie działa już na tego wybranego faworyta!',
        'Dodano 20 zupełnie nowych plotek w Plotkarze Pałacowej — zarówno o wszystkich postaciach z gry, jak i barwnych gościach spoza pałacu!',
        'Dodano specjalny panel interakcji „Zaczep i Spróbuj się Pogodzić” aktywny przy reputacji poniżej -50, dzięki któremu możesz aktywnie przepraszać i znacznie szybciej wygrzebać się z głębokiego minusu!'
      ]
    },
    {
      version: '2.7.1',
      date: '2026-12-08, 10:55',
      title: 'Automatyczne Ukrywanie Podstawowej Bielizny pod Luksusową Bielizną',
      changes: [
        'Gdy założysz dowolny komplet bielizny lub gorset z kategorii Bielizna, domyślna kremowa bielizna bazowa lalki automatycznie znika, więc koronkowe dekolty i wycięcia prezentują się czysto i naturalnie bez żadnych wystających krawędzi!',
        'Po zdjęciu bielizny lalka natychmiast wraca do swojej domyślnej kremowej bazy.'
      ]
    },
    {
      version: '2.7.0',
      date: '2026-12-08, 10:45',
      title: 'Połączone Warkocze, Buty AI Haute Couture & 23 Nowe Dodatki, Biżuteria i Okulary!',
      changes: [
        'Połączono fryzury z warkoczami (Królewski Warkocz z Kwiatami oraz Dwa Delikatne Warkoczyki Wróżki) płynnie i naturalnie z głową — włosy spływają teraz jedną spójną, jedwabistą linią zza uszu i karku wprost w sploty bez żadnych przerw!',
        'Całkowicie przebudowano buty do jakości AI haute couture: rzeźbione szpilki w szpic z kryształową klamrą i lakierowaną podeszwą, delikatne sandałki z podwójnymi paskami wysadzanymi kryształkami oraz 3 zupełnie nowe pary satynowych szpilek z przestrzenną jedwabną kokardą!',
        'Dodano 5 nowych modeli okularów haute couture (złote i czarne awiatorki, okrągłe okulary retro glamour oraz motylkowe okulary Dior z wariantami kolorystycznymi)!',
        'Dodano 5 nowych luksusowych naszyjników (cesarska kolia galowa z 7 klejnotami, trzywarstwowy naszyjnik kaskadowy oraz kryształowy motyl wróżki z wariantami)!',
        'Dodano 5 nowych modeli kolczyków haute joaillerie (kryształowe żyrandole balowe, rzeźbione serca z rubinem oraz gwiezdno-księżycowe kolczyki nocne)!',
        'Dodano 5 nowych dodatków na głowę (aksamitna opaska z perłami, paryski beret haute couture z broszką oraz olśniewająca Aureola Bogini Gwiazd)!'
      ]
    },
    {
      version: '2.6.1',
      date: '2026-12-07, 22:05',
      title: 'Błyskawiczna Reakcja Kliknięć & Optymalizacja Silnika Graficznego',
      changes: [
        'Usunięto problem gubienia kliknięć — zdarzenia w tle (zegary, potrzeby pupili) nie przebudowują już przycisków w trakcie wciskania myszki lub dotyku!',
        'Usunięto ciężkie, zdublowane filtry tekstur SVG (feImage) z miniaturek Garderoby oraz warstw AI, dodano pamięć podręczną miniaturek i zlikwidowano podwójne przerysowywanie całej strony przy każdym kliknięciu.',
        'Dodano inteligentne aktualizowanie Garderoby, lalki na scenie, pasków zakładek i zadań tylko wtedy, gdy ich zawartość faktycznie się zmieniła, oraz leniwe renderowanie zamkniętych paneli Powiadomień i Telefonu.',
        'Zoptymalizowano zapis stanu gry (bez blokowania przeglądarki przy szybkim klikaniu ubrań i opcji).'
      ]
    },
    {
      version: '2.6.0',
      date: '2026-12-07, 21:45',
      title: 'Jednolite Naturalne Fryzury, Eskalująca Zazdrość, Zazdrosny Joe & Pływające Tajne Spotkania',
      changes: [
        'Przebudowano wszystkie 12 fryzur w jedną spójną, pełną całość bez prześwitów i dziur oraz obniżono i wyszczuplono górną linię włosów tak, aby głowa lalki miała idealne, całkowicie naturalne proporcje!',
        'Zmiana faworyta na inną osobę wywołuje teraz znacznie silniejszą karę — porzucony faworyt spada z reputacją aż do etapu Randki (ok. 105 rep)!',
        'Wprowadzono eskalującą zazdrość między postaciami: z każdym kolejnym etapem Twojego związku z jedną osobą (Randki → Bliskość → Oficjalna Para → wyższe stopnie VIP) pozostałe postacie odczuwają coraz większą zazdrość i nakładają coraz dotkliwsze minusy reputacji!',
        'Gdy wejdziesz w oficjalny związek z jakąkolwiek postacią, również Joe wpada w chorobliwą zazdrość i odblokowuje serię nowych, zaborczych kwestii dialogowych!',
        'Tajne Spotkania w Ciemno odblokowują się teraz już przy 200 reputacji u jakiejkolwiek postaci, a ich powiadomienie pływa w prawym dolnym rogu ekranu i nie znika, dopóki nie podejmiesz z nim interakcji!',
        'Dodano kilkadziesiąt nowych dialogów i rozbudowanych 4-opcjowych odpowiedzi każdego rodzaju (poznawcze, ciepłe, namiętne, VIP, zazdrosne, faworyta, odbudowy po chłodzie oraz riposty rywalek) dla wszystkich postaci!'
      ]
    },
    {
      version: '2.5.1',
      date: '2026-12-07, 21:15',
      title: 'Bolerko & Hiszpanka Haute Couture + Malarskie Fryzury 3D',
      changes: [
        'Przebudowano bolerko do pełnej jakości AI haute couture: dopasowane rękawy 3/4, jedwabisty połysk, miękkie puszyste futerko wzdłuż kołnierza i mankietów oraz delikatne perłowe zdobienia!',
        'Przebudowano hiszpankę do pełnej jakości AI haute couture: odkryte ramiona Bardot, dwuwarstwowa falbana z koronkowym wykończeniem, gorsetowa talia z haftem i przestrzenna satynowa kokardka!',
        'Zupełnie od nowa namalowano wszystkie 12 fryzur blond w wysokiej rozdzielczości: naturalnie zaokrąglona korona dopasowana idealnie do głowy lalki, wielowarstwowe jedwabiste pasma włosów, miękkie fale, realistyczne warkocze, koczki i naturalny połysk!'
      ]
    },
    {
      version: '2.5.0',
      date: '2026-12-07, 18:45',
      title: 'Głęboki System Faworyta, Rozstania, Zazdrość, Kary Pupili & Buty/Dodatki 3D',
      changes: [
        'Wybór faworyta ma teraz realny wpływ na całą rozgrywkę: odblokowuje ekskluzywne kwestie dialogowe, wyjątkowy gest faworyta, specjalne Zadania Faworyta oraz premie do nagród (+15% monet, +2 💎 z zadań i +10% reputacji)!',
        'Zmiana faworyta na inną osobę wywołuje teraz wyraźne konsekwencje: porzucony faworyt traci reputację i reaguje rozczarowanymi, zazdrosnymi lub smutnymi dialogami, a nowy faworyt cieszy się z wyboru pełnymi dumy kwestiami!',
        'Dodano możliwość zakończenia oficjalnego związku (z takim samym skutkiem jak odmowa wyznania: spadek reputacji na -100 i chłodny dystans). Wejście w oficjalny związek z kimś innym niż Mamusia wywołuje jej ostrą reakcję, spadek reputacji na minus i zazdrość pozostałych postaci!',
        'Rozbudowano mechanikę nakrywania nas przy flirtach, zwiększono agresywność zazdrosnej rywalki po faworyzowaniu lub związku z jej bliską osobą oraz dodano kilkadziesiąt nowych dialogów dla każdej postaci (w tym riposty z Gertrudą)!',
        'Niezadbany (głodny, smutny lub chory) pupil nakłada teraz ujemne kary w swojej statystyce — dbaj o swojego zwierzaka regularnie!',
        'Przebudowano wszystkie buty, okulary, biżuterię i dodatki do wysokiej jakości studyjnych nakładek 3D oraz jeszcze dokładniej dopasowano okulary i dodatki do włosów do modelu głowy lalki!'
      ]
    },
    {
      version: '2.4.1',
      date: '2026-12-07, 15:50',
      title: 'Priorytet Serca & Konsekwencje Odmowy Randek',
      changes: [
        'Dodano system Priorytetu Serca: Mamusia jest wyraźnie wyróżniona jako Twój domyślny główny priorytet w pałacu (w górnym pasku, menu i jej zakładce), ale jeśli się postarasz i zdobędziesz 150 reputacji u innej postaci, możesz zdecydować się faworyzować właśnie ją (+10% dodatkowej reputacji u wybranego priorytetu)!',
        'Odrzucenie zaproszenia na randkę niesie teraz konsekwencję — zapraszająca postać jest zawiedziona, a Ty tracisz -5 reputacji.'
      ]
    },
    {
      version: '2.4.0',
      date: '2026-12-07, 14:25',
      title: 'Nowa Postać w Pałacu, Event Zostania Parą, Popularność IG & NPC, Efekty Pupili, Pauza, Koło 10x & Szlif Garderoby',
      changes: [
        'Do pałacu przybyła kolejna postać — poznaj ją w trakcie swojej przygody!',
        'Dodano oficjalny event z prośbą o zostanie parą przy progu Pełni Uczuć VIP (250 rep): możesz zaakceptować i odblokować związek VIP albo odmówić — wtedy reputacja spada na -100, postać staje się chłodna, a powrót powyżej zera wymaga cierpliwego przepraszania i zaczepiania!',
        'Podniesiono progi reputacji (1. randka: 100, Poziom Bliskości i fabularne: 150, Pełnia Uczuć VIP: 250) oraz zwiększono trudność wbijania poziomów doświadczenia.',
        'Dodano Popularność oraz liczbę Obserwujących na Instagramie, a zdjęcia mogą teraz komentować również barwne postacie NPC z pałacu! Joe zaczyna Cię zaczepiać dopiero po osiągnięciu 30 Popularności na IG lub 4. poziomu.',
        'Rozbudowano charakter postaci: 10 nowych rozmów z Mamusią (z ciepłymi pochwałami i reakcjami pełnymi dumy), zazdrosne dialogi i reakcje postaci przy wspominaniu o innych oraz bardziej wymagające zadania od buntowniczki.',
        'W Wydarzeniu Specjalnym Joe (100% obsesji) kolejne sceny i opcje wyboru rozgałęziają się teraz dokładnie według Twojej pierwszej decyzji! Tajne Spotkania w Ciemno pojawiają się już wyłącznie jako powiadomienia i w Centrum Powiadomień (z 5% szansą wpadki u Mamusi, jeśli zjawi się Caitlyn).',
        'Każdy z 6 pupili posiada teraz własny, unikalny efekt (monety, EXP, reputacja, obserwujący IG, kasyno lub diamenty) z opisem widocznym na karcie i po najechaniu na „Efekt pupila”.',
        'Dodano przycisk Pauzy gry w górnym pasku, kręcenie 10x naraz w Kole Fortuny za 10 biletów, wymóg zakupu stroju przed oddaniem zadania oraz usunięto powiadomienia o zakupie karmy i akcjach God Mode.',
        'Naprawiono pionową przerwę w spodniach dzwonach, przeprojektowano bolerko i bluzkę hiszpankę z falbankami oraz ulepszono jakość i dopasowanie fryzur, butów, biżuterii i dodatków do sylwetki lalki!'
      ]
    },
    {
      version: '2.3.0',
      date: '2026-12-07, 12:55',
      title: 'Zdarzenie Specjalne Joe 100%, Rozbudowana Pełnia Uczuć 200+, Tajne Spotkania, Profil IG & Balans',
      changes: [
        'Dodano wieloetapowe Wydarzenie Specjalne u Joe po osiągnięciu 100% obsesji — Twoje decyzje w zamkniętej księgarni prowadzą do jednego z 4 zupełnie różnych zakończeń i nagród!',
        'Podniesiono progi etapów relacji: pierwsza randka od 75 reputacji, Poziom Bliskości i zadania fabularne od 90 reputacji, a Pełnia Uczuć VIP od 200 reputacji!',
        'Do momentu uzyskania Poziomu Bliskości (90 reputacji) Mamusia i Caitlyn nie wysyłają już flirtujących wiadomości w Telefonie ani mocno flirciarskich komentarzy na Instagramie.',
        'Rozbudowano relacje po osiągnięciu Pełni Uczuć (200+ reputacji): kolejne stopnie głębokiego związku, czułe gesty, Tajne Spotkania w Ciemno (nie wiesz, z kim idziesz aż do przybycia na miejsce!) oraz ekskluzywne Zadania Specjalne z diamentami i epilogami.',
        'Na Instagramie dodano pełną edycję profilu: możesz zmienić swoją nazwę użytkownika (@nick) oraz zdjęcie profilowe (wybrać gotową ikonę, miniaturę swojej lalki albo wgrać własne zdjęcie z dysku)!',
        'Zmniejszono reputację zdobywaną na randkach do maksymalnie 10 punktów, poprawiono losowość w pierwszych 3 ruchach pojedynku z Gertrudą (koniec ze stałymi remisami!) oraz dodano lekkie jedzenie dla zwierzaków dające +5 najedzenia.',
        'Odświeżono portret tajemniczej postaci — ma teraz znacznie bardziej buntowniczy, uliczny charakter.'
      ]
    },
    {
      version: '2.2.0',
      date: '2026-12-04, 14:05',
      title: 'Naprawa Dodatków i Koron, Jakość Bielizny/Butów/Rękawiczek, Rozbudowany Telefon & Ulepszona Tajemnicza Postać',
      changes: [
        'Naprawiono błąd z filtrem SVG, przez który dodatki do włosów, okulary, kolczyki oraz korony w Królewskiej Garderobie i Garderobie Premium nie wyświetlały się w podglądzie ani na lalce — teraz wszystkie lśnią w pełnej jakości AI.',
        'Przeprojektowano majtki od bielizny, aby leżały całkowicie naturalnie i idealnie dopasowywały się do anatomii modelu lalki (z dopasowaną koronką i kokardką).',
        'Znacząco podniesiono jakość butów (architektoniczne szpilki z połyskiem lakieru, zdobione klamry i kryształowe broszki) oraz rękawiczek operowych (trójwymiarowe cieniowanie jedwabiu, delikatne marszczenia przy nadgarstku i misterna koronka Chantilly).',
        'Ulepszono portret tajemniczej postaci do jakości AI oraz rozbudowano jej uszczypliwe komentarze o możliwość odpowiadania (nowe uwagi pojawiają się co 5 minut).',
        'Usprawniono Telefon: wiadomości i plotki napływają teraz rzadziej, usunięto wyświetlanie ilości EXP przy odpowiedziach na wiadomości, a w Plotkarze Pałacowej pojawiło się 10 nowych artykułów o barwnych, fikcyjnych osobistościach ze świata pałacu!',
        'Usunięto zbędne uwagi techniczne w nawiasach z interfejsu gry.'
      ]
    },
    {
      version: '2.1.0',
      date: '2026-12-04, 13:20',
      title: 'Telefon & Plotkara Pałacowa, Rozbudowane Związki, Ubrania AI Haute Couture & Idealne Fryzury',
      changes: [
        'Dopasowano wszystkie rozpuszczone fryzury (poza lokami) ściśle do obrysu głowy lalki — włosy układają się teraz naturalnie i nigdzie nie wystają poza model głowy.',
        'Ulepszono do jakości AI haute couture wszystkie wskazane elementy garderoby: welurowe topy, hiszpanki, bluzki kopertowe, bolerka, dzwony, tiulowe i plisowane spódnice midi, luksusową bieliznę, fryzury, buty, biżuterię, okulary, dodatki do włosów i na rękę, kreację księżniczki Agrabahu, królewską suknię Śnieżki, peleryny oraz wszystkie korony.',
        'Dodano Telefon (📱 Telefon) w górnym pasku — co jakiś czas spływają na niego wiadomości od postaci ze świata gry oraz świeże artykuły z portalu plotkarskiego „Plotkara Pałacowa”.',
        'Rozbudowano relacje z postaciami: związki rozwijają się teraz etapami wraz z reputacją — na starcie rozmowy i upominki są subtelniejsze, od 50 reputacji postać zaprasza na pierwszą randkę i otwiera śmielsze dialogi, od 75 reputacji relacja wyraźnie się pogłębia (w tym zadania fabularne i bogatsze prezenty), a przy 100 reputacji osiągasz pełen zaawansowany poziom zażyłości i nagród!',
        'Dodano nową, tajemniczą postać do odkrycia w grze.'
      ]
    },
    {
      version: '2.0.0',
      date: '2026-12-03, 21:05',
      title: 'Stalker Joe, Ubrania AI Haute Couture, Warianty Ubrań, Rozpuszczone Fryzury & Inteligentny Instagram',
      changes: [
        'Dodano zupełnie nową postać — stalkera Joe (tajemniczy księgarz w czapce z daszkiem z własnym portretem AI, osobistą zakładką, klimatem dźwiękowym, poziomem obsesji, 16 dialogami, niepokojącymi podarunkami i komentarzami na Instagramie)!',
        'Wygenerowano przy użyciu AI dokładne, luksusowe ubrania haute couture idealnie dopasowane do sylwetki lalki (suknie balowe, syrenki, sukienki koktajlowe, góry i doły sukienek, żakiety, ramoneski, futerka, topy, spodnie cygaretki, palazzo oraz spódnice mini i ołówkowe).',
        'Dodano możliwość zmiany wariantów kolorystycznych i stylowych dla ponad 20 kultowych ubrań bezpośrednio na kartach w Garderobie oraz w panelu założonych elementów (warianty zapisują się także w Lookbooku i postach IG).',
        'Znacząco poprawiono jakość oraz tyły wszystkich rozpuszczonych fryzur poza lokami (wielowarstwowe jedwabiste pasma, naturalnie zwężane końcówki i świetliste refleksy).',
        'Rozbudowano rozmowy o 10 nowych dialogów z Mamusią (łącznie 30), 10 nowych z Caitlyn (łącznie 28) oraz 16 z Joe!',
        'Na Instagramie dodano opcję, dzięki której postacie (Mamusia, Caitlyn, Gertruda i Joe) reagują w komentarzach bezpośrednio na opis Twojego posta!',
        'Instagram — Caitlyn: odpowiedź flirtem na jej komentarz ma teraz 50% szans, że Mamusia go zauważy (pozostałe interakcje zachowują dotychczasowe szanse), a w każdym komentarzu Caitlyn dodano też nieoznaczoną bezpieczną odpowiedź bez reakcji Mamusi i bez utraty reputacji.'
      ]
    },
    {
      version: '1.9.1',
      date: '2026-12-03, 19:55',
      title: 'Idealne Dopasowanie Ubrań do Sylwetki, Spójny Warkocz & Ulepszony Dziennik Zmian',
      changes: [
        'Precyzyjnie dopasowano kroje wszystkich ubrań (topów, gorsetów, spodni skinny/palazzo/dzwonów, spódnic mini i ołówkowych, sukni syrenek, koktajlowych, kreacji Agrabahu oraz żakietów i ramonesek) do dokładnej klepsydrowej sylwetki lalki.',
        'Połączono ciasno wszystkie sploty warkocza („Królewski Warkocz z Kwiatami” oraz „Dwa Delikatne Warkoczyki Wróżki”), dodając ciągły rdzeń i mocniejsze zazębienie pasm bez żadnych przerw.',
        'Dwie najnowsze aktualizacje w Dzienniku Zmian podświetlają się teraz na zielono, a przy każdej dacie wyświetla się również dokładna godzina wydania.'
      ]
    },
    {
      version: '1.9.0',
      date: '2026-12-03, 19:48',
      title: 'Prawdziwe Warkocze, Naturalne Loki, Torebki z Rękawiczkami, Wymagania Kolorystyczne & IG',
      changes: [
        'Przeprojektowano warkocze („Królewski Warkocz z Kwiatami” i „Dwa Delikatne Warkoczyki Wróżki”) — wyglądają teraz jak prawdziwe zaplecione pasma zamiast nakładających się owali.',
        'Ulepszono jakość fryzur: wysmuklono „Długie Złote Loki Księżniczki” (koniec z efektem napuszonego hełmu) oraz zmiękczono przednie pasemka przy twarzy.',
        'Zwężono i wysmuklono spodnie w „Turkusowej Kreacji Księżniczki Agrabahu”.',
        'Dodano możliwość noszenia torebek razem z rękawiczkami operowymi (oraz bransoletkami) jednocześnie!',
        'Zadania nie są już uruchomione od razu na starcie gry, a ich wymagania odkrywają się dopiero po kliknięciu „Akceptuj zadanie” (z czystą etykietą bez dopisku czasu).',
        'Wzbogacono zadania o bardziej wymagające wytyczne kolorystyczne dla konkretnych elementów stroju.',
        'Wydłużono odstęp między rozmowami z Mamusią do 1 minuty oraz ukryto oznaczenia bezpiecznej odpowiedzi u Caitlyn, aby trzeba było ją rozpoznać po treści.',
        'Na Instagramie wszystkie odblokowane postacie (Mamusia, Caitlyn i Gertruda) mogą znowu komentować ten sam post jednocześnie, losując każdorazowo unikalny komentarz z 50 opcji.'
      ]
    },
    {
      version: '1.8.0',
      date: '2026-12-03, 17:01',
      title: 'Jakość AI Ubrań i Włosów, 50 Komentarzy IG, Bezpieczna Caitlyn, Live Timery & Balans',
      changes: [
        'Ubrania i fryzury zostały wzbogacone o malarskie tekstury AI (jedwabne pasma blond włosów, świetlisty atłas, brokat królewski i wielowarstwowe cieniowanie tkanin).',
        'Usunięto pończochy z gorsetów w kategorii Bielizna oraz przeniesiono rękawiczki operowe na niższą warstwę, aby leżały naturalnie pod resztą ubrań i kurtek.',
        'Dodano nowe dialogi z Mamusią (łącznie 20) i Caitlyn (łącznie 18) oraz system talii bez powtórzeń, dzięki czemu rozmowy nie powtarzają się.',
        'W każdej rozmowie z Caitlyn dodano bezpieczną opcję, na którą Mamusia nie reaguje i która nigdy nie zabiera reputacji.',
        'Rozbudowano Instagram o 50 zupełnie unikalnych komentarzy.',
        'Wszystkie liczniki czasu w grze (zadania, dialogi, róże, randki, fabularne, Gertruda) odliczają teraz płynnie na żywo bez konieczności zmiany zakładki.',
        'Zwiększono losowość i różnorodność wyborów Gertrudy w Kamień, Papier, Nożyce oraz uproszczono nagłówek jej wyzwania do samej nazwy wylosowanej gry.',
        'Wyścigi konne w Kasynie kosztują teraz 1 bilet kasyna za start.',
        'Dodano przycisk „Wyczyść” w Centrum Powiadomień.',
        'Zadania fabularne odblokowują się teraz przy 20 reputacji, a zaproszenia na randki z Mamusią i Caitlyn przy 50 reputacji.',
        'Usunięto animację przejścia teł za lalką — wybrane tło pojawia się od razu.'
      ]
    },
    {
      version: '1.7.0',
      date: '2026-12-03, 16:19',
      title: 'Akceptacja Questów, Pionowa Garderoba, Zdejmowanie Elementów, Więcej Dialogów & Balans Kasyna',
      changes: [
        'Questy od Mamusi i Caitlyn nie zaczynają się już w tle — najpierw klikasz „Akceptuj zadanie”, a dopiero potem rusza odliczanie.',
        'Wydłużono czas na wykonanie zadania do 10 minut, a regularne zadania od Mamusi pojawiają się teraz co 10 minut.',
        'Dodano podgląd wymagań aktywnych questów bezpośrednio na panelu lalki, dzięki czemu nie musisz wychodzić z Garderoby, aby sprawdzić co założyć.',
        'Przeprojektowano kategorie w Garderobie Królewskiej — są teraz pogrupowane tematycznie i ułożone pionowo od góry do dołu.',
        'Dodano listę założonych elementów przy panelu zapisu i zakupu stroju — kliknięcie wybranego elementu od razu go zdejmuje.',
        'Usunięto przycisk wyzywania Gertrudy — teraz tylko ona wyzywa Cię na pojedynek, a Ty musisz się bronić.',
        'Pikantna rozmowa z Mamusią i flirt z Caitlyn: odpowiedź postaci wyświetla się do pojawienia nowego dialogu (potem automatycznie znika), kolejność opcji wyboru jest losowo mieszana przy każdym nowym dialogu, dodano wiele nowych rozmów, a nagroda za świetną odpowiedź to 2 bilety kasyna.',
        'Black Jack wymaga teraz 1 biletu kasyna za rozpoczęcie rozdania.',
        'Góry i doły sukienek są teraz w pełni zaliczane do stroju galowego, a każde wymaganie w zadaniach dotyczy dokładnie jednej rzeczy (maksymalnie 4 wymagania na quest).',
        'Usunięto białą smugę z „Lodowej Sukni Królowej Śniegu” oraz poprawiono górę ramion w „Śnieżnobiałym bolerku ślubnym z perłami”, aby model lalki nigdzie nie wystawał.'
      ]
    },
    {
      version: '1.6.1',
      date: '2026-12-03, 14:45',
      title: 'Eksport i Import Zapisu Gry',
      changes: [
        'Dodano w ⚙️ Ustawieniach Gry pełny Eksport i Import zapisu (pobieranie/wczytywanie pliku .json oraz kopiowanie i wklejanie kodu zapisu), dzięki czemu łatwo przeniesiesz swój postęp na hosting lub inne urządzenie.'
      ]
    },
    {
      version: '1.6.0',
      date: '2026-12-03, 14:10',
      title: 'Tła AI Ultra HD, +90 Nowych Ubrań, Animacje Kasyna, Koronkowe Rękawiczki & Naturalne Loki',
      changes: [
        'Wygenerowano 6 zupełnie nowych, ultra-szczegółowych teł AI (Buduar, Ogród Wróżek, Sala Balowa, Taras Nocą, Penthouse i Kasyno).',
        'Dodano po 5 nowych kreacji do KAŻDEJ z 18 kategorii garderoby (łącznie +90 nowych ubrań, dodatków, fryzur blond i 5 nowych wariantów skrzydeł wróżek w jakości AI)!',
        'Usunięto „Wysoki Kucyk Barbie” i poprawiono „Długie Złote Loki Księżniczki” — każde pasmo loków płynnie łączy się z głową, a wszystkie fryzury mają wyższą, naturalniejszą jakość pasm.',
        'Przeprojektowano satynowe i koronkowe rękawiczki operowe (dokładny krój dłoni, kciuka i palców) oraz dodano prawdziwą wzorzystą teksturę koronki w rękawiczkach koronkowych.',
        'Torebki są teraz trzymane naturalnie za zakrzywioną rączkę bezpośrednio na dłoni lalki.',
        'Obniżono pas wszystkich spodni, aby leżały naturalnie na biodrach, dodano widoczny pasek i wiązanie z tyłu szyi dla topów halter oraz wyszczuplono krój wszystkich kurtek.',
        'Dodano animację 3D rozdawania i odkrywania kart w Black Jacku oraz znacznie upłynniono animację wyścigów konnych (60 FPS z płynnym galopem).'
      ]
    },
    {
      version: '1.5.0',
      date: '2026-12-03, 12:30',
      title: 'Oprawa Dźwiękowa, Naturalne Włosy & Loki, Realistyczne Szpilki, Kup Strój i Nowe Tła',
      changes: [
        'Dodano dynamiczną oprawę dźwiękową: romantyczna muzyka u Mamusi, romantyczna z nutą presji u Caitlyn, epicka muzyka walki z bossem u Gertrudy i spokojna muzyka w pozostałych zakładkach (z regulacją głośności i wyciszeniem).',
        'Przeprojektowano fryzury, aby wyglądały jak prawdziwe włosy bez efektu hełmu: prawdziwe spiralne loki w „Długie Złote Loki Księżniczki”, „Królewski Warkocz z Kwiatami” przeniesiony na pierwszą warstwę (zawsze nad ubraniami) z bukietem kwiatów we włosach i warkoczu, nowy kultowy „Wysoki Kucyk Barbie” i smukły „Krótki Francuski Bob”.',
        'Całkowicie ulepszono buty — teraz to realistyczne szpilki z wycięciem i obcasem oraz sandałki z paseczkami wokół kostki.',
        'Wygenerowano nowe, szczegółowe i nastrojowe tła portretu HD PNG.',
        'Rozdzielono „Kup strój” (płatność za stylizację) i „Zapisz strój” (darmowy zapis do Lookbooka).',
        'Dodano przyciski „Otwórz” i „Zobacz” w powiadomieniach o zadaniach i pojedynkach Gertrudy, przenoszące prosto do właściwej zakładki.',
        'Usunięto ciągłe wyzywanie Gertrudy — teraz możesz ją wyzwać raz na 30 minut, a gra losuje się równo 50/50 między Kółkiem i Krzyżykiem a Kamień, Papier, Nożyce.'
      ]
    },
    {
      version: '1.4.0',
      date: '2026-12-02, 23:25',
      title: 'Malarskie Tła HD, Perłowa Jakość Ubrań i Włosów & Idealne Kurtki',
      changes: [
        'Wygenerowano 6 nowych, pełnych detali i świetlistego bokeh teł portretu w wysokiej rozdzielczości PNG.',
        'Podniesiono jakość wszystkich ubrań (perłowy połysk 3D, miękkie cieniowanie tkanin, złote hafty, filigrany i diamentowy pył) do spójnego poziomu ze skrzydłami wróżek bez zmiany samych skrzydeł.',
        'Podniesiono jakość wszystkich 8 blond fryzur — miękkie jedwabiste pasma, perłowy blask światła i głębia u nasady dopasowana do skrzydeł.',
        'Idealnie dopasowano wszystkie kurtki, żakiety, ramoneski i futerka do dokładnego konturu ramion, rąk i bioder lalki, aby żaden element ciała nie wystawał poza ich granice.'
      ]
    },
    {
      version: '1.3.0',
      date: '2026-12-02, 22:30',
      title: 'Nowe Portrety AI, Zwierzaki, Skrzydła, Realistyczne Włosy & Fizyka Koła Fortuny',
      changes: [
        'Wygenerowano nowe portrety AI dla Caitlyn i Gertrudy w identycznym luksusowym stylu co portret Mamusi.',
        'Wygenerowano nowe, pełne detali ilustracje wszystkich 6 królewskich zwierzaków oraz połyskujące skrzydła wróżek.',
        'Całkowicie przeprojektowano fryzury — mają teraz delikatne, warstwowe pasma, zwężane końcówki i jedwabisty połysk zamiast jednolitej bryły z tyłu głowy.',
        'Naprawiono płynną animację kręcenia się Koła Fortuny (fizyczne zwalnianie z tykaniem wskazówki na każdym polu i wybuchem konfetti).',
        'Usunięto migotanie tajnych zaproszeń na randki — karty są teraz spokojne i statyczne.'
      ]
    },
    {
      version: '1.2.0',
      date: '2026-12-02, 20:15',
      title: 'Ciuszki dla mamusi — Instagram, Ekwipunek Pupila, 5 Koni & Większa Garderoba',
      changes: [
        'Zmieniono nazwę gry na „Ciuszki dla mamusi”.',
        'Randki z Mamusią i Caitlyn losują się teraz automatycznie — na ekranie pojawia się zaproszenie z możliwością bezpośredniego zaakceptowania.',
        'Ujednolicono zadania Mamusi i Caitlyn: usunięto kwadraty przy wymaganiach (spełnione podświetlają się na zielono), a Caitlyn zyskała spójne mechaniki z Mamusią.',
        'Dodano zakładkę Instagram — wrzucaj swoje stylizacje, zbieraj serduszka i komentarze od postaci oraz zdobywaj reputację za reakcje i odpowiedzi!',
        'Dodano Sklep z Jedzeniem dla Pupila oraz Ekwipunek Pupila na karmę, przekąski i lekarstwa.',
        'Rozszerzono garderobę o nowe ubrania, dopasowano kurtki do sylwetki, poprawiono spodnie aby model lalki nie wystawał oraz dodano 8 mocno zróżnicowanych blond fryzur z przedziałkiem.',
        'Wyścigi konne mają teraz 5 zawodników, a wygrana wynosi +30 monet. Dodano animacje Koła Fortuny i płynniejszą animację pupila.'
      ]
    },
    {
      version: '1.1.0',
      date: '2026-12-02, 18:00',
      title: 'Aktualizacja Graficzna, Tła, Lookbook & Ustawienia',
      changes: [
        'Usunięto bazowy koczek lalki, poprawiono okulary i suknie wieczorowe, dodano 6 teł portretu, osobną zakładkę Lookbook, złote monetki, bilety kasyna oraz Ustawienia z God Mode.'
      ]
    }
  ];

  const BACKDROPS = [
    { id: 'boudoir', name: 'Buduar', img: 'assets/bg-boudoir.jpg?v=2.12.1', icon: '🪞' },
    { id: 'garden', name: 'Ogród Wróżek', img: 'assets/bg-garden.jpg?v=2.12.1', icon: '🌸' },
    { id: 'ballroom', name: 'Sala Balowa', img: 'assets/bg-ballroom.jpg?v=2.12.1', icon: '✨' },
    { id: 'date', name: 'Taras Nocą', img: 'assets/bg-date.jpg?v=2.12.1', icon: '🌙' },
    { id: 'penthouse', name: 'Penthouse', img: 'assets/bg-penthouse.jpg?v=2.12.1', icon: '🌆' },
    { id: 'casino', name: 'Kasyno', img: 'assets/bg-casino.jpg?v=2.12.1', icon: '👑' }
  ];

  // -------------------- ROZBUDOWANE ETAPY ZWIĄZKÓW (0 -> 100 -> 150 -> 250 REPUTACJI) --------------------
  const RELATIONSHIP_STAGES = [
    {
      stage: 1,
      minRep: 0,
      maxRep: 99,
      name: 'Początek Znajomości',
      icon: '🌱',
      roseRep: 4,
      goodTickets: 0,
      goodCoins: 12,
      rewardLabel: '+12 monet za świetną odpowiedź',
      desc: 'Dopiero się poznajecie — spokojne, eleganckie rozmowy bez otwartego flirtu. Zdobądź 100 reputacji, aby odblokować pierwszą randkę!'
    },
    {
      stage: 2,
      minRep: 100,
      maxRep: 149,
      name: 'Pierwsze Iskry',
      icon: '💫',
      roseRep: 5,
      goodTickets: 1,
      goodCoins: 0,
      rewardLabel: '+1 bilet kasyna za świetną odpowiedź',
      desc: 'Odblokowano zaproszenia na pierwsze randki i cieplejsze rozmowy! Zdobądź 150 reputacji, aby osiągnąć Poziom Bliskości.'
    },
    {
      stage: 3,
      minRep: 150,
      maxRep: 249,
      name: 'Bliska Relacja',
      icon: '🌹',
      roseRep: 6,
      goodTickets: 1,
      goodCoins: 20,
      rewardLabel: '+1 bilet i +20 monet za świetną odpowiedź',
      desc: 'Osiągnięto Poziom Bliskości! Odblokowano zadania fabularne, otwarty flirt, wiadomości i komentarze na Instagramie. Oficjalne wyznanie i Pełnia Uczuć VIP czekają przy 250 reputacji!'
    },
    {
      stage: 4,
      minRep: 250,
      maxRep: Infinity,
      name: 'Pełnia Uczuć VIP',
      icon: '🔥',
      roseRep: 6,
      goodTickets: 2,
      goodCoins: 0,
      rewardLabel: '+2 bilety kasyna za świetną odpowiedź',
      desc: 'Pełnia Uczuć VIP! Odblokowano rozwijające się głębokie stopnie związku, Tajne Spotkania w Ciemno, Zadania Specjalne oraz najwyższe nagrody!'
    }
  ];

  // Głębsze stopnie związku rozwijające się po zaakceptowaniu Pełni Uczuć VIP (250+ reputacji!)
  const VIP_RELATIONSHIP_TIERS = [
    { minRep: 250, tier: 1, title: 'Oficjalna Para', icon: '💕', perk: 'Dialogi, Zadania i Eventy Oficjalnej Pary + Czułe Gesty', bonusCoins: 15 },
    { minRep: 340, tier: 2, title: 'Bratnie Dusze', icon: '💍', perk: '+10% premii w zadaniach VIP + ekskluzywne dialogi, Event i Zadania Bratnich Dusz + silniejszy wpływ na dwór', bonusCoins: 25 },
    { minRep: 450, tier: 3, title: 'Wieczna Miłość', icon: '👑', perk: '+20% premii w zadaniach VIP + koronne dialogi, Event Koronacji i Zadania Wiecznej Miłości + pełne poruszenie w pałacu', bonusCoins: 40 }
  ];

  // -------------------- WYDARZENIA SPECJALNE STOPNI VIP (ODBLOKOWYWANE WYŁĄCZNIE PO OSIĄGNIĘCIU DANEGO STOPNIA — v2.11.0!) --------------------
  const VIP_TIER_EVENTS = [
    {
      id: 'vte_tier1_debut',
      minVipTier: 1,
      tierLabel: '💕 Oficjalna Para (250+)',
      title: 'Oficjalny Debiut Pary na Pałacowym Balu',
      location: 'Wielka Sala Lustrzana Pałacu ✨🥂',
      scenes: {
        mommy: 'Cała Sala Lustrzana milknie, gdy schodzicie po marmurowych schodach trzymając się za ręce. Mamusia w diamentowej kolii pochyla się do Twojego ucha: „Niech cały dwór widzi, że od dziś jesteś moją oficjalną królową. Zatańczysz ze mną pierwszy walc?”',
        caitlyn: 'Błyski fleszy rozjaśniają pałacowe kolumny, a Caitlyn delikatnie splata swoje palce z Twoimi: „Pierwszy raz wychodzimy razem bez ukrywania się w cieniu. Moje serce bije szybciej niż na patrolu — gotowa na nasz oficjalny debiut?”',
        leon: 'Leon poprawia mankiet czarnego smokingu i podaje Ci ramię przed wejściem na salę balową: „Zwykle trzymam się z dala od blasku reflektorów, ale przy Tobie chcę, żeby cały świat wiedział, z kim jestem. Chodźmy.”'
      },
      choices: [
        { text: 'Pocałuj czule przed wszystkimi gośćmi i otwórzcie pierwszy walc 💃💕', rep: 12, diamonds: 10, coins: 70, epilogue: 'Sala wybucha oklaskami, a złote konfetti spływa na Was podczas pierwszego walca. O tym debiucie pałac będzie mówił tygodniami!' },
        { text: 'Wznieście kieliszki różowego szampana za Wasz oficjalny związek 🥂✨', rep: 10, diamonds: 8, coins: 85, epilogue: 'Dźwięk kryształowych kieliszków rozpoczyna niezapomnianą noc pełną zachwyconych spojrzeń i królewskiego blasku.' },
        { text: 'Szepnij czułe wyznanie i wymknijcie się na chwilę na taras pod gwiazdy 🌙', rep: 11, diamonds: 11, coins: 55, epilogue: 'Pod gwiaździstym niebem z dala od zgiełku sali balowej Wasz pierwszy oficjalny wieczór smakuje jeszcze bardziej magicznie.' }
      ]
    },
    {
      id: 'vte_tier2_soulmates',
      minVipTier: 2,
      tierLabel: '💍 Bratnie Dusze (340+)',
      title: 'Nocna Przysięga Bratnich Dusz',
      location: 'Prywatny Ogród Kryształowych Fontann 💍🌌',
      scenes: {
        mommy: 'Wokół podświetlonej fontanny płoną setki białych świec. Mamusia otwiera aksamitne etui z parą bliźniaczych złotych sygnetów: „Od dawna wiem, że nie jesteśmy zwykłą parą. Jesteś moją bratnią duszą — czy przyjmiesz mój symbol wierności?”',
        caitlyn: 'Nad cichą taflą fontanny Caitlyn wyjmuje dwa szafirowe medale z wygrawerowanymi inicjałami: „Zawsze myślałam, że jestem stworzona do samotnej służby. Przy Tobie zrozumiałam, co naprawdę znaczą Bratnie Dusze...”',
        leon: 'W świetle księżyca Leon wręcza Ci srebrny łańcuszek z wygrawerowaną datą Waszego pierwszego spotkania: „Po wszystkim, co widziałem w życiu, nie sądziłem, że jeszcze znajdę kogoś, komu zaufam bez reszty. Jesteś moją bratnią duszą.”'
      },
      choices: [
        { text: 'Załóż symbol Bratnich Dusz i złóż gorącą przysięgę serca 💍🔥', rep: 15, diamonds: 14, coins: 95, epilogue: 'Gdy wymieniacie symbole Bratnich Dusz, w ogrodzie rozbłyskują złote lampiony — Wasza więź właśnie weszła na zupełnie nowy poziom!' },
        { text: 'Obejmij mocno i obieccie sobie wspólną ucieczkę na weekend nad morze 🌊✨', rep: 13, diamonds: 12, coins: 115, epilogue: 'Planujecie wspólny wyjazd tylko we dwoje, śmiejąc się w świetle fontann aż do świtu.' },
        { text: 'Dotknij dłonią policzka partnera i powiedz, że to najpiękniejszy rozdział Twojego życia 💖', rep: 14, diamonds: 15, coins: 85, epilogue: 'Wzruszenie w oczach ukochanej osoby mówi więcej niż tysiąc słów — tej nocy świat należy wyłącznie do Was.' }
      ]
    },
    {
      id: 'vte_tier3_eternal',
      minVipTier: 3,
      tierLabel: '👑 Wieczna Miłość (450+)',
      title: 'Koronacja Wiecznej Miłości',
      location: 'Królewski Taras Pod Złotą Kopułą 👑💎',
      scenes: {
        mommy: 'Cały pałac rozbłyska fajerwerkami, gdy Mamusia w oszałamiającej sukni haute couture nakłada na Twoją dłoń bezcenny diamentowy pierścień: „Wieczna Miłość to nie slogan, skarbie. Przysięgam Ci mój pałac, moje serce i każdy nasz kolejny poranek — na zawsze.”',
        caitlyn: 'Fajerwerki w kolorach złota i szafiru rozświetlają niebo nad Piltover, gdy Caitlyn klęka na jedno kolano na królewskim tarasie: „Moja miłość do Ciebie przerosła wszelkie reguły tego świata. Bądź moją Wieczną Miłością — dziś i na zawsze.”',
        leon: 'Złote iskry fajerwerków odbijają się w oczach Leona, gdy przyciąga Cię blisko i całuje Twoje dłonie: „Nie ma misji, miasta ani burzy, która mogłaby nas rozdzielić. Jesteś moją Wieczną Miłością — na dobre i na złe.”'
      },
      choices: [
        { text: 'Powiedz „Na zawsze!” i połączcie się w niezapomnianym pocałunku pod fajerwerkami 👑💋', rep: 18, diamonds: 20, coins: 140, epilogue: 'W blasku złotych fajerwerków cały dwór wiwatuje na Waszą cześć! Wasza Wieczna Miłość staje się najpiękniejszą legendą pałacu!' },
        { text: 'Wznieście królewski toast za miłość silniejszą niż wszystkie intrygi dworu 🥂💎', rep: 16, diamonds: 18, coins: 160, epilogue: 'Nawet najwięksi zazdrośnicy na dworze muszą uznać, że takiej miłości nic już nie złamie.' },
        { text: 'Zatańczcie wolny taniec na pustym tarasie, patrząc tylko sobie w oczy ✨👑', rep: 17, diamonds: 22, coins: 120, epilogue: 'Muzyka orkiestry niesie się w nocnym powietrzu, a Wy wiecie, że to chwila, która zostanie w sercach na wieczność.' }
      ]
    }
  ];

  function getVipRelationshipTier(rep) {
    const r = Number(rep) || 0;
    if (r >= 450) return VIP_RELATIONSHIP_TIERS[2];
    if (r >= 340) return VIP_RELATIONSHIP_TIERS[1];
    if (r >= 250) return VIP_RELATIONSHIP_TIERS[0];
    return null;
  }

  function getRelationshipStage(rep) {
    const r = Number(rep) || 0;
    if (r >= 250) return RELATIONSHIP_STAGES[3];
    if (r >= 150) return RELATIONSHIP_STAGES[2];
    if (r >= 100) return RELATIONSHIP_STAGES[1];
    return RELATIONSHIP_STAGES[0];
  }

  const VIP_INTIMATE_GESTURES = {
    mommy: [
      { title: 'Poranna kawa w jedwabiu ☕💋', text: 'Mamusia całuje Cię w skroń i wsuwa na Twój nadgarstek złotą bransoletkę: „Z każdym dniem kocham Cię jeszcze mocniej, moja królowo.”', rep: 6, coins: 35, diamonds: 3 },
      { title: 'Sekretny toast na tarasie 🥂✨', text: 'Wznosicie kieliszki pod gwiazdami. Mamusia szepcze: „Cały ten pałac nic nie znaczy bez Twojego uśmiechu przy moim boku.”', rep: 6, coins: 40, diamonds: 4 },
      { title: 'Wspólny wyjazd za miasto 🌹🔥', text: 'Mamusia rezerwuje prywatną willę na weekend wyłącznie dla Was dwóch. „Jesteś moim najpiękniejszym spełnionym marzeniem.”', rep: 7, coins: 45, diamonds: 4 }
    ],
    caitlyn: [
      { title: 'Błękitna róża pod poduszką 💙🌹', text: 'Caitlyn obejmuje Cię czule w półmroku gabinetu: „Przy Tobie nie muszę już niczego ukrywać — jesteś moim bezpiecznym portem.”', rep: 6, coins: 35, diamonds: 3 },
      { title: 'Nocny walc na dachu wieży 🌙💙', text: 'Z dala od zgiełku Piltover tańczycie w świetle księżyca. „Nigdy nie sądziłam, że ktoś skradnie mi serce tak całkowicie.”', rep: 6, coins: 40, diamonds: 4 },
      { title: 'Obietnica na przyszłość 💍✨', text: 'Caitlyn splata swoje palce z Twoimi: „Cokolwiek przyniesie jutro, zawsze wybiorę Ciebie.”', rep: 7, coins: 45, diamonds: 4 }
    ],
    leon: [
      { title: 'Płaszcz na chłodny wieczór 🧥✨', text: 'Leon delikatnie okrywa Twoje ramiona swoją skórzaną kurtką i podaje Ci gorącą kawę: „Nie pozwolę, żebyś zmarzła. Przy Tobie nawet po najcięższej misji czuję spokój.”', rep: 6, coins: 35, diamonds: 3 },
      { title: 'Nocny spacer w deszczu pod jednym parasolem 🌧️💙', text: 'Idziecie ramię w ramię w blasku latarni. Leon uśmiecha się spokojnie: „Zwykle zawsze oglądam się przez ramię — ale kiedy trzymam Twoją dłoń, myślę tylko o nas.”', rep: 6, coins: 40, diamonds: 4 },
      { title: 'Cicha przysięga dżentelmena 💍🕶️', text: 'Leon całuje delikatnie wierzch Twojej dłoni: „Nie jestem człowiekiem wielkich słów, ale dla Ciebie zawsze tu będę. Bez względu na wszystko.”', rep: 7, coins: 45, diamonds: 4 }
    ]
  };

  // -------------------- OFICJALNE WYZNANIE — EVENT ZOSTANIA PARĄ (PRZY 250 REP!) --------------------
  const COUPLE_PROPOSALS = {
    mommy: {
      title: '💍 Oficjalne Wyznanie Mamusi',
      portrait: 'assets/char-mommy.jpg',
      name: 'Mamusia',
      scene: 'W Twoim buduarze płoną dziesiątki białych świec, a cały stolik tonie w różach. Mamusia ujmuje obie Twoje dłonie, patrząc na Ciebie poważniej i czulej niż kiedykolwiek wcześniej: „Długo bawiłyśmy się w pałacowe gry, skarbie, ale moje serce już dawno wybrało. Nie chcę być tylko Twoją opiekunką — chcę, żebyśmy były oficjalnie parą. Zostaniesz moją jedyną, najdroższą dziewczyną?”',
      acceptText: '💍 Tak, Mamusiu — chcę być z Tobą oficjalnie parą! 💖',
      refuseText: '💔 Przepraszam, Mamusiu... nie mogę zostać Twoją parą.',
      acceptReply: 'Mamusia przytula Cię mocno ze łzami szczęścia w oczach: „Uczyniłaś mnie najszczęśliwszą kobietą na tym dworze! Od dziś cały nasz świat VIP należy wyłącznie do nas dwóch!”',
      refuseReply: 'Uśmiech natychmiast znika z twarzy Mamusi. Powoli cofa dłonie i prostuje ramiona z lodowatym spokojem: „Rozumiem. Dziękuję za szczerość... Nie spodziewaj się jednak, że cokolwiek będzie już takie samo.”'
    },
    caitlyn: {
      title: '💙 Oficjalne Wyznanie Caitlyn',
      portrait: 'assets/char-caitlyn.jpg',
      name: 'Caitlyn',
      scene: 'Pod rozgwieżdżonym niebem na prywatnym tarasie Piltover Caitlyn zdejmuje oficjalny płaszcz i patrzy Ci głęboko w oczy: „Zawsze byłam ostrożna i stawiałam obowiązek ponad własne uczucia. Ale przy Tobie zrozumiałam, że nie chcę już się ukrywać ani udawać. Zależy mi na Tobie bardziej, niż potrafię to opisać — czy zostaniesz oficjalnie moją dziewczyną?”',
      acceptText: '💍 Tak, Caitlyn — chcę być z Tobą parą! 💙✨',
      refuseText: '💔 Przepraszam, Caitlyn... nie jestem na to gotowa.',
      acceptReply: 'Twarz Caitlyn rozjaśnia najcieplejszy uśmiech, jaki kiedykolwiek widziałaś: „Obiecuję, że zawsze będę Cię szanować, chronić i kochać całym sercem. Witaj w naszym nowym rozdziale!”',
      refuseReply: 'Caitlyn zamiera na ułamek sekundy, po czym przybiera z powrotem chłodną, służbową postawę: „Jasne. Najwyraźniej źle odczytałam nasze spotkania. Wróćmy do oficjalnego dystansu.”'
    },
    leon: {
      title: '🕶️ Oficjalne Wyznanie Leona',
      portrait: 'assets/char-leon.jpg?v=2.4.4',
      name: 'Leon',
      scene: 'Deszcz cicho stuka o okna oranżerii, gdy Leon zatrzymuje się naprzeciwko Ciebie. Jego głos jest spokojny, szczery i niezwykle ciepły: „Przeżyłem w życiu wiele trudnych nocy i rzadko pozwalałem komukolwiek zbliżyć się do mojego serca. Ale przy Tobie znów pamiętam, jak to jest mieć dla kogo wracać do domu. Chcę zapytać wprost, z pełnym szacunkiem — czy zechcesz zostać moją dziewczyną?”',
      acceptText: '💍 Tak, Leonie — chcę zostać Twoją dziewczyną! 🕶️💖',
      refuseText: '💔 Przepraszam, Leonie... wolę zostać tylko przy znajomości.',
      acceptReply: 'Leon oddycha z ulgą i delikatnie obejmuje Cię ramieniem: „Dziękuję za zaufanie. Obiecuję, że będę przy Tobie w każdą burzę — już zawsze będziesz bezpieczna.”',
      refuseReply: 'Leon kiwa powoli głową, chowając emocje za chłodnym, zmęczonym spokojem: „Szanuję Twoją decyzję. Nie będę się narzucał... ale potrzebuję czasu, żeby to przetrawić.”'
    }
  };

  // -------------------- CHŁODNE DIALOGI PO ODMOWIE (REP < 0): GRACZ ZACZEPIA, ABY POWOLI ODBUDOWAĆ ZAUFANIE! --------------------
  const COLD_RECOVERY_DIALOGUES = {
    mommy: [
      {
        id: 'cold_m1',
        line: 'Mamusia siedzi przy oknie z kieliszkiem wina i nawet nie odwraca głowy, gdy wchodzisz. Jej ton jest lodowaty: „Czego potrzebujesz? Mam dziś bardzo napięty grafik.”',
        options: [
          { text: 'Podejdź cicho i powiedz szczerze: „Tęsknię za naszymi rozmowami, Mamusiu. Wiem, że Cię zraniłam...”', rep: 4, reply: 'Mamusia milczy przez długą chwilę: „Słowa są łatwe. Ale przynajmniej masz odwagę podejść.”' },
          { text: 'Postaw obok niej świeżo zaparzoną herbatę jaśminową bez narzucania się ☕', rep: 3, reply: 'Spogląda chłodno na filiżankę: „Miły gest... ale nie myśl, że jedna herbata wszystko naprawi.”' },
          { text: '„Możesz przestać się obrażać jak dziecko?”', rep: -5, reply: '„Wyjdź. Nie życzę sobie takiego tonu w moim apartamencie.”' }
        ]
      },
      {
        id: 'cold_m2',
        line: 'Mijacie się w pałacowym holu. Mamusia mija Cię niemal jak obcą osobę, rzucając krótkie, zdystansowane: „Dobry wieczór.”',
        options: [
          { text: 'Zatrzymaj ją delikatnie: „Przepraszam za tamten wieczór. Naprawdę zależy mi, żebyśmy odbudowały zaufanie.”', rep: 4, reply: '„Zaufanie buduje się czynami, nie jednym przepraszam. Zobaczymy, czy wystarczy Ci cierpliwości.”' },
          { text: '„Wyglądasz dziś niezwykle elegancko... chciałam tylko to powiedzieć.”', rep: 3, reply: 'Kącik jej ust drga niemal niezauważalnie: „Dziękuję. Dobranoc.”' },
          { text: 'Prychnij i idź dalej bez słowa.', rep: -4, reply: 'Mamusia nawet nie zwalnia kroku.' }
        ]
      },
      {
        id: 'cold_m3',
        line: 'W salonie panuje cisza. Mamusia przegląda dokumenty i pyta oschle: „Jeśli przyszłaś po kolejną zachciankę, to zły moment.”',
        options: [
          { text: '„Nie przyszłam po nic, Mamusiu — po prostu chciałam pobyć chwilę obok i okazać Ci szacunek.”', rep: 5, reply: 'Odkłada pióro i patrzy na Ciebie uważniej: „Hm... może faktycznie trochę Ci zależy. Zostań pięć minut.”' },
          { text: '„Wiem, że potrzebujesz czasu. Poczekam tyle, ile będzie trzeba.”', rep: 4, reply: '„Dobrze, że to rozumiesz. Potrzebuję go jeszcze sporo.”' },
          { text: '„Skoro nie masz czasu, to znajdę sobie inne towarzystwo.”', rep: -6, reply: '„Świetny pomysł. Żegnam.”' }
        ]
      },
      {
        id: 'cold_m4',
        line: 'W ogrodzie Mamusia poprawia szal i patrzy na Ciebie chłodno znad okularów: „Wszystkie damy plotkują, że straciłaś moje względy. Naprawdę chcesz wrócić do moich łask?”',
        options: [
          { text: '„Tak, Mamusiu — obiecuję, że zasłużę na Twoje zaufanie od zera, krok po kroku.” 🌹', rep: 5, reply: '„Dobrze. Przekonamy się, czy potrafisz być równie wytrwała, jak niegdyś czuła.”' },
          { text: '„Nie interesują mnie plotki dworu, interesujesz mnie tylko Ty.”', rep: 4, reply: '„Ładne zdanie. Teraz pokaż mi to swoim zachowaniem.”' },
          { text: '„Przyniosłam Ci jedwabną chustkę na chłodny wieczór.”', rep: 3, reply: '„Uprzejme. Choć w sercu wciąż jest chłodniej niż na tarasie.”' },
          { text: '„Nie muszę nikomu niczego udowadniać.”', rep: -6, reply: '„Wobec tego nasza rozmowa dobiegła końca.”' }
        ]
      },
      {
        id: 'cold_m5',
        line: 'Mamusia przegląda zdjęcia w albumie i zamyka go z trzaskiem na Twój widok: „Czego tym razem? Kolejnej obietnicy bez pokrycia?”',
        options: [
          { text: '„Wiem, że zawiodłam, Mamusiu. Jeśli pozwolisz, będę każdego dnia udowadniać swoją skruchę.” 💖', rep: 5, reply: 'Wzdycha cicho i łagodnieje o cień: „No dobrze... spróbuj. Ale moja cierpliwość ma granice.”' },
          { text: '„Tęsknię za chwilami, gdy nazywałaś mnie swoją grzeczną dziewczynką...”', rep: 4, reply: '„Na ten tytuł trzeba sobie zasłużyć na nowo, skarbie.”' },
          { text: '„Chciałam tylko życzyć Ci spokojnego wieczoru.”', rep: 2, reply: '„Dziękuję. Tobie również.”' },
          { text: '„Przesadzasz z tym dramatyzowaniem.”', rep: -6, reply: '„Drzwi są za Tobą. Wyjdź natychmiast.”' }
        ]
      }
    ],
    caitlyn: [
      {
        id: 'cold_c1',
        line: 'Caitlyn porządkuje raporty w gabinecie z kamienną twarzą. Podnosi wzrok chłodno: „Tak? Jeśli to sprawa oficjalna, słucham.”',
        options: [
          { text: '„Przyszłam Cię przeprosić, Caitlyn. Wiem, że tamta odmowa Cię zabolała — nie chcę Cię stracić.”', rep: 4, reply: 'Caitlyn wzdycha cicho: „Doceniam szczerość. Ale nie potrafię tak po prostu wrócić do dawnego zaufania.”' },
          { text: '„Przyniosłam Ci Twoją ulubioną herbatę z Piltover — zostawię ją na brzegu biurka.”', rep: 3, reply: '„Dziękuję... to uprzejme z Twojej strony. Wrócę teraz do pracy.”' },
          { text: '„Naprawdę musisz być taka sztywna?”', rep: -5, reply: '„Zachowuję profesjonalny dystans — dokładnie taki, jakiego chciałaś.”' }
        ]
      },
      {
        id: 'cold_c2',
        line: 'Spotykasz Caitlyn na korytarzu. Kiwa Ci tylko oficjalnie głową i próbuje przejść obok bez zatrzymywania się.',
        options: [
          { text: '„Caitlyn, zaczekaj chwilę... brakuje mi Twojego głosu i naszych spokojnych wieczorów.”', rep: 5, reply: 'Zatrzymuje się na sekundę: „Mnie też czasem brakuje. Ale rany nie goją się w jeden dzień.”' },
          { text: '„Chciałam tylko zapytać, jak mija Ci dziś dyżur.”', rep: 3, reply: '„Spokojnie. Dziękuję za pytanie.”' },
          { text: '„Widzę, że nie ma sensu z Tobą rozmawiać.”', rep: -5, reply: '„W tej chwili rzeczywiście nie ma.”' }
        ]
      },
      {
        id: 'cold_c3',
        line: 'Na tarasie Caitlyn patrzy w nocne niebo. Gdy stajesz obok, odzywa się cicho i z rezerwą: „Nie spodziewałam się, że jeszcze będziesz szukać mojego towarzystwa.”',
        options: [
          { text: '„Będę próbować tyle razy, ile trzeba, aż znów zobaczę w Twoich oczach ciepło.”', rep: 5, reply: 'Patrzy na Ciebie przez moment nieco łagodniej: „Masz sporo uporu... nie wiem jeszcze, czy to dobrze.”' },
          { text: '„Zawsze szanowałam Ciebie i to, kim jesteś. Pozwól mi to naprawić.”', rep: 4, reply: '„Zobaczymy, jak zachowasz się dalej.”' },
          { text: '„Przechodziłam tylko przypadkiem.”', rep: -4, reply: '„W takim razie miłego wieczoru.”' }
        ]
      },
      {
        id: 'cold_c4',
        line: 'Caitlyn przegląda plany Piltover przy lampce i mówi rzeczowo, bez uśmiechu: „Mam jeszcze godzinę papierkowej roboty. Jeśli to nic pilnego...”',
        options: [
          { text: '„To pilne dla mnie, Caitlyn — nie chcę, żeby między nami został ten mur.” 💙', rep: 5, reply: 'Caitlyn odkłada pióro i patrzy na Ciebie ciszej: „Ten mur nie powstał sam. Ale... doceniam, że próbujesz go rozebrać.”' },
          { text: '„Zostawię Ci tylko gorącą herbatę z cytryną i nie będę przeszkadzać.” ☕', rep: 4, reply: '„Dziękuję. Naprawdę mi się przyda.”' },
          { text: '„Mogę Ci pomóc poukładać dokumenty w ciszy?”', rep: 3, reply: '„Nie trzeba, ale dziękuję za propozycję.”' },
          { text: '„Zawsze chowasz się za pracą zamiast porozmawiać.”', rep: -5, reply: '„Praca przynajmniej nigdy mnie nie zawiodła.”' }
        ]
      },
      {
        id: 'cold_c5',
        line: 'Na balkonie Caitlyn krzyżuje ramiona i spogląda w dal: „Wciąż nie rozumiem, dlaczego tu wracasz po wszystkim, co się wydarzyło.”',
        options: [
          { text: '„Bo mimo mojego błędu jesteś dla mnie niezwykle ważna, Caitlyn.” 🌹', rep: 5, reply: '„Chciałabym móc Ci znowu zaufać bez wahania... Daj mi trochę czasu.”' },
          { text: '„Bo nie potrafię przejść obok Ciebie obojętnie.”', rep: 4, reply: '„Szkoda, że nie pamiętałaś o tym wcześniej.”' },
          { text: '„Chciałam tylko upewnić się, że wszystko u Ciebie dobrze.”', rep: 2, reply: '„Radzę sobie. Dziękuję.”' },
          { text: '„Skoro tak to odbierasz, to sobie pójdę.”', rep: -5, reply: '„Tak będzie najrozsądniej.”' }
        ]
      }
    ],
    leon: [
      {
        id: 'cold_l1',
        line: 'Leon opiera się o balustradę w deszczu, wpatrzony w dal. Gdy podchodzisz, odwraca się z uprzejmym, lecz bardzo chłodnym dystansem: „Dobry wieczór. Wszystko w porządku?”',
        options: [
          { text: '„Leonie, przepraszam za tamtą noc... Zależy mi na Tobie bardziej, niż wtedy pokazałam.”', rep: 4, reply: 'Leon patrzy na Ciebie spokojnie, choć wciąż z rezerwą: „Słyszę Cię. Ale po takiej rozmowie trudno od razu udawać, że nic się nie stało.”' },
          { text: '„Zaparzyłam gorącą kawę — pomyślałam, że przyda Ci się po służbie.”', rep: 3, reply: 'Przyjmuje kubek z lekkim skinieniem: „Dzięki. To bardzo miły gest.”' },
          { text: '„Dlaczego nagle mnie unikasz?”', rep: -5, reply: '„Nie unikam — po prostu szanuję granicę, którą sama postawiłaś.”' }
        ]
      },
      {
        id: 'cold_l2',
        line: 'W holu Leon sprawdza zegarek i mówi krótko, bez dawnego uśmiechu: „Jeśli potrzebujesz eskorty do miasta, daj znać. W przeciwnym razie wracam do swoich obowiązków.”',
        options: [
          { text: '„Nie potrzebuję eskorty — potrzebuję szansy, żeby odzyskać Twoje zaufanie, Leonie.”', rep: 5, reply: 'Jego spojrzenie mięknie na ułamek sekundy: „Doceniam, że nie odpuszczasz. Ale daj mi jeszcze trochę czasu.”' },
          { text: '„Chciałam tylko chwilę porozmawiać, jak dawniej.”', rep: 3, reply: '„Możemy porozmawiać, ale nie obiecuję, że będzie jak dawniej.”' },
          { text: '„Dobrze, nie będę Ci przeszkadzać w wielkich obowiązkach.”', rep: -5, reply: '„Trzymaj się, księżniczko.”' }
        ]
      },
      {
        id: 'cold_l3',
        line: 'Leon siedzi sam w bibliotece z notatnikiem. Słysząc Twoje kroki, zamyka go i patrzy z cichym dystansem: „Słucham?”',
        options: [
          { text: '„Wiem, że zawiodłam Twoje zaufanie. Chcę Ci krok po kroku udowodnić, że możesz znów na mnie liczyć.”', rep: 5, reply: '„Zawsze wierzyłem bardziej czynom niż słowom. Ale... cieszę się, że tu przyszłaś.”' },
          { text: '„Po prostu chciałam sprawdzić, czy u Ciebie wszystko dobrze.”', rep: 3, reply: '„U mnie w porządku. Dzięki za troskę.”' },
          { text: '„Nieważne, pomyliłam pokoje.”', rep: -4, reply: '„Rozumiem. Spokojnego wieczoru.”' }
        ]
      },
      {
        id: 'cold_l4',
        line: 'Leon czyści sprzęt na tarasie w ciszy. Kiedy stajesz w progu, spogląda na Ciebie spokojnie, lecz bez dawnego ciepła: „Czy coś się stało?”',
        options: [
          { text: '„Tak — zrozumiałam, jak bardzo Cię zraniłam, Leonie. Proszę o drugą szansę.” 🤍', rep: 5, reply: 'Leon wzdycha cicho i chowa rękawicę: „Szanuję to, że potrafisz się przyznać. Potrzebuję czasu, ale nie zamykam drzwi.”' },
          { text: '„Przyniosłam Ci ciepły szalik — deszcz nie przestaje padać.”', rep: 4, reply: '„Dzięki... miły gest. Naprawdę.”' },
          { text: '„Brakuje mi naszych spokojnych rozmów przy kawie.”', rep: 3, reply: '„Mnie czasem też. Zobaczymy, co przyniesie czas.”' },
          { text: '„Będziesz się tak boczył w nieskończoność?”', rep: -5, reply: '„Nie boczę się — po prostu pilnuję własnego spokoju.”' }
        ]
      },
      {
        id: 'cold_l5',
        line: 'W ogrodzie Leon zatrzymuje się na dźwięk Twoich kroków i kiwa krótko głową: „Dzień dobry. Ładna pogoda na spacer.”',
        options: [
          { text: '„Leonie, możemy przejść choć jedną alejkę razem? Obiecuję zero gier — tylko szczerość.” 🌹', rep: 5, reply: 'Na jego twarzy pojawia się cień dawnego uśmiechu: „Jedną alejkę. Zgoda.”' },
          { text: '„Dziękuję, że mimo wszystko zawsze traktujesz mnie z klasą.”', rep: 4, reply: '„Zasady to zasady. Ale cieszę się, że tu jesteś.”' },
          { text: '„Chciałam tylko powiedzieć cześć.”', rep: 2, reply: '„Cześć. Uważaj na siebie.”' },
          { text: '„Rozmawiasz ze mną jak z nieznajomą.”', rep: -5, reply: '„Sama wybrałaś ten dystans.”' }
        ]
      }
    ]
  };

  const MOMMY_DIALOGUES = [
    // ETAP 1 (0–49 rep): Początek znajomości — spokojniejsze, eleganckie poznawanie się
    {
      id: 'md_s1_1',
      minStage: 1,
      line: 'Witaj w pałacu, kochana. Słyszałam, że masz świetne oko do mody — opowiedz mi, jaki styl najbardziej do Ciebie pasuje?',
      options: [
        { text: 'Uwielbiam królewską elegancję i luksusowe detale, Mamusiu! ✨', rep: 10, tokens: 0, isBest: true, reply: 'Piękna odpowiedź! W takim razie świetnie się dogadamy. Masz tu drobiazg na start w garderobie.' },
        { text: 'Eksperymentuję z różnymi krojami, lubię niespodzianki.', rep: 5, tokens: 0, reply: 'Kreatywność zawsze jest w cenie. Pokaż mi niedługo swoje ulubione zestawienia.' },
        { text: 'Szczerze mówiąc, moda średnio mnie interesuje.', rep: -4, tokens: 0, reply: 'Oj, w takim razie czeka nas sporo pracy nad Twoim gustem.' }
      ]
    },
    {
      id: 'md_s1_2',
      minStage: 1,
      line: 'Zaparzyłam świeżą herbatę jaśminową na tarasie. Masz chwilę, żebyśmy porozmawiały o Twoich planach w pałacu?',
      options: [
        { text: 'Z ogromną przyjemnością — bardzo chętnie lepiej Cię poznam! 🌸', rep: 11, tokens: 0, isBest: true, reply: 'Jak miło to słyszeć. Doceniam dobre maniery — weź te monety na mały dodatek do stroju.' },
        { text: 'Chętnie, ale tylko na chwilkę, bo szykuję nową stylizację.', rep: 5, tokens: 0, reply: 'Podoba mi się Twoje zaangażowanie. Wpadnij, kiedy znajdziesz czas.' },
        { text: 'Nie przepadam za herbatą ani długimi rozmowami.', rep: -5, tokens: 0, reply: 'Szkoda... myślałam, że spędzimy miłe popołudnie.' }
      ]
    },
    {
      id: 'md_s1_3',
      minStage: 1,
      line: 'Widziałam, jak uważnie oglądałaś suknie w witrynie Królewskiej Garderoby. Który kolor sprawia, że czujesz się najbardziej pewnie?',
      options: [
        { text: 'Królewski róż i złoto — dokładnie tak jak Twój styl, Mamusiu! 👑', rep: 11, tokens: 0, isBest: true, reply: 'Oho, ktoś tu ma wspaniały gust i umie prawić komplementy! Proszę, mały upominek dla Ciebie.' },
        { text: 'Klasyczna czerń albo błękit zawsze robią dobre wrażenie.', rep: 5, tokens: 0, reply: 'Ponadczasowy wybór. Z klasą i bez przesady.' },
        { text: 'Wszystko mi jedno, biorę pierwszą lepszą rzecz z wieszaka.', rep: -4, tokens: 0, reply: 'Pierwszą lepszą? Na moim dworze stawiamy poprzeczkę wyżej, skarbie.' }
      ]
    },
    {
      id: 'md_s1_4',
      minStage: 1,
      line: 'Pierwsze dni na salonach bywają przytłaczające. Jak odnajdujesz się wśród tylu spojrzeń i błysków fleszy?',
      options: [
        { text: 'Przy Twoim wsparciu czuję się pewniej z każdym dniem! 💖', rep: 10, tokens: 0, isBest: true, reply: 'Cieszę się, że mogę być dla Ciebie oparciem. Trzymaj drobny prezent na dobry humor.' },
        { text: 'Radzę sobie całkiem nieźle, lubię wyzwania.', rep: 5, tokens: 0, reply: 'Świetne nastawienie — daleko z nim zajdziesz.' },
        { text: 'Wszyscy tu tylko plotkują, nie podoba mi się to.', rep: -4, tokens: 0, reply: 'Plotki to część tego świata — musisz nauczyć się lśnić ponad nimi.' }
      ]
    },
    {
      id: 'md_s1_5',
      minStage: 1,
      line: 'Zauważyłam, że dbasz o fryzurę i biżuterię. Wiesz, że w pałacu to właśnie detale decydują o tym, kto zostaje zapamiętany?',
      options: [
        { text: 'Zgadzam się w stu procentach — uwielbiam uczyć się od Ciebie! ✨', rep: 11, tokens: 0, isBest: true, reply: 'Masz w sobie ogromny potencjał, kochanie. Masz tu parę monet na nowe kolczyki.' },
        { text: 'Staram się dopasowywać dodatki do nastroju.', rep: 5, tokens: 0, reply: 'I bardzo dobrze, styl powinien być naturalny.' },
        { text: 'Dodatki są przereklamowane.', rep: -5, tokens: 0, reply: 'Oj, chyba jeszcze nie widziałaś prawdziwych klejnotów z mojej szkatułki.' }
      ]
    },
    {
      id: 'md_s1_6',
      minStage: 1,
      line: 'Organizuję w tym tygodniu małe przyjęcie powitalne. Obiecaj mi, że zaprezentujesz się tam w swojej najlepszej formie.',
      options: [
        { text: 'Obiecuję, że będziesz ze mnie dumna, Mamusiu! 🌹', rep: 12, tokens: 0, isBest: true, reply: 'Nie mam żadnych wątpliwości! Z takim zapałem wkrótce zostaniesz moją ulubienicą.' },
        { text: 'Przygotuję elegancki zestaw na tę okazję.', rep: 5, tokens: 0, reply: 'Czekam z niecierpliwością na efekt.' },
        { text: 'Nie wiem, czy w ogóle przyjdę.', rep: -5, tokens: 0, reply: 'Nieobecność na moim przyjęciu nie byłaby najlepszym początkiem...' }
      ]
    },
    // ETAP 2 (100–149 rep): Pierwsze Iskry — ciepłe, kulturalne, bez przesadnie śmiałego flirtu ze strony gracza
    {
      id: 'md_s2_1',
      minStage: 2,
      line: 'Muszę przyznać, że coraz częściej wypatruję Cię na korytarzach pałacu. Zaczynasz robić na mnie naprawdę duże wrażenie...',
      options: [
        { text: 'To bardzo miłe, Mamusiu — przy Tobie czuję się w pałacu wyjątkowo dobrze ✨', rep: 12, tokens: 1, isBest: true, reply: 'Ojej, aż się uśmiechnęłam! Świetnie się rozumiemy — łap bilet do kasyna.' },
        { text: 'Miło to słyszeć, staram się zawsze dobrze prezentować.', rep: 5, tokens: 0, reply: 'I wychodzi Ci to znakomicie, kochanie.' },
        { text: 'To tylko przypadek, że ciągle na siebie wpadamy.', rep: -4, tokens: 0, reply: 'Przypadek? Mam nadzieję, że jednak trochę mi kibicujesz...' }
      ]
    },
    {
      id: 'md_s2_2',
      minStage: 2,
      line: 'Kiedy wczoraj przeszłaś obok mnie na tarasie, poczułam Twoje perfumy jeszcze długo po tym, jak zniknęłaś. Masz swój mały sekret?',
      options: [
        { text: 'To delikatna nuta białych róż — cieszę się, że wpadła Ci w pamięć! 🌸', rep: 13, tokens: 1, isBest: true, reply: 'Wyjątkowo elegancki wybór, idealnie pasuje do Ciebie! Masz tu bilet w prezencie.' },
        { text: 'Po prostu lubię klasyczne, subtelne zapachy.', rep: 5, tokens: 0, reply: 'Klasa i umiar zawsze się bronią.' },
        { text: 'Zwykłe perfumy ze sklepu, żadna tajemnica.', rep: -4, tokens: 0, reply: 'Skromnisia... ale i tak pachniały cudownie.' }
      ]
    },
    {
      id: 'md_s2_3',
      minStage: 2,
      line: 'Myślę o tym, żebyśmy wybrały się w końcu tylko we dwie poza pałac — na spokojną kolację albo spacer. Co Ty na to?',
      options: [
        { text: 'Bardzo chętnie! Chętnie spędzę z Tobą miły wieczór poza pałacem 🥂', rep: 13, tokens: 1, isBest: true, reply: 'Wspaniale! Wkrótce wyślę Ci zaproszenie. A na dobry początek masz bilet do kasyna!' },
        { text: 'Brzmi bardzo przyjemnie, chętnie się wybiorę.', rep: 6, tokens: 0, reply: 'Więc jesteśmy umówione przy najbliższej okazji.' },
        { text: 'Nie wiem, czy powinnyśmy wychodzić same.', rep: -5, tokens: 0, reply: 'Oj, nie bój się odrobiny towarzystwa...' }
      ]
    },
    {
      id: 'md_s2_4',
      minStage: 2,
      line: 'Zastanawiam się, czy wiesz, jak pięknie uśmiechasz się, kiedy przymierzasz nową suknię. Zawsze poprawiasz mi tym dzień.',
      options: [
        { text: 'Cieszę się, że mój entuzjazm udziela się też Tobie, Mamusiu! ✨', rep: 13, tokens: 1, isBest: true, reply: 'Masz w sobie tyle ciepła i uroku, złotko! Łap bilet do kasyna.' },
        { text: 'Nowe ubrania zawsze dodają mi mnóstwo energii!', rep: 5, tokens: 0, reply: 'I widać tę iskierkę w Twoich oczach.' },
        { text: 'To tylko zwykły uśmiech.', rep: -4, tokens: 0, reply: 'Wcale nie taki zwykły, uwierz mi.' }
      ]
    },
    {
      id: 'md_s2_5',
      minStage: 2,
      line: 'Kazałam przygotować stolik na naszym słonecznym balkonie z widokiem na ogrody. Dotrzymasz mi dziś towarzystwa przy lampce szampana?',
      options: [
        { text: 'Z ogromną przyjemnością — bardzo lubię nasze rozmowy na balkonie 🥂', rep: 12, tokens: 1, isBest: true, reply: 'Dokładnie tak samo to czuję! Proszę, mały bilet na szczęście.' },
        { text: 'Chętnie wpadnę na kieliszek szampana!', rep: 5, tokens: 0, reply: 'Super, szampan już się chłodzi.' },
        { text: 'Może innym razem, mam dużo spraw.', rep: -5, tokens: 0, reply: 'No dobrze, poczekam, aż znajdziesz dla mnie chwilę.' }
      ]
    },
    {
      id: 'md_s2_6',
      minStage: 2,
      line: 'Zauważyłam, że coraz częściej ubierasz się w kolory, które szczególnie lubię. Zbieg okoliczności, czy czytasz mi w myślach?',
      options: [
        { text: 'Zwracam uwagę na Twój gust — Twoje rady zawsze świetnie się sprawdzają ✨', rep: 13, tokens: 1, isBest: true, reply: 'Jesteś niesamowicie spostrzegawcza i urocza! Masz bilet do kasyna.' },
        { text: 'Mamy po prostu bardzo podobny gust!', rep: 5, tokens: 0, reply: 'Zdecydowanie — to rzadki dar.' },
        { text: 'Czysty przypadek.', rep: -4, tokens: 0, reply: 'No cóż, czasem przypadki bywają bardzo urocze.' }
      ]
    },
    // ETAP 3 & 4 (75+ i 100+ rep): Bliska relacja i Pełna Namiętność VIP
    {
      id: 'md1',
      line: 'Wyglądasz dziś tak kusząco, że najchętniej zamknęłabym całą garderobę na klucz... Powiedz mi, dla kogo tak się stroisz, skarbie?',
      options: [
        { text: 'Tylko i wyłącznie dla Ciebie, Mamusiu... chcesz zobaczyć bliżej? 💋', rep: 12, tokens: 2, reply: 'Mmm, dokładnie taką odpowiedź chciałam usłyszeć. Masz tu 2 bilety do kasyna, moja grzeczna gwiazdko.' },
        { text: 'Po prostu lubię wyglądać perfekcyjnie każdego dnia.', rep: 4, tokens: 0, reply: 'Pewność siebie jest urocza, ale pamiętaj, kto finansuje ten cały blask.' },
        { text: 'To moja sprawa, nie muszę się tłumaczyć.', rep: -6, tokens: 0, reply: 'Oho, pazurki? Lepiej uważaj z takim tonem, bo szybko zakręcę kurek.' }
      ]
    },
    {
      id: 'md2',
      line: 'Zastanawiam się, co bardziej pobudza moją wyobraźnię — diamenty na Twojej szyi, czy to, co masz pod tą sukienką...',
      options: [
        { text: 'Jeśli będziesz dziś dla mnie hojna, przekonasz się po kolacji... ✨', rep: 14, tokens: 2, reply: 'Oj, igrasz z ogniem, kochanie — i uwielbiam to. Łap 2 bilety, wygraj dla mnie coś pięknego!' },
        { text: 'Diamenty zawsze są najlepszym przyjacielem dziewczyny.', rep: 3, tokens: 0, reply: 'Dyplomatycznie. Ale następnym razem chcę usłyszeć coś odważniejszego.' },
        { text: 'Zajmijmy się lepiej modą, a nie żartami.', rep: -5, tokens: 0, reply: 'Jaka z Ciebie nagle skromnisia... Trochę mnie to rozczarowało.' }
      ]
    },
    {
      id: 'md3',
      line: 'Właśnie przelałam małą fortunę na Twoją kartę. Jak zamierzasz mi się dzisiaj odwdzięczyć, złotko?',
      options: [
        { text: 'Prywatny pokaz w koronkowej bieliźnie tylko dla Twoich oczu? 🔥', rep: 15, tokens: 2, reply: 'Mój Boże, wiesz dokładnie, jak podnieść mi ciśnienie. Bierz 2 bilety do kasyna, zasłużyłaś!' },
        { text: 'Wybiorę najpiękniejszą suknię i będę Twoją dumą na salonach.', rep: 5, tokens: 0, reply: 'Bardzo ładnie, chociaż liczyłam na odrobinę więcej pikanterii.' },
        { text: 'Dziękuję, ale nic nie obiecuję.', rep: -7, tokens: 0, reply: 'Niewdzięczność w ogóle do Ciebie nie pasuje, kochanie.' }
      ]
    },
    {
      id: 'md4',
      line: 'Wszyscy w sali patrzą na Ciebie z zazdrością, ale tylko ja wiem, jak słodko szepczesz, gdy nikt nie słyszy...',
      options: [
        { text: 'Niech patrzą... bo na koniec wieczoru i tak należę tylko do Ciebie. 😘', rep: 13, tokens: 2, reply: 'Ach, rozpuszczasz mnie tymi słowami! Masz 2 bilety, baw się dobrze, śliczna.' },
        { text: 'Lubię być w centrum uwagi.', rep: 4, tokens: 0, reply: 'Wiem o tym, gwiazdo. Dlatego tak dobrze do mnie pasujesz.' },
        { text: 'Przesadzasz, po prostu dobrze wyglądam.', rep: -5, tokens: 0, reply: 'Chłodny prysznic? Nieładnie tak zgrywać niedostępną wobec mnie.' }
      ]
    },
    {
      id: 'md5',
      line: 'Mam ochotę na szampana, ciemny pokój i Ciebie w tych zabójczych szpilkach... Co Ty na to?',
      options: [
        { text: 'Nalej dwa kieliszki, już idę — i nie każ mi długo czekać... 🥂', rep: 14, tokens: 2, reply: 'Uwielbiam tę Twoją iskierkę! Masz 2 bilety na rozgrzewkę przed naszym wieczorem.' },
        { text: 'Brzmi miło, może później po zakupach.', rep: 3, tokens: 0, reply: 'Zawsze praktyczna. No dobrze, poczekam... chwilę.' },
        { text: 'Dziś nie mam nastroju na takie propozycje.', rep: -6, tokens: 0, reply: 'Szkoda. Mam nadzieję, że szybko odzyskasz humor.' }
      ]
    },
    {
      id: 'md6',
      line: 'Kupiłam nową satynową pościel w kolorze szampana. Brakuje na niej już tylko Twoich złotych włosów...',
      options: [
        { text: 'Sprawdźmy jeszcze dziś, czy jest równie miękka jak Twoje usta... 💋', rep: 15, tokens: 2, reply: 'Uff, aż zrobiło się gorąco! Łap 2 bilety, a wieczorem nigdzie mi nie uciekniesz.' },
        { text: 'Satyna świetnie komponuje się z wystrojem penthouse’u.', rep: 4, tokens: 0, reply: 'Oczywiście, że mam świetny gust — ale miałam na myśli coś znacznie przyjemniejszego.' },
        { text: 'Wolę zwykłą bawełnę, bez przesady.', rep: -5, tokens: 0, reply: 'Skarbie, nie psuj takiego romantycznego nastroju...' }
      ]
    },
    {
      id: 'md7',
      line: 'Kiedy poprawiasz szminkę przed lustrem, zapominam o wszystkich spotkaniach biznesowych. Myślisz, że robisz to specjalnie?',
      options: [
        { text: 'Oczywiście — uwielbiam widzieć, jak tracisz dla mnie głowę. 🔥', rep: 14, tokens: 2, reply: 'Mała kusicielka... I właśnie za to Cię rozpieszczam. Masz 2 bilety, kochanie!' },
        { text: 'Po prostu dbam o makijaż, żeby dobrze wypaść.', rep: 4, tokens: 0, reply: 'Wypadasz olśniewająco, choć czasem mogłabyś przyznać, że uwodzisz mnie z premedytacją.' },
        { text: 'To nie mój problem, że się rozpraszasz.', rep: -6, tokens: 0, reply: 'Ostra dzisiaj jesteś. Pamiętaj, kto tu ustala zasady.' }
      ]
    },
    {
      id: 'md8',
      line: 'Mój prywatny odrzutowiec może nas zabrać dziś w nocy do Paryża albo Mediolanu. Gdzie chcesz zgrzeszyć?',
      options: [
        { text: 'Do Paryża — a pierwszy grzech zaczniemy już w chmurach... ✈️💋', rep: 15, tokens: 2, reply: 'Genialny pomysł, złotko! Zapinamy pasy... i łap 2 bilety do kasyna na drogę!' },
        { text: 'Mediolan brzmi świetnie na zakupy nowych sukienek.', rep: 5, tokens: 0, reply: 'Zakupoholiczka jak zawsze! Podoba mi się ten zapał.' },
        { text: 'Nie chce mi się nigdzie lecieć, jestem zmęczona.', rep: -5, tokens: 0, reply: 'No cóż, czasem nawet gwiazdy potrzebują odpoczynku... szkoda.' }
      ]
    },
    {
      id: 'md9',
      line: 'Widziałam, jak na przyjęciu odwróciłaś wzrok od wszystkich i puściłaś oczko wyłącznie do mnie. Co wtedy chodziło Ci po głowie?',
      options: [
        { text: 'Że nie mogę się doczekać, aż zrzucę tę suknię tylko przed Tobą... ✨', rep: 14, tokens: 2, reply: 'Ach, moje serce przyspieszyło! Bierz 2 bilety, zasłużyłaś na każdy luksus.' },
        { text: 'Że wyglądamy razem jak najlepiej ubrana para w sali.', rep: 5, tokens: 0, reply: 'To akurat niepodważalny fakt, kochanie.' },
        { text: 'Chyba tylko coś wpadło mi do oka.', rep: -6, tokens: 0, reply: 'Ha, bardzo zabawne... Nie żartuj sobie tak ze mnie, skarbie.' }
      ]
    },
    {
      id: 'md10',
      line: 'Twoje perfumy wciąż pachną na moim jedwabnym szlafroku od wczoraj. Mam go oddać do pralni czy zostawić na pamiątkę?',
      options: [
        { text: 'Zostaw go — a wieczorem osobiście odświeżę ten zapach... 😘', rep: 13, tokens: 2, reply: 'Obiecujesz? Trzymam Cię za słowo, śliczna. Masz 2 bilety w prezencie!' },
        { text: 'To bardzo drogie perfumy, nic dziwnego że długo się trzymają.', rep: 4, tokens: 0, reply: 'Tak, ale to na Tobie pachną najpiękniej.' },
        { text: 'Lepiej oddaj do pralni, lubię porządek.', rep: -5, tokens: 0, reply: 'Zero romantyzmu w tej odpowiedzi, kotku...' }
      ]
    },
    {
      id: 'md11',
      line: 'Czasem mam ochotę wykupić cały butik jubilerski tylko po to, żeby zobaczyć Twój błysk w piwnych oczach.',
      options: [
        { text: 'Wystarczy, że na mnie patrzysz... ale diamenty też chętnie przymierzę. 💎💋', rep: 14, tokens: 2, reply: 'Perfekcyjne połączenie słodyczy i bezczelności! Masz tu 2 bilety, moja królowo.' },
        { text: 'Nie musisz aż tak szaleć, wystarczy jeden pierścionek.', rep: 5, tokens: 0, reply: 'Skromna, ale konkretna. Lubię to.' },
        { text: 'Pieniądze to nie wszystko, nie kupisz mnie tak łatwo.', rep: -6, tokens: 0, reply: 'Oj, nie unoś się tak — dobrze wiesz, że uwielbiasz moje prezenty.' }
      ]
    },
    {
      id: 'md12',
      line: 'Prywatne spa, płatki róż w wannie z bąbelkami i zero telefonów przez całą noc... Dasz się skusić?',
      options: [
        { text: 'Już wyłączam telefon — dziś w nocy liczymy się tylko my dwie. 🌹🔥', rep: 15, tokens: 2, reply: 'Mmm, to będzie najlepsza noc w tym miesiącu! Łap 2 bilety na deser.' },
        { text: 'Relaks w spa brzmi super po całym dniu stylizacji.', rep: 5, tokens: 0, reply: 'Zadbam o to, żebyś zapomniała o całym świecie.' },
        { text: 'Muszę sprawdzić Instagrama, nie wyłączę telefonu.', rep: -6, tokens: 0, reply: 'Telefon ważniejszy ode mnie? Mam nadzieję, że żartujesz.' }
      ]
    },
    {
      id: 'md13',
      line: 'Gdyby ktoś zapytał Cię na czerwonym dywanie, jaki jest sekret Twojego olśniewającego stylu, co byś odpowiedziała?',
      options: [
        { text: 'Że za każdą moją kreacją stoi najcudowniejsza Mamusia na świecie. 👑💖', rep: 14, tokens: 2, reply: 'Ojej, stopniałam całkowicie! Masz 2 bilety do kasyna, moja perełko!' },
        { text: 'Że mam po prostu wrodzone wyczucie mody.', rep: 4, tokens: 0, reply: 'Masz, kochanie — ale trochę zasługi chyba też mi się należy, prawda?' },
        { text: 'Nie odpowiadam dziennikarzom na prywatne pytania.', rep: -4, tokens: 0, reply: 'Tajemnicza... ale czasem lubię, gdy się mną chwalisz.' }
      ]
    },
    {
      id: 'md14',
      line: 'Zarezerwowałam cały butik na wyłączność tylko na godzinę przed zamknięciem. Chcesz przymierzać kreacje, czy najpierw zamkniemy przymierzalnię od środka?',
      options: [
        { text: 'Zamknijmy przymierzalnię — stylizacje mogą chwilę poczekać... 🔥💋', rep: 15, tokens: 2, reply: 'Mmm, uwielbiam Twoje priorytety, skarbie! Masz 2 bilety za tę odwagę.' },
        { text: 'Najpierw wybierzmy dwie suknie, a potem zobaczymy.', rep: 5, tokens: 0, reply: 'Rozsądna kusicielka... dobrze, niech będzie po Twojemu.' },
        { text: 'Wolę zrobić zakupy spokojnie bez zamieszania.', rep: -5, tokens: 0, reply: 'Aż tak grzeczna? Trochę za spokojnie jak na mój gust.' }
      ]
    },
    {
      id: 'md15',
      line: 'Kiedy schodzisz po marmurowych schodach w tych szpilkach, cała rezydencja cichnie. Wiesz, jakie wrażenie na mnie robisz?',
      options: [
        { text: 'Widzę to w Twoim spojrzeniu... i chętnie podejdę jeszcze bliżej. ✨😘', rep: 14, tokens: 2, reply: 'Chodź tu natychmiast, moja gwiazdo! Łap 2 bilety do kasyna.' },
        { text: 'Po prostu dobrze się czuję w tym komplecie.', rep: 4, tokens: 0, reply: 'I widać to na pierwszy rzut oka, kochanie.' },
        { text: 'To tylko obcasy robią hałas na marmurze.', rep: -5, tokens: 0, reply: 'Oj, nie udawaj, że nie wiesz, o czym mówię...' }
      ]
    },
    {
      id: 'md16',
      line: 'Dziś wieczorem na tarasie będzie chłodno, ale przy moim boku na pewno nie zmarzniesz. Jaką niespodziankę dla mnie szykujesz?',
      options: [
        { text: 'Coś koronkowego pod płaszczem — zobaczysz, jak tylko zostaniemy same. 🌙🔥', rep: 15, tokens: 2, reply: 'Już nie mogę wysiedzieć w miejscu! Bierz 2 bilety i szykuj się na nasz wieczór.' },
        { text: 'Założę swój ulubiony żakiet i szampańskie perfumy.', rep: 5, tokens: 0, reply: 'Elegancko i z klasą — uwielbiam ten Twój styl.' },
        { text: 'Zwykły spacer wystarczy, bez niespodzianek.', rep: -5, tokens: 0, reply: 'Trochę mało ognia jak na dzisiejszą noc, skarbie.' }
      ]
    },
    {
      id: 'md17',
      line: 'Kazałam schłodzić różowego Dom Pérignona i przygotować truskawki w białej czekoladzie. Kogo jeszcze potrzebuję do szczęścia?',
      options: [
        { text: 'Tylko mnie na Twoich kolanach, Mamusiu... 🍓🥂', rep: 15, tokens: 2, reply: 'Trafiłaś prosto w dziesiątkę! Masz 2 bilety w nagrodę, moja słodka.' },
        { text: 'Brzmi jak idealny deser po pokazie mody.', rep: 5, tokens: 0, reply: 'Z Tobą każdy deser smakuje wybornie.' },
        { text: 'Jestem na diecie, odpuszczę dziś słodycze.', rep: -4, tokens: 0, reply: 'Oj, jedną truskawkę z mojej ręki chyba przyjmiesz?' }
      ]
    },
    {
      id: 'md18',
      line: 'Twoje piwne oczy błyszczą za każdym razem, gdy wyjmuję czarną kartę VIP. Przyznaj się — bardziej kochasz zakupy czy mnie?',
      options: [
        { text: 'Zakupy są cudowne, ale to przy Tobie naprawdę bije mi serce... 💖💋', rep: 15, tokens: 2, reply: 'Ach, potrafisz mnie rozbroić jednym zdaniem! Łap 2 bilety, kochanie.' },
        { text: 'Najlepiej smakują zakupy robione właśnie z Tobą!', rep: 6, tokens: 0, reply: 'Sprytna odpowiedź — i całkiem urocza.' },
        { text: 'Nie każ mi wybierać, karta VIP to poważny konkurent.', rep: -6, tokens: 0, reply: 'Uważaj z takimi żartami, bo zaraz sprawdzimy, jak sobie poradzisz bez karty.' }
      ]
    },
    {
      id: 'md19',
      line: 'Mój szofer czeka przed bramą z limuzyną, ale mam ochotę kazać mu zawrócić i zostać z Tobą w buduarze na cały wieczór...',
      options: [
        { text: 'Odwołaj limuzynę — dziś nigdzie nie musisz jechać, poza moim łóżkiem. 🔥😘', rep: 16, tokens: 2, reply: 'Już dzwonię do szofera, że ma wolne! Masz 2 bilety, kusicielko!' },
        { text: 'Spokojny wieczór w buduarze też brzmi cudownie.', rep: 5, tokens: 0, reply: 'Czasem luksus to po prostu cisza tylko we dwie.' },
        { text: 'Szkoda marnować rezerwację w mieście.', rep: -5, tokens: 0, reply: 'Naprawdę wolisz zatłoczony lokal niż czas tylko ze mną?' }
      ]
    },
    {
      id: 'md20',
      line: 'Gdybym podarowała Ci dziś klucze do willi nad lazurowym wybrzeżem, co zrobiłybyśmy tam pierwszego wieczoru?',
      options: [
        { text: 'Nocna kąpiel przy świecach i całusy aż do wschodu słońca... 🌊💋', rep: 15, tokens: 2, reply: 'Pakuj walizki, złotko! A na dobry start łap 2 bilety do kasyna!' },
        { text: 'Zrobiłybyśmy sesję zdjęciową na tarasie o zachodzie słońca.', rep: 5, tokens: 0, reply: 'Twoje zdjęcia na pewno rozbiłyby Instagrama!' },
        { text: 'Najpierw sprawdziłabym, czy dobrze działa Wi-Fi.', rep: -5, tokens: 0, reply: 'Haha, no cóż... chyba muszę popracować nad Twoją romantyczną stroną.' }
      ]
    },
    {
      id: 'md21',
      line: 'Właśnie przyszedł kurier z pudełkiem ręcznie robionych pralinek z Belgii. Zjesz je sama, czy pozwolisz mi Cię nimi nakarmić?',
      options: [
        { text: 'Tylko z Twoich palców, Mamusiu — powoli i bez pośpiechu... 🍫💋', rep: 15, tokens: 2, reply: 'Mmm, uwielbiam tę Twoją słodką stronę! Masz 2 bilety do kasyna, skarbie.' },
        { text: 'Podzielmy się przy kawie w ogrodzie.', rep: 5, tokens: 0, reply: 'Urocza i grzeczna — ale wiesz, że lubię też tę odważniejszą wersję Ciebie.' },
        { text: 'Nie przepadam za czekoladą, odłóż je na później.', rep: -5, tokens: 0, reply: 'Szkoda, wybierałam je specjalnie z myślą o Tobie.' }
      ]
    },
    {
      id: 'md22',
      line: 'Kiedy siedzisz na brzegu mojego łóżka i zapinasz te wysokie szpilki, tracę cały mój słynny spokój. Zdajesz sobie z tego sprawę?',
      options: [
        { text: 'Wiem — i dlatego zapinam je dziś wyjątkowo powoli... 🔥👠', rep: 16, tokens: 2, reply: 'Jesteś absolutnie niemożliwa... i perfekcyjna! Bierz 2 bilety, kusicielko.' },
        { text: 'Te szpilki mają po prostu trudne zapięcie.', rep: 4, tokens: 0, reply: 'Jasne, jasne... dokładnie w to wierzę, kochanie.' },
        { text: 'Nie patrz tak na mnie, bo się denerwuję.', rep: -5, tokens: 0, reply: 'Oj, nagle taka nieśmiała? Przecież uwielbiasz być podziwiana.' }
      ]
    },
    {
      id: 'md23',
      line: 'Zaprojektowałam dla nas specjalną etykietę różowego szampana z Twoim imieniem. Jak powinniśmy uczcić pierwszą otwartą butelkę?',
      options: [
        { text: 'Toastem w bieliźnie, a potem zobaczymy, dokąd poniesie nas noc... 🥂🔥', rep: 15, tokens: 2, reply: 'Już otwieram butelkę! Łap 2 bilety do kasyna, moja muzo!' },
        { text: 'Elegancką kolacją na tarasie z widokiem na miasto.', rep: 5, tokens: 0, reply: 'Klasa i styl — uwielbiam to w Tobie.' },
        { text: 'Lepiej zachować ją na półce jako pamiątkę.', rep: -4, tokens: 0, reply: 'Szampan jest po to, żeby go pić i świętować, złotko.' }
      ]
    },
    {
      id: 'md24',
      line: 'Dziś na aukcji sztuki przelicytowałam wszystkich o obraz, bo modelka miała dokładnie takie piwne oczy jak Ty...',
      options: [
        { text: 'Obraz może wisieć na ścianie, ale oryginał masz w swoich ramionach... 🎨💋', rep: 16, tokens: 2, reply: 'Ach, rozpływam się! Żaden mistrz nie namaluje Cię tak pięknie. Masz 2 bilety!' },
        { text: 'To niesamowicie miły i hojny gest, Mamusiu!', rep: 5, tokens: 0, reply: 'Dla Ciebie zawsze wszystko, co najlepsze.' },
        { text: 'Chyba wydajesz za dużo pieniędzy na obrazy.', rep: -6, tokens: 0, reply: 'Pieniądze są po to, żebym mogła otaczać się pięknem — czyli Tobą.' }
      ]
    },
    {
      id: 'md25',
      line: 'Mam dziś wieczorem ochotę zasłonić wszystkie okna w penthousie i włączyć wolną muzykę. Zatańczysz ze mną bez świadków?',
      options: [
        { text: 'Zatańczę bardzo blisko — tak, żeby między nami nie zmieścił się nawet oddech... 💃💋', rep: 15, tokens: 2, reply: 'Moje serce właśnie przyspieszyło! Masz 2 bilety, moja tancerko.' },
        { text: 'Uwielbiam wolne tańce przy dobrej muzyce!', rep: 5, tokens: 0, reply: 'Więc dziś wieczorem sala należy wyłącznie do nas.' },
        { text: 'Wolę dziś po prostu poleżeć i obejrzeć serial.', rep: -5, tokens: 0, reply: 'No dobrze, chociaż liczyłam na nieco więcej iskier...' }
      ]
    },
    {
      id: 'md26',
      line: 'Zauważyłam, że ostatnio ktoś dziwnie kręci się pod naszym apartamentem. Obiecaj mi, że będziesz trzymać się blisko mnie, skarbie.',
      options: [
        { text: 'Nigdzie się od Ciebie nie ruszam — w Twoich ramionach czuję się najbezpieczniej... 💕', rep: 14, tokens: 2, reply: 'Moja mądra, śliczna księżniczka. Nikt nie tknie Cię nawet palcem. Łap 2 bilety!' },
        { text: 'Pewnie to tylko paparazzi albo fani z Instagrama.', rep: 4, tokens: 0, reply: 'Mimo wszystko każę ochronie mieć oczy szeroko otwarte.' },
        { text: 'Poradzę sobie sama, nie potrzebuję niańki.', rep: -6, tokens: 0, reply: 'Troszczę się o Ciebie, kotku — nie unoś się tak.' }
      ]
    },
    {
      id: 'md27',
      line: 'W garderobie pojawił się nowy jedwabny szlafrok w kolorze rubinu. Powiedz — założysz go dziś po kąpieli dla mnie?',
      options: [
        { text: 'Założę go luźno zawiązany... i pozwolę Ci go rozwiązać. 🔥💋', rep: 16, tokens: 2, reply: 'O rany, właśnie sprawiłaś, że zapomniałam o całym świecie! Masz 2 bilety!' },
        { text: 'Rubin to cudowny kolor, na pewno będzie bardzo wygodny.', rep: 5, tokens: 0, reply: 'Wygodny i zabójczo zmysłowy — dokładnie jak Ty.' },
        { text: 'Wolę moją starą piżamę.', rep: -5, tokens: 0, reply: 'Piżamę?! Przy rubinowym jedwabiu? Złotko, nie rób mi tego!' }
      ]
    },
    {
      id: 'md28',
      line: 'Gdybyś mogła zażyczyć sobie dziś jedną absolutnie szaloną zachciankę bez limitu na karcie — co by to było?',
      options: [
        { text: 'Weekend na prywatnej wyspie tylko we dwie — bez ubrań i bez zegarków... 🏝️💋', rep: 16, tokens: 2, reply: 'Już dzwonię po pilota! A na rozgrzewkę łap 2 bilety do kasyna!' },
        { text: 'Wykupienie całej nowej kolekcji haute couture z Paryża!', rep: 6, tokens: 0, reply: 'Haha, moja mała fashionistka! Zrobimy to jeszcze w tym tygodniu.' },
        { text: 'W sumie niczego mi nie trzeba.', rep: -4, tokens: 0, reply: 'Skromność jest urocza, ale uwielbiam spełniać Twoje marzenia.' }
      ]
    },
    {
      id: 'md29',
      line: 'Każdy w tym pałacu mówi o Twoim stylu, ale tylko ja znam ten Twój cichy, niegrzeczny uśmiech, gdy gasną światła...',
      options: [
        { text: 'Bo to uśmiech zarezerwowany wyłącznie dla Ciebie, Mamusiu... 😘🔥', rep: 15, tokens: 2, reply: 'I nigdy nikomu go nie oddam! Bierz 2 bilety, moja perełko.' },
        { text: 'Lubię mieć swoje małe tajemnice.', rep: 4, tokens: 0, reply: 'Byle tylko wszystkie Twoje tajemnice dotyczyły mnie, kochanie.' },
        { text: 'Wydaje Ci się, uśmiecham się tak zawsze.', rep: -5, tokens: 0, reply: 'Oj, wcale nie — dobrze znam każde Twoje spojrzenie.' }
      ]
    },
    {
      id: 'md30',
      line: 'Przyniosłam Ci śniadanie do łóżka: croissanty, świeże truskawki i szampana. Który przysmak spróbujesz jako pierwszy?',
      options: [
        { text: 'Najpierw Twoje usta, a truskawki mogą chwilę poczekać... 🍓💋', rep: 16, tokens: 2, reply: 'Najlepszy poranek w całym roku! Masz 2 bilety, moja słodka gwiazdo!' },
        { text: 'Zacznę od truskawek i kieliszka szampana!', rep: 5, tokens: 0, reply: 'Na zdrowie, księżniczko — zasługujesz na królewski początek dnia.' },
        { text: 'Nie jestem jeszcze głodna, zostaw na stoliku.', rep: -5, tokens: 0, reply: 'Szkoda, chciałam Cię dzisiaj wyjątkowo rozpieścić.' }
      ]
    },
    // 10 NOWYCH DIALOGÓW Z MAMUSIĄ („GRZECZNA DZIEWCZYNKA” & DUMA MAMUSI — NIE ZAWSZE W PYTANIU, ALE ROZCZULAJĄCE ODPOWIEDZI WYWOŁUJĄ POCHWAŁĘ!)
    {
      id: 'md_gg1',
      minStage: 2,
      line: 'Patrzę na to, jak pięknie dbasz o każdy szczegół swojej garderoby i jak uważnie słuchasz moich wskazówek. Naprawdę starasz się sprawić mi przyjemność, prawda?',
      options: [
        { text: 'Zawsze słucham Twoich rad, Mamusiu — chcę, żebyś mogła być ze mnie dumna! 🌸👑', rep: 15, tokens: 1, isBest: true, reply: 'Ach, rozczulasz mnie bez reszty! Jaka z Ciebie grzeczna dziewczynka... Jestem z Ciebie niesamowicie dumna, skarbie!' },
        { text: 'Staram się trzymać wysoki poziom w pałacu.', rep: 6, tokens: 0, reply: 'I wychodzi Ci to naprawdę znakomicie.' },
        { text: 'Robię to wyłącznie dla własnej satysfakcji.', rep: -4, tokens: 0, reply: 'Rozumiem... choć miło by było usłyszeć coś cieplejszego.' }
      ]
    },
    {
      id: 'md_gg2',
      minStage: 2,
      line: 'Podeszłaś od razu, kiedy tylko wysłałam po Ciebie wiadomość, grzeczna dziewczynko. Lubię wiedzieć, że mogę na Ciebie liczyć o każdej porze.',
      options: [
        { text: 'Dla Ciebie zawsze znajdę chwilę, Mamusiu — uwielbiam, kiedy jesteś ze mnie zadowolona! 💖', rep: 15, tokens: 1, isBest: true, reply: 'Moja najukochańsza, grzeczna dziewczynka! Nie masz pojęcia, jak bardzo jestem z Ciebie dumna!' },
        { text: 'Akurat miałam wolną chwilę między przymiarkami.', rep: 6, tokens: 0, reply: 'Świetnie, idealne wyczucie czasu.' },
        { text: 'Nie zawsze będę na każde zawołanie.', rep: -5, tokens: 0, reply: 'Oho, trochę przekory? Pamiętaj, kto najbardziej o Ciebie dba.' }
      ]
    },
    {
      id: 'md_gg3',
      minStage: 3,
      line: 'Cały salon mówił dziś o Twoim nienagannym stylu i manierach. Podejdź tu do mnie, kochanie — zasłużyłaś na wyjątkową pochwałę.',
      options: [
        { text: 'Starałam się najbardziej na świecie, żebyś mogła się mną pochwalić, Mamusiu... ✨💋', rep: 16, tokens: 2, isBest: true, reply: 'Mamusia gładzi Cię czule po policzku: „Taka grzeczna dziewczynka... Jestem z Ciebie taka dumna, że aż serce rośnie!”' },
        { text: 'Dziękuję, miło widzieć efekty mojej pracy!', rep: 7, tokens: 0, reply: 'Efekty są naprawdę olśniewające.' },
        { text: 'Zwykła sprawa, zawsze wyglądam dobrze.', rep: -4, tokens: 0, reply: 'Trochę skromności i słodyczy czasem działa jeszcze lepiej, złotko.' }
      ]
    },
    {
      id: 'md_gg4',
      minStage: 3,
      line: 'Zostałaś dziś w buduarze dokładnie tak, jak prosiłam, grzeczna dziewczynko. Wiesz, jak bardzo doceniam, kiedy mi ufasz i pozwalasz sobą pokierować?',
      options: [
        { text: 'Ufam Ci bezgranicznie, Mamusiu — chcę być dokładnie taka, jak lubisz... 💕👑', rep: 16, tokens: 2, isBest: true, reply: '„Och, moja słodka, grzeczna dziewczynko! Jestem z Ciebie przeogromnie dumna — zasługujesz na wszystkie skarby tego pałacu!”' },
        { text: 'Zawsze dobrze na tym wychodzę, kiedy Cię słucham.', rep: 7, tokens: 0, reply: 'Mądra i urocza — idealne połączenie.' },
        { text: 'Po prostu nie chciało mi się nigdzie wychodzić.', rep: -5, tokens: 0, reply: 'Szkoda... myślałam, że zostałaś specjalnie dla mnie.' }
      ]
    },
    {
      id: 'md_gg5',
      minStage: 3,
      line: 'Przygotowałam dla Ciebie wieczorną niespodziankę, ale najpierw powiedz mi szczerze — czy byłaś dziś posłuszna i nie dałaś się wciągnąć w żadne głupie plotki?',
      options: [
        { text: 'Byłam najgrzeczniejsza na całym dworze, Mamusiu — myślałam tylko o tym, żeby Cię ucieszyć! 🌹', rep: 16, tokens: 2, isBest: true, reply: 'Mamusia uśmiecha się promiennie: „Moja kochana, grzeczna dziewczynka! Nie potrafię opisać, jak bardzo jestem z Ciebie dumna!”' },
        { text: 'Trzymałam się z daleka od wszystkich kłótni.', rep: 6, tokens: 0, reply: 'Bardzo rozsądnie — klasa przede wszystkim.' },
        { text: 'Plotki są najciekawszą częścią życia w pałacu.', rep: -5, tokens: 0, reply: 'Oj, nie kuś losu, bo jeszcze sama trafisz na pierwszą stronę.' }
      ]
    },
    {
      id: 'md_gg6',
      minStage: 3,
      line: 'Spójrz w lustro — od pierwszego dnia rozkwitłaś w prawdziwą damę. Pamiętasz jeszcze, jak nieśmiało stawiałaś tu pierwsze kroki?',
      options: [
        { text: 'Wszystko zawdzięczam Tobie, Mamusiu — chcę być Twoją największą dumą każdego dnia! 💎💖', rep: 16, tokens: 2, isBest: true, reply: '„O Boże, jaka z Ciebie grzeczna dziewczynka! Aż brak mi słów — jestem z Ciebie tak niesamowicie dumna, moje słoneczko!”' },
        { text: 'Faktycznie, sporo się tu nauczyłam.', rep: 6, tokens: 0, reply: 'I jeszcze wiele pięknych chwil przed nami.' },
        { text: 'Od początku wiedziałam, że sobie poradzę.', rep: -4, tokens: 0, reply: 'Pewność siebie jest świetna, ale trochę wdzięczności zawsze topi moje serce.' }
      ]
    },
    {
      id: 'md_gg7',
      minStage: 4,
      line: 'Przyniosłam Ci dziś nowe diamentowe spinki do włosów, grzeczna dziewczynko. Usiądziesz spokojnie, żebym sama mogła Ci je wpiąć we włosy?',
      options: [
        { text: 'Oczywiście, Mamusiu — w Twoich dłoniach zawsze czuję się wyjątkowo i chcę sprawiać Ci radość... ✨💋', rep: 17, tokens: 2, isBest: true, reply: 'Mamusia delikatnie całuje Cię w czubek głowy: „Taka grzeczna dziewczynka... Jestem z Ciebie tak bardzo dumna, moja królowo!”' },
        { text: 'Chętnie, na pewno będą pięknie pasować do fryzury.', rep: 7, tokens: 0, reply: 'Lśnią jak gwiazdy na Twoich złotych włosach.' },
        { text: 'Wolę sama układać sobie włosy.', rep: -5, tokens: 0, reply: 'No dobrze... chciałam po prostu spędzić z Tobą czułą chwilę.' }
      ]
    },
    {
      id: 'md_gg8',
      minStage: 4,
      line: 'Kiedy widzę, jak idealnie wykonujesz każde moje modowe wyzwanie bez ani jednego narzekania, mam ochotę obsypać Cię prezentami od stóp do głów.',
      options: [
        { text: 'Największą nagrodą jest Twój uśmiech i to, że możesz być ze mnie dumna, Mamusiu! 💖👑', rep: 17, tokens: 2, isBest: true, reply: '„Ach, moja najdroższa, grzeczna dziewczynko! Serce mi mięknie, gdy tak mówisz — jestem z Ciebie dumna bardziej niż z kogokolwiek na świecie!”' },
        { text: 'Lubię modowe wyzwania, to świetna zabawa!', rep: 7, tokens: 0, reply: 'I dlatego wygrywasz każde z nich w pięknym stylu.' },
        { text: 'Nie obraziłabym się za większe premie w monetach.', rep: -5, tokens: 0, reply: 'Haha, bezpośrednia... ale wolę, gdy mówisz do mnie trochę słodziej.' }
      ]
    },
    {
      id: 'md_gg9',
      minStage: 4,
      line: 'Zostań jeszcze chwilę przy kominku, grzeczna dziewczynko. Po całym dniu pełnym spotkań tylko Twój głos potrafi mnie naprawdę uspokoić.',
      options: [
        { text: 'Zostanę tak długo, jak będziesz mnie potrzebować, Mamusiu — chcę się Tobą zaopiekować... 🕯️💕', rep: 17, tokens: 2, isBest: true, reply: 'Mamusia zamyka oczy z błogim uśmiechem: „Jaka kochana, grzeczna dziewczynka... Jestem z Ciebie taka dumna, mój największy skarbie.”' },
        { text: 'Chętnie posiedzę z Tobą przy herbacie.', rep: 7, tokens: 0, reply: 'To mój ulubiony moment każdego wieczoru.' },
        { text: 'Jestem trochę zmęczona, pójdę już do siebie.', rep: -5, tokens: 0, reply: 'Rozumiem... wyśpij się, kochanie.' }
      ]
    },
    {
      id: 'md_gg10',
      minStage: 4,
      line: 'Jutro ważna gala charytatywna i wszyscy fotografowie będą patrzeć na nasz duet. Gotowa, żeby znów pokazać całemu dworowi, kto tu rządzi klasą?',
      options: [
        { text: 'Zrobię wszystko, żebyś stała obok mnie z uśmiechem i była ze mnie dumna, Mamusiu! 👑✨', rep: 17, tokens: 2, isBest: true, reply: '„Moja idealna, grzeczna dziewczynka! Już teraz jestem z Ciebie niesamowicie dumna — podbijemy jutro cały pałac!”' },
        { text: 'Oczywiście, przygotuję naprawdę mocną stylizację!', rep: 7, tokens: 0, reply: 'Nie mam wątpliwości, że przyćmisz wszystkich!' },
        { text: 'Zobaczymy, czy będę miała jutro nastrój na galę.', rep: -5, tokens: 0, reply: 'Na taki bal trzeba mieć nastrój, skarbie!' }
      ]
    },
    // ZAZDROSNE, CHARAKTERNE DIALOGI MAMUSI (WSPOMINKI O CAITLYN / LEONIE / JOE + ADEKWATNE ODPOWIEDZI GRACZA!)
    {
      id: 'md_jeal1',
      minStage: 2,
      line: 'Słyszałam od pokojówek, że ostatnio bardzo długo rozmawiałaś z Panią Komisarz Caitlyn w ogrodach... Mam nadzieję, że pamiętasz, kto tu naprawdę dba o Twoje szczęście?',
      options: [
        { text: 'Mamusiu, to była tylko krótka, uprzejma rozmowa — przecież wiesz, że to Ty jesteś dla mnie najważniejsza! 💖', rep: 14, tokens: 1, isBest: true, reply: 'Mamusia mruży oczy, ale szybko łagodnieje: „Lubię słyszeć to z Twoich ust, kochanie. Nie lubię się dzielić.”' },
        { text: 'Caitlyn pytała tylko o bezpieczeństwo w pałacu, nie masz powodu do zazdrości.', rep: 6, tokens: 0, reply: '„Zazdrość? Ja po prostu pilnuję tego, co najcenniejsze.”' },
        { text: 'Mam prawo rozmawiać z kim chcę, Caitlyn jest świetnym towarzystwem.', rep: -10, tokens: 0, reply: 'Twarz Mamusi tężeje: „Naprawdę? W takim razie zapytaj Caitlyn, czy kupi Ci następną suknię.”' }
      ]
    },
    {
      id: 'md_jeal2',
      minStage: 3,
      line: 'Zauważyłam tego przystojnego agenta Leona, który ostatnio ciągle otwiera przed Tobą drzwi i odprowadza Cię spojrzeniem... Czy ja mam się zacząć niepokoić, skarbie?',
      options: [
        { text: 'Haha, jesteś urocza, kiedy jesteś zazdrosna, Mamusiu! Leon to po prostu miły dżentelmen, ale moje serce należy do Ciebie 💋', rep: 15, tokens: 2, isBest: true, reply: '„No dobrze, tym razem Ci wierzę... ale i tak będę na niego patrzeć spod przymrużonych oczu!”' },
        { text: 'Leon jest po prostu bardzo dobrze wychowany — nic więcej nas nie łączy.', rep: 7, tokens: 0, reply: '„Lepiej, żeby tak zostało. Nie przepadam za konkurencją w skórzanej kurtce.”' },
        { text: 'Przyznaj, że Leon ma niesamowity urok, trudno go nie zauważyć!', rep: -9, tokens: 0, reply: '„Cóż za szczerość... Szkoda, że nie myślisz tak samo gorąco o mnie.”' }
      ]
    },
    {
      id: 'md_jeal3',
      minStage: 3,
      line: 'Ktoś zostawił Ci dziś na stoliku starą książkę bez podpisu. Jeśli to znowu ten dziwny księgarz w czapce, przysięgam, że każę podwoić ochronę przed Twoimi drzwiami!',
      options: [
        { text: 'Dziękuję, że tak o mnie dbasz, Mamusiu — przy Tobie czuję się bezpiecznie i nikogo innego nie potrzebuję 💕', rep: 15, tokens: 2, isBest: true, reply: '„Nikt nie będzie kręcił się wokół mojej gwiazdy bez mojego pozwolenia. Chodź tu do mnie, skarbie.”' },
        { text: 'Spokojnie, radzę sobie z tym — to nic groźnego.', rep: 6, tokens: 0, reply: '„Mimo wszystko wolę mieć na niego oko.”' },
        { text: 'Może to po prostu romantyczny gest, nie przesadzaj.', rep: -8, tokens: 0, reply: '„Romantyczny?! Obcy facet pod naszymi drzwiami? Czasem naprawdę mnie zaskakujesz.”' }
      ]
    },
    // --- NOWE DIALOGI MAMUSI: ROZCZAROWANE / ZAZDROSNE / SMUTNE PO PORZUCENIU JAKO FAWORYTKI ---
    {
      id: 'md_ab_1',
      minStage: 1,
      abandonedOnly: true,
      line: 'Słyszałam, że nie jestem już Twoim priorytetem w tym pałacu... Po wszystkim, co dla Ciebie zbudowałam, tak łatwo oddałaś komuś moje miejsce?',
      options: [
        { text: 'Mamusiu, przepraszam — to był błąd, nikt nie zastąpi mi Ciebie 💔💋', rep: 8, tokens: 0, isBest: true, reply: 'Mamusia zaciska dłoń na kieliszku: „Słowa są piękne, skarbie, ale będę patrzeć na czyny. Jeśli chcesz wrócić na moje kolana, pokaż to.”' },
        { text: 'Wciąż jesteś dla mnie bardzo ważna, potrzebowałam tylko chwili oddechu.', rep: 3, tokens: 0, reply: '„Chwili oddechu w ramionach kogoś innego? Cóż... zapamiętam ten chłód.”' },
        { text: 'Mam prawo sama decydować, kogo faworyzuję.', rep: -8, tokens: 0, reply: '„Oczywiście. Ale nie dziw się, że moja hojność też zacznie mieć granice.”' }
      ]
    },
    {
      id: 'md_ab_2',
      minStage: 1,
      abandonedOnly: true,
      line: 'Dziś rano znowu nie przyszłaś pierwsza do mojego buduaru. Zazdroszczę osobie, która teraz kradnie Twoją uwagę... i wcale tego nie ukrywam.',
      options: [
        { text: 'Nie cierp, Mamusiu — obiecuję, że wynagrodzę Ci każdy dzień tęsknoty 🌹', rep: 9, tokens: 0, isBest: true, reply: '„Jeśli jeszcze choć trochę Ci na mnie zależy, wiesz, jak przywrócić mnie na pierwsze miejsce.”' },
        { text: 'Przecież nadal do Ciebie przychodzę i rozmawiamy.', rep: 2, tokens: 0, reply: '„Rozmawiamy, bo musisz... a dawniej przybiegałaś z błyskiem w oczach.”' },
        { text: 'Zazdrość nie pasuje do królowej pałacu.', rep: -7, tokens: 0, reply: '„Królowa nie lubi, gdy jej klejnot błyszczy dla kogoś innego.”' }
      ]
    },
    {
      id: 'md_ab_3',
      minStage: 1,
      abandonedOnly: true,
      line: 'Kazałam odwołać naszą prywatną kolację przy świecach. Skoro masz teraz innego faworyta, nie będę narzucać się ze swoją czułością...',
      options: [
        { text: 'Nie odwołuj jej! Tęsknię za naszymi wieczorami tylko we dwoje 🥂💔', rep: 9, tokens: 0, isBest: true, reply: 'Mamusia wzdycha cicho i gładzi Twój policzek: „Tyle wystarczyło powiedzieć... ale moje serce wciąż boli.”' },
        { text: 'Szkoda, chętnie bym się z Tobą spotkała jak dawniej.', rep: 4, tokens: 0, reply: '„Jak dawniej będzie dopiero wtedy, gdy znów wybiorą mnie Twoje oczy.”' },
        { text: 'Jak uważasz, znajdę sobie inne towarzystwo.', rep: -9, tokens: 0, reply: '„Wspaniale. Biegnij więc do swojego nowego faworyta.”' }
      ]
    },
    {
      id: 'md_ab_4',
      minStage: 1,
      abandonedOnly: true,
      line: 'Patrzę na wszystkie suknie, które Ci kupiłam, i robi mi się po prostu smutno. Wkładasz je teraz, żeby oczarować kogoś zupełnie innego, prawda?',
      options: [
        { text: 'Każdą z nich noszę z myślą o Tobie, Mamusiu — przywrócę Ci pierwsze miejsce! 👑💕', rep: 10, tokens: 0, isBest: true, reply: '„Och, skarbie... trzymam Cię za słowo. Nikt nie kocha Twojego blasku tak jak ja.”' },
        { text: 'Ubieram się przede wszystkim dla siebie, ale cenię Twój gust.', rep: 3, tokens: 0, reply: '„Kiedyś ubierałaś się dla mojego uśmiechu. Szkoda, że to minęło.”' },
        { text: 'Nie bądź taka zaborcza, Mamusiu.', rep: -8, tokens: 0, reply: '„Zaborcza? Po prostu wiem, ile dla Ciebie znaczyłam, zanim zmieniłaś zdanie.”' }
      ]
    },
    // --- SPECJALNE DIALOGI MAMUSI: TYLKO GDY MAMUSIA JEST FAWORYTĄ (RADOSNE / DUMNE / EKSKLUZYWNE!) ---
    {
      id: 'md_fav_1',
      minStage: 1,
      favoriteOnly: true,
      line: 'Uwielbiam widzieć, jak cały pałac wie, że należysz przede wszystkim do mnie! Moja dumna, wierna księżniczka — nikt nie ma ze mną najmniejszych szans. 👑💋',
      options: [
        { text: 'Zawsze wybieram tylko Ciebie, Mamusiu — jesteś moją królową! 👑💕', rep: 15, tokens: 2, isBest: true, reply: 'Mamusia promienieje z dumy i całuje Cię w czoło: „Grzeczna dziewczynka! Za taką lojalność masz ode mnie królewską premię!”' },
        { text: 'Przy Tobie wszystko w pałacu lśni najjaśniej! ✨', rep: 10, tokens: 1, reply: '„Bo tworzymy duet, któremu nikt nie dorówna, skarbie.”' },
        { text: 'Lubię mieć swoje priorytety dobrze poukładane.', rep: 6, tokens: 0, reply: '„Mądra i elegancka — dokładnie taka, jaką uwielbiam.”' }
      ]
    },
    {
      id: 'md_fav_2',
      minStage: 2,
      favoriteOnly: true,
      line: 'Skoro wybrałaś mnie na swojego jedynego faworyta, kazałam otworzyć mój prywatny skarbiec jedwabiu i szampana. Tylko dla mojej ulubionej dziewczynki! 🥂✨',
      options: [
        { text: 'Rozpieszczasz mnie jak nikt inny, Mamusiu — jestem zaszczycona! 💋🥂', rep: 15, tokens: 2, isBest: true, reply: '„Jesteś moją dumą i największą słabością. Bierz bilety i baw się jak prawdziwa księżniczka!”' },
        { text: 'Dla takiej opiekunki warto oddać całe serce! 💖', rep: 11, tokens: 1, reply: '„Moja grzeczna dziewczynka... aż serce rośnie, gdy to słyszę.”' },
        { text: 'Z przyjemnością wzniosę z Tobą toast.', rep: 6, tokens: 0, reply: '„Za nas dwie i naszą niezachwianą więź!”' }
      ]
    },
    {
      id: 'md_fav_3',
      minStage: 2,
      favoriteOnly: true,
      line: 'Wiesz, jaka jestem z Ciebie dumna, kiedy widzę, że inne postacie próbują Cię skusić, a Ty i tak wracasz prosto do mnie? To najpiękniejsze uczucie na świecie.',
      options: [
        { text: 'Nikt nie dorasta Ci do pięt, Mamusiu — moje serce zawsze należy do Ciebie! 🌹👑', rep: 16, tokens: 2, isBest: true, reply: 'Mamusia śmieje się szczęśliwie i przytula Cię mocno: „Taka wierność zasługuje na złoto! Jestem z Ciebie niesamowicie dumna!”' },
        { text: 'Lubię wiedzieć, że sprawiam Ci tyle radości ✨', rep: 10, tokens: 1, reply: '„Każdego dnia dajesz mi powód do uśmiechu, kochanie.”' },
        { text: 'Nie lubię zdradzać zaufania.', rep: 7, tokens: 0, reply: '„I właśnie za tę klasę Cię uwielbiam.”' }
      ]
    },
    {
      id: 'md_fav_4',
      minStage: 3,
      favoriteOnly: true,
      line: 'Jako moja wyłączna faworytka dostajesz dziś ode mnie sekretny klucz do królewskiej loży. Chodź — chcę Ci szepnąć coś, czego nie usłyszy nikt inny w pałacu...',
      options: [
        { text: 'Jestem cała Twoja, Mamusiu — prowadź mnie do loży 🔥💋', rep: 16, tokens: 2, isBest: true, reply: '„Jesteś moją najcenniejszą perłą... przy Tobie czuję, że mam cały świat u stóp.”' },
        { text: 'Uwielbiam nasze sekrety dostępne tylko dla nas dwojga! 💎', rep: 11, tokens: 1, reply: '„I obiecuję, że to dopiero początek naszych przywilejów.”' },
        { text: 'Zaintrygowałaś mnie — chętnie posłucham.', rep: 7, tokens: 0, reply: '„Wiedziałam, że nie odmówisz swojej Mamusi.”' }
      ]
    },
    // --- OSCHŁE / ZAZDROSNE DIALOGI MAMUSI GDY MASZ OFICJALNY ZWIĄZEK Z KIMŚ INNYM ---
    {
      id: 'md_oc_1',
      minStage: 1,
      otherCoupleJealous: true,
      line: 'Ach, przyszłaś? Myślałam, że spędzasz teraz każdą wolną chwilę ze swoją nową „oficjalną” miłością... Czego właściwie ode mnie jeszcze oczekujesz?',
      options: [
        { text: 'Mamusiu, nie odsuwaj się ode mnie — wciąż bardzo mi na Tobie zależy... 💔', rep: 5, tokens: 0, isBest: true, reply: 'Mamusia patrzy chłodno znad kieliszka: „Zależy Ci? Ciekawe, jak to pogodzisz z obietnicami złożonymi komuś innemu.”' },
        { text: 'Chciałam tylko porozmawiać w spokoju, bez złości.', rep: 2, tokens: 0, reply: '„W spokoju? Złamałaś moje zaufanie na oczach całego dworu.”' },
        { text: 'Jesteś po prostu zazdrosna o moje szczęście.', rep: -10, tokens: 0, reply: '„Wyjdź. Nie mam dziś cierpliwości do Twojej bezczelności.”' }
      ]
    },
    {
      id: 'md_oc_2',
      minStage: 1,
      otherCoupleJealous: true,
      line: 'Wszyscy w pałacu plotkują o Twoim oficjalnym związku. Szkoda tylko, że zapomniałaś, kto pierwszy podał Ci rękę i ubrał Cię w jedwabie...',
      options: [
        { text: 'Nigdy o tym nie zapomnę, Mamusiu — przepraszam, jeśli Cię zraniłam 🥺', rep: 6, tokens: 0, isBest: true, reply: '„Zraniłaś? To mało powiedziane. Ale doceniam, że przynajmniej masz odwagę spojrzeć mi w oczy.”' },
        { text: 'Moje serce wybrało inaczej, ale nadal Cię szanuję.', rep: 2, tokens: 0, reply: '„Szacunek to strasznie zimne słowo w porównaniu z tym, co kiedyś miałyśmy.”' },
        { text: 'Nie jestem Twoją własnością, Mamusiu.', rep: -10, tokens: 0, reply: '„Doskonale. W takim razie nie licz więcej na moje ciepłe spojrzenie.”' }
      ]
    },
    {
      id: 'md_oc_3',
      minStage: 1,
      otherCoupleJealous: true,
      line: 'Nawet nie pytam, skąd ten uśmiech. Pewnie znowu dostałaś liścik od swojej nowej pary... Kiedyś taki uśmiech rezerwowałaś wyłącznie dla mnie.',
      options: [
        { text: 'Twój głos wciąż sprawia, że szybciej bije mi serce, Mamusiu... 🌹', rep: 6, tokens: 0, isBest: true, reply: '„Nie kuś mnie, kiedy oficjalnie należysz do kogoś innego. Jeśli naprawdę tęsknisz, wiesz, jaką decyzję musisz podjąć.”' },
        { text: 'Nie chcę, żeby między nami panował taki lód.', rep: 3, tokens: 0, reply: '„To nie ja ten lód stworzyłam.”' },
        { text: 'Przesadzasz — życie toczy się dalej.', rep: -9, tokens: 0, reply: '„Zatem niech toczy się beze mnie.”' }
      ]
    },
    // --- DODATKOWE NOWE DIALOGI OGÓLNE MAMUSI ---
    {
      id: 'md_new_1',
      minStage: 1,
      line: 'Kazałam sprowadzić z Paryża nowe perfumy o zapachu białej piwonii i szampana. Chcę sprawdzić, czy pasują do Twojej skóry.',
      options: [
        { text: 'Z przyjemnością wypróbuję wszystko, co wybierzesz, Mamusiu! 🌸✨', rep: 12, tokens: 1, isBest: true, reply: '„Wspaniale — masz naturalną elegancję, przy której nawet najdroższe perfumy zyskują blask.”' },
        { text: 'Uwielbiam delikatne kwiatowe nuty!', rep: 7, tokens: 0, reply: '„Zatem flakonik jest Twój, kochanie.”' },
        { text: 'Wolę sama wybierać swoje zapachy.', rep: -3, tokens: 0, reply: '„Doceniam niezależność, choć mój nos rzadko się myli.”' }
      ]
    },
    {
      id: 'md_new_2',
      minStage: 2,
      line: 'Na jutrzejszym przyjęciu w oranżerii wszystkie damy będą próbowały Cię przyćmić. Jak zamierzasz im odpowiedzieć, skarbie?',
      options: [
        { text: 'Wejdę u Twojego boku w olśniewającej kreacji — nikt inny nie będzie się liczył! 👑💋', rep: 14, tokens: 1, isBest: true, reply: '„Moja grzeczna dziewczynka! Już widzę te zazdrosne spojrzenia w całej sali.”' },
        { text: 'Postawię na klasę, spokój i perfekcyjne dodatki ✨', rep: 8, tokens: 0, reply: '„Dokładnie tak rodzi się prawdziwa legenda pałacu.”' },
        { text: 'Nie obchodzi mnie zdanie innych dam.', rep: 3, tokens: 0, reply: '„Zdrowy dystans, choć odrobina triumfu jeszcze nikomu nie zaszkodziła.”' }
      ]
    },
    {
      id: 'md_new_3',
      minStage: 3,
      line: 'Zatrzymaj się na chwilę przed lustrem... Widzisz ten błysk w oczach? Dokładnie tak wyglądasz, kiedy wiesz, że masz w garści cały dwór i serce swojej Mamusi.',
      options: [
        { text: 'Zależy mi tylko na tym, żebyś to Ty nie mogła oderwać ode mnie wzroku 🔥💕', rep: 15, tokens: 2, isBest: true, reply: '„I udaje Ci się to bez wysiłku, moja grzeczna dziewczynko... Chodź bliżej.”' },
        { text: 'To zasługa Twojej wiary we mnie, Mamusiu ✨', rep: 10, tokens: 0, reply: '„Zawsze wiedziałam, że jesteś stworzona do wielkich rzeczy.”' },
        { text: 'To po prostu dobre oświetlenie w buduarze.', rep: -2, tokens: 0, reply: '„Skromność jest urocza, ale obie znamy prawdę.”' }
      ]
    },
    {
      id: 'md_new_4',
      minStage: 4,
      line: 'Pamiętasz nasz pierwszy dzień w tym pałacu? Teraz, gdy siedzisz obok mnie jako moja oficjalna królowa, nie zamieniłabym tej historii na żadną inną.',
      options: [
        { text: 'Każdy dzień z Tobą to najpiękniejsza bajka, Mamusiu — kocham Cię 💍💋', rep: 16, tokens: 2, isBest: true, reply: '„Moja najdroższa, grzeczna dziewczynka... Masz wszystko, czego tylko zapragniesz.”' },
        { text: 'Przeszłyśmy niesamowitą drogę razem 💖', rep: 11, tokens: 1, reply: '„A najpiękniejsze rozdziały wciąż przed nami.”' },
        { text: 'Czas szybko leci w pałacu.', rep: 4, tokens: 0, reply: '„Przy Tobie każda godzina mija jak jedna chwila.”' }
      ]
    },
    // --- NOWE ROZBUDOWANE 4-OPCJOWE DIALOGI MAMUSI KAŻDEGO RODZAJU (v2.6.0) ---
    {
      id: 'md_v26_s1',
      minStage: 1,
      line: 'Zaprojektowałam dziś w myślach całą nową kolekcję dla naszej pałacowej garderoby. Zastanawiam się, czy wolisz olśniewać królewskim rozmachem, czy subtelnym paryskim szykiem?',
      options: [
        { text: 'Przy Tobie chcę łączyć oba style — i zawsze wyglądać dla Ciebie olśniewająco, Mamusiu! ✨👑', rep: 12, tokens: 1, isBest: true, reply: '„Błyskotliwa odpowiedź, kochanie. Już wiem, że zdziałamy razem cuda.”' },
        { text: 'Królewski blask z diamentami to mój żywioł! 💎', rep: 8, tokens: 0, reply: '„Cudownie — w tym pałacu nigdy dość diamentów.”' },
        { text: 'Minimalizm i klasyczna elegancja najlepiej oddają mój charakter.', rep: 6, tokens: 0, reply: '„Bardzo dojrzały gust — doceniam to.”' },
        { text: 'Ubieram się wyłącznie dla wygody.', rep: -4, tokens: 0, reply: '„Wygoda jest dla pokoju służbowego, skarbie — my celujemy w zachwyt.”' }
      ]
    },
    {
      id: 'md_v26_s2',
      minStage: 2,
      line: 'Kazałam nakryć do kolacji przy świecach na złotym tarasie. Powiedz mi szczerze — lubisz, gdy tak Cię rozpieszczam?',
      options: [
        { text: 'Uwielbiam to, Mamusiu — sprawiasz, że czuję się jak Twoja najgrzeczniejsza księżniczka 💕🕯️', rep: 14, tokens: 1, isBest: true, reply: '„Och, moja grzeczna dziewczynka! Z przyjemnością rozpieczę Cię jeszcze bardziej.”' },
        { text: 'To niezwykle miłe, nikt wcześniej nie dbał o mnie z takim rozmachem ✨', rep: 10, tokens: 0, reply: '„Bo nikt wcześniej nie wiedział, na jak wiele zasługujesz.”' },
        { text: 'Najbardziej cenię Twoje towarzystwo, nie same luksusy.', rep: 8, tokens: 0, reply: '„Jakie to urocze — właśnie za to coraz bardziej Cię uwielbiam.”' },
        { text: 'Czasem czuję, że próbujesz mnie kupić prezentami.', rep: -6, tokens: 0, reply: '„Zraniłaś mnie tym podejrzeniem, skarbie. Daję z serca, nie dla rachunku.”' }
      ]
    },
    {
      id: 'md_v26_s3',
      minStage: 3,
      line: 'Gdy poprawiam ramiączko Twojej sukni, czuję jak szybko bije Ci serce... Podoba Ci się, kiedy jestem tak blisko i mam Cię tylko dla siebie?',
      options: [
        { text: 'Przy Tobie zawsze miękną mi kolana, Mamusiu — chcę być Twoją grzeczną dziewczynką dziś wieczorem 🔥💋', rep: 16, tokens: 2, isBest: true, reply: 'Mamusia uśmiecha się z dumą i muska Twój policzek: „Taka grzeczna, posłuszna dziewczynka... Jestem z Ciebie niesamowicie dumna.”' },
        { text: 'Uwielbiam ten dreszcz emocji, kiedy patrzysz na mnie w ten sposób 💖', rep: 11, tokens: 1, reply: '„I nie zamierzam przestać na Ciebie tak patrzeć, skarbie.”' },
        { text: 'Trochę się zawstydziłam, ale nie odsuwaj się... 😊', rep: 9, tokens: 0, reply: '„Twój rumieniec jest słodszy niż szampan z mojej piwniczki.”' },
        { text: 'Chyba robi się tu trochę za gorąco, otwórzmy okno.', rep: -4, tokens: 0, reply: '„Uciekasz przed emocjami? Szkoda, właśnie robiło się ciekawie.”' }
      ]
    },
    {
      id: 'md_v26_s4',
      minStage: 4,
      line: 'Cały pałac szepcze, że od kiedy jesteśmy oficjalnie razem, promienieję bardziej niż kiedykolwiek. A Ty, moja królowo — co czujesz, gdy budzisz się w moich ramionach?',
      options: [
        { text: 'Że należę tu na zawsze — jako Twoja ukochana, grzeczna dziewczynka, Mamusiu 💍🔥', rep: 17, tokens: 2, isBest: true, reply: '„Moja najdroższa, najgrzeczniejsza dziewczynka! Nie oddam Cię nikomu na całym świecie.”' },
        { text: 'Czuję spokój, dumę i ogromną miłość — nigdy nie byłam szczęśliwsza 💖', rep: 13, tokens: 1, reply: '„Słyszeć to z Twoich ust to najpiękniejszy dar, jaki mogłam otrzymać.”' },
        { text: 'Że mamy najlepszy gust i najgorętszy romans w całym królestwie ✨', rep: 10, tokens: 0, reply: '„Zdecydowanie — reszta dworu może tylko patrzeć i zazdrościć.”' },
        { text: 'Że mogłabyś czasem wcześniej zamawiać śniadanie do łóżka!', rep: 4, tokens: 0, reply: 'Mamusia wybucha śmiechem: „Ależ z Ciebie wymagająca księżniczka!”' }
      ]
    },
    {
      id: 'md_v26_fav',
      minStage: 1,
      favoriteOnly: true,
      line: 'Jako moja jedyna Faworytka masz dziś pierwszeństwo przed wszystkimi sprawami pałacu. Powiedz jedno słowo, a zorganizuję dla nas prywatny bal tylko dla dwojga! 👑💋',
      options: [
        { text: 'Zatańcz ze mną w samym świetle świec, Mamusiu — dziś liczymy się tylko my! 👑🔥', rep: 16, tokens: 2, isBest: true, reply: '„Moja najwspanialsza, grzeczna faworytka! Orkiestra już stroi skrzypce wyłącznie dla Ciebie.”' },
        { text: 'Zorganizujmy nocną ucztę w ogrodzie różanym pod gwiazdami 🌹✨', rep: 12, tokens: 1, reply: '„Wszystko, czego zapragnie moja wybranka — już wydaję polecenia!”' },
        { text: 'Wystarczy mi, że jestem Twoim numerem jeden 💖', rep: 10, tokens: 0, reply: '„I zawsze nim pozostaniesz, dopóki będziesz tak cudownie lojalna.”' },
        { text: 'Może innym razem, mam dziś dużo spraw.', rep: -5, tokens: 0, reply: '„Faworytka nie odmawia swojej Mamusi bez powodu, skarbie...”' }
      ]
    },
    {
      id: 'md_v26_jeal',
      minStage: 1,
      otherCoupleJealous: true,
      line: 'Widziałam dziś, jak patrzyłaś na swoją nową „oficjalną miłość” przy fontannie. Zaskakujące, jak szybko zapomina się o osobie, która dała Ci wszystko w tym pałacu...',
      options: [
        { text: 'Mamusiu, nic nie wymazało tego, co dla mnie zrobiłaś — wciąż ogromnie mi na Tobie zależy 💔', rep: 8, tokens: 0, isBest: true, reply: 'Mamusia zaciska dłoń na kieliszku: „Słowa nic mnie nie kosztują. Gdyby Ci zależało, to ze mną trzymałabyś się za rękę.”' },
        { text: 'Przykro mi, że Cię to boli... Nie chciałam Cię skrzywdzić.', rep: 4, tokens: 0, reply: '„A jednak to zrobiłaś. I cały dwór to widzi.”' },
        { text: 'Mam prawo wybrać własną drogę i własne serce.', rep: -6, tokens: 0, reply: '„Oczywiście. Pamiętaj tylko, że każda droga ma swoją cenę.”' },
        { text: 'Nie rób z tego scen zazdrości na środku salonu.', rep: -10, tokens: 0, reply: '„Scen? Jeszcze nie widziałaś, jak wygląda mój prawdziwy gniew.”' }
      ]
    },
    // --- EKSKLUZYWNE DIALOGI STOPNI VIP MAMUSI (ODBLOKOWYWANE WYŁĄCZNIE DLA DANEGO STOPNIA — v2.11.0!) ---
    {
      id: 'md_vip_t1_1',
      minStage: 4,
      vipTier: 1,
      line: 'Uwielbiam to uczucie, kiedy jako oficjalna para wchodzimy razem na salon i wszystkie głowy momentalnie się odwracają. Podoba Ci się bycie moją jedyną, skarbie?',
      options: [
        { text: 'Uwielbiam to każdą komórką ciała — przy Tobie czuję się jak królowa 💋👑', rep: 12, tokens: 2, isBest: true, reply: '„I słusznie, kochanie — bo od kiedy jesteśmy oficjalną parą, ten pałac należy do nas dwóch!”' },
        { text: 'Jeszcze bardziej lubię chwile, kiedy zostajemy same za zamkniętymi drzwiami 🔥', rep: 10, tokens: 1, reply: 'Mamusia uśmiecha się zmysłowo: „Cierpliwości, najdroższa — wieczór należy wyłącznie do nas.”' },
        { text: 'Czasem te wszystkie spojrzenia dworu są trochę męczące.', rep: 2, tokens: 0, reply: '„Niech patrzą i zazdroszczą — po to jesteśmy parą!”' }
      ]
    },
    {
      id: 'md_vip_t2_1',
      minStage: 4,
      vipTier: 2,
      line: 'Jesteśmy już Bratnimi Duszami, moja droga... Wystarczy jedno Twoje spojrzenie na balu, a dokładnie wiem, o czym myślisz. Zarezerwowałam nasz prywatny taras tylko dla nas!',
      options: [
        { text: 'Czytasz w moich myślach bezbłędnie, Mamusiu — kocham tę naszą więź 💍💖', rep: 14, tokens: 2, isBest: true, reply: 'Mamusia całuje Cię w policzek: „Bratnie Dusze nigdy nie potrzebują zbędnych słów. Chodź do mnie.”' },
        { text: 'Zauważyłaś, jak cały dwór szepcze z zazdrością, kiedy tak na siebie patrzymy? ✨', rep: 11, tokens: 1, reply: '„Niech szepczą! Nikt w tym pałacu nie ma tego, co my.”' },
        { text: 'Nawet bratnie dusze potrzebują czasem chwili dla siebie.', rep: -3, tokens: 0, reply: '„Mam nadzieję, że nie mówisz tego zbyt poważnie, kochanie.”' }
      ]
    },
    {
      id: 'md_vip_t3_1',
      minStage: 4,
      vipTier: 3,
      line: 'Wieczna Miłość... Kazałam wygrawerować nasze inicjały na złotej koronie w skarbcu, moja najdroższa. Nie ma na świecie diamentu cenniejszego niż nasze wspólne życie!',
      options: [
        { text: 'Mamusiu, przy Tobie każda chwila smakuje jak wieczność — jestem Twoja na zawsze! 👑💋', rep: 16, tokens: 2, isBest: true, reply: 'Mamusia obejmuje Cię ze wzruszeniem: „Na zawsze, moja najukochańsza księżniczko. Nic nas już nie rozdzieli.”' },
        { text: 'Nasza Wieczna Miłość chyba doprowadzi cały pałac do szaleństwa z zazdrości 🔥💎', rep: 13, tokens: 2, reply: '„I bardzo dobrze — niech wszyscy wiedzą, kto ma moje serce na zawsze!”' },
        { text: 'To aż zbyt wzniosłe jak na zwykły wtorek!', rep: -4, tokens: 0, reply: '„Dla mnie żaden dzień z Tobą nie jest zwykły...”' }
      ]
    },
    {
      id: 'md_jeal_vip_t2',
      minStage: 1,
      otherCoupleJealous: true,
      minOtherVipTier: 2,
      line: 'Słyszałam w Plotkarze, że ogłosiliście się „Bratnimi Duszami”... Naprawdę? A ja myślałam, że to ze mną dzieliłaś największe sekrety tego pałacu.',
      options: [
        { text: 'Mamusiu, nigdy nie chciałam Cię zranić — nadal jesteś dla mnie niezwykle ważna 💔', rep: 8, tokens: 0, isBest: true, reply: '„„Bratnie Dusze”... Nie masz pojęcia, jak boleśnie brzmią te dwa słowa z daleka.”' },
        { text: 'Przykro mi, że tak to przeżywasz.', rep: 3, tokens: 0, reply: '„Zawsze byłam dumna — ale tym razem naprawdę trafiłaś w czuły punkt.”' },
        { text: 'To mój związek i nie zamierzam za niego przepraszać.', rep: -8, tokens: 0, reply: '„Świetnie. Zobaczymy, jak długo potrwa ta bajka.”' }
      ]
    },
    {
      id: 'md_jeal_vip_t3',
      minStage: 1,
      otherCoupleJealous: true,
      minOtherVipTier: 3,
      line: '„Wieczna Miłość”... Cały pałac rozbłysł fajerwerkami na Waszą cześć, a ja stałam na balkonie zupełnie sama. Gratuluję — udało Ci się złamać moje serce do końca.',
      options: [
        { text: 'Mamusiu, serce mnie ściska, kiedy widzę Cię tak smutną... przepraszam 💔', rep: 9, tokens: 0, isBest: true, reply: 'Mamusia odwraca twarz ku oknu: „Nie patrz na mnie z litością. Po prostu idź do swojej „Wiecznej Miłości”.”' },
        { text: 'Zawsze będziesz mieć szczególne miejsce w mojej pamięci.', rep: 3, tokens: 0, reply: '„W pamięci... Nigdy nie chciałam być tylko wspomnieniem.”' },
        { text: 'Czas iść naprzód, Mamusiu.', rep: -9, tokens: 0, reply: '„Bądź pewna, że o tym wieczorze szybko nie zapomnę.”' }
      ]
    },
    // +6 NOWYCH DIALOGÓW MAMUSI (v2.14.0!)
    {
      id: 'md_v214_1',
      minStage: 1,
      line: 'Kazałam sprowadzić z Mediolanu świeże próbki jedwabiu i kaszmiru. Powiedz szczerze — wolisz klasyczną czerń z błyskiem złota, czy romantyczne pastele?',
      options: [
        { text: 'Złoto i czerń — to dokładnie ten królewski szyk, za którym oglądają się wszyscy, Mamusiu! ✨👑', rep: 12, tokens: 0, isBest: true, reply: 'Trafiłaś w dziesiątkę! Od razu widać, że masz oko prawdziwej ikony stylu.' },
        { text: 'Romantyczne pastele zawsze dodają lekkości i wdzięku 🌸', rep: 8, tokens: 0, reply: 'Delikatność w odpowiedniej oprawie potrafi skraść całe show.' },
        { text: 'Wszystko mi jedno, byle było wygodne.', rep: -4, tokens: 0, reply: 'Wygoda jest miła, ale w tym pałacu tworzymy legendę, kochanie.' }
      ]
    },
    {
      id: 'md_v214_2',
      minStage: 2,
      line: 'Zatrzymałam się dziś na chwilę pod Twoimi drzwiami, bo słyszałam, jak nucisz przy lustrze. Zaczynam łapać się na tym, że szukam pretekstów, żeby wpadać częściej...',
      options: [
        { text: 'Nie potrzebujesz żadnego pretekstu, Mamusiu — moje drzwi są dla Ciebie zawsze otwarte 💋✨', rep: 14, tokens: 1, isBest: true, reply: 'Uważaj, bo wezmę Cię za słowo i nie wyjdę stąd do wieczora! Łap bilet do kasyna, złotko.' },
        { text: 'Następnym razem po prostu zapukaj — wypijemy razem herbatę ☕', rep: 8, tokens: 0, reply: 'Z przyjemnością. Uwielbiam Twój spokój i klasę.' },
        { text: 'Podsłuchiwanie pod drzwiami nie przystoi królowej pałacu!', rep: -5, tokens: 0, reply: 'Oj, nie dąsaj się — po prostu pięknie brzmisz.' }
      ]
    },
    {
      id: 'md_v214_3',
      minStage: 2,
      line: 'Mój jubiler pokazał mi dziś nową kolekcję klasycznego złota — prostą, ciężką i absolutnie ponadczasową. Od razu pomyślałam, jak obłędnie błyszczałoby na Twoim nadgarstku.',
      options: [
        { text: 'Klasyczne złoto od Ciebie nosiłabym z dumą każdego dnia, Mamusiu! 💍💛', rep: 14, tokens: 1, isBest: true, reply: 'Wiedziałam, że masz królewski gust! Zapamiętam ten błysk w Twoich oczach — łap bilet.' },
        { text: 'Złoto zawsze wygląda szlachetnie do wieczorowej sukni ✨', rep: 8, tokens: 0, reply: 'Dokładnie — zero zbędnego przepychu, czysta klasa.' },
        { text: 'Nie przepadam za złotą biżuterią.', rep: -4, tokens: 0, reply: 'Jeszcze zmienisz zdanie, kiedy zobaczysz prawdziwe rzemiosło.' }
      ]
    },
    {
      id: 'md_v214_4',
      minStage: 3,
      line: 'Właśnie odwołałam nudną kolację z inwestorami, bo zamiast słuchać wykresów wolałam patrzeć, jak przymierzasz nowe kozaki w garderobie...',
      options: [
        { text: 'W takim razie zorganizuję Ci prywatny pokaz, którego nie zapomnisz do rana... 🔥👢', rep: 16, tokens: 2, isBest: true, reply: 'Najlepsza decyzja biznesowa tego roku! Bierz 2 bilety, moja kusicielko.' },
        { text: 'Uwielbiam, kiedy znajdujesz czas tylko dla nas dwóch 🥂', rep: 9, tokens: 1, reply: 'Dla Ciebie zawsze znajdę chwilę — i całą noc, jeśli zechcesz.' },
        { text: 'Nie powinnaś zaniedbywać interesów przeze mnie.', rep: -4, tokens: 0, reply: 'Interesy poczekają, Ty jesteś znacznie ciekawsza.' }
      ]
    },
    {
      id: 'md_v214_5',
      minStage: 3,
      line: 'W ogrodzie rozpalono dziś lampiony nad basenem. Mam dwa kieliszki chłodnego szampana i absolutny brak cierpliwości — zejdziesz do mnie?',
      options: [
        { text: 'Już schodzę — przygotuj szampana i miejsce tuż obok siebie, Mamusiu 🥂💋', rep: 16, tokens: 2, isBest: true, reply: 'Czekam przy złotym leżaku! Masz 2 bilety na rozgrzewkę, perełko.' },
        { text: 'Piękny wieczór na chwilę relaksu nad wodą ✨', rep: 9, tokens: 0, reply: 'Przy Tobie każda noc zamienia się w bajkę.' },
        { text: 'Jest trochę za chłodno na ogród.', rep: -5, tokens: 0, reply: 'Szkoda... miałam świetny sposób, żeby nas rozgrzać.' }
      ]
    },
    {
      id: 'md_v214_6',
      minStage: 4,
      line: 'Czasem budzę się w nocy, widzę Twoje złote włosy na poduszce obok i myślę, że cały ten pałac byłby pusty bez Ciebie. Wiesz, jak bardzo mnie zmieniłaś?',
      options: [
        { text: 'Wiem — bo przy Tobie sama odnalazłam swoje miejsce na świecie, Mamusiu 👑💖', rep: 17, tokens: 2, isBest: true, reply: 'Mamusia całuje Cię czule w dłoń: „Jesteś moim największym skarbem. Wszystko, co mam, należy do nas.”' },
        { text: 'Uwielbiam te nasze ciche chwile bez całego dworu 🌙', rep: 11, tokens: 1, reply: 'Tylko Ty i ja — nic więcej nam nie trzeba.' },
        { text: 'Zrobiłaś się dzisiaj wyjątkowo sentymentalna!', rep: 3, tokens: 0, reply: 'Tylko przy Tobie pozwalam sobie na taką szczerość.' }
      ]
    }
  ];
  // Przypisz progi zaawansowania relacji (Etap 3: 150+, Etap 4: 250+) do zaawansowanych dialogów Mamusi
  MOMMY_DIALOGUES.forEach((d) => {
    if (!d.minStage) {
      const num = parseInt(String(d.id).replace('md', ''), 10);
      d.minStage = (!isNaN(num) && num <= 12) ? 3 : 4;
    }
    if (d.options && d.options[0] && d.options[0].rep >= 10) d.options[0].isBest = true;
  });

  // WYMAGANIA MAMUSI: 1 rzecz na 1 wymaganie, max 4 wymagania — DOSTOSOWANE DO POZIOMÓW (minLevel)!
  const MOMMY_TASKS = [
    {
      id: 'mt_starter_chic',
      minLevel: 1,
      title: 'Pierwsze Wrażenie w Pałacu',
      desc: 'Zaczynamy elegancko i lekko! Załóż stylową sukienkę lub top z pasującymi butami i fryzurą.',
      requirements: [
        { label: 'Załóż dowolną fryzurę', check: eq => hasSlot(eq, 'hair') },
        { label: 'Załóż dowolną sukienkę lub koszulkę', check: eq => hasGalaOutfit(eq) || hasSlot(eq, 'top') },
        { label: 'Załóż dowolne buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_starter_pastel',
      minLevel: 1,
      title: 'Poranna Herbata na Tarasie',
      desc: 'Wyskoczmy na słoneczny taras! Delikatny róż, biel lub błękit i choć jeden szykowny dodatek.',
      requirements: [
        { label: 'Załóż różowy, biały lub niebieski strój galowy albo koszulkę', check: eq => hasGalaAnyTag(eq, ['rozowy', 'bialy', 'niebieski']) || hasSlotAnyTag(eq, 'top', ['rozowy', 'bialy', 'niebieski']) },
        { label: 'Załóż kolczyki lub naszyjnik', check: eq => hasSlot(eq, 'earrings') || hasSlot(eq, 'necklace') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_boudoir',
      minLevel: 2,
      title: 'Prywatny Pokaz w Buduarze',
      desc: 'Mamusia chce zobaczyć Cię dziś w zmysłowej czerwieni lub głębokiej czerni. Zadbaj o każdy detal!',
      requirements: [
        { label: 'Załóż czerwoną lub czarną bieliznę', check: eq => hasSlotAnyTag(eq, 'lingerie', ['czerwony', 'czarny']) },
        { label: 'Załóż czerwone lub czarne buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['czerwony', 'czarny']) },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż czarne lub różowe rękawiczki', check: eq => hasSlotAnyTag(eq, 'gloves', ['czarny', 'rozowy']) }
      ]
    },
    {
      id: 'mt_luxury_chic',
      minLevel: 2,
      title: 'Milionerka na Zakupach',
      desc: 'Wychodzimy na luksusowy deptak! Chcę widzieć jasną elegancję, stylowy żakiet i dopracowane dodatki.',
      requirements: [
        { label: 'Załóż białą, różową lub złotą koszulkę', check: eq => hasSlotAnyTag(eq, 'top', ['bialy', 'rozowy', 'zloty']) },
        { label: 'Załóż biały lub różowy żakiet albo bolerko', check: eq => hasSlotAnyTag(eq, 'jacket', ['bialy', 'rozowy']) },
        { label: 'Załóż okulary', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż torebkę', check: eq => hasSlot(eq, 'bag') }
      ]
    },
    {
      id: 'mt_cocktail_date',
      minLevel: 2,
      title: 'Szampański Koktajl w Penthouse',
      desc: 'Szykujemy się na wieczór w perłach, bieli i złocie przy blasku kryształów. Olśnij mnie!',
      requirements: [
        { label: 'Załóż biały, złoty lub niebieski strój galowy', check: eq => hasGalaAnyTag(eq, ['bialy', 'zloty', 'niebieski']) },
        { label: 'Załóż kolczyki w kolorze bieli lub złota', check: eq => hasSlotAnyTag(eq, 'earrings', ['bialy', 'zloty']) },
        { label: 'Załóż perłową lub kryształową torebkę albo bransoletki', check: eq => hasHandAccAnyTag(eq, ['bialy', 'zloty']) },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'mt_city_glam',
      minLevel: 3,
      title: 'Paryski Szyk na Deptaku',
      desc: 'Zrób wrażenie w modnej dzielnicy! Spodnie lub spódnica w wyrazistym kolorze, okrycie i torebka.',
      requirements: [
        { label: 'Załóż czarne, białe lub czerwone spodnie albo spódnicę', check: eq => hasSlotAnyTag(eq, 'bottom', ['czarny', 'bialy', 'czerwony']) },
        { label: 'Załóż czarną, czerwoną lub niebieską kurtkę', check: eq => hasSlotAnyTag(eq, 'jacket', ['czarny', 'czerwony', 'niebieski']) },
        { label: 'Załóż torebkę', check: eq => hasSlot(eq, 'bag') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_fairy_princess',
      minLevel: 3,
      title: 'Królewska Wróżka na Bal',
      desc: 'Dzisiaj marzę o różowo-złotej magii! Stwórz bajkową stylizację wróżki i księżniczki.',
      requirements: [
        { label: 'Załóż różowy lub złoty strój galowy', check: eq => hasGalaAnyTag(eq, ['rozowy', 'zloty']) },
        { label: 'Załóż różowe, złote lub fioletowe Skrzydła Wróżek', check: eq => hasSlotAnyTag(eq, 'wings', ['rozowy', 'zloty', 'fioletowy']) },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż złote lub różowe buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['zloty', 'rozowy']) }
      ]
    },
    {
      id: 'mt_custom_ballgown',
      minLevel: 4,
      title: 'Autorska Suknia Księżniczki',
      desc: 'Skomponuj własną galową kreację w odcieniach błękitu, fioletu lub różu!',
      requirements: [
        { label: 'Załóż niebieską, fioletową lub różową Górę sukienki', check: eq => hasSlotAnyTag(eq, 'dressTop', ['niebieski', 'fioletowy', 'rozowy']) },
        { label: 'Załóż niebieski, fioletowy lub różowy Dół sukienki', check: eq => hasSlotAnyTag(eq, 'dressBottom', ['niebieski', 'fioletowy', 'rozowy']) },
        { label: 'Załóż rękawiczki operowe', check: eq => hasSlot(eq, 'gloves') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_disney_royal',
      minLevel: 4,
      title: 'Królewski Blask Pałacu',
      desc: 'Pokaż mi, że zasługujesz na tytuł mojej jedynej księżniczki. Sięgnij po coś z Królewskiej Garderoby!',
      requirements: [
        { label: 'Załóż kreację z Królewskiej Garderoby', check: eq => hasCategory(eq, 'krolewska') },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż niebieskie, białe lub złote kolczyki', check: eq => hasSlotAnyTag(eq, 'earrings', ['niebieski', 'bialy', 'zloty']) },
        { label: 'Załóż niebieskie, białe lub złote buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['niebieski', 'bialy', 'zloty']) }
      ]
    },
    {
      id: 'mt_midnight_glam',
      minLevel: 5,
      title: 'Wieczorna Pokusa VIP',
      desc: 'Dziś wieczorem idziemy na zamknięte przyjęcie galowe w czerni, szkarłacie lub szmaragdzie!',
      requirements: [
        { label: 'Załóż czarny, czerwony lub zielony strój galowy', check: eq => hasGalaAnyTag(eq, ['czarny', 'czerwony', 'zielony']) },
        { label: 'Załóż seksowną bieliznę', check: eq => hasSlotAnyTag(eq, 'lingerie', ['seksowny']) },
        { label: 'Załóż czerwony, czarny lub złoty naszyjnik', check: eq => hasSlotAnyTag(eq, 'necklace', ['czerwony', 'czarny', 'zloty']) },
        { label: 'Załóż czarne, czerwone lub zielone buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['czarny', 'czerwony', 'zielony']) }
      ]
    }
  ];

  const MOMMY_STORY_QUESTS = [
    {
      id: 'msq_opera',
      title: 'Królewski Bal Maskowy w Operze',
      location: 'Wielka Opera Królewska — Loża VIP',
      intro: '„Kochanie, dziś wieczorem mamy prywatną lożę w Wielkiej Operze. Cała elita będzie patrzeć wyłącznie na nas. Ubierz się w królewski róż, złoto lub szkarłat!”',
      epilogue: 'Gdy przekraczacie próg złotej loży, szmer zachwytu cichnie. Mamusia delikatnie obejmuje Cię w talii i szepcze do ucha: „Wszyscy myślą, że to opera jest dziś główną atrakcją... nie mają pojęcia, że przyszłam tu tylko po to, by podziwiać Ciebie.”',
      requirements: [
        { label: 'Załóż różowy, złoty lub czerwony strój galowy', check: eq => hasGalaAnyTag(eq, ['rozowy', 'zloty', 'czerwony']) },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż rękawiczki operowe', check: eq => hasSlot(eq, 'gloves') }
      ]
    },
    {
      id: 'msq_yacht',
      title: 'Nocny Rejs Prywatnym Jachtem',
      location: 'Luksusowy Jacht „Złota Róża” na Riwierze',
      intro: '„Zarezerwowałam jacht tylko dla nas dwóch, skarbie. Blask księżyca, szampan i morska bryza... Ubierz się elegancko na chłodniejszy wieczór na pokładzie!”',
      epilogue: 'Na górnym pokładzie w blasku złotych lampionów Mamusia wznosi kieliszek szampana: „Za najpiękniejszą kobietę na pokładzie. Z Tobą każda noc smakuje jak czysta magia.”',
      requirements: [
        { label: 'Załóż białą, złotą lub czerwoną bieliznę', check: eq => hasSlotAnyTag(eq, 'lingerie', ['bialy', 'zloty', 'czerwony']) },
        { label: 'Załóż białą, niebieską lub złotą kurtkę albo futerko', check: eq => hasSlotAnyTag(eq, 'jacket', ['bialy', 'niebieski', 'zloty']) },
        { label: 'Załóż okulary', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż torebkę', check: eq => hasSlot(eq, 'bag') }
      ]
    },
    {
      id: 'msq_fairy_gala',
      title: 'Zaczarowana Gala Sekretu Wróżek',
      location: 'Kryształowy Pawilon w Ogrodach Pałacowych',
      intro: '„Zostałyśmy zaproszone na najbardziej ekskluzywną Galę Wróżek roku! Załóż olśniewające skrzydła i baśniowy strój galowy w odcieniach błękitu, fioletu lub różu!”',
      epilogue: 'Światła kryształowych żyrandoli odbijają się od Twoich skrzydeł, a flesze aparatów nie przestają błyskać. Mamusia uśmiecha się dumnie: „Perfekcyjna. Zawsze wiedziałam, że jesteś moim najcenniejszym skarbem.”',
      requirements: [
        { label: 'Załóż niebieskie, fioletowe lub różowe Skrzydła Wróżek', check: eq => hasSlotAnyTag(eq, 'wings', ['niebieski', 'fioletowy', 'rozowy']) },
        { label: 'Załóż niebieski, fioletowy lub różowy strój galowy', check: eq => hasGalaAnyTag(eq, ['niebieski', 'fioletowy', 'rozowy']) },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') }
      ]
    }
  ];

  const DATE_LOCATIONS = [
    {
      id: 'kino', name: 'Kino', icon: '🎬',
      sceneMommy: 'W mroku sali kinowej dłoń Mamusi delikatnie splata się z Twoją, a jej szept przy Twoim uchu jest o wiele ciekawszy niż film na ekranie...',
      sceneCaitlyn: 'Caitlyn wybrała klasyczny dramat kryminalny w kameralnym kinie. W półmroku posyła Ci dyskretne, pełne ciepła spojrzenie.',
      sceneLeon: 'Leon kupił miejsca w ostatnim rzędzie starego kina i z uśmiechem podaje Ci ciepły koc. „Dawno nie byłem w kinie po prostu dla przyjemności — dzięki, że tu jesteś.”',
      choices: [
        { text: 'Przysuń się bliżej i oprzyj głowę na ramieniu 💕', rep: 8 },
        { text: 'Wyszeptaj czuły komplement w trakcie seansu ✨', rep: 10 },
        { text: 'Skup się na filmie i uśmiechnij się subtelnie 😊', rep: 5 }
      ]
    },
    {
      id: 'restauracja', name: 'Restauracja', icon: '🥂',
      sceneMommy: 'Blask świec odbija się w kieliszkach z różowym szampanem. Mamusia patrzy na Ciebie z zachwytem: „Przy Tobie nawet najdroższy deser nie jest dość słodki.”',
      sceneCaitlyn: 'Caitlyn zarezerwowała ukryty stolik na tarasie z widokiem na rozświetlone miasto. „Z dala od wszystkich oczu możemy wreszcie pobyć tylko we dwie.”',
      sceneLeon: 'Leon odsuwa dla Ciebie krzesło przy kameralnym stoliku w zacisznej włoskiej restauracji i unosi kieliszek: „Za spokojny wieczór bez żadnych misji i pośpiechu.”',
      choices: [
        { text: 'Wznieś toast za kolejne wspaniałe wieczory 🥂', rep: 8 },
        { text: 'Dotknij dłoni ponad stołem i spójrz głęboko w oczy ✨', rep: 10 },
        { text: 'Pochwal wykwintne menu i atmosferę 🌹', rep: 6 }
      ]
    },
    {
      id: 'pokaz_mody', name: 'Pokaz mody', icon: '✨',
      sceneMommy: 'Flesze fotografów błyskają, gdy zasiadacie w pierwszym rzędzie. „Żadna modelka na wybiegu nie ma w sobie połowy Twojego uroku, kochanie.”',
      sceneCaitlyn: 'Caitlyn podziwia projekty w eleganckim granacie i złocie, ale co chwilę zerka w Twoją stronę z delikatnym uśmiechem.',
      sceneLeon: 'Leon w idealnie skrojonym ciemnym płaszczu szepcze Ci z lekkim uśmiechem: „Świat mody to nie mój zwykły teren, ale kiedy patrzę na Ciebie, wcale nie chcę stąd wychodzić.”',
      choices: [
        { text: 'Pozujcie razem przed aparatami w czułym uścisku 📸', rep: 9 },
        { text: 'Szepnij, że najchętniej zaprezentujesz swoją stylizację jeszcze bliżej ✨', rep: 10 },
        { text: 'Skomentuj profesjonalnie najnowszą kolekcję 👗', rep: 6 }
      ]
    },
    {
      id: 'spacer', name: 'Spacer', icon: '🌙',
      sceneMommy: 'Ciepły wieczorny wiatr niesie zapach róż. Mamusia zakłada Ci kosmyk blond włosów za ucho i zatrzymuje się pod świetlistą pergolą.',
      sceneCaitlyn: 'Z dala od zgiełku pałacu Caitlyn zdejmuje oficjalną maskę. Jej głos staje się cichy i czuły, gdy idziecie ramię w ramię w blasku latarni.',
      sceneLeon: 'W blasku nocnych latarni Leon idzie spokojnie po zewnętrznej stronie chodnika jak prawdziwy dżentelmen: „Kiedy idziesz obok, nawet nocne ulice wydają się piękniejsze.”',
      choices: [
        { text: 'Zatrzymaj się na chwilę i podaruj czuły pocałunek pod księżycem 💋', rep: 10 },
        { text: 'Spleć Wasze palce i opowiedz o swoich marzeniach 🌸', rep: 8 },
        { text: 'Podziwiaj cicho gwiazdy i nocny ogród ⭐', rep: 5 }
      ]
    },
    {
      id: 'park_rozrywki', name: 'Park rozrywki', icon: '🎡',
      sceneMommy: 'Na samym szczycie diabelskiego młyna wagonik zatrzymuje się na chwilę, a światła całego miasta lśnią pod Waszymi stopami!',
      sceneCaitlyn: 'Caitlyn na strzelnicy bez wysiłku trafia w sam środek tarczy i z dumnym uśmiechem wręcza Ci wygraną maskotkę.',
      sceneLeon: 'Leon bez pudła trafia wszystkie cele na strzelnicy jednym ruchem nadgarstka i wręcza Ci pluszowego misia ze skromnym uśmiechem: „Zawodowe przyzwyczajenie. Dla Ciebie.”',
      choices: [
        { text: 'Wykorzystaj chwilę sam na sam na szczycie diabelskiego młyna 🎡', rep: 10 },
        { text: 'Śmiej się beztrosko i zróbcie pamiątkowe zdjęcie 💖', rep: 8 },
        { text: 'Kupcie razem słodką watę cukrową 🍭', rep: 6 }
      ]
    },
    {
      id: 'teatr', name: 'Teatr', icon: '🎭',
      sceneMommy: 'Kurtyna opada przy gromkich brawach, a Mamusia przyciąga Cię bliżej w aksamitnej loży: „Najlepszy dramat dopiero przed nami, kochanie.”',
      sceneCaitlyn: 'Caitlyn uwielbia sztukę i wyrafinowane intrygi — w przerwie spektaklu zaprasza Cię na balkon z widokiem na nocną panoramę.',
      sceneLeon: 'W przerwie spektaklu Leon podaje Ci program i uśmiecha się ciepło: „Nareszcie teatr, w którym nikt nie próbuje uciec dachem. Cudownie spędzać ten wieczór właśnie z Tobą.”',
      choices: [
        { text: 'Zostańcie na balkonie dłużej, ciesząc się swoją obecnością 🌙', rep: 10 },
        { text: 'Oprzyj dłoń na dłoni i poślij ciepłe spojrzenie ✨', rep: 8 },
        { text: 'Porozmawiajcie o spektaklu przy lampce wina 🍷', rep: 6 }
      ]
    }
  ];

  // Caitlyn — progresywne dialogi (Etap 1 -> 2 -> 3 -> 4)! Każdy zawiera nieoznaczoną BEZPIECZNĄ opcję (safe: true)!
  const CAITLYN_FLIRTS = [
    // ETAP 1 (0–49 rep): Początek znajomości — eleganckie, ostrożne poznawanie się
    {
      id: 'cf_s1_1',
      minStage: 1,
      line: 'Dobry wieczór. Słyszałam, że jesteś nową gwiazdą pałacowej garderoby — rzadko spotyka się kogoś o tak wyczulonym guście.',
      options: [
        { text: 'To zaszczyt usłyszeć taki komplement od Ciebie, Caitlyn! ✨💙', rep: 11, tokens: 0, isBest: true, reply: '„Cieszę się, że dobrze się rozumiemy. Proszę, drobny upominek ode mnie na dobry początek.”' },
        { text: 'Dziękuję! Uwielbiam elegancką klasykę, zwłaszcza w szafirze.', rep: 6, tokens: 0, reply: '„Szafir to również mój ulubiony kolor. Wyglądasz w nim zjawiskowo.”' },
        { text: 'Dziękuję za miłe powitanie w pałacu, Pani Komisarz!', rep: 4, tokens: 0, safe: true, reply: '„Cała przyjemność po mojej stronie — życzę udanego wieczoru.”' },
        { text: 'Nie szukam pochwał, po prostu robię swoje.', rep: -4, tokens: 0, reply: '„Rozumiem — doceniam niezależność.”' }
      ]
    },
    {
      id: 'cf_s1_2',
      minStage: 1,
      line: 'Często widuję Cię w pałacowych ogrodach. Czy masz chwilę na krótką, zupełnie niezobowiązującą rozmowę przy herbacie?',
      options: [
        { text: 'Bardzo chętnie — od dawna chciałam poznać Cię bliżej, Caitlyn! 🍵💙', rep: 11, tokens: 0, isBest: true, reply: '„Cudownie. Z przyjemnością spędzę z Tobą chwilę — przyjmij ten skromny drobiazg.”' },
        { text: 'Chętnie, dobra herbata z Piltover zawsze brzmi świetnie.', rep: 6, tokens: 0, reply: '„W takim razie zaparzę swoją najlepszą mieszankę.”' },
        { text: 'Oczywiście, krótka pogawędka w otwartym salonie będzie bardzo miła.', rep: 4, tokens: 0, safe: true, reply: '„Wspaniale, pełna kultura i spokój.”' },
        { text: 'Dziś nie mam czasu na herbatę.', rep: -4, tokens: 0, reply: '„Oczywiście, może innym razem.”' }
      ]
    },
    {
      id: 'cf_s1_3',
      minStage: 1,
      line: 'Na ostatnim przyjęciu zwróciłaś uwagę całego Piltover. Jak radzisz sobie z tak dużym zainteresowaniem?',
      options: [
        { text: 'Najbardziej ciekawiło mnie właśnie to, czy Ty mnie zauważysz... 💙', rep: 12, tokens: 0, isBest: true, reply: 'Caitlyn uśmiecha się delikatnie: „Trudno było Cię nie zauważyć. Masz tu coś ode mnie.”' },
        { text: 'Po prostu uśmiecham się i cieszę dobrą atmosferą.', rep: 6, tokens: 0, reply: '„Świetne podejście — widać w tym prawdziwą klasę.”' },
        { text: 'Przyjęcia pałacowe mają swoje zasady, łatwo się do nich przyzwyczaić.', rep: 4, tokens: 0, safe: true, reply: '„Racja, dobra etykieta zawsze się sprawdza.”' },
        { text: 'Tłumy mnie męczą.', rep: -4, tokens: 0, reply: '„Doskonale to rozumiem, też wolę ciszę.”' }
      ]
    },
    {
      id: 'cf_s1_4',
      minStage: 1,
      line: 'Czytałam dziś artykuł o nowych trendach w Królewskiej Garderobie i od razu pomyślałam o Twoich stylizacjach.',
      options: [
        { text: 'Miło wiedzieć, że o mnie myślisz, Caitlyn! ✨💙', rep: 11, tokens: 0, isBest: true, reply: '„Coraz częściej, przyznam szczerze. Proszę, mały prezent na zakupy.”' },
        { text: 'Moda to moja wielka pasja — chętnie kiedyś pokażę Ci mój Lookbook!', rep: 6, tokens: 0, reply: '„Z ogromną przyjemnością go obejrzę.”' },
        { text: 'Dziennikarze zawsze pięknie piszą o naszym pałacu!', rep: 4, tokens: 0, safe: true, reply: '„Zdecydowanie — Piltover ma świetną prasę.”' },
        { text: 'Nie czytam gazet o modzie.', rep: -4, tokens: 0, reply: '„Czasem lepiej samemu wyznaczać trendy niż o nich czytać.”' }
      ]
    },
    {
      id: 'cf_s1_5',
      minStage: 1,
      line: 'Widziałam, że świetnie radzisz sobie w pałacu. Gdybyś kiedyś potrzebowała rady albo wsparcia straży Piltover — po prostu powiedz.',
      options: [
        { text: 'Dobrze wiedzieć, że mogę na Tobie polegać, Pani Komisarz! 💙', rep: 11, tokens: 0, isBest: true, reply: '„Zawsze możesz na mnie liczyć. Weź ten drobny upominek ode mnie.”' },
        { text: 'Dziękuję, cenię sobie spokojne i życzliwe znajomości.', rep: 6, tokens: 0, reply: '„Ja również — z Tobą rozmawia się niezwykle łatwo.”' },
        { text: 'Dziękuję za oficjalną pomoc, to bardzo profesjonalne!', rep: 4, tokens: 0, safe: true, reply: '„Do usług — bezpieczeństwo pałacu to mój obowiązek.”' },
        { text: 'Poradzę sobie sama, dzięki.', rep: -4, tokens: 0, reply: '„Szanuję Twoją samodzielność.”' }
      ]
    },
    {
      id: 'cf_s1_6',
      minStage: 1,
      line: 'Mój dzień na posterunku był wyjątkowo długi. Miło dla odmiany spotkać kogoś z tak pogodnym uśmiechem.',
      options: [
        { text: 'Zawsze chętnie poprawię Ci humor po służbie, Caitlyn ✨💙', rep: 12, tokens: 0, isBest: true, reply: '„Już sam Twój głos działa kojąco. Dziękuję — oto drobiazg dla Ciebie.”' },
        { text: 'Mam nadzieję, że wieczór będzie już spokojniejszy!', rep: 6, tokens: 0, reply: '„Dzięki Tobie na pewno będzie.”' },
        { text: 'Życzę dużo sił i spokojnej reszty tygodnia!', rep: 4, tokens: 0, safe: true, reply: '„Bardzo dziękuję, wzajemnie!”' },
        { text: 'Praca to praca, każdy ma swoje obowiązki.', rep: -4, tokens: 0, reply: '„Oczywiście... nie zatrzymuję Cię dłużej.”' }
      ]
    },
    // ETAP 2 (100–149 rep): Pierwsze Iskry — ciepłe rozmowy, zaproszenia na randki (bez nachalnego flirtu gracza przed Poziomem Bliskości!)
    {
      id: 'cf_s2_1',
      minStage: 2,
      line: 'Przyznam Ci coś w sekrecie... Od jakiegoś czasu to właśnie nasze krótkie spotkania są najlepszą częścią mojego tygodnia.',
      options: [
        { text: 'Dla mnie też, Caitlyn — bardzo chętnie wybiorę się z Tobą kiedyś na spokojną herbatę lub spacer! 💙✨', rep: 12, tokens: 1, isBest: true, reply: 'Caitlyn uśmiecha się ciepło: „Z największą przyjemnością! Wypatruj mojego zaproszenia — a na razie łap bilet.”' },
        { text: 'Świetnie się z Tobą rozmawia, lubię nasz wspólny spokój.', rep: 7, tokens: 0, reply: '„Przy Tobie zawsze mogę odłożyć służbową maskę.”' },
        { text: 'Bardzo mi miło, cenna znajomość to w pałacu prawdziwy skarb!', rep: 4, tokens: 0, safe: true, reply: '„Masz rację — cieszę się, że dobrze się dogadujemy.”' },
        { text: 'Lepiej nie przywiązywać się za szybko.', rep: -4, tokens: 0, reply: '„Rozumiem Twoją ostrożność.”' }
      ]
    },
    {
      id: 'cf_s2_2',
      minStage: 2,
      line: 'Zauważyłam, że kiedy stoisz obok, nagle łatwiej mi odetchnąć od stosu raportów na biurku. Dobrze działasz na mój spokój.',
      options: [
        { text: 'W takim razie będę wpadać w przerwach na chwilę rozmowy, Pani Komisarz! 💙', rep: 12, tokens: 1, isBest: true, reply: '„Bardzo mnie to cieszy — przerwa w Twoim towarzystwie zawsze pomaga! Łap bilet do kasyna.”' },
        { text: 'Chyba po prostu zasługujesz na krótką przerwę od pracy!', rep: 7, tokens: 0, reply: '„Zwłaszcza w tak urokliwym towarzystwie.”' },
        { text: 'Nie będę Ci przeszkadzać w ważnych dokumentach — powodzenia!', rep: 4, tokens: 0, safe: true, reply: '„Dziękuję za wyrozumiałość — odezwę się po pracy.”' },
        { text: 'Powinnaś się lepiej koncentrować.', rep: -4, tokens: 0, reply: '„Łatwiej powiedzieć niż zrobić...”' }
      ]
    },
    {
      id: 'cf_s2_3',
      minStage: 2,
      line: 'Kupiłam dwie filiżanki z błękitnej porcelany. Pomyślałam, że następnym razem mogłybyśmy napić się herbaty na moim tarasie.',
      options: [
        { text: 'Błękitna porcelana i herbata na tarasie brzmią cudownie — bardzo chętnie przyjdę! 💙🍵', rep: 13, tokens: 1, isBest: true, reply: '„Wspaniale! Przygotuję wszystko na nasz spokojny wieczór — i weź ten bilet na szczęście.”' },
        { text: 'Uwielbiam błękitną porcelanę, bardzo chętnie!', rep: 7, tokens: 0, reply: '„Wiedziałam, że docenisz ten detal.”' },
        { text: 'Piękny zakup — chętnie obejrzę porcelanę podczas popołudniowej wizyty!', rep: 4, tokens: 0, safe: true, reply: '„Oczywiście, zapraszam w biały dzień przy otwartych drzwiach.”' },
        { text: 'Nie przepadam za wizytami na tarasie.', rep: -4, tokens: 0, reply: '„Rozumiem, znajdziemy inne spokojne miejsce.”' }
      ]
    },
    {
      id: 'cf_s2_4',
      minStage: 2,
      line: 'Dziś na balu kilka osób pytało mnie, skąd się tak dobrze znamy. Złapałam się na tym, że wolałam zachować naszą przyjaźń z dala od plotek...',
      options: [
        { text: 'W tym pałacu odrobina dyskrecji zawsze jest na wagę złota — też to cenię! 💙', rep: 13, tokens: 1, isBest: true, reply: '„Cieszę się, że myślimy tak samo. Masz tu bilet do kasyna!”' },
        { text: 'Dyskrecja na dworze to zawsze dobry pomysł.', rep: 7, tokens: 0, reply: '„Zgadzam się — im mniej plotek, tym spokojniej.”' },
        { text: 'Przecież znamy się ze spotkań pałacowych — nic nadzwyczajnego!', rep: 4, tokens: 0, safe: true, reply: '„Oczywiście, czysta dworska znajomość.”' },
        { text: 'Nie musimy ukrywać zwykłych rozmów.', rep: -4, tokens: 0, reply: '„Masz rację, pewnie jestem po prostu zbyt ostrożna.”' }
      ]
    },
    {
      id: 'cf_s2_5',
      minStage: 2,
      line: 'Twoje złote włosy w świetle zachodzącego słońca wyglądają niesamowicie. Wybacz, jeśli to zabrzmiało zbyt osobiście...',
      options: [
        { text: 'Nie masz za co przepraszać — taki komplement z Twoich ust jest naprawdę miły! 💙✨', rep: 12, tokens: 1, isBest: true, reply: 'Caitlyn uśmiecha się z ulgą: „Cieszę się, że nie odebrałaś tego źle! Łap bilet do kasyna.”' },
        { text: 'Dziękuję, to bardzo miły komplement!', rep: 7, tokens: 0, reply: '„Zasługujesz na każdy z nich.”' },
        { text: 'Światło o zachodzie słońca w pałacu zawsze jest piękne — dziękuję!', rep: 4, tokens: 0, safe: true, reply: '„Prawda? Idealna pora na krótki spacer.”' },
        { text: 'Rzeczywiście trochę zbyt śmiało.', rep: -5, tokens: 0, reply: '„Przepraszam, zachowam większy dystans.”' }
      ]
    },
    {
      id: 'cf_s2_6',
      minStage: 2,
      line: 'Zastanawiałam się, jaki rodzaj wyjścia sprawiłby Ci najwięcej radości — spokojny spacer po ogrodach czy kameralne kino?',
      options: [
        { text: 'Zaskocz mnie — chętnie wybiorę się z Tobą tam, gdzie lubisz bywać najbardziej! 🎬💙', rep: 13, tokens: 1, isBest: true, reply: '„Uwielbiam niespodzianki! Wkrótce dostaniesz ode mnie zaproszenie — a na razie masz bilet!”' },
        { text: 'Kameralne kino brzmi super i bardzo dyskretnie.', rep: 7, tokens: 0, reply: '„Świetny wybór, też bardzo lubię dobre filmy.”' },
        { text: 'Oba miejsca są świetne na towarzyskie wyjście w większym gronie!', rep: 4, tokens: 0, safe: true, reply: '„Rozsądna propozycja — zero powodów do plotek.”' },
        { text: 'Wolę zostać w apartamencie.', rep: -4, tokens: 0, reply: '„No dobrze, może następnym razem zmienisz zdanie.”' }
      ]
    },
    // ZAZDROSNE I CHARAKTERNE DIALOGI CAITLYN (o Mamusię, Leona, Violet!)
    {
      id: 'cf_jeal1',
      minStage: 2,
      line: 'Widziałam Cię dziś na schodach w rozmowie z Mamusią... Śmiałaś się tak głośno, że aż trudno było przejść obojętnie. Zawsze tak łatwo oddajesz jej całą swoją uwagę?',
      options: [
        { text: 'Jej obecność w pałacu bywa nieunikniona, ale to przy Tobie naprawdę jestem sobą, Caitlyn 💙', rep: 14, tokens: 1, isBest: true, reply: 'Napięcie znika z twarzy Caitlyn: „Wybacz moją zazdrość... po prostu nie lubię dzielić się Twoim uśmiechem. Łap bilet.”' },
        { text: 'To tylko dworska kurtuazja — nie ma o co być zazdrosną!', rep: 8, tokens: 0, reply: '„Wiem, powinnam panować nad emocjami... ale przy Tobie to trudniejsze, niż myślałam.”' },
        { text: 'Mamusia jest moją gospodynią w pałacu, więc naturalnie czasem rozmawiamy.', rep: 4, tokens: 0, safe: true, reply: '„Oczywiście, masz absolutną rację. Zachowajmy pełen profesjonalizm.”' },
        { text: 'Nie musisz kontrolować tego, z kim rozmawiam.', rep: -6, tokens: 0, reply: 'Caitlyn prostuje plecy z chłodnym błyskiem w oczach: „Masz rację. Nie moja sprawa.”' }
      ]
    },
    {
      id: 'cf_jeal2',
      minStage: 3,
      line: 'Słyszałam, że ten nowy agent w skórzanej kurtce — Leon — ostatnio aż za często kręci się w Twoim pobliżu. Mam nadzieję, że jego „dżentelmeńskie maniery” nie zawróciły Ci w głowie...',
      options: [
        { text: 'Leon jest po prostu uprzejmy, ale moje serce bije szybciej tylko przy Pani Komisarz 💙🔥', rep: 15, tokens: 2, isBest: true, reply: 'Caitlyn uśmiecha się z ulgą i błyskiem dumy: „Dobrze to słyszeć... Chodź bliżej — masz 2 bilety.”' },
        { text: 'Caitlyn, nie wiedziałam, że potrafisz być taka zazdrosna! To nawet urocze 😉', rep: 9, tokens: 0, reply: '„Ja? Zazdrosna? Po prostu... przeprowadzam dokładną ocenę otoczenia!”' },
        { text: 'Rozmawialiśmy czysto towarzysko o bezpieczeństwie w mieście — nic więcej!', rep: 4, tokens: 0, safe: true, reply: '„Rozumiem. Dobrze wiedzieć, że to tylko zwykła znajomość.”' },
        { text: 'A co, jeśli naprawdę mi zaimponował?', rep: -7, tokens: 0, reply: 'Oczy Caitlyn robią się lodowate: „W takim razie nie będę Ci przeszkadzać w jego towarzystwie.”' }
      ]
    },
    {
      id: 'cf_jeal3',
      minStage: 3,
      line: 'Zastanawiam się czasem, czy kiedy wracasz do apartamentu, myślisz o mnie... czy o kimś innym, kto też zabiega o Twoje spojrzenie na każdym kroku.',
      options: [
        { text: 'Możesz być spokojna — przed snem w mojej głowie jest tylko Twoje granatowe spojrzenie 🌙💙', rep: 15, tokens: 2, isBest: true, reply: 'Caitlyn delikatnie ujmuje Twój podbródek: „Nie pozwól mi nigdy w to zwątpić. Bierz 2 bilety, śliczna.”' },
        { text: 'Wiesz dobrze, że zajmujesz w moim życiu bardzo szczególne miejsce.', rep: 8, tokens: 0, reply: '„Chcę, żeby to miejsce należało wyłącznie do mnie.”' },
        { text: 'Doceniam wszystkich życzliwych ludzi w pałacu, a Ciebie szczególnie jako przyjaciółkę!', rep: 4, tokens: 0, safe: true, reply: '„Rozumiem. Cenię Twoją szczerość i spokój.”' },
        { text: 'Lubię mieć wokół siebie wielu wielbicieli.', rep: -6, tokens: 0, reply: '„Widzę... Cóż, ja nie lubię stać w kolejce.”' }
      ]
    },
    // ETAP 3 & 4 (75+ i 100+ rep): Bliska relacja i Pełna Namiętność VIP
    {
      id: 'cf1',
      line: 'Zawsze myślałam, że jestem mistrzynią skupienia... dopóki nie pojawiłaś się Ty w tych swoich złotych lokach. Mam nadzieję, że nikt nas tu nie widzi.',
      options: [
        { text: 'Sekretne spotkania smakują najlepiej, Pani Komisarz... 💙', rep: 14, tokens: 2, reply: 'Caitlyn uśmiecha się delikatnie: „Jesteś niezwykle niebezpieczna dla mojej reputacji... Masz tu 2 bilety do kasyna, śliczna.”' },
        { text: 'Twoja obecność też działa na mnie rozpraszająco, Caitlyn.', rep: 8, tokens: 0, reply: '„Cieszę się, że nie jestem w tym sama. Jesteś dziś zachwycająca.”' },
        { text: 'Miło Cię spotkać — porozmawiajmy spokojnie o dzisiejszym dniu w pałacu.', rep: 3, tokens: 0, safe: true, reply: '„Oczywiście, pełna dyskrecja. Zawsze chętnie z Tobą porozmawiam.”' },
        { text: 'Lepiej nie ryzykować, zostańmy ostrożne.', rep: -4, tokens: 0, reply: '„Rozsądnie... choć czasem chciałabym zapomnieć o całej ostrożności.”' }
      ]
    },
    {
      id: 'cf2',
      line: 'W całym mieście nie ma nikogo o takim spojrzeniu jak Twoje piwne oczy. Gdyby nie moje obowiązki, porwałabym Cię na dach ratusza już teraz.',
      options: [
        { text: 'Więc rzuć obowiązki na godzinę i porwij mnie... ✨', rep: 15, tokens: 2, reply: 'Caitlyn całuje Cię w wierzch dłoni: „Z Tobą łamanie zasad przychodzi mi zbyt łatwo. Łap 2 bilety na nasze wspólne szaleństwo!”' },
        { text: 'Brzmi jak doskonały plan na nasz następny sekretny wieczór.', rep: 9, tokens: 0, reply: '„Trzymam Cię za słowo. Będę odliczać każdą minutę.”' },
        { text: 'Dziękuję za komplement, ale obowiązki są najważniejsze — powodzenia na służbie!', rep: 3, tokens: 0, safe: true, reply: '„Doceniam Twój takt. Do zobaczenia na oficjalnym przyjęciu.”' },
        { text: 'Jesteś urocza, kiedy tak mówisz.', rep: 2, tokens: 0, reply: '„Mówię zupełnie poważnie, kochanie.”' }
      ]
    },
    {
      id: 'cf3',
      line: 'Mamusia myśli, że ma Cię na wyłączność, prawda? Ciekawe, co by powiedziała, gdyby wiedziała, o kim naprawdę myślisz przed snem...',
      options: [
        { text: 'Ciii... to pozostanie naszą słodką tajemnicą, Caitlyn. 🤫💙', rep: 16, tokens: 2, reply: '„Uwielbiam nasze tajemnice. Bierz te 2 bilety i obiecaj, że jeszcze dziś się zobaczymy.”' },
        { text: 'Nie kuś losu, bo jeszcze wykraczesz!', rep: 6, tokens: 0, reply: '„Spokojnie, zadbałam o dyskrecję... przynajmniej w większości.”' },
        { text: 'Zmieńmy temat na modę i kolekcje z Piltover, dobrze?', rep: 3, tokens: 0, safe: true, reply: '„Dobry pomysł — ostatni pokaz w górnym mieście był naprawdę udany.”' },
        { text: 'Nie porównuj się z nią.', rep: -6, tokens: 0, reply: '„Masz rację, przepraszam. Nie powinnam była zaczynać tego tematu.”' }
      ]
    },
    {
      id: 'cf4',
      line: 'Zaparzyłam dla nas rzadką herbatę z górnego miasta w moim prywatnym gabinecie. Drzwi już zamknięte na klucz...',
      options: [
        { text: 'Zamknięte drzwi i Ty w granatowym mundurze? Nie odmówię... 💙🔥', rep: 15, tokens: 2, reply: 'Caitlyn rumieni się lekko: „Zawsze wiesz, jak mnie rozbroić. Masz 2 bilety, moja słodka pokuso.”' },
        { text: 'Chętnie napiję się herbaty w spokoju.', rep: 7, tokens: 0, reply: '„Wspaniale. Z dala od zgiełku możemy porozmawiać bez masek.”' },
        { text: 'Wypijmy herbatę przy otwartych drzwiach — wtedy nikt nie będzie plotkował.', rep: 3, tokens: 0, safe: true, reply: '„Bardzo dyplomatyczne rozwiązanie. Podam Ci filiżankę.”' },
        { text: 'A co jeśli ktoś zapuka do gabinetu?', rep: -4, tokens: 0, reply: '„Nie martw się, kazałam nie przeszkadzać... choć rozumiem Twoje obawy.”' }
      ]
    },
    {
      id: 'cf5',
      line: 'Znalazłam na biurku Twoją jedwabną wstążkę z wczorajszego wieczoru. Zatrzymałam ją bliżej serca niż jakiekolwiek akta.',
      options: [
        { text: 'Zostawiłam ją celowo — żebyś miała powód znów mnie wezwać. ✨💙', rep: 15, tokens: 2, reply: '„Sprytna jesteś... i skuteczna! Bierz 2 bilety, a wstążkę oddam Ci osobiście.”' },
        { text: 'Dobrze, że trafiła w Twoje ręce, a nie kogoś innego.', rep: 8, tokens: 0, reply: '„Pilnuję Twoich sekretów lepiej niż skarbca Piltover.”' },
        { text: 'Dziękuję za znalezienie zguby! To bardzo uprzejme z Twojej strony.', rep: 3, tokens: 0, safe: true, reply: '„Cała przyjemność po mojej stronie — oto Twoja wstążka.”' },
        { text: 'Mogłaś ją po prostu odesłać przez posłańca.', rep: -5, tokens: 0, reply: '„Chciałam zobaczyć Cię osobiście... myślałam, że Ty mnie też.”' }
      ]
    },
    {
      id: 'cf6',
      line: 'Cały dzień rozwiązywałam skomplikowane śledztwo, a jedyną zagadką, której nie umiem rozgryźć, jest to, jak skradłaś mi serce.',
      options: [
        { text: 'Aresztuj mnie, Pani Komisarz — poddaję się bez walki... 😘💙', rep: 16, tokens: 2, reply: 'Caitlyn śmieje się cicho i przyciąga Cię za talię: „Dożywocie przy moim boku! Masz 2 bilety, skarbie.”' },
        { text: 'Niektóre zagadki lepiej po prostu przeżywać.', rep: 8, tokens: 0, reply: '„Mądre słowa. Z Tobą każda chwila jest bezcenna.”' },
        { text: 'Trzymam kciuki za Twoje śledztwo — na pewno szybko je zamkniesz!', rep: 3, tokens: 0, safe: true, reply: '„Dziękuję, wsparcie życzliwej przyjaciółki zawsze pomaga.”' },
        { text: 'Może powinnaś wrócić do swoich raportów.', rep: -6, tokens: 0, reply: '„Zimna jak zwykle... no dobrze, nie zatrzymuję Cię.”' }
      ]
    },
    {
      id: 'cf7',
      line: 'Księżyc nad balkonem wygląda dziś niesamowicie, ale wolałabym podziwiać światło odbijające się w Twojej sukni.',
      options: [
        { text: 'Podejdź bliżej, w półmroku zobaczysz jeszcze więcej detali... 🌙💙', rep: 14, tokens: 2, reply: '„Kusisz mnie niemożliwie... Masz tu 2 bilety, nie mogę oderwać od Ciebie wzroku.”' },
        { text: 'Cieszę się, że moja stylizacja Ci się podoba!', rep: 7, tokens: 0, reply: '„Zawsze masz nienaganny gust, bez wyjątku.”' },
        { text: 'Masz rację, nocny widok z pałacowego tarasu jest dziś wyjątkowy.', rep: 3, tokens: 0, safe: true, reply: '„Prawda? Spokojna chwila na świeżym powietrzu dobrze nam zrobi.”' },
        { text: 'Trochę tu chłodno, wracajmy do środka.', rep: -3, tokens: 0, reply: '„Oczywiście, oddam Ci swój płaszcz, żebyś nie zmarzła.”' }
      ]
    },
    {
      id: 'cf8',
      line: 'Podobno w kasynie nikt nie potrafi zachować kamiennej twarzy tak dobrze jak ja... dopóki nie staniesz obok mojego stolika.',
      options: [
        { text: 'Bo przy mnie serce zawsze zdradza Twoje karty, Caitlyn... 🃏💙', rep: 15, tokens: 2, reply: '„Trafiłaś w dziesiątkę, jak zwykle. Masz 2 bilety — zagraj dziś dla mnie!”' },
        { text: 'Następnym razem usiądę po Twojej stronie stołu.', rep: 8, tokens: 0, reply: '„Wtedy wygraną mamy w kieszeni.”' },
        { text: 'Życzę szczęścia przy następnym rozdaniu, Pani Komisarz!', rep: 3, tokens: 0, safe: true, reply: '„Dziękuję — w kasynie chłodna głowa zawsze się przydaje.”' },
        { text: 'Musisz więcej ćwiczyć blefowanie.', rep: -4, tokens: 0, reply: '„Przy Tobie żaden trening nie pomaga...”' }
      ]
    },
    {
      id: 'cf9',
      line: 'Gdybym mogła cofnąć czas do dnia, kiedy pierwszy raz weszłaś do mojej sali, i tak pozwoliłabym Ci zawrócić mi w głowie.',
      options: [
        { text: 'A ja znów przeszłabym obok Ciebie tylko po to, byś mnie zatrzymała. 💖💙', rep: 15, tokens: 2, reply: 'Caitlyn chwyta Twoją dłoń: „Wiesz, jak trafić prosto w serce. Łap 2 bilety, śliczna!”' },
        { text: 'To było naprawdę pamiętne spotkanie.', rep: 7, tokens: 0, reply: '„Pamiętam nawet kolor sukienki, którą miałaś wtedy na sobie.”' },
        { text: 'Cieszę się, że dobrze się dogadujemy — zawsze miło Cię widzieć.', rep: 3, tokens: 0, safe: true, reply: '„Mnie również. Zawsze możesz na mnie liczyć.”' },
        { text: 'Nie bądź taka sentymentalna.', rep: -5, tokens: 0, reply: '„Tylko przy Tobie pozwalam sobie na odrobinę czułości...”' }
      ]
    },
    {
      id: 'cf10',
      line: 'W całym Piltover mówią o tajemniczej blond piękności, która podbiła pałac. Nie mają pojęcia, że woli moje towarzystwo po zmroku.',
      options: [
        { text: 'Niech plotkują dalej — nasze noce należą tylko do nas. 🤫✨', rep: 16, tokens: 2, reply: '„Dokładnie tak! Masz 2 bilety do kasyna, moja mała wspólniczko.”' },
        { text: 'Dyskrecja to nasza najmocniejsza strona.', rep: 7, tokens: 0, reply: '„I dlatego tak idealnie do siebie pasujemy.”' },
        { text: 'Plotki szybko przemijają — lepiej skupić się na jutrzejszym balu.', rep: 3, tokens: 0, safe: true, reply: '„Słuszna uwaga. Widzimy się na sali balowej.”' },
        { text: 'Uważaj, bo ściany mają uszy.', rep: -4, tokens: 0, reply: '„Sprawdziłam korytarz dwa razy — ale doceniam czujność.”' }
      ]
    },
    {
      id: 'cf11',
      line: 'Zarezerwowałam prywatną lożę w ogrodach zimowych. Tylko szum fontanny, szafir nocnego nieba i my dwie. Przyjdziesz?',
      options: [
        { text: 'Dla Ciebie wymknę się choćby o północy, Caitlyn... 🌌💙', rep: 15, tokens: 2, reply: '„Będę czekać przy szafirowej bramie! Weź te 2 bilety na dobry początek wieczoru.”' },
        { text: 'Brzmi spokojnie i elegancko — chętnie wpadnę.', rep: 8, tokens: 0, reply: '„Cudownie. Dopilnuję, by nikt nam nie przeszkadzał.”' },
        { text: 'Ogrody zimowe są piękne w dzień — może obejrzymy je na otwartym spacerze?', rep: 3, tokens: 0, safe: true, reply: '„Bardzo rozsądna propozycja, chętnie się wybiorę w biały dzień.”' },
        { text: 'Zobaczę, czy znajdę wolną chwilę.', rep: -5, tokens: 0, reply: '„Rozumiem... daj znać, jeśli zmienisz zdanie.”' }
      ]
    },
    {
      id: 'cf12',
      line: 'Ostatnio na oficjalnym bankiecie nie mogłam skupić się na przemówieniu rady, bo co chwilę poprawiałaś swoje złote loki...',
      options: [
        { text: 'Następnym razem usiądę jeszcze bliżej, żebyś całkiem straciła wątek... 😘💙', rep: 15, tokens: 2, reply: '„Jesteś niemożliwa! Ale i tak daję Ci 2 bilety, bo uwielbiam tę grę.”' },
        { text: 'Dobrze, że chociaż ktoś potrafi rozjaśnić nudny bankiet!', rep: 8, tokens: 0, reply: '„Przy Tobie żaden bankiet nie jest nudny.”' },
        { text: 'Przemówienia rady bywają długie — na szczęście już po wszystkim.', rep: 3, tokens: 0, safe: true, reply: '„Racja, w końcu możemy złapać chwilę oddechu.”' },
        { text: 'Powinnaś była uważniej słuchać obrad.', rep: -4, tokens: 0, reply: '„Łatwo powiedzieć, gdy nie siedzisz naprzeciwko siebie...”' }
      ]
    },
    {
      id: 'cf13',
      line: 'Zaprojektowano dla mnie nową wieczorową pelerynę w kolorze szafiru, ale szczerze mówiąc — wolałabym zobaczyć ją na Twoich ramionach.',
      options: [
        { text: 'Założę ją z przyjemnością... jeśli sama mi ją zapniesz. ✨💙', rep: 15, tokens: 2, reply: 'Caitlyn uśmiecha się ciepło: „Z największą przyjemnością! Masz 2 bilety, kochanie.”' },
        { text: 'Szafir to nasz wspólny ulubiony kolor, prawda?', rep: 8, tokens: 0, reply: '„Zdecydowanie — pasuje do Ciebie idealnie.”' },
        { text: 'Na pewno prezentujesz się w niej znakomicie — Piltover słynie z krawców!', rep: 3, tokens: 0, safe: true, reply: '„Dziękuję! Polecę Ci tę pracownię przy najbliższej okazji.”' },
        { text: 'Wolę jednak własną garderobę.', rep: -4, tokens: 0, reply: '„Z Twoim stylem wcale się nie dziwię.”' }
      ]
    },
    {
      id: 'cf14',
      line: 'Przyniosłam Ci drobny bukiet błękitnych hortensji — zostawiłam je w korytarzu bez bileciku, ale chciałam, żebyś wiedziała, od kogo są.',
      options: [
        { text: 'Wiedziałam od razu — i zasługujesz za to na tajny pocałunek... 💙💋', rep: 16, tokens: 2, reply: '„W takim razie będę przynosić je codziennie! Łap 2 bilety do kasyna.”' },
        { text: 'Są przepiękne, od razu rozjaśniły cały pokój!', rep: 8, tokens: 0, reply: '„Tak jak Ty rozjaśniasz każdy mój dzień.”' },
        { text: 'Śliczne kwiaty! Bardzo miły, przyjacielski gest, dziękuję.', rep: 3, tokens: 0, safe: true, reply: '„Cieszę się, że sprawiły Ci radość.”' },
        { text: 'Lepiej nie zostawiać kwiatów w korytarzu, ktoś je zauważy.', rep: -5, tokens: 0, reply: '„Dlatego nie było na nich podpisu... ale rozumiem.”' }
      ]
    },
    {
      id: 'cf15',
      line: 'Czasem marzę o tym, żebyśmy wsiadły w nocny pociąg za miasto i zniknęły przed wszystkimi na cały weekend...',
      options: [
        { text: 'Spakuj tylko paszport i szampana — jadę z Tobą choćby dziś! 🚂💙', rep: 15, tokens: 2, reply: '„Taka spontaniczność całkowicie mnie rozbraja! Bierz 2 bilety na szczęście.”' },
        { text: 'Weekend z dala od pałacowych plotek brzmi cudownie.', rep: 8, tokens: 0, reply: '„Obiecuję, że kiedyś to zorganizuję.”' },
        { text: 'Podróż za miasto to świetny sposób na odpoczynek po ciężkim tygodniu.', rep: 3, tokens: 0, safe: true, reply: '„Dokładnie — świeże powietrze każdemu dobrze robi.”' },
        { text: 'Mam za dużo planów w pałacu, żeby wyjeżdżać.', rep: -4, tokens: 0, reply: '„Rozumiem, Twoja kariera w pałacu jest ważna.”' }
      ]
    },
    {
      id: 'cf16',
      line: 'Właśnie przeglądałam listę gości na jutrzejszy bal dobroczynny. Przyznaj się — czy zarezerwujesz dla mnie choć jeden walc?',
      options: [
        { text: 'Jeden walc na sali, a potem drugi tylko we dwie na tarasie... 💃💙', rep: 15, tokens: 2, reply: '„To najlepsza propozycja tego wieczoru! Masz 2 bilety, moja tancerko.”' },
        { text: 'Z przyjemnością zatańczę z Tobą, gdy orkiestra zagra wolniejszy utwór.', rep: 8, tokens: 0, reply: '„Będę wypatrywać Cię przy kryształowej kolumnie.”' },
        { text: 'Oczywiście, zatańczę z Tobą z czystej uprzejmości na oficjalnym otwarciu!', rep: 3, tokens: 0, safe: true, reply: '„Wspaniale — pełna etykieta i zero podejrzeń.”' },
        { text: 'Nie przepadam za tańcem na dużych balach.', rep: -4, tokens: 0, reply: '„Szkoda, ale uszanuję Twój wybór.”' }
      ]
    },
    {
      id: 'cf17',
      line: 'Kiedy w pokoju zapada cisza, zawsze przypominam sobie Twój śmiech. Nie sądziłam, że ktoś potrafi tak na mnie działać.',
      options: [
        { text: 'Zostań ze mną trochę dłużej, a sprawię, że nie zapomnisz tej nocy... ✨🔥', rep: 16, tokens: 2, reply: '„Przy Tobie tracę całe opanowanie... Masz 2 bilety, śliczna.”' },
        { text: 'Miło wiedzieć, że wywołuję na Twojej twarzy uśmiech.', rep: 8, tokens: 0, reply: '„Największy i najszczerszy.”' },
        { text: 'Dobry humor to podstawa — cieszę się, że poprawiam Ci nastrój!', rep: 3, tokens: 0, safe: true, reply: '„Twoja pogoda ducha naprawdę potrafi rozjaśnić dzień.”' },
        { text: 'Nie przesadzaj, dopiero się poznajemy.', rep: -5, tokens: 0, reply: '„Masz rację, poniosło mnie...”' }
      ]
    },
    {
      id: 'cf18',
      line: 'Mój zegarek kieszonkowy stanął dokładnie o godzinie naszego pierwszego spotkania. Może to znak, że czas zatrzymuje się tylko przy Tobie?',
      options: [
        { text: 'Nie naprawiaj go — zatrzymajmy tę chwilę jeszcze raz, tu i teraz. ⏳💙', rep: 15, tokens: 2, reply: 'Caitlyn uśmiecha się czule: „Z Tobą każda sekunda to wieczność. Łap 2 bilety!”' },
        { text: 'To naprawdę poetyckie, Caitlyn — nie znałam Cię z tej strony.', rep: 8, tokens: 0, reply: '„Tylko Ty wydobywasz ze mnie tę romantyczną naturę.”' },
        { text: 'Znam świetnego zegarmistrza w mieście, chętnie dam Ci adres!', rep: 3, tokens: 0, safe: true, reply: '„Haha, praktyczne podejście! Chętnie skorzystam z polecenia.”' },
        { text: 'Po prostu wyczerpała się sprężyna, nic magicznego.', rep: -4, tokens: 0, reply: '„No cóż, twardo stąpasz po ziemi...”' }
      ]
    },
    {
      id: 'cf19',
      line: 'Na patrolu w górnym mieście minęłam małą księgarnię, w której ktoś podejrzanie długo przyglądał się Twoim zdjęciom w gazecie. Zadbam o Twoje bezpieczeństwo... osobiście.',
      options: [
        { text: 'Przy takiej ochroniarce czuję się bezpiecznie... zwłaszcza po zmroku. 💙🔥', rep: 15, tokens: 2, reply: '„Zawsze będę stać na Twojej straży — bliżej, niż myślisz. Masz 2 bilety!”' },
        { text: 'Dziękuję, że tak uważnie nad wszystkim czuwasz, Caitlyn.', rep: 8, tokens: 0, reply: '„Twoje bezpieczeństwo jest dla mnie absolutnym priorytetem.”' },
        { text: 'Doceniam profesjonalizm straży Piltover — dziękuję za czujność!', rep: 3, tokens: 0, safe: true, reply: '„Służba to służba — w razie czego zawsze daj znać oficjalną drogą.”' },
        { text: 'Na pewno przesadzasz, to był zwykły czytelnik.', rep: -4, tokens: 0, reply: '„Moja intuicja rzadko się myli... miej się na baczności.”' }
      ]
    },
    {
      id: 'cf20',
      line: 'Zostawiłam otwarte okno w mojej wieży i wiatr nawiał płatki róż prosto na biurko. Od razu pomyślałam o Twoim zapachu...',
      options: [
        { text: 'Następnym razem przyjdę osobiście, żebyś nie musiała polegać na wietrze... 🌹💙', rep: 16, tokens: 2, reply: 'Caitlyn rumieni się lekko: „Zostawię uchylone drzwi na taras. Łap 2 bilety!”' },
        { text: 'Wiosenny wiatr w pałacu naprawdę potrafi zaczarować wieczór.', rep: 7, tokens: 0, reply: '„Zwłaszcza gdy myślę o Tobie.”' },
        { text: 'Ogrody pałacowe pięknie dziś kwitną, warto tam jutro pospacerować.', rep: 3, tokens: 0, safe: true, reply: '„Zdecydowanie — ogrodnicy wykonali w tym sezonie świetną pracę.”' },
        { text: 'Lepiej zamknij okno, bo zmokną Ci dokumenty.', rep: -4, tokens: 0, reply: '„Haha, zawsze taka pragmatyczna...”' }
      ]
    },
    {
      id: 'cf21',
      line: 'W tajnym sejfie w gabinecie trzymam tylko najważniejsze dowody... i jedną fotografię z balu, na której patrzysz prosto w obiektyw.',
      options: [
        { text: 'A co powiesz na prywatną fotografię tylko dla Twojego sejfu? 📸💙', rep: 16, tokens: 2, reply: '„To byłby najcenniejszy skarb w całym Piltover! Masz 2 bilety, śliczna.”' },
        { text: 'Miło wiedzieć, że tak pięknie wspominasz tamten bal.', rep: 8, tokens: 0, reply: '„Nie zapomnę ani jednej minuty tego wieczoru.”' },
        { text: 'Tamten bal dobroczynny był świetnie zorganizowany — piękne zdjęcia wyszły!', rep: 3, tokens: 0, safe: true, reply: '„Tak, fotograf miejski spisał się naprawdę na medal.”' },
        { text: 'Trochę to dziwne trzymać moje zdjęcie w sejfie...', rep: -5, tokens: 0, reply: '„Nie chciałam, żeby ktokolwiek niepowołany je zobaczył — przepraszam.”' }
      ]
    },
    {
      id: 'cf22',
      line: 'Gdybym zdjęła teraz płaszcz służbowy i zapomniała na godzinę o całej etykiecie Piltover — o co byś mnie poprosiła?',
      options: [
        { text: 'Żebyś zamknęła oczy i pozwoliła mi przejąć kontrolę... 🔥💙', rep: 16, tokens: 2, reply: 'Caitlyn wzdycha cicho: „Dla Ciebie oddam całą kontrolę. Bierz 2 bilety, pokuso!”' },
        { text: 'Żebyśmy po prostu porozmawiały szczerze bez żadnego stresu.', rep: 8, tokens: 0, reply: '„Przy Tobie zawsze mogę wreszcie odetchnąć.”' },
        { text: 'O chwilę spokojnej rozmowy przy filiżance herbaty Earl Grey.', rep: 3, tokens: 0, safe: true, reply: '„Klasycznie i z klasą — dokładnie tak, jak lubię.”' },
        { text: 'Etykieta jest ważna, lepiej trzymaj się zasad.', rep: -4, tokens: 0, reply: '„Masz rację... obowiązki zawsze na pierwszym miejscu.”' }
      ]
    },
    {
      id: 'cf23',
      line: 'Podobno nikt jeszcze nie wygrał ze mną w szachy. Ale mam wrażenie, że gdy siedzisz naprzeciwko, oddałabym Ci królową bez walki...',
      options: [
        { text: 'Zagrajmy więc o zakład — przegrana spełnia jedno sekretne życzenie... ♟️💙', rep: 15, tokens: 2, reply: '„W takim razie bardzo chętnie przegram tę partię! Masz 2 bilety!”' },
        { text: 'Chętnie sprawdzę Twoje mistrzowskie otwarcie przy szachownicy.', rep: 8, tokens: 0, reply: '„Przygotuję szachy z kości słoniowej na nasze następne spotkanie.”' },
        { text: 'Szachy to świetny trening umysłu — może kiedyś zagramy towarzysko w salonie!', rep: 3, tokens: 0, safe: true, reply: '„Z przyjemnością, czysta sportowa rywalizacja przy otwartych drzwiach.”' },
        { text: 'Nie przepadam za grami planszowymi.', rep: -4, tokens: 0, reply: '„Rozumiem, znajdziemy coś znacznie bardziej emocjonującego.”' }
      ]
    },
    {
      id: 'cf24',
      line: 'Każdy dźwięk kroków na korytarzu sprawia, że mam nadzieję, iż to właśnie Ty przyszłaś w odwiedziny po godzinach...',
      options: [
        { text: 'Więc nie zamykaj dziś drzwi na zamek — wpadnę cichutko po północy. 🌙💙', rep: 16, tokens: 2, reply: '„Będę czekać przy blasku kominka! Łap 2 bilety do kasyna, kochanie.”' },
        { text: 'Cieszę się, że tak wyczekujesz naszych spotkań.', rep: 8, tokens: 0, reply: '„Każde z nich jest najjaśniejszym punktem mojego tygodnia.”' },
        { text: 'Na korytarzu zawsze duży ruch — dobrze, że praca w pałacu idzie sprawnie!', rep: 3, tokens: 0, safe: true, reply: '„Racja, w pałacu zawsze sporo się dzieje o tej porze.”' },
        { text: 'Nie powinnaś na mnie czekać po godzinach.', rep: -5, tokens: 0, reply: '„Wiem, że ryzykuję... ale serce nie słucha regulaminu.”' }
      ]
    },
    {
      id: 'cf25',
      line: 'Kupiłam parę szafirowych rękawiczek, ale dopiero teraz widzę, jak idealnie wyglądałyby na Twoich dłoniach...',
      options: [
        { text: 'Założę je, jeśli sama powoli zsuniesz je ze mnie wieczorem... ✨💙', rep: 15, tokens: 2, reply: '„Oj, igrasz z moją samokontrolą! Masz 2 bilety, śliczna!”' },
        { text: 'Masz niesamowite oko do eleganckich dodatków, Caitlyn!', rep: 8, tokens: 0, reply: '„Przy Tobie inspiracja przychodzi sama.”' },
        { text: 'Szafir to świetny wybór na jesienno-zimowy sezon — piękny zakup!', rep: 3, tokens: 0, safe: true, reply: '„Dziękuję! W tym sezonie szafir zdecydowanie rządzi w Piltover.”' },
        { text: 'Wolę sama wybierać swoje dodatki.', rep: -4, tokens: 0, reply: '„Oczywiście, nikt nie dorówna Twojemu wyczuciu stylu.”' }
      ]
    },
    {
      id: 'cf26',
      line: 'Deszcz bębni o szyby w moim gabinecie, a w kominku trzaska ogień. Brakuje mi tu tylko jednego — Ciebie owiniętej w mój kaszmirowy koc.',
      options: [
        { text: 'Zrób miejsce pod tym kocem — już biegnę się ogrzać przy Tobie... 🔥💙', rep: 16, tokens: 2, reply: '„Najcieplejsza noc tej jesieni przed nami! Łap 2 bilety, kochanie.”' },
        { text: 'Taki wieczór przy kominku brzmi absolutnie bajecznie.', rep: 8, tokens: 0, reply: '„Z Tobą nawet ulewa za oknem ma swój urok.”' },
        { text: 'Pogoda faktycznie chłodna — dobrze, że w pałacu mamy ciepłe kominki!', rep: 3, tokens: 0, safe: true, reply: '„Prawda? Herbata i ciepły salon to najlepszy sposób na deszcz.”' },
        { text: 'Zawsze mam własny płaszcz, nie marznę tak łatwo.', rep: -4, tokens: 0, reply: '„Twarda sztuka — i to też mi się w Tobie podoba.”' }
      ]
    },
    {
      id: 'cf27',
      line: 'Wiesz, co jest najtrudniejsze na oficjalnych galach? Udawanie, że nie mam ochoty chwycić Cię za rękę na oczach wszystkich.',
      options: [
        { text: 'Wystarczy, że muśniesz moją dłoń ukradkiem — zrozumiem od razu... 🤫💙', rep: 15, tokens: 2, reply: '„Nasz tajny szyfr! Uwielbiam Cię... bierz 2 bilety do kasyna!”' },
        { text: 'Ta nutka tajemnicy sprawia, że każda gala jest jeszcze bardziej ekscytująca.', rep: 8, tokens: 0, reply: '„Dokładnie tak — nikt nie domyśla się, co naprawdę czuję.”' },
        { text: 'Na oficjalnych galach etykieta wymaga spokoju — świetnie sobie z tym radzisz!', rep: 3, tokens: 0, safe: true, reply: '„Dziękuję, lata treningu dyplomacji robią swoje.”' },
        { text: 'Lepiej zachować pełen dystans publicznie.', rep: -4, tokens: 0, reply: '„Oczywiście, zawsze dbam o Twoje dobro.”' }
      ]
    },
    {
      id: 'cf28',
      line: 'Ostatnio śniłaś mi się w sukni z błękitnego jedwabiu na szczycie wieży zegarowej. Myślisz, że sny czasem się spełniają?',
      options: [
        { text: 'Jeśli zaprosisz mnie dziś na wieżę, spełnię ten sen co do detalu... 💙✨', rep: 16, tokens: 2, reply: 'Caitlyn uśmiecha się oczarowana: „Klucz już mam w kieszeni! Masz 2 bilety!”' },
        { text: 'To bardzo romantyczny sen, Caitlyn.', rep: 8, tokens: 0, reply: '„Jeden z najpiękniejszych, jakie miałam.”' },
        { text: 'Wieża zegarowa ma niesamowitą architekturę — warto ją zwiedzić z przewodnikiem!', rep: 3, tokens: 0, safe: true, reply: '„Haha, dokładnie — panorama całego miasta robi ogromne wrażenie.”' },
        { text: 'Nie wierzę w znaczenie snów.', rep: -4, tokens: 0, reply: '„Szkoda, bo ten naprawdę wart był zapamiętania.”' }
      ]
    },
    // --- ROZCZAROWANE / ZAZDROSNE / SMUTNE DIALOGI CAITLYN PO PORZUCENIU JAKO FAWORYTKI ---
    {
      id: 'cf_ab_1',
      minStage: 1,
      abandonedOnly: true,
      line: 'Zauważyłam, że zmieniłaś swój Priorytet Serca... Nie będę udawać, że mnie to nie zabolało. Myślałam, że to, co budujemy, znaczy dla Ciebie najwięcej.',
      options: [
        { text: 'Caitlyn, przepraszam — nie chciałam Cię zranić, wciąż o Tobie myślę 💙💔', rep: 8, tokens: 0, isBest: true, safe: true, reply: 'Caitlyn wzdycha cicho i odwraca wzrok ku oknu: „Doceniam szczerość... ale moje zaufanie potrzebuje teraz czasu.”' },
        { text: 'Zawsze będziesz dla mnie wyjątkowa, nawet jeśli teraz mam inny priorytet.', rep: 3, tokens: 0, safe: true, reply: '„Wyjątkowa, ale na drugim miejscu. To gorzki komplement.”' },
        { text: 'Nie przesadzaj, to tylko układ w pałacu.', rep: -8, tokens: 0, safe: true, reply: '„Dla Ciebie może układ. Dla mnie to było coś prawdziwego.”' }
      ]
    },
    {
      id: 'cf_ab_2',
      minStage: 1,
      abandonedOnly: true,
      line: 'Ostatnio widzę Cię tylko w towarzystwie Twojego nowego faworyta. Trudno skupić się na raportach Rady, gdy w głowie wciąż wraca pytanie, co zrobiłam nie tak...',
      options: [
        { text: 'Nic nie zrobiłaś źle, Caitlyn — jesteś cudowna, jeszcze to naprawię! 🌹💙', rep: 9, tokens: 0, isBest: true, safe: true, reply: '„Chciałabym Ci uwierzyć. Jeśli kiedyś znów wybierzesz mnie pierwszą, będę tu czekać.”' },
        { text: 'Nie zadręczaj się, nadal możemy być sobie bliskie.', rep: 3, tokens: 0, safe: true, reply: '„Staram się być racjonalna... ale serce nie słucha rozkazów.”' },
        { text: 'Muszę dbać też o inne relacje w pałacu.', rep: -7, tokens: 0, safe: true, reply: '„Rozumiem. W takim razie nie będę Cię dłużej zatrzymywać.”' }
      ]
    },
    {
      id: 'cf_ab_3',
      minStage: 1,
      abandonedOnly: true,
      line: 'Miałam dla Ciebie zaproszenie na zamknięty koncert w Piltover, ale uznałam, że pewnie wolisz spędzić wieczór ze swoim nowym faworytem...',
      options: [
        { text: 'Wcale nie! Chcę iść na ten koncert właśnie z Tobą, Caitlyn 💙🎶', rep: 9, tokens: 0, isBest: true, safe: true, reply: 'Caitlyn uśmiecha się smutno: „Dobrze usłyszeć choć cień dawnego ciepła...”' },
        { text: 'Miło, że o mnie pomyślałaś, może innym razem.', rep: 2, tokens: 0, safe: true, reply: '„Tak... może kiedyś.”' },
        { text: 'Dobrze, że nie nalegałaś.', rep: -8, tokens: 0, safe: true, reply: '„Jasne. Zrozumiałam aluzję.”' }
      ]
    },
    {
      id: 'cf_ab_4',
      minStage: 1,
      abandonedOnly: true,
      line: 'Nawet Violet śmiała się dziś ze mnie, że zeszłam u Ciebie na dalszy plan. Nie znoszę, kiedy ma rację...',
      options: [
        { text: 'Nie słuchaj Violet — wciąż znaczysz dla mnie ogromnie dużo, Caitlyn! 💙', rep: 9, tokens: 0, isBest: true, safe: true, reply: '„Dziękuję... choć przyznam, że tęsknię za czasem, gdy byłam Twoim numerem jeden.”' },
        { text: 'Violet zawsze szuka powodu do złośliwości.', rep: 4, tokens: 0, safe: true, reply: '„Tak, ale tym razem trafiła w czuły punkt.”' },
        { text: 'Może Violet ma rację, że zbyt szybko się przywiązujesz.', rep: -9, tokens: 0, safe: true, reply: 'Caitlyn sztywnieje: „Dziękuję za szczerość. Nie popełnię już tego błędu.”' }
      ]
    },
    // --- SPECJALNE DIALOGI CAITLYN: TYLKO GDY CAITLYN JEST FAWORYTKĄ (RADOSNE / DUMNE / EKSKLUZYWNE!) ---
    {
      id: 'cf_fav_1',
      minStage: 2,
      favoriteOnly: true,
      line: 'Wciąż nie mogę ukryć uśmiechu, odkąd wybrałaś mnie na swojego faworyta! Całe Piltover i ten pałac mogą patrzeć — jestem z Ciebie tak niesamowicie dumna! 💙👑',
      options: [
        { text: 'Bo to Ty podbiłaś moje serce, Caitlyn — jesteś moim numerem jeden! 💙✨', rep: 15, tokens: 2, isBest: true, reply: 'Caitlyn promienieje i delikatnie splata z Tobą palce: „Nie oddam tego miejsca nikomu. Proszę — drobiazg tylko dla mojej wybranki!”' },
        { text: 'Uwielbiam widzieć w Twoich oczach tę dumę i radość ✨', rep: 10, tokens: 1, safe: true, reply: '„Przy Tobie czuję, że wygrałam coś cenniejszego niż jakiekolwiek odznaczenie.”' },
        { text: 'Zasłużyłaś na pierwsze miejsce swoją klasą.', rep: 6, tokens: 0, safe: true, reply: '„Zawsze staram się być godna Twojego wyboru.”' }
      ]
    },
    {
      id: 'cf_fav_2',
      minStage: 3,
      favoriteOnly: true,
      line: 'Skoro oficjalnie mnie faworyzujesz, zarezerwowałam dla nas prywatny balkon w wieży zegarowej Piltover. Żadnych straży, żadnych plotek — tylko Ty, ja i gwiazdy! 🌌💙',
      options: [
        { text: 'Tylko Ty i ja pod niebem Piltover — brzmi idealnie, kochanie! 🌌💋', rep: 16, tokens: 2, isBest: true, reply: '„Jesteś najpiękniejszą rzeczą, jaka mnie spotkała. Przy Tobie zapominam o całym świecie!”' },
        { text: 'Nikt nie potrafi tworzyć tak magicznej atmosfery jak Ty ✨', rep: 10, tokens: 1, safe: true, reply: '„Dla mojej faworytki wszystko musi być perfekcyjne.”' },
        { text: 'Chętnie zobaczę panoramę miasta z wieży.', rep: 6, tokens: 0, safe: true, reply: '„Obiecuję, że widok zaprze Ci dech w piersiach.”' }
      ]
    },
    {
      id: 'cf_fav_3',
      minStage: 3,
      favoriteOnly: true,
      line: 'Mamusia patrzy na nas dziś wyjątkowo chłodno, a Violet kipi z zazdrości... ale wiesz co? Gdy trzymasz moją stronę jako faworytka, czuję się niepokonana!',
      options: [
        { text: 'Niech cały pałac widzi, że wybrałam właśnie Ciebie, Caitlyn! 💙🔥', rep: 16, tokens: 2, isBest: true, reply: 'Caitlyn śmieje się dumnie: „Taka odwaga przyprawia mnie o szybsze bicie serca! Masz tu 2 bilety ode mnie.”' },
        { text: 'Razem poradzimy sobie z każdym spojrzeniem i każdą plotką ✨', rep: 10, tokens: 1, safe: true, reply: '„Dokładnie tak. Jesteśmy świetnym zespołem.”' },
        { text: 'Starajmy się tylko nie wywoływać otwartej wojny.', rep: 6, tokens: 0, safe: true, reply: '„Mądre podejście — dyplomacja to moja specjalność.”' }
      ]
    },
    {
      id: 'cf_fav_4',
      minStage: 3,
      favoriteOnly: true,
      line: 'Jako moja wybranka masz dostęp do mojego osobistego szyfru i prywatnej herbaty z ogrodów Kirammanów. Zdradzę Ci sekret: jeszcze nikomu wcześniej na to nie pozwoliłam.',
      options: [
        { text: 'Czuję się przy Tobie absolutnie wyjątkowo, Caitlyn... 💙🌹', rep: 15, tokens: 2, isBest: true, reply: '„Bo jesteś dla mnie najważniejsza. Każdy dzień u Twojego boku to czysta radość.”' },
        { text: 'To ogromny zaszczyt — obiecuję dochować tajemnicy ✨', rep: 9, tokens: 1, safe: true, reply: '„Wiem, że mogę Ci zaufać bez reszty.”' },
        { text: 'Dziękuję za zaproszenie na herbatę!', rep: 6, tokens: 0, safe: true, reply: '„Zaparzę ją dokładnie tak, jak lubisz.”' }
      ]
    },
    // --- ZAZDROSNE DIALOGI CAITLYN GDY MASZ OFICJALNY ZWIĄZEK Z KIMŚ INNYM ---
    {
      id: 'cf_oc_1',
      minStage: 1,
      otherCoupleJealous: true,
      line: 'Gratuluję oficjalnego związku... Naprawdę staram się zachować klasę, ale kiedy widzę Cię z kimś innym, moje serce reaguje znacznie mniej dyplomatycznie.',
      options: [
        { text: 'Caitlyn, wciąż bardzo mi na Tobie zależy — nie chcę stracić naszej bliskości 💙', rep: 8, tokens: 0, isBest: true, safe: true, reply: '„Trudno być tylko znajomą, gdy patrzy się na Ciebie tak jak ja... ale doceniam, że przyszłaś.”' },
        { text: 'Dziękuję za życzenia, cenię Twoją klasę.', rep: 4, tokens: 0, safe: true, reply: '„Klasa to czasem jedyna zbroja, jaka mi zostaje.”' },
        { text: 'Nie powinnaś być zazdrosna.', rep: -6, tokens: 0, safe: true, reply: '„Nie wybieram swoich uczuć tak łatwo, jak myślisz.”' }
      ]
    },
    {
      id: 'cf_oc_2',
      minStage: 2,
      otherCoupleJealous: true,
      line: 'Przyznam się do czegoś: kiedy słyszę, jak w pałacu mówią o Twojej oficjalnej parze, mam ochotę rzucić całe śledztwo i przekonać Cię, że to przy mnie powinnaś stać.',
      options: [
        { text: 'Twoja szczerość sprawia, że miękną mi kolana, Caitlyn... 💙🔥', rep: 10, tokens: 1, isBest: true, reply: '„Przepraszam za wybuch zazdrości... ale nigdy nie przestanę o Ciebie walczyć.”' },
        { text: 'To bardzo poruszające, ale muszę być ostrożna.', rep: 5, tokens: 0, safe: true, reply: '„Rozumiem. Nie chcę stawiać Cię w trudnej sytuacji.”' },
        { text: 'Uszanuj mój obecny związek, Caitlyn.', rep: -6, tokens: 0, safe: true, reply: '„Oczywiście. Zachowam należyty dystans.”' }
      ]
    },
    {
      id: 'cf_oc_3',
      minStage: 2,
      otherCoupleJealous: true,
      line: 'Twoja druga połówka patrzyła dziś na mnie jak na rywalkę. Chyba słusznie — trudno ukryć, że nadal robisz na mnie piorunujące wrażenie.',
      options: [
        { text: 'Bo naprawdę potrafisz skraść całą moją uwagę, Caitlyn 😉💙', rep: 10, tokens: 1, isBest: true, reply: '„Uważaj, bo jeszcze zacznę wierzyć, że kiedyś zmienisz zdanie na mój temat...”' },
        { text: 'Przecież rozmawiamy zupełnie niewinnie!', rep: 4, tokens: 0, safe: true, reply: '„Niewinnie... przynajmniej na pozór.”' },
        { text: 'Lepiej nie prowokuj zbędnych napięć.', rep: -5, tokens: 0, safe: true, reply: '„Masz rację, zachowam profesjonalny ton.”' }
      ]
    },
    // --- DODATKOWE NOWE DIALOGI OGÓLNE CAITLYN ---
    {
      id: 'cf_new_1',
      minStage: 1,
      line: 'Właśnie wróciłam z treningu strzeleckiego w Piltover. Wiesz, co jest trudniejsze od trafienia w cel z kilometra? Odgadnięcie, jaką kreację wybierzesz dziś wieczorem.',
      options: [
        { text: 'Zawsze możesz spróbować zgadnąć — za trafienie czeka nagroda! ✨💙', rep: 11, tokens: 1, isBest: true, safe: true, reply: '„Wyzwanie przyjęte! Obstawiam szafir i odrobinę blasku — a nagrodę odbiorę osobiście.”' },
        { text: 'Lubię zaskakiwać swoimi stylizacjami!', rep: 7, tokens: 0, safe: true, reply: '„I właśnie za tę nieprzewidywalność tak Cię podziwiam.”' },
        { text: 'To tylko ubrania, żadna tajemnica.', rep: -3, tokens: 0, safe: true, reply: '„Skromność! Ale Twój styl naprawdę wyróżnia się w całym pałacu.”' }
      ]
    },
    {
      id: 'cf_new_2',
      minStage: 2,
      line: 'Zaparzyłam w moim gabinecie rzadką niebieską herbatę z górskich ogrodów. Pomyślałam, że po całym dniu w garderobie przyda Ci się chwila ciszy w dobrym towarzystwie.',
      options: [
        { text: 'W Twoim towarzystwie każda chwila smakuje wyjątkowo, Caitlyn ☕💙', rep: 13, tokens: 1, isBest: true, reply: '„Cieszę się, że tak mówisz. Usiądź obok mnie — nigdzie nam się dziś nie spieszy.”' },
        { text: 'Chętnie napiję się z Tobą herbaty, dziękuję!', rep: 8, tokens: 0, safe: true, reply: '„Z przyjemnością Ci naleję. Opowiedz mi, jak minął Ci dzień.”' },
        { text: 'Nie przepadam za herbatą.', rep: -4, tokens: 0, safe: true, reply: '„Następnym razem przygotuję szampana.”' }
      ]
    },
    {
      id: 'cf_new_3',
      minStage: 3,
      line: 'Gdy zamykam oczy po ciężkiej naradzie, nie widzę już map ani raportów... widzę tylko Twój uśmiech w świetle pałacowych żyrandoli.',
      options: [
        { text: 'To pozwól, że zostanę przy Tobie na dłużej niż tylko w myślach... 💋💙', rep: 15, tokens: 2, isBest: true, reply: '„Nie masz pojęcia, jak długo czekałam na te słowa. Zostań ze mną dziś wieczorem.”' },
        { text: 'To jeden z najpiękniejszych komplementów, jakie usłyszałam ✨', rep: 9, tokens: 0, safe: true, reply: '„Mówię tylko to, co naprawdę czuję.”' },
        { text: 'Powinnaś się dobrze wyspać, Caitlyn.', rep: -2, tokens: 0, safe: true, reply: '„Przy Tobie trudno myśleć o spaniu.”' }
      ]
    },
    {
      id: 'cf_new_4',
      minStage: 4,
      line: 'Jako moja oficjalna partnerka sprawiłaś, że nawet surowe mury Piltover wydają mi się ciepłe. Chcę dzielić z Tobą każdy sukces i każdą cichą noc.',
      options: [
        { text: 'Jestem najszczęśliwsza u Twojego boku, Caitlyn — na zawsze 💙💍', rep: 16, tokens: 2, isBest: true, reply: 'Caitlyn całuje Cię czule: „Na zawsze, moja piękna księżniczko. Masz całe moje serce.”' },
        { text: 'Tworzymy najpiękniejszą parę w Piltover i w pałacu ✨', rep: 10, tokens: 1, safe: true, reply: '„Bez cienia wątpliwości — nikt nam nie dorówna.”' },
        { text: 'Cieszę się, że dobrze na Ciebie wpływam.', rep: 5, tokens: 0, safe: true, reply: '„Więcej niż dobrze — zmieniłaś cały mój świat.”' }
      ]
    },
    // --- NOWE ROZBUDOWANE 4-OPCJOWE DIALOGI CAITLYN KAŻDEGO RODZAJU (v2.6.0) ---
    {
      id: 'cf_v26_s1',
      minStage: 1,
      line: 'Muszę przyznać, że masz zadziwiająco bystre oko do detali — w Piltover świetny zmysł obserwacji jest na wagę złota. Skąd ta pewność siebie?',
      options: [
        { text: 'Przy takiej osobie jak Ty po prostu chce się pokazać z najlepszej strony, Caitlyn ✨💙', rep: 12, tokens: 1, isBest: true, reply: 'Caitlyn uśmiecha się ciepło: „Piękny komplement — i jakże trafny strzał w dziesiątkę.”' },
        { text: 'Lubię zauważać rzeczy, które innym umykają.', rep: 8, tokens: 0, safe: true, reply: '„Mamy więc ze sobą więcej wspólnego, niż sądziłam.”' },
        { text: 'To po prostu kwestia dobrej stylizacji i spokoju ducha.', rep: 5, tokens: 0, safe: true, reply: '„Klasa sama w sobie — imponujące.”' },
        { text: 'Nie lubię, gdy ktoś analizuje mnie jak dowód w sprawie.', rep: -4, tokens: 0, safe: true, reply: '„Przepraszam — zawodowe skrzywienie. Postaram się patrzeć mniej służbowo.”' }
      ]
    },
    {
      id: 'cf_v26_s2',
      minStage: 2,
      line: 'Zarezerwowałam stolik w cichej herbaciarni daleko od pałacowych oczu. Czasem marzę o godzinie rozmowy bez polityki, tylko z Tobą...',
      options: [
        { text: 'Dla takiej chwili z Tobą rzucę wszystkie obowiązki w pałacu, Caitlyn ☕💙', rep: 14, tokens: 1, isBest: true, reply: '„Wiedziałam, że mnie zrozumiesz. Ten wieczór będzie należał wyłącznie do nas.”' },
        { text: 'Brzmi idealnie — uwielbiam Twoje spokojne towarzystwo ✨', rep: 9, tokens: 0, safe: true, reply: '„A ja uwielbiam, jak łatwo potrafisz rozgonić wszystkie moje zmartwienia.”' },
        { text: 'Tylko uważajmy, żeby nikt z pałacu nas nie zauważył!', rep: 6, tokens: 0, safe: true, reply: '„O dyskrecję nie musisz się martwić — znam wszystkie boczne przejścia.”' },
        { text: 'Wolę głośne przyjęcia niż ciche herbaciarnie.', rep: -4, tokens: 0, safe: true, reply: '„Rozumiem — może następnym razem wybiorę coś bardziej hucznego.”' }
      ]
    },
    {
      id: 'cf_v26_s3',
      minStage: 3,
      line: 'Zawsze myślałam, że jestem mistrzynią samokontroli... dopóki nie stanęłaś tuż przede mną w tej sukni. Jedno Twoje spojrzenie rozbraja mnie całkowicie.',
      options: [
        { text: 'Więc odłóż na chwilę tę słynną samokontrolę i pocałuj mnie, Caitlyn... 🔥💙', rep: 16, tokens: 2, isBest: true, reply: 'Caitlyn przysuwa się bez wahania i szepcze przy Twoich ustach: „Z przyjemnością, moja piękna pokuso...”' },
        { text: 'Uwielbiam świadomość, że tylko ja mam na Ciebie taki wpływ ✨', rep: 11, tokens: 1, reply: '„Tylko Ty — i nawet nie próbuję już tego ukrywać.”' },
        { text: 'Jesteś niesamowicie urocza, kiedy się tak otwierasz 💙', rep: 8, tokens: 0, safe: true, reply: '„Przy Tobie nie muszę nosić żadnej zbroi.”' },
        { text: 'Pani Komisarz nie powinna tracić opanowania!', rep: -3, tokens: 0, safe: true, reply: '„Łatwo mówić, kiedy to nie Ty na siebie patrzysz.”' }
      ]
    },
    {
      id: 'cf_v26_s4',
      minStage: 4,
      line: 'Każdego ranka, gdy patrzę na Ciebie jako moją oficjalną partnerkę, myślę sobie, że zaryzykowałabym jeszcze raz cały gniew pałacu — byle tylko mieć Cię przy sobie.',
      options: [
        { text: 'Ja też wybrałabym Ciebie po tysiąckroć, Caitlyn — jesteś moją wielką miłością 💍💙', rep: 17, tokens: 2, isBest: true, reply: 'Caitlyn obejmuje Cię czule: „Moja najdroższa... Przy Tobie nie boję się już niczego.”' },
        { text: 'Warto było pokonać każdą przeszkodę dla naszych wspólnych chwil ✨', rep: 12, tokens: 1, safe: true, reply: '„Każda sekunda z Tobą udowadnia, że podjęłyśmy najlepszą decyzję.”' },
        { text: 'Tylko uważajmy na wściekłą Violet i zazdrosne spojrzenia w pałacu!', rep: 8, tokens: 0, safe: true, reply: '„Poradzimy sobie ze wszystkimi — teraz stoimy ramię w ramię.”' },
        { text: 'Cieszę się, że nie żałujesz naszej decyzji.', rep: 5, tokens: 0, safe: true, reply: '„Nigdy nie byłam niczego bardziej pewna.”' }
      ]
    },
    {
      id: 'cf_v26_fav',
      minStage: 1,
      favoriteOnly: true,
      line: 'Świadomość, że postawiłaś właśnie mnie ponad wszystkimi w tym pałacu, napełnia mnie taką dumą... Dziś to ja spełnię Twoje najbardziej luksusowe życzenie, moja Faworytko! 👑💙',
      options: [
        { text: 'Zabierz mnie nocnym powozem na najwyższy taras Piltover — tylko Ty i ja! 👑💙', rep: 16, tokens: 2, isBest: true, reply: '„Już załatwione! Dla mojej jedynej faworytki otworzę nawet prywatne wieże Piltover.”' },
        { text: 'Wystarczy, że zostaniesz dziś tylko dla mnie i pokażesz mi swój uśmiech ✨', rep: 12, tokens: 1, safe: true, reply: '„Masz mój uśmiech, mój czas i całe moje oddanie.”' },
        { text: 'Uwielbiam patrzeć, jak promieniejesz, gdy jesteś moim numerem jeden!', rep: 10, tokens: 0, safe: true, reply: '„Bo przy Tobie naprawdę czuję się wybrana.”' },
        { text: 'Nie przyzwyczajaj się za bardzo, konkurencja nie śpi.', rep: -6, tokens: 0, safe: true, reply: '„W takim razie zadbam o to, żeby nikt nie zdołał mnie przebić... choć zabolało.”' }
      ]
    },
    {
      id: 'cf_v26_jeal',
      minStage: 1,
      otherCoupleJealous: true,
      line: 'Całe skrzydło pałacu mówi tylko o Waszym oficjalnym związku. Staram się zachować zimną krew, ale za każdym razem, gdy widzę Cię u boku kogoś innego, coś ściska mi serce...',
      options: [
        { text: 'Caitlyn, to nigdy nie było przeciwko Tobie — wciąż bardzo Cię cenię 💙', rep: 8, tokens: 0, isBest: true, reply: '„Wiem, że nie chciałaś mnie skrzywdzić... Ale trudno udawać, że nie jestem zazdrosna.”' },
        { text: 'Przepraszam, jeśli jest Ci przez to ciężko — bądźmy ze sobą szczere.', rep: 5, tokens: 0, safe: true, reply: '„Szczerość to jedyne, co jeszcze trzyma mój spokój w ryzach.”' },
        { text: 'Jesteśmy dorosłe, nie każda znajomość kończy się związkiem.', rep: -5, tokens: 0, safe: true, reply: '„Zimny realizm... Zupełnie jak raport po przegranej sprawie.”' },
        { text: 'Zazdrość nie pasuje do Komisarz z Piltover.', rep: -9, tokens: 0, safe: true, reply: '„Nawet Komisarz ma serce, które potrafi pęknąć.”' }
      ]
    },
    // --- EKSKLUZYWNE DIALOGI STOPNI VIP CAITLYN (v2.11.0!) ---
    {
      id: 'cf_vip_t1_1',
      minStage: 4,
      vipTier: 1,
      line: 'Od kiedy jesteśmy oficjalną parą, po raz pierwszy nie muszę się rozglądać przez ramię, kiedy biorę Cię za rękę na korytarzu. To niesamowite uczucie wolności...',
      options: [
        { text: 'Już nigdy nie musimy się ukrywać, Caitlyn — chcę, żeby wszyscy nas widzieli! 💙💕', rep: 12, tokens: 2, isBest: true, reply: 'Caitlyn całuje Cię lekko w skroń: „Z Tobą u boku nie boję się już ani spojrzeń Piltover, ani furii Violet.”' },
        { text: 'Moja oficjalna Pani Komisarz wygląda dziś zniewalająco ✨', rep: 10, tokens: 1, reply: '„Dla Ciebie zawsze staram się wyglądać jak najlepiej.”' },
        { text: 'Tylko uważaj, żeby nie rozpraszać się na służbie!', rep: 3, tokens: 0, safe: true, reply: '„Przy Tobie to najtrudniejsze zadanie w mojej karierze.”' }
      ]
    },
    {
      id: 'cf_vip_t2_1',
      minStage: 4,
      vipTier: 2,
      line: 'Osiągnęłyśmy stopień Bratnich Dusz... Nawet po najcięższym dniu w Piltover wystarczy, że usłyszę Twój głos, i cały chaos natychmiast znika. Jesteś moim domem.',
      options: [
        { text: 'A Ty jesteś moim bezpiecznym portem i największym szczęściem, Caitlyn 💍💙', rep: 14, tokens: 2, isBest: true, reply: 'Caitlyn przytula Cię z całych sił: „Bratnie Dusze... Zawsze myślałam, że to tylko poezja, dopóki Cię nie spotkałam.”' },
        { text: 'Wiesz, że Violet pewnie właśnie rwie włosy z głowy przez nasz awans? 😉', rep: 11, tokens: 1, reply: '„Niech Violet pogodzi się wreszcie z tym, że moje serce wybrało Ciebie.”' },
        { text: 'Brzmisz dziś wyjątkowo romantycznie jak na chłodną Komisarz!', rep: 5, tokens: 0, safe: true, reply: '„Tylko przy Tobie potrafię zdjąć tę całą zbroję.”' }
      ]
    },
    {
      id: 'cf_vip_t3_1',
      minStage: 4,
      vipTier: 3,
      line: 'Wieczna Miłość... Położyłam nasze wspólne zdjęcie w srebrnej ramce na samym środku mojego biurka w Piltover. Chcę, żeby każdy wiedział, że moje serce należy do Ciebie na zawsze.',
      options: [
        { text: 'Kocham Cię ponad wszystko, Caitlyn — nasza Wieczna Miłość przetrwa każdą burzę! 👑💙', rep: 16, tokens: 2, isBest: true, reply: 'Caitlyn szepcze z błyskiem w oczach: „Na zawsze, moja piękna księżniczko. Nic na świecie tego nie zmieni.”' },
        { text: 'Najbardziej wzruszający gest, jaki kiedykolwiek dla mnie zrobiono 💎✨', rep: 13, tokens: 2, reply: '„Zasługujesz na wszystkie najpiękniejsze gesty świata.”' },
        { text: 'Nie boisz się, że cały dwór oszaleje z zazdrości?', rep: 4, tokens: 0, safe: true, reply: '„Niech zazdroszczą — ja już wygrałam wszystko.”' }
      ]
    },
    {
      id: 'cf_jeal_vip_t2',
      minStage: 1,
      otherCoupleJealous: true,
      minOtherVipTier: 2,
      line: 'W całym pałacu mówi się, że znaleźliście w sobie „Bratnie Dusze”... Nawet Violet przyszła mnie dziś pocieszać herbatą, bo podobno widać po mnie, jak bardzo mnie to zabolało.',
      options: [
        { text: 'Caitlyn, tak mi przykro... Nigdy nie chciałam, żebyś cierpiała 💙💔', rep: 8, tokens: 0, isBest: true, safe: true, reply: '„Wiem... Ale kiedy słyszę o Bratnich Duszach, trudno mi udawać, że nic mnie to nie obchodzi.”' },
        { text: 'Dobrze, że przynajmniej Violet dotrzymuje Ci teraz towarzystwa.', rep: 3, tokens: 0, safe: true, reply: '„Tak... Violet twierdzi, że przynajmniej ona nigdy by mnie nie odsunęła na bok.”' },
        { text: 'Nie możesz mieć mi za złe, że jestem szczęśliwa.', rep: -7, tokens: 0, safe: true, reply: '„Nie mam Ci tego za złe. Po prostu boli mnie, że to szczęście nie jest ze mną.”' }
      ]
    },
    {
      id: 'cf_jeal_vip_t3',
      minStage: 1,
      otherCoupleJealous: true,
      minOtherVipTier: 3,
      line: 'Widziałam fajerwerki Waszej „Wiecznej Miłości” z okna mojego gabinetu. Odłożyłam błękitną różę, którą miałam dla Ciebie od tygodni... Chyba czas, żebym wreszcie zamknęła ten rozdział.',
      options: [
        { text: 'Caitlyn, proszę, nie znikaj zupełnie z mojego życia... wciąż jesteś mi bardzo bliska 💔💙', rep: 9, tokens: 0, isBest: true, safe: true, reply: 'Caitlyn wzdycha cicho: „Nie zniknę. Ale nie proś mnie, żebym bez bólu patrzyła na Waszą Wieczną Miłość.”' },
        { text: 'Zasługujesz na całe szczęście świata, Caitlyn.', rep: 4, tokens: 0, safe: true, reply: '„Może Violet ma rację i powinnam wreszcie zacząć patrzeć gdzie indziej...”' },
        { text: 'To była moja decyzja i jestem z niej dumna.', rep: -9, tokens: 0, safe: true, reply: '„W takim razie życzę Wam wszystkiego dobrego. Do widzenia.”' }
      ]
    },
    // +6 NOWYCH DIALOGÓW CAITLYN (v2.14.0!)
    {
      id: 'cf_v214_1',
      minStage: 1,
      line: 'Skończyłam właśnie poranny przegląd straży w Piltover i wstąpiłam po świeżą herbatę Earl Grey. Zdradzisz mi, co najbardziej lubisz w życiu w pałacu?',
      options: [
        { text: 'Najbardziej lubię rozmowy z osobami z klasą — takimi jak Ty, Caitlyn! 💙☕', rep: 12, tokens: 0, isBest: true, safe: true, reply: 'Caitlyn uśmiecha się z uznaniem: „Bardzo mi miło to słyszeć. Masz w sobie niezwykły wdzięk.”' },
        { text: 'Uwielbiam piękne suknie i wieczorne przyjęcia ✨', rep: 7, tokens: 0, safe: true, reply: '„I trzeba przyznać, że zawsze prezentujesz się na nich perfekcyjnie.”' },
        { text: 'Szczerze mówiąc, pałac bywa strasznie sztywny.', rep: -4, tokens: 0, safe: true, reply: '„Rozumiem — czasem sama tęsknię za odrobiną swobody poza protokołem.”' }
      ]
    },
    {
      id: 'cf_v214_2',
      minStage: 2,
      line: 'Zauważyłam wczoraj na tarasie, że świetnie radzisz sobie z pałacową etykietą, a jednocześnie masz w oczach taki zadziorny błysk. Niełatwo Cię rozgryźć...',
      options: [
        { text: 'Świetna detektyw z Piltover na pewno lubi dobre zagadki — zapraszam na wieczorną rozmowę 💙🔍', rep: 14, tokens: 1, isBest: true, reply: '„Uwielbiam trudne zagadki... szczególnie tak czarujące! Masz bilet do kasyna.”' },
        { text: 'Każda dama powinna zachować odrobinę tajemnicy 😉', rep: 8, tokens: 0, safe: true, reply: '„Słuszna zasada — dzięki temu zawsze intrygujesz.”' },
        { text: 'Nie ma we mnie żadnej zagadki, przesadzasz.', rep: -4, tokens: 0, safe: true, reply: '„Moje instynkty rzadko mnie zawodzą, ale nie będę naciskać.”' }
      ]
    },
    {
      id: 'cf_v214_3',
      minStage: 2,
      line: 'W rodzinnej pracowni Kirammanów oglądałam dziś klasyczne złote kolczyki z szafirami. Pomyślałam, że pasowałyby do Twoich blond włosów idealnie.',
      options: [
        { text: 'Złoto i Twój ulubiony szafir? Brzmi jak wymarzony duet, Caitlyn! 💛💙', rep: 14, tokens: 1, isBest: true, reply: '„Dokładnie to samo pomyślałam! Kto wie — może wkrótce trafią w Twoje ręce.”' },
        { text: 'Rodzina Kirammanów ma niesamowity gust jubilerski ✨', rep: 8, tokens: 0, safe: true, reply: '„Dziękuję — przekażę ten komplement naszemu złotnikowi!”' },
        { text: 'Wolę skromniejsze dodatki.', rep: -3, tokens: 0, safe: true, reply: '„Minimalizm też potrafi zachwycić.”' }
      ]
    },
    {
      id: 'cf_v214_4',
      minStage: 3,
      line: 'Po całym dniu narad w Radzie marzę tylko o tym, żeby zdjąć mundur, otworzyć okno na taras i spędzić cichą godzinę wyłącznie w Twoim towarzystwie...',
      options: [
        { text: 'Zaparzę herbatę, zgasimy wielkie żyrandole i odpoczniesz w moich ramionach, Caitlyn 💙🕯️', rep: 16, tokens: 2, isBest: true, reply: '„Nie masz pojęcia, jak bardzo tego potrzebowałam... Bierz 2 bilety, kochanie.”' },
        { text: 'Zasłużyłaś na spokojny wieczór bez żadnych raportów ☕', rep: 9, tokens: 0, safe: true, reply: '„Przy Tobie wszystkie obowiązki znikają w jednej sekundzie.”' },
        { text: 'Praca w Radzie musi być naprawdę wyczerpująca.', rep: 3, tokens: 0, safe: true, reply: '„Bywa, ale wystarczy jedno Twoje spojrzenie, żebym odzyskała siły.”' }
      ]
    },
    {
      id: 'cf_v214_5',
      minStage: 3,
      line: 'Złapałam się dziś na tym, że podczas przesłuchania na posterunku rysowałam na marginesie notatnika małą koronę. Chyba całkiem zawróciłaś mi w głowie...',
      options: [
        { text: 'W takim razie oddaję się w Twoje ręce, pani szeryf — aresztuj mnie na cały wieczór 😘💙', rep: 16, tokens: 2, isBest: true, reply: 'Caitlyn rumieni się lekko i śmieje: „Wyrok: kolacja przy świecach bez prawa do odwołania! Łap 2 bilety.”' },
        { text: 'To najsłodsze wyznanie, jakie słyszałam w tym tygodniu! ✨', rep: 9, tokens: 1, reply: '„Cieszę się, że potrafię Cię rozbawić i wzruszyć jednocześnie.”' },
        { text: 'Oby nikt z przełożonych nie zajrzał do tego notatnika!', rep: 2, tokens: 0, safe: true, reply: '„Spokojnie, trzymam notatki pod kluczem!”' }
      ]
    },
    {
      id: 'cf_v214_6',
      minStage: 4,
      line: 'Zawsze myślałam, że obowiązek wobec Piltover będzie u mnie zawsze na pierwszym miejscu. A potem pojawiłaś się Ty — i zrozumiałam, co naprawdę znaczy kochać.',
      options: [
        { text: 'Możemy podbić Piltover i cały świat razem — ramię w ramię, Caitlyn 💍💙', rep: 17, tokens: 2, isBest: true, reply: 'Caitlyn splata swoje palce z Twoimi: „Z Tobą u boku nie ma sprawy, której bym nie wygrała. Kocham Cię.”' },
        { text: 'Zawsze będę wspierać Cię w każdej ważnej chwili ✨', rep: 11, tokens: 1, safe: true, reply: '„Twoje wsparcie daje mi więcej odwagi niż cały oddział straży.”' },
        { text: 'Jesteś niezwykle oddaną osobą, Caitlyn.', rep: 5, tokens: 0, safe: true, reply: '„Oddaną przede wszystkim Tobie.”' }
      ]
    }
  ];
  // Przypisz progi zaawansowania relacji (Etap 3: 150+, Etap 4: 250+) do zaawansowanych dialogów Caitlyn
  CAITLYN_FLIRTS.forEach((d) => {
    if (!d.minStage) {
      const num = parseInt(String(d.id).replace('cf', ''), 10);
      d.minStage = (!isNaN(num) && num <= 12) ? 3 : 4;
    }
    if (d.options && d.options[0] && d.options[0].rep >= 10) d.options[0].isBest = true;
  });

  // -------------------- LEON S. KENNEDY (RESIDENT EVIL REQUIEM — POJAWIA SIĘ OD POZIOMU 5!) --------------------
  // Uprzejmy, dżentelmeński, opiekuńczy, opanowany — stopniowo rozwijany związek aż do oficjalnej propozycji pary (250 rep)!
  const LEON_DIALOGUES = [
    // ETAP 1 (0–99 rep): Pierwsze Spotkanie — uprzejmy dżentelmen, zero nachalnego flirtu
    {
      id: 'ld_s1_1',
      minStage: 1,
      line: 'Dobry wieczór. Pozwolisz, że przytrzymam Ci drzwi? Po ostatnich misjach w deszczowym mieście rzadko spotyka się kogoś o tak spokojnej klasie.',
      options: [
        { text: 'Dziękuję, Leon — bardzo doceniam prawdziwe dżentelmeńskie maniery! ✨', rep: 12, tokens: 0, isBest: true, reply: 'Leon lekko się uśmiecha i poprawia kołnierz kurtki: „Cała przyjemność po mojej stronie. W tym świecie warto zachować klasę.”' },
        { text: 'Miło Cię poznać — podobno jesteś nowy w okolicach pałacu.', rep: 7, tokens: 0, reply: '„Zgadza się. Krótki urlop po długiej sprawie — choć wciąż trudno mi wyłączyć czujność.”' },
        { text: 'Poradzę sobie sama z drzwiami, ale dziękuję.', rep: -4, tokens: 0, reply: '„Rozumiem — szanuję niezależność. Gdybyś jednak kiedyś potrzebowała wsparcia, jestem w pobliżu.”' }
      ]
    },
    {
      id: 'ld_s1_2',
      minStage: 1,
      line: 'Na zewnątrz znów pada ulewny deszcz. Jeśli wychodzisz na miasto, weź proszę parasol — nie chciałbym, żebyś zmarzła w tej sukience.',
      options: [
        { text: 'To naprawdę troskliwe z Twojej strony, Leon — dziękuję! ☔', rep: 12, tokens: 0, isBest: true, reply: '„Drobiazg. Zawsze staram się pilnować, żeby ważnym osobom nic się nie stało.”' },
        { text: 'Deszcz w tym mieście potrafi zaskoczyć, dobry pomysł!', rep: 6, tokens: 0, reply: '„Oj, aż za dobrze znam takie ulewy. Lepiej dmuchać na zimne.”' },
        { text: 'Nie jestem z cukru, nie przesadzaj.', rep: -4, tokens: 0, reply: 'Leon uśmiecha się półgębkiem: „W porządku, już nie narzucam się z opieką.”' }
      ]
    },
    {
      id: 'ld_s1_3',
      minStage: 1,
      line: 'Zauważyłem, jak pewnie poruszasz się wśród wszystkich gości na sali balowej. W mojej pracy opanowanie pod presją to najcenniejsza cecha.',
      options: [
        { text: 'Dziękuję! Ty sam sprawiasz wrażenie kogoś, kto zachowuje spokój w każdej sytuacji 🕶️', rep: 13, tokens: 0, isBest: true, reply: '„Lata praktyki. Czasem jednak miło odpocząć od zagrożeń i po prostu porozmawiać z kimś tak sympatycznym.”' },
        { text: 'Po prostu staram się nie przejmować pałacowymi plotkami.', rep: 7, tokens: 0, reply: '„Bardzo mądre podejście. Plotki są głośniejsze niż strzały, ale mniej groźne.”' },
        { text: 'Praca agenta a bal to chyba dwa różne światy.', rep: -3, tokens: 0, reply: '„Zdziwiłabyś się, ile mają ze sobą wspólnego — w obu trzeba dobrze czytać ludzi.”' }
      ]
    },
    {
      id: 'ld_s1_4',
      minStage: 1,
      line: 'Zamówiłem czarną kawę w kawiarni naprzeciwko. Jeśli masz pięć minut przerwy, chętnie postawię Ci coś ciepłego — czysto po sąsiedzku.',
      options: [
        { text: 'Z przyjemnością wypiję z Tobą kawę i posłucham o Twoich podróżach! ☕', rep: 12, tokens: 0, isBest: true, reply: '„Świetnie! Obiecuję wybrać te spokojniejsze historie — bez strzelanin przy deserze.”' },
        { text: 'Chętnie, kawa brzmi jak świetny pomysł na popołudnie.', rep: 7, tokens: 0, reply: '„W takim razie zapraszam — stolik przy oknie już wolny.”' },
        { text: 'Nie pijam kawy z nieznajomymi.', rep: -5, tokens: 0, reply: '„Słuszna ostrożność. Mam nadzieję, że kiedyś przestanę być dla Ciebie nieznajomym.”' }
      ]
    },
    // ETAP 2 (100–149 rep): Pierwsze Iskry — ciepło, zaufanie, zaproszenia na randki
    {
      id: 'ld_s2_1',
      minStage: 2,
      line: 'Ostatnio złapałem się na tym, że zamiast przeglądać raporty z centrali, sprawdzam, czy pojawisz się wieczorem w ogrodach. To dla mnie dość nowe uczucie.',
      options: [
        { text: 'Bardzo mi miło, Leon — przy Tobie zawsze czuję się bezpiecznie i swobodnie! ✨', rep: 13, tokens: 1, isBest: true, reply: 'Leon uśmiecha się ciepło: „Cieszę się, że to mówisz. Jeśli pozwolisz, niedługo zaproszę Cię na spokojny wieczór — a na razie łap bilet.”' },
        { text: 'Dobrze czasem oderwać głowę od raportów, prawda?', rep: 7, tokens: 0, reply: '„Zwłaszcza gdy mam tak dobry powód, żeby wyjść z pokoju.”' },
        { text: 'Skup się lepiej na obowiązkach.', rep: -4, tokens: 0, reply: '„Masz rację... obowiązek zawsze wymaga chłodnej głowy.”' }
      ]
    },
    {
      id: 'ld_s2_2',
      minStage: 2,
      line: 'Zauważyłem tego faceta w ciemnej czapce z daszkiem kręcącego się niedaleko Twojego wejścia. Zrobiłem krótki obchód — możesz spać spokojnie.',
      options: [
        { text: 'Dziękuję, Leon... masz niesamowity instynkt i naprawdę o mnie dbasz 🕶️✨', rep: 14, tokens: 1, isBest: true, reply: '„Nie pozwolę, żeby ktokolwiek zakłócał Twój spokój. Przyjmij ten bilet na poprawę nastroju.”' },
        { text: 'Dobrze mieć w okolicy tak czujnego dżentelmena!', rep: 8, tokens: 0, reply: '„Zawsze do usług. Wystarczy jeden telefon, a jestem na miejscu.”' },
        { text: 'Nie potrzebuję prywatnego ochroniarza.', rep: -5, tokens: 0, reply: '„Wiem, że jesteś silna. Po prostu nie umiem przejść obojętnie.”' }
      ]
    },
    {
      id: 'ld_s2_3',
      minStage: 2,
      line: 'Przyniosłem Ci białą różę z kwiaciarni przy bulwarze. Pomyślałem, że pasuje do Twojego stylu — elegancka, spokojna i bez zbędnego przepychu.',
      options: [
        { text: 'Jest przepiękna, Leon — masz niezwykle subtelny i szarmancki gest! 🤍🌹', rep: 13, tokens: 1, isBest: true, reply: '„Dla wyjątkowej damy tylko sprawdzone gesty. Łap też bilet do kasyna na szczęście.”' },
        { text: 'Bardzo dziękuję, biała róża to piękny symbol!', rep: 7, tokens: 0, reply: '„Cieszę się, że trafiłem w Twój gust.”' },
        { text: 'Wolę droższe prezenty niż pojedynczy kwiat.', rep: -6, tokens: 0, reply: '„Rozumiem... cóż, ja zawsze wierzyłem bardziej w szczerość niż w metki.”' }
      ]
    },
    // ZAZDROSNE DIALOGI LEONA (subtelna, ale wyraźna dżentelmeńska zazdrość!)
    {
      id: 'ld_jeal1',
      minStage: 2,
      line: 'Widziałem dziś, jak Komisarz Caitlyn odprowadzała Cię spojrzeniem na korytarzu... i jak Mamusia nie odstępowała Cię na krok. Masz wokół siebie sporo osób, które nie lubią dzielić się Twoją uwagą.',
      options: [
        { text: 'Wszyscy mogą się starać, ale to przy Tobie naprawdę łapię oddech, Leon 🕶️💙', rep: 14, tokens: 1, isBest: true, reply: 'Leon uśmiecha się z wyraźną ulgą: „Dobrze to słyszeć. Przyznam, że zwykle jestem opanowany, ale... wolałbym być Twoim pierwszym wyborem. Łap bilet.”' },
        { text: 'Czyżby chłodny agent specjalny poczuł lekkie ukłucie zazdrości? 😉', rep: 8, tokens: 0, reply: 'Leon przeczesuje włosy z lekkim zmieszaniem: „Może odrobinę... Zaskoczyłaś mnie, dobrze czytasz ludzi.”' },
        { text: 'Lubię mieć wokół siebie życzliwe osoby — to nic złego.', rep: 2, tokens: 0, reply: '„Oczywiście. Po prostu nie lubię stać z boku, gdy ktoś inny zajmuje Twoje myśli.”' },
        { text: 'Nie masz prawa być o nikogo zazdrosny.', rep: -6, tokens: 0, reply: '„Masz rację, przekroczyłem granicę. Przepraszam — wycofuję się.”' }
      ]
    },
    {
      id: 'ld_jeal2',
      minStage: 3,
      line: 'Gdy ktoś inny chwyta Cię za rękę na balu albo szepcze Ci coś do ucha, muszę sobie przypominać o całym moim treningu samokontroli... Chcę być szczery — zależy mi na Tobie bardziej niż na kimkolwiek od lat.',
      options: [
        { text: 'Nie musisz walczyć z zazdrością, Leon — dziś wieczorem moja dłoń należy tylko do Ciebie 🖤✨', rep: 16, tokens: 2, isBest: true, reply: 'Leon zamyka Twoją dłoń w swojej i całuje jej wierzch: „Dziękuję za te słowa. Nikt inny się nie liczy — weź 2 bilety.”' },
        { text: 'Twoja szczerość i szacunek znaczą dla mnie więcej niż wszystkie pochlebstwa.', rep: 9, tokens: 0, reply: '„Zawsze będę wobec Ciebie szczery. Zasługujesz na pełne oddanie.”' },
        { text: 'Musisz przywyknąć, że w pałacu wiele osób zabiega o moją uwagę.', rep: -6, tokens: 0, reply: 'W oczach Leona pojawia się cień chłodu: „Rozumiem. Nie będę konkurował w tłumie.”' }
      ]
    },
    // ETAP 3 (150–249 rep): Poziom Bliskości — głębsze emocje, romantyczne zaufanie
    {
      id: 'ld_s3_1',
      minStage: 3,
      line: 'Całe życie spędziłem na misjach, z których nie zawsze wraca się w jednym kawałku. Ale odkąd Cię poznałem, pierwszy raz naprawdę chcę mieć do kogo wracać.',
      options: [
        { text: 'Zawsze będę na Ciebie czekać, Leon — obiecaj tylko, że będziesz na siebie uważał 🖤✨', rep: 16, tokens: 2, isBest: true, reply: 'Leon przyciąga Cię delikatnie za ramię i patrzy głęboko w oczy: „Masz moje słowo. Dla Ciebie wrócę z każdego końca świata. Łap 2 bilety.”' },
        { text: 'To najpiękniejsze wyznanie, jakie słyszałam od dawna.', rep: 9, tokens: 0, reply: '„Mówię wyłącznie to, co naprawdę czuję.”' },
        { text: 'Brzmi to trochę zbyt poważnie jak na nasz etap.', rep: -6, tokens: 0, reply: '„Przepraszam, jeśli Cię przytłoczyłem. Zwolnię tempo.”' }
      ]
    },
    {
      id: 'ld_s3_2',
      minStage: 3,
      line: 'Deszcz stuka o dach starego tarasu, a na stoliku stygnie nasza kawa. Zdejmę swoją kurtkę i zarzucę Ci ją na ramiona — nie pozwolę, żebyś zmarzła.',
      options: [
        { text: 'Twoja kurtka pachnie deszczem i bezpieczeństwem... zostań dziś trochę dłużej, Leon 🌙🖤', rep: 16, tokens: 2, isBest: true, reply: 'Leon uśmiecha się czule i poprawia kołnierz wokół Twoich ramion: „Zostanę tak długo, jak tylko zechcesz. Masz 2 bilety.”' },
        { text: 'Jesteś niesamowitym dżentelmenem — dziękuję!', rep: 8, tokens: 0, reply: '„Przy Tobie dbanie o detale przychodzi samo.”' },
        { text: 'Nie marznę, zatrzymaj kurtkę dla siebie.', rep: -4, tokens: 0, reply: '„Dobrze, ale gdyby zawiało, wiesz komu powiedzieć.”' }
      ]
    },
    {
      id: 'ld_s3_3',
      minStage: 3,
      line: 'W centrali znowu próbowali mnie ściągnąć na nocny lot, ale po raz pierwszy w życiu odmówiłem. Powiedziałem im, że mam ważniejszy priorytet — Ciebie.',
      options: [
        { text: 'Odmówiłeś centrali dla mnie? W takim razie sprawię, że ta noc będzie warta każdej minuty... ✨🔥', rep: 16, tokens: 2, isBest: true, reply: 'Leon śmieje się cicho i ujmuje Twoją dłoń: „Już jest warta wszystkiego. Łap 2 bilety, kochanie.”' },
        { text: 'Cieszę się, że potrafisz wreszcie znaleźć czas dla nas!', rep: 9, tokens: 0, reply: '„Przy Tobie nauczyłem się, co jest naprawdę ważne.”' },
        { text: 'Nie powinieneś zaniedbywać swojej kariery.', rep: -5, tokens: 0, reply: '„Kariera poczeka. Niektóre chwile zdarzają się tylko raz.”' }
      ]
    },
    // ETAP 4 (250+ rep): Pełnia Uczuć VIP — pełne oddanie i czułość
    {
      id: 'ld_s4_1',
      minStage: 4,
      line: 'Kiedy zasypiasz spokojnie w pałacu, a ja patrzę na nocne światła za oknem, mam wrażenie, że po raz pierwszy w życiu wygrałem coś ważniejszego niż każda misja.',
      options: [
        { text: 'Chodź bliżej, mój dzielny agencie — dziś chronimy siebie nawzajem 🖤💋', rep: 16, tokens: 2, isBest: true, reply: 'Leon całuje Cię powoli w czoło i uśmiecha się cicho: „Zawsze będę przy Tobie. Masz 2 bilety, moja królowo.”' },
        { text: 'Przy Tobie każda noc jest spokojna i wyjątkowa.', rep: 9, tokens: 0, reply: '„I dopilnuję, żeby tak pozostało na zawsze.”' },
        { text: 'Powinieneś się wyspać zamiast stać przy oknie.', rep: -3, tokens: 0, reply: '„Masz rację — już idę do Ciebie.”' }
      ]
    },
    {
      id: 'ld_s4_2',
      minStage: 4,
      line: 'Przygotowałem nam małą ucieczkę na weekend za miasto — żadnych telefonów, żadnych misji, tylko my dwoje, kominek i szum deszczu.',
      options: [
        { text: 'Pakuję najpiękniejszą suknię i jadę z Tobą choćby tej nocy, Leon! 🚗🖤', rep: 16, tokens: 2, isBest: true, reply: '„Samochód już czeka pod bramą. Bierz 2 bilety i chodźmy stąd tylko we dwoje.”' },
        { text: 'Weekend z dala od zgiełku brzmi jak marzenie!', rep: 9, tokens: 0, reply: '„Zasługujesz na spokój i moją wyłączną uwagę.”' },
        { text: 'Może innym razem, mam dużo spraw w pałacu.', rep: -4, tokens: 0, reply: '„Rozumiem — domek poczeka, aż będziesz gotowa.”' }
      ]
    },
    // --- ROZCZAROWANE / SMUTNE / ZRANIONE DIALOGI LEONA PO PORZUCENIU JAKO FAWORYTA ---
    {
      id: 'ld_ab_1',
      minStage: 1,
      abandonedOnly: true,
      line: 'Widziałem, że Twój wybór padł teraz na kogoś innego... Nie będę robił scen — szanuję Twoje decyzje. Ale skłamałbym, mówiąc, że nie zabolało.',
      options: [
        { text: 'Leon, przepraszam — nigdy nie chciałam Cię zranić, jesteś dla mnie bardzo ważny 🖤💔', rep: 8, tokens: 0, isBest: true, reply: 'Leon kiwa wolno głową, a w jego stalowych oczach pojawia się cień ciepła: „Dziękuję za szczerość. Zawsze będę w pobliżu, jeśli zmienisz zdanie.”' },
        { text: 'Wciąż bardzo Cię cenię i ufam Ci jak nikomu innemu.', rep: 3, tokens: 0, reply: '„Zaufanie to dużo... choć przyznaję, liczyłem na coś więcej.”' },
        { text: 'Nie miej mi tego za złe, tak wybrałam.', rep: -7, tokens: 0, reply: '„Nie mam żalu. Po prostu wrócę do pilnowania swojego patrolu.”' }
      ]
    },
    {
      id: 'ld_ab_2',
      minStage: 1,
      abandonedOnly: true,
      line: 'Kupiłem dziś dwa bilety na spokojny koncert w deszczowy wieczór, ale chyba powinienem je schować. Twój nowy faworyt pewnie ma już dla Ciebie plany.',
      options: [
        { text: 'Nie chowaj ich, Leon — bardzo tęsknię za naszymi rozmowami ☔🖤', rep: 9, tokens: 0, isBest: true, reply: '„Miło to słyszeć... Nawet jeśli teraz stoję krok dalej, wciąż trzymam dla Ciebie parasol.”' },
        { text: 'Przykro mi, że tak wyszło, możemy iść innym razem.', rep: 3, tokens: 0, reply: '„W porządku. Jestem przyzwyczajony do czekania w deszczu.”' },
        { text: 'Faktycznie, mam teraz inne plany.', rep: -8, tokens: 0, reply: '„Rozumiem. Baw się dobrze.”' }
      ]
    },
    {
      id: 'ld_ab_3',
      minStage: 1,
      abandonedOnly: true,
      line: 'Wiesz, co jest najtrudniejsze po latach misji? Kiedy wreszcie pozwolisz sobie zaufać jednej osobie, a ona odwraca się do kogoś innego.',
      options: [
        { text: 'Nie odwróciłam się od Ciebie na zawsze, Leon — zasługujesz na wszystko, co najlepsze 🤍', rep: 9, tokens: 0, isBest: true, reply: 'Leon wzdycha cicho i uśmiecha się kącikiem ust: „W takim razie nie zamknę przed Tobą drzwi. Nigdy.”' },
        { text: 'Przepraszam, nie chciałam sprawić Ci zawodu.', rep: 4, tokens: 0, reply: '„Doceniam, że potrafisz to powiedzieć prosto w oczy.”' },
        { text: 'Nie dramatyzuj, Leon, to nie koniec świata.', rep: -8, tokens: 0, reply: '„Masz rację. Przeżyłem gorsze rzeczy — z tym też sobie poradzę.”' }
      ]
    },
    {
      id: 'ld_ab_4',
      minStage: 1,
      abandonedOnly: true,
      line: 'Sprawdziłem dziś zamki przy Twoim skrzydle, jak zawsze. Nawet gdy faworyzujesz kogoś innego, nie potrafię przestać martwić się o Twoje bezpieczeństwo.',
      options: [
        { text: 'Jesteś najwspanialszym dżentelmenem na świecie, Leon... aż mi głupio, że Cię opuściłam 🥺🤍', rep: 10, tokens: 0, isBest: true, reply: '„Nie musisz się obwiniać. Ale jeśli kiedyś znów postawisz na mnie... będziesz miała moje całe serce.”' },
        { text: 'Dziękuję, że zawsze nade mną czuwasz.', rep: 4, tokens: 0, reply: '„Zawsze możesz na mnie liczyć — nawet z dystansu.”' },
        { text: 'Nie musisz mnie już pilnować.', rep: -7, tokens: 0, reply: '„Zrozumiałem. Wycofuję się.”' }
      ]
    },
    // --- SPECJALNE DIALOGI LEONA: TYLKO GDY LEON JEST FAWORYTEM (RADOSNE / DUMNE / EKSKLUZYWNE!) ---
    {
      id: 'ld_fav_1',
      minStage: 2,
      favoriteOnly: true,
      line: 'Nieczęsto się uśmiecham tak szeroko, ale odkąd wybrałaś mnie na swojego faworyta... przyznam szczerze, że czuję ogromną dumę. Nie zawiodę Twojego zaufania. 🕶️👑',
      options: [
        { text: 'Bo przy Tobie czuję się bezpieczna, kochana i wyjątkowa, Leon! 🖤✨', rep: 15, tokens: 2, isBest: true, reply: 'Leon uśmiecha się ciepło i całuje Twoją dłoń: „Dla mnie to największy zaszczyt. Proszę — drobny prezent wyłącznie dla mojej wybranki.”' },
        { text: 'Lubię widzieć w Twoich oczach tę spokojną dumę ✨', rep: 10, tokens: 1, reply: '„To Ty sprawiasz, że nawet po najcięższym dniu świat znowu ma sens.”' },
        { text: 'Zasłużyłeś na pierwsze miejsce swoją opieką.', rep: 6, tokens: 0, reply: '„Będę na nie zasługiwać każdego kolejnego dnia.”' }
      ]
    },
    {
      id: 'ld_fav_2',
      minStage: 3,
      favoriteOnly: true,
      line: 'Skoro jestem Twoim wybranym faworytem, przygotowałem dla nas prywatny przejazd nocną aleją za pałacem. Tylko szum deszczu, ciepła kawa i nasza dwójka. 🚗🌙',
      options: [
        { text: 'Z Tobą pojadę nawet na koniec świata, Leon! 🖤🌹', rep: 16, tokens: 2, isBest: true, reply: '„Wsiadaj — dziś wieczorem nikt nam nie przeszkodzi. Masz moją wyłączną uwagę i 2 bilety na deser.”' },
        { text: 'Taki wieczór tylko we dwoje brzmi cudownie! ✨', rep: 10, tokens: 1, reply: '„Dla mojej faworytki zawsze znajdę chwilę z dala od całego hałasu.”' },
        { text: 'Świetny pomysł, wezmę tylko płaszcz.', rep: 6, tokens: 0, reply: '„Już czekam przy drzwiach z parasolem.”' }
      ]
    },
    {
      id: 'ld_fav_3',
      minStage: 3,
      favoriteOnly: true,
      line: 'Słyszałem, że Mamusia i reszta dworu nie kryją zdziwienia, że postawiłaś właśnie na mnie. Dobrze wiedzieć, że w tym pełnym przepychu pałacu wygrała zwykła lojalność i szczerość.',
      options: [
        { text: 'Zawsze wybiorę Twoje wierne serce ponad puste pozory, Leon! 🤍👑', rep: 16, tokens: 2, isBest: true, reply: 'Leon patrzy na Ciebie z głębokim wzruszeniem: „Dziękuję... obiecuję, że będziesz ze mnie dumna każdego dnia.”' },
        { text: 'Przy Tobie wszystko jest prawdziwe i spokojne ✨', rep: 10, tokens: 1, reply: '„I właśnie taki spokój chcę Ci dawać zawsze.”' },
        { text: 'Lubię ludzi, na których można polegać.', rep: 7, tokens: 0, reply: '„Możesz na mnie polegać w stu procentach.”' }
      ]
    },
    {
      id: 'ld_fav_4',
      minStage: 3,
      favoriteOnly: true,
      line: 'Jako moja jedyna faworytka dostajesz dziś moją skórzaną kurtkę na ramiona — chłodno tu na tarasie, a nie pozwolę, żebyś zmarzła choćby przez sekundę.',
      options: [
        { text: 'Pachnie deszczem i Tobą... nigdy jej nie zdejmę, Leon! 🧥🖤', rep: 15, tokens: 2, isBest: true, reply: '„Możesz ją zatrzymać, ile tylko zechcesz — wygląda na Tobie sto razy lepiej niż na mnie.”' },
        { text: 'Jesteś niesamowicie troskliwy, dziękuję! ✨', rep: 10, tokens: 1, reply: '„Dbanie o Ciebie to moja ulubiona misja.”' },
        { text: 'Faktycznie, przyjemnie grzeje!', rep: 6, tokens: 0, reply: '„Cieszę się — zostańmy tu jeszcze chwilę.”' }
      ]
    },
    // --- ZAZDROSNE DIALOGI LEONA GDY MASZ OFICJALNY ZWIĄZEK Z KIMŚ INNYM ---
    {
      id: 'ld_oc_1',
      minStage: 1,
      otherCoupleJealous: true,
      line: 'Dotarła do mnie wiadomość o Twoim oficjalnym związku... Jako dżentelmen powinienem Ci pogratulować, ale nie potrafię ukryć, że poczułem ukłucie zazdrości.',
      options: [
        { text: 'Leon, wciąż zajmujesz szczególne miejsce w moim sercu... 🤍', rep: 8, tokens: 0, isBest: true, reply: '„Dziękuję za te słowa... Nawet jeśli należysz teraz do kogoś innego, zawsze będziesz dla mnie ważna.”' },
        { text: 'Dziękuję za Twoją klasę i wyrozumiałość.', rep: 4, tokens: 0, reply: '„Zawsze staram się zachować spokój — nawet gdy nie jest to łatwe.”' },
        { text: 'Nie ma powodu do zazdrości, Leon.', rep: -6, tokens: 0, reply: '„Łatwo powiedzieć, gdy nie stoi się po mojej stronie.”' }
      ]
    },
    {
      id: 'ld_oc_2',
      minStage: 2,
      otherCoupleJealous: true,
      line: 'Zastanawiam się czasem, czy Twoja obecna para docenia, jaki skarb ma u boku... Gdyby ktoś kiedyś Cię zranił, obiecaj, że pierwsza powiesz właśnie mnie.',
      options: [
        { text: 'Obiecuję, Leon — przy Tobie zawsze czuję się najbardziej bezpieczna 🖤🛡️', rep: 10, tokens: 1, isBest: true, reply: '„Zawsze będę miał na Ciebie oko. Gdybyś kiedyś szukała przystani, wiesz gdzie mnie znaleźć.”' },
        { text: 'Jesteś dobrym przyjacielem i opiekunem.', rep: 4, tokens: 0, reply: '„Przyjacielem... tak. Choć chciałbym kiedyś znaczyć coś więcej.”' },
        { text: 'Nie martw się o mój związek, wszystko gra.', rep: -5, tokens: 0, reply: '„Mam taką nadzieję. Naprawdę.”' }
      ]
    },
    {
      id: 'ld_oc_3',
      minStage: 2,
      otherCoupleJealous: true,
      line: 'Trudno mi patrzeć z boku, jak trzymasz za rękę kogoś innego na korytarzu pałacu. Zwykle mam nerwy ze stali, ale przy Tobie... to zupełnie inna historia.',
      options: [
        { text: 'Uwielbiam, kiedy otwierasz przede mną serce, Leon... 🕶️💕', rep: 10, tokens: 1, isBest: true, reply: '„Przepraszam, nie powinienem przekraczać granic — ale przy Tobie trudno milczeć.”' },
        { text: 'Nie chcę sprawiać Ci bólu, Leon.', rep: 5, tokens: 0, reply: '„Wiem. I właśnie dlatego wciąż Cię tak szanuję.”' },
        { text: 'Powinieneś pogodzić się z moim wyborem.', rep: -6, tokens: 0, reply: '„Masz rację. Cofam się o krok.”' }
      ]
    },
    // --- DODATKOWE NOWE DIALOGI OGÓLNE LEONA ---
    {
      id: 'ld_new_1',
      minStage: 1,
      line: 'Zauważyłem, że w pałacowym ogrodzie zakwitły białe róże. Pomyślałem od razu o Tobie — mają w sobie dokładnie taki sam spokojny urok.',
      options: [
        { text: 'Jesteś uroczy, Leon — przejdźmy się razem po ogrodzie! 🤍🌹', rep: 12, tokens: 1, isBest: true, reply: '„Z największą przyjemnością. Podaj mi ramię, proszę.”' },
        { text: 'Uwielbiam białe róże, dziękuję za miłe słowa ✨', rep: 7, tokens: 0, reply: '„Dobrze wiedzieć — zapamiętam na przyszłość.”' },
        { text: 'Nie zwracam uwagi na kwiaty.', rep: -3, tokens: 0, reply: '„Rozumiem — w takim razie może wolisz kawę w bibliotece?”' }
      ]
    },
    {
      id: 'ld_new_2',
      minStage: 2,
      line: 'Czasem mam wrażenie, że w tym pałacu dzieje się więcej intryg niż w moich tajnych raportach. Dobrze, że przynajmniej z Tobą można porozmawiać szczerze.',
      options: [
        { text: 'Przy Tobie mogę zdjąć każdą maskę i być po prostu sobą, Leon 🖤', rep: 13, tokens: 1, isBest: true, reply: '„I właśnie za tę szczerość cenię Cię najbardziej. Przy mnie nigdy nie musisz niczego udawać.”' },
        { text: 'Faktycznie, pałacowe plotki potrafią zmęczyć!', rep: 8, tokens: 0, reply: '„Dlatego dobrze mieć kogoś zaufanego u boku.”' },
        { text: 'A ja lubię pałacowe intrygi!', rep: 2, tokens: 0, reply: 'Leon uśmiecha się lekko: „W takim razie miej oczy szeroko otwarte.”' }
      ]
    },
    {
      id: 'ld_new_3',
      minStage: 3,
      line: 'Kiedyś myślałem, że moje życie to już tylko kolejne misje i deszczowe noce. A potem poznałem Ciebie — i nagle zacząłem wracać myślami w jedno konkretne miejsce.',
      options: [
        { text: 'Zostań w tym miejscu na stałe, Leon — moje serce zawsze jest dla Ciebie otwarte 🖤🌹', rep: 15, tokens: 2, isBest: true, reply: 'Leon przyciąga Cię delikatnie bliżej: „Nigdy wcześniej nie chciałem zostać nigdzie tak bardzo, jak przy Tobie.”' },
        { text: 'Cieszę się, że potrafię wnieść w Twoje życie tyle spokoju ✨', rep: 9, tokens: 0, reply: '„Więcej niż spokój — dałaś mi powód, by patrzeć w przyszłość.”' },
        { text: 'Brzmisz dziś wyjątkowo romantycznie!', rep: 5, tokens: 0, reply: '„Przy Tobie nawet stary agent mięknie.”' }
      ]
    },
    {
      id: 'ld_new_4',
      minStage: 4,
      line: 'Kiedy śpisz spokojnie obok mnie, a za oknem pada deszcz, pierwszy raz od lat nie sprawdzam zegarka ani wyjść awaryjnych. Jesteś moim domem.',
      options: [
        { text: 'A Ty jesteś moją najbezpieczniejszą przystanią, Leon — kocham Cię 💍🖤', rep: 16, tokens: 2, isBest: true, reply: '„Kocham Cię... i przysięgam, że już zawsze będziesz przy mnie bezpieczna i szczęśliwa.”' },
        { text: 'Uwielbiam nasze ciche poranki tylko we dwoje ☕✨', rep: 11, tokens: 1, reply: '„Zrobiłem Ci już gorącą kawę — nie spiesz się ze wstawaniem.”' },
        { text: 'Nareszcie odpoczywasz od pracy!', rep: 5, tokens: 0, reply: '„Zasługa wyłącznie Twoja.”' }
      ]
    },
    // --- NOWE ROZBUDOWANE 4-OPCJOWE DIALOGI LEONA KAŻDEGO RODZAJU (v2.6.0) ---
    {
      id: 'ld_v26_s1',
      minStage: 1,
      line: 'Zaparzyłem w saloniku mocną czarną kawę — dokładnie taką, jaką piłem na nocnych dyżurach. Pozwolisz, że dotrzymam Ci towarzystwa przy stoliku?',
      options: [
        { text: 'Z największą przyjemnością, Leon — uwielbiam słuchać Twoich historii ☕✨', rep: 12, tokens: 1, isBest: true, reply: 'Leon odsuwa dla Ciebie krzesło z ciepłym uśmiechem: „W takim razie obiecuję opowiedzieć tylko te mniej przerażające.”' },
        { text: 'Chętnie, choć wolę kawę z odrobiną słodkiej śmietanki!', rep: 8, tokens: 0, reply: '„Zanotowane — następnym razem przygotuję ją idealnie pod Twój smak.”' },
        { text: 'Dobrze, ale tylko na chwilę — mam dziś dużo przymiarek.', rep: 5, tokens: 0, reply: '„Nawet krótka chwila z Tobą poprawia nastrój na cały dzień.”' },
        { text: 'Nie pijam kawy z nieznajomymi agentami.', rep: -4, tokens: 0, reply: '„Rozumiem ostrożność — szanuję zdrowy dystans.”' }
      ]
    },
    {
      id: 'ld_v26_s2',
      minStage: 2,
      line: 'Wieczorem na tarasie zrobiło się chłodno. Bez słowa zdejmuję kurtkę i narzucam ją na Twoje ramiona — nie mogę pozwolić, żebyś zmarzła.',
      options: [
        { text: 'Twoja kurtka pachnie deszczem i bezpieczeństwem, Leon... dziękuję 🖤🌹', rep: 14, tokens: 1, isBest: true, reply: 'Leon uśmiecha się miękko: „Pasuje Ci lepiej niż mnie. Zostań w niej, ile chcesz.”' },
        { text: 'Jesteś prawdziwym dżentelmenem — w tym pałacu to rzadkość ✨', rep: 10, tokens: 0, reply: '„Przy Tobie dbanie o szczegóły przychodzi mi całkiem naturalnie.”' },
        { text: 'A Tobie nie będzie zimno w samej koszuli?', rep: 8, tokens: 0, reply: '„Przetrwałem znacznie gorsze mrozy. Ważne, żeby Tobie było ciepło.”' },
        { text: 'Nie trzeba, ta kurtka psuje mi stylizację.', rep: -5, tokens: 0, reply: 'Leon cofa kurtkę z lekkim zakłopotaniem: „Racja — wybacz, nie znam się tak na haute couture.”' }
      ]
    },
    {
      id: 'ld_v26_s3',
      minStage: 3,
      line: 'Złapałem się dziś na tym, że zamiast analizować trasę patrolu, myślałem tylko o tym, jak śmiejesz się przy kominku. Nigdy wcześniej nikt tak nie namieszał mi w głowie.',
      options: [
        { text: 'I bardzo dobrze, Leon — chcę być Twoją ulubioną słabością 🖤💋', rep: 16, tokens: 2, isBest: true, reply: 'Leon delikatnie ujmuje Twoją dłoń i całuje ją powoli: „Już dawno nią jesteś... i wcale nie chcę się przed tym bronić.”' },
        { text: 'Mnie też trudno przestać myśleć o naszych wieczorach ✨', rep: 11, tokens: 1, reply: '„To najlepsze wyznanie, jakie mogłem dziś usłyszeć.”' },
        { text: 'Nawet elitarny agent potrzebuje czasem chwili czułości 😊', rep: 9, tokens: 0, reply: '„Przy Tobie uczę się na nowo, jak dobrze jest po prostu zwolnić.”' },
        { text: 'Uważaj, żebyś przez to nie stracił czujności!', rep: -3, tokens: 0, reply: '„Spokojnie — kiedy jesteś obok, moja czujność pracuje na podwójnych obrotach.”' }
      ]
    },
    {
      id: 'ld_v26_s4',
      minStage: 4,
      line: 'Gdy trzymam Twoją dłoń jako mój oficjalny partner na balu, pierwszy raz czuję, że naprawdę wygrałem coś ważniejszego niż każda misja — wygrałem Ciebie.',
      options: [
        { text: 'A ja wygrałam mężczyznę o najczystszym sercu na świecie — kocham Cię, Leon 💍🖤', rep: 17, tokens: 2, isBest: true, reply: 'Leon przytula Cię mocno: „Zawsze będę Cię chronić i kochać dokładnie tak, jak na to zasługujesz.”' },
        { text: 'Zatańczmy jeszcze jeden walc, zanim zgasną żyrandole ✨', rep: 12, tokens: 1, reply: '„Z Tobą mogę tańczyć aż do samego świtu.”' },
        { text: 'Wszyscy w sali patrzą na nas z zachwytem!', rep: 9, tokens: 0, reply: '„Niech patrzą — i tak widzę tylko Ciebie.”' },
        { text: 'Cieszę się, że wreszcie nie myślisz o misjach.', rep: 5, tokens: 0, reply: '„Moja jedyna misja stoi teraz tuż przede mną.”' }
      ]
    },
    {
      id: 'ld_v26_fav',
      minStage: 1,
      favoriteOnly: true,
      line: 'Wiem, jak wiele osób zabiega tu o Twoje względy — tym bardziej jestem zaszczycony i szczęśliwy, że to ja jestem Twoim Faworytem. Dziś możesz liczyć na mnie w każdej sprawie! 👑🕶️',
      options: [
        { text: 'Bo żaden pałacowy blichtr nie równa się Twojej klasie i oddaniu, Leonie 👑🖤', rep: 16, tokens: 2, isBest: true, reply: 'Leon uśmiecha się z nieskrywaną dumą: „Nie zawiodę Twojego zaufania. Zawsze stoję po Twojej stronie.”' },
        { text: 'Zabierz mnie na przejażdżkę nocnym miastem za kierownicą — tylko we dwoje! 🌙✨', rep: 12, tokens: 1, reply: '„Kluczyki już mam w kieszeni — ruszamy, moja piękna wybranko.”' },
        { text: 'Zasłużyłeś na miejsce numer jeden każdym swoim gestem 🤍', rep: 10, tokens: 0, reply: '„Słyszeć to od Ciebie znaczy dla mnie wszystko.”' },
        { text: 'Pamiętaj, że miejsce faworyta trzeba utrzymywać każdego dnia.', rep: -5, tokens: 0, reply: '„Nie boję się wyzwań — choć liczyłem na trochę cieplejsze słowa.”' }
      ]
    },
    {
      id: 'ld_v26_jeal',
      minStage: 1,
      otherCoupleJealous: true,
      line: 'Staram się zachować klasę i uśmiechać się z daleka, kiedy spacerujesz ze swoją oficjalną parą... Ale skłamałbym, mówiąc, że nie kłuje mnie w piersi na ten widok.',
      options: [
        { text: 'Leonie, zawsze będziesz dla mnie wyjątkowy — przykro mi, że tak to czujesz 🤍', rep: 8, tokens: 0, isBest: true, reply: 'Leon spuszcza wzrok i wzdycha cicho: „Dziękuję za szczerość. Trudno wyłączyć serce na rozkaz.”' },
        { text: 'Szanuję Cię za to, że potrafisz mówić o tym tak spokojnie i z godnością.', rep: 5, tokens: 0, reply: '„Godność to jedyne, co mi zostaje, gdy ktoś inny trzyma Cię za rękę.”' },
        { text: 'Życzę Ci, żebyś nie zamartwiał się moimi wyborami.', rep: -5, tokens: 0, reply: '„Łatwo powiedzieć, trudniej wykonać.”' },
        { text: 'Nie oczekuj, że będę się tłumaczyć ze swojego związku.', rep: -9, tokens: 0, reply: '„Nie proszę o tłumaczenia. Po prostu wycofam się w cień.”' }
      ]
    },
    // --- EKSKLUZYWNE DIALOGI STOPNI VIP LEONA (v2.11.0!) ---
    {
      id: 'ld_vip_t1_1',
      minStage: 4,
      vipTier: 1,
      line: 'Dziwne uczucie... Przez lata byłem sam na każdej misji, a teraz łapię się na tym, że uśmiecham się na samą myśl, iż jesteśmy oficjalną parą. Dobrze Ci przy moim boku?',
      options: [
        { text: 'Najlepiej na całym świecie, Leonie — przy Tobie czuję się bezpieczna i kochana 🕶️💕', rep: 12, tokens: 2, isBest: true, reply: 'Leon uśmiecha się ciepło i ujmuje Twoją dłoń: „Zrobię wszystko, żebyś zawsze mogła tak powiedzieć.”' },
        { text: 'Cały pałac szepcze, że stworzyliśmy najbardziej stylowy duet! ✨', rep: 10, tokens: 1, reply: '„Z Tobą u boku nawet ja zaczynam pasować do tego pałacu.”' },
        { text: 'Tylko nie znikaj znowu bez słowa na tajną misję!', rep: 4, tokens: 0, reply: '„Obiecuję — od teraz zawsze masz moją bezpośrednią linię.”' }
      ]
    },
    {
      id: 'ld_vip_t2_1',
      minStage: 4,
      vipTier: 2,
      line: 'Bratnie Dusze... Wiesz, że nigdy nie rzucam wielkich słów na wiatr, ale odkąd jesteśmy tak blisko, każda chwila bez Ciebie wydaje się niepełna. Chodź na krótki spacer po tarasie.',
      options: [
        { text: 'Z Tobą pójdę na koniec świata, Leonie — naprawdę jesteśmy Bratnimi Duszami 💍🤍', rep: 14, tokens: 2, isBest: true, reply: 'Leon otula Twoje ramiona płaszczem i całuje Cię czule: „Dziękuję, że wniosłaś tyle światła w moje życie.”' },
        { text: 'Zauważyłeś, jak zazdrosne spojrzenia ślą nam inni na dworze? 😉', rep: 11, tokens: 1, reply: '„Niech patrzą. Nikt nie odbierze mi osoby, o którą tak długo walczyłem.”' },
        { text: 'Nie wiedziałam, że agent specjalny potrafi być aż tak czuły!', rep: 6, tokens: 0, reply: '„Tylko dla jednej osoby na całym świecie.”' }
      ]
    },
    {
      id: 'ld_vip_t3_1',
      minStage: 4,
      vipTier: 3,
      line: 'Wieczna Miłość... Złożyłem w centrali wniosek o stały przydział tutaj, przy Tobie. Żadnych więcej ucieczek, żadnego znikania w deszczu — od dziś buduję przyszłość wyłącznie z Tobą.',
      options: [
        { text: 'Leonie... To najpiękniejsza obietnica mojego życia! Kocham Cię na zawsze! 👑🤍', rep: 16, tokens: 2, isBest: true, reply: 'Leon przyciąga Cię mocno do siebie: „Na zawsze, kochanie. Jesteś moją Wieczną Miłością i jedynym domem.”' },
        { text: 'Zatrzymałeś się dla mnie na dobre? To brzmi jak spełnienie marzeń! 💎✨', rep: 13, tokens: 2, reply: '„Dla Ciebie zatrzymałbym cały świat.”' },
        { text: 'A co z adrenaliną i wielkimi akcjami?', rep: 4, tokens: 0, reply: '„Przy Tobie emocji i tak nigdy mi nie zabraknie.”' }
      ]
    },
    {
      id: 'ld_jeal_vip_t2',
      minStage: 1,
      otherCoupleJealous: true,
      minOtherVipTier: 2,
      line: 'Słyszałem, że w pałacu wszyscy nazywają Was już „Bratnimi Duszami”... Próbowałem zająć się raportami, ale ciężko udawać, że serce nie zakuło mocniej.',
      options: [
        { text: 'Leonie, przepraszam — nie chcę, żebyś przeze mnie cierpiał 🤍💔', rep: 8, tokens: 0, isBest: true, reply: '„Nie musisz przepraszać za swoje uczucia. Po prostu potrzebuję chwili, żeby przyzwyczaić się do myśli, że to nie ja jestem tą bratnią duszą.”' },
        { text: 'Zawsze będę Cię cenić jako mojego najbliższego sprzymierzeńca.', rep: 3, tokens: 0, reply: '„Sprzymierzeńca... Tak, chyba muszę wreszcie zaakceptować tę rolę.”' },
        { text: 'Skup się na służbie, zamiast śledzić moje życie uczuciowe.', rep: -8, tokens: 0, reply: '„Zrozumiałem. Więcej nie będę przeszkadzać.”' }
      ]
    },
    {
      id: 'ld_jeal_vip_t3',
      minStage: 1,
      otherCoupleJealous: true,
      minOtherVipTier: 3,
      line: 'Patrzyłem z deszczowego ogrodu na fajerwerki Waszej „Wiecznej Miłości”. Pomyślałem, że może czas poprosić o przeniesienie z powrotem do starego miasta... Ale wciąż nie potrafię odejść.',
      options: [
        { text: 'Nie odchodź, Leonie — wciąż bardzo mi na Tobie zależy, nawet jeśli los potoczył się inaczej 💔🤍', rep: 9, tokens: 0, isBest: true, reply: 'Leon patrzy na Ciebie miękko: „Jeśli prosisz, zostanę. Ale pamiętaj, że moje serce wciąż pamięta każdy nasz wieczór.”' },
        { text: 'Zasługujesz na to, żeby odnaleźć spokój i szczęście.', rep: 4, tokens: 0, reply: '„Łatwo powiedzieć, gdy samemu trzyma się w dłoni czyjąś Wieczną Miłość...”' },
        { text: 'Może przeniesienie faktycznie będzie dla Ciebie najlepsze.', rep: -9, tokens: 0, reply: '„Chłodno i konkretnie. Przynajmniej teraz znam swoje miejsce.”' }
      ]
    },
    // +6 NOWYCH DIALOGÓW LEONA (v2.14.0!)
    {
      id: 'ld_v214_1',
      minStage: 1,
      line: 'Sprawdzałem dziś zamki w ogrodowej bramie — ktoś z obsługi znów zostawił ją uchyloną. Wszystko już zabezpieczone, możesz spokojnie spacerować.',
      options: [
        { text: 'Dziękuję, Leon — uwielbiam, że zawsze dbasz o każdy szczegół! 🕶️✨', rep: 12, tokens: 0, isBest: true, reply: '„Taka już moja natura. Ale przy Tobie pilnuję wszystkiego jeszcze uważniej.”' },
        { text: 'Dobrze mieć w pałacu profesjonalistę!', rep: 7, tokens: 0, reply: '„Zawsze do usług, księżniczko.”' },
        { text: 'Przesadzasz z tym bezpieczeństwem, nic nam tu nie grozi.', rep: -4, tokens: 0, reply: '„W moim zawodzie spokój trwa tylko tak długo, jak długo ktoś stoi na straży.”' }
      ]
    },
    {
      id: 'ld_v214_2',
      minStage: 2,
      line: 'Znalazłem na zapleczu kuchni stare ziarna włoskiej kawy i zaparzyłem dwie filiżanki. Chcesz chwilę odetchnąć od blasku fleszy i pałacowego gwaru?',
      options: [
        { text: 'Kawa w Twoim towarzystwie brzmi lepiej niż wszystkie bale razem wzięte ☕🖤', rep: 14, tokens: 1, isBest: true, reply: 'Leon uśmiecha się ciepło: „Dokładnie o tym marzyłem. Trzymaj też ten bilet na szczęście.”' },
        { text: 'Z wielką chęcią — dobra kawa zawsze stawia na nogi!', rep: 8, tokens: 0, reply: '„Siadaj, właśnie stygnie do idealnej temperatury.”' },
        { text: 'Wolę szampana na sali balowej.', rep: -4, tokens: 0, reply: '„Królewski gust. Może innym razem.”' }
      ]
    },
    {
      id: 'ld_v214_3',
      minStage: 2,
      line: 'Zwykle nie znam się na biżuterii, ale kiedy zobaczyłem w witrynie klasyczną złotą kolię z diamentowym blaskiem, pomyślałem, że stworzono ją dokładnie dla Ciebie.',
      options: [
        { text: 'Masz znacznie lepszy gust, niż się przyznajesz, agencie — złoto od Ciebie byłoby bezcenne 💛🕶️', rep: 14, tokens: 1, isBest: true, reply: '„Dobrze wiedzieć... zapamiętam ten uśmiech na odpowiednią okazję.”' },
        { text: 'Klasyczne złoto nigdy nie wychodzi z mody ✨', rep: 8, tokens: 0, reply: '„Tak jak prawdziwa odwaga i klasa.”' },
        { text: 'Agent specjalny zaglądający do jubilera? Nowość!', rep: 2, tokens: 0, reply: '„Przy Tobie uczę się zupełnie nowych rzeczy.”' }
      ]
    },
    {
      id: 'ld_v214_4',
      minStage: 3,
      line: 'Deszcz znowu bębni o okna tarasu, a ja zamiast czytać raporty patrzę na to, jak światło kominka odbija się w Twoich oczach...',
      options: [
        { text: 'Odłóż raporty na bok, Leon — chodź bliżej kominka i ogrzej mnie swoim uśmiechem 🔥🖤', rep: 16, tokens: 2, isBest: true, reply: 'Leon przysiada tuż obok i otula Cię ramieniem: „Przy Tobie wszystkie burze przestają istnieć. Łap 2 bilety.”' },
        { text: 'To najmilszy deszczowy wieczór od dawna 🕯️', rep: 9, tokens: 0, reply: '„Zdecydowanie — z Tobą nawet ulewa ma swój urok.”' },
        { text: 'Pamiętaj, żeby jednak skończyć raport przed północą.', rep: -3, tokens: 0, reply: '„Zawsze twardo stąpasz po ziemi — za to też Cię podziwiam.”' }
      ]
    },
    {
      id: 'ld_v214_5',
      minStage: 3,
      line: 'Wiesz, że gdyby kiedykolwiek ktoś w tym mieście spróbował sprawić Ci przykrość — nieważne czy z wyższych sfer, czy z cienia księgarni — stanę między Wami bez mrugnięcia okiem?',
      options: [
        { text: 'Wiem, Leon — właśnie dlatego przy Tobie moje serce bije najspokojniej 🕶️💖', rep: 16, tokens: 2, isBest: true, reply: '„Obiecuję, że nigdy Cię nie zawiodę. Masz tu 2 bilety, moja królowo.”' },
        { text: 'Twoja lojalność znaczy dla mnie wszystko 🛡️', rep: 10, tokens: 1, reply: '„Na mnie zawsze możesz liczyć — o każdej porze dnia i nocy.”' },
        { text: 'Potrafię sama o siebie zadbać!', rep: 2, tokens: 0, reply: '„Wiem, że jesteś silna — ale dobrze mieć plecy, które Cię osłaniają.”' }
      ]
    },
    {
      id: 'ld_v214_6',
      minStage: 4,
      line: 'Przez lata myślałem, że ludzie tacy jak ja nie dostają szczęśliwego zakończenia. Patrząc na Ciebie dzisiaj, pierwszy raz wierzę, że moje właśnie trwa.',
      options: [
        { text: 'I dopiero się zaczyna, Leon — nigdzie się bez Ciebie nie wybieram 💍🖤', rep: 17, tokens: 2, isBest: true, reply: 'Leon całuje Cię delikatnie w czoło: „Nigdy wcześniej nie byłem tak pewien niczego w życiu jak nas.”' },
        { text: 'Zasługujesz na całe szczęście i spokój na świecie ✨', rep: 11, tokens: 1, reply: '„Z Tobą już je znalazłem.”' },
        { text: 'Brzmisz jak bohater filmu romantycznego!', rep: 5, tokens: 0, reply: '„W takim razie dobrze, że mam u boku najlepszą główną rolę.”' }
      ]
    }
  ];

  // ZADANIA LEONA (poziom 5+, eleganckie, taktyczno-wieczorowe wymagania!)
  const LEON_TASKS = [
    {
      id: 'lt_rainy_elegance',
      minLevel: 5,
      title: 'Wieczór w Deszczowej Metropolii',
      desc: '„Zapraszam Cię na kameralną kolację w cichej restauracji nad rzeką. Postaw na szykowną czerń, biel lub granat — z ciepłym okryciem na deszcz.”',
      requirements: [
        { label: 'Załóż czarną, białą lub niebieską kurtkę albo żakiet', check: eq => hasSlotAnyTag(eq, 'jacket', ['czarny', 'bialy', 'niebieski']) },
        { label: 'Załóż czarne lub niebieskie spodnie albo strój galowy', check: eq => hasSlotAnyTag(eq, 'bottom', ['czarny', 'niebieski']) || hasGalaAnyTag(eq, ['czarny', 'niebieski']) },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'lt_undercover_gala',
      minLevel: 5,
      title: 'Elegancka Gala pod Przykrywką',
      desc: '„Muszę pojawić się na zamkniętym bankiecie w ambasadzie. Czy zechcesz mi towarzyszyć jako moja zjawiskowa partnerka w sukni i biżuterii?”',
      requirements: [
        { label: 'Załóż strój galowy (sukienkę)', check: eq => hasGalaOutfit(eq) },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż torebkę lub rękawiczki', check: eq => hasSlot(eq, 'bag') || hasSlot(eq, 'gloves') }
      ]
    },
    {
      id: 'lt_requiem_night',
      minLevel: 6,
      title: 'Nocny Patrol w Blasku Księżyca',
      desc: '„Chłodny wieczór na tarasie obserwacyjnym. Załóż ciemny, tajemniczy zestaw z okularami i srebrnym lub złotym akcentem.”',
      requirements: [
        { label: 'Załóż czarną lub fioletową górę albo sukienkę', check: eq => hasSlotAnyTag(eq, 'top', ['czarny', 'fioletowy']) || hasGalaAnyTag(eq, ['czarny', 'fioletowy']) },
        { label: 'Załóż okulary', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż czarne lub białe buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['czarny', 'bialy']) },
        { label: 'Załóż bransoletkę lub rękawiczki', check: eq => hasSlot(eq, 'handAcc') || hasSlot(eq, 'gloves') }
      ]
    },
    {
      id: 'lt_crimson_rose',
      minLevel: 7,
      title: 'Walc przy Kominku',
      desc: '„Dziś bez żadnych raportów ani pośpiechu. Zachwyć mnie ognistą czerwienią, złotem lub luksusową kreacją z Garderoby Królewskiej!”',
      requirements: [
        { label: 'Załóż czerwony lub złoty strój galowy albo kreację królewską', check: eq => hasGalaAnyTag(eq, ['czerwony', 'zloty']) || hasCategory(eq, 'krolewska') || hasCategory(eq, 'premium') },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    }
  ];

  // -------------------- STALKER JOE (WZOROWANY NA JOE GOLDBERGU Z „YOU”) — 16 DIALOGÓW & ZDARZENIA! --------------------
  const JOE_DIALOGUES = [
    {
      id: 'jd1',
      line: 'Cześć, Ty... Nie mogłem nie zauważyć, jak poprawiałaś dziś włosy przed witryną mojej księgarni. Ta stylizacja... nie ubrałaś się tak przypadkiem, prawda? Wiedziałem, że lubisz, gdy ktoś naprawdę na Ciebie patrzy.',
      options: [
        { text: 'Zauważyłam Twoje spojrzenie, Joe... trochę mnie to intryguje. 🧢✨', obsession: 12, coins: 22, tickets: 1, exp: 6, reply: 'Joe uśmiecha się cicho spod daszka czapki: „Wiedziałem. Rozumiemy się bez słów. Zostawiłem Ci coś małego z antykwariatu...”' },
        { text: 'Po prostu przechodziłam obok księgarni, szukam nowej lektury.', obsession: 2, coins: 10, tickets: 0, exp: 5, reply: '„Oczywiście. Mam na zapleczu rzadkie pierwsze wydanie — zachowam je wyłącznie dla Ciebie.”' },
        { text: 'Przestań mnie obserwować przez szybę, Joe. To niepokojące.', obsession: -10, coins: 0, tickets: 0, exp: 8, reply: 'Joe spuszcza wzrok, ale jego spojrzenie pozostaje intensywne: „Przepraszam... po prostu czasem trudno oderwać od Ciebie wzrok.”' }
      ]
    },
    {
      id: 'jd2',
      line: 'Cześć, Ty. Zostawiłem na Twoim ulubionym stoliku w kawiarni gorące latte na owsianym mleku — bez cukru, dokładnie tak jak lubisz. Nie pytaj, skąd wiem... po prostu uważnie słucham świata wokół Ciebie.',
      options: [
        { text: 'Zapamiętałeś moją ulubioną kawę? To... dziwnie słodkie. ☕🖤', obsession: 12, coins: 24, tickets: 1, exp: 6, reply: '„Pamiętam znacznie więcej, niż myślisz. Zasługujesz na kogoś, kto widzi każdy szczegół. Weź ten drobiazg.”' },
        { text: 'Dziękuję za kawę, ale wolę sama składać zamówienia.', obsession: 1, coins: 8, tickets: 0, exp: 5, reply: '„Rozumiem. Niezależna — kolejna rzecz, którą w Tobie podziwiam.”' },
        { text: 'Nie będę piła niczego, co zostawiłeś bez mojej wiedzy!', obsession: -11, coins: 0, tickets: 0, exp: 8, reply: '„Ostrożna. Dobrze. Świat pełen jest ludzi, którzy nie mają tak czystych intencji jak ja.”' }
      ]
    },
    {
      id: 'jd3',
      line: 'Cześć, Ty... Widziałem Twój ostatni wpis na Instagramie. Tyle pustych serduszek od obcych ludzi... Oni nie widzą prawdziwej Ciebie. Nie tak jak ja. Powiedz — czy Mamusia naprawdę Cię rozumie?',
      options: [
        { text: 'Czasem mam wrażenie, że nikt mnie nie zna tak dobrze jak Ty... 🤫', obsession: 14, coins: 25, tickets: 1, exp: 7, reply: 'Oczy Joe rozbłyskują: „W końcu to powiedziałaś. Zrobiłbym dla Ciebie absolutnie wszystko. Masz tu coś ode mnie.”' },
        { text: 'Instagram to tylko zabawa modą, nie dorabiaj do tego historii.', obsession: 0, coins: 10, tickets: 0, exp: 5, reply: '„Może... ale nawet w zabawie zawsze widać kawałek prawdy.”' },
        { text: 'Nie wtrącaj się w moje życie ani w moje relacje, Joe!', obsession: -12, coins: 0, tickets: 0, exp: 8, reply: '„Chcę Cię tylko chronić przed ludźmi, którzy na Ciebie nie zasługują... Ale uszanuję Twój dystans. Na razie.”' }
      ]
    },
    {
      id: 'jd4',
      line: 'Znalazłem tę jedwabną apaszkę przy bramie pałacu. Pachnie dokładnie Twoimi perfumami. Zastanawiałem się przez chwilę, czy ją zatrzymać... ale wolę zobaczyć Twój uśmiech, kiedy ją oddaję.',
      options: [
        { text: 'Zatrzymaj mój zapach w pamięci, Joe... a apaszkę załóż mi sam. 🧣✨', obsession: 12, coins: 22, tickets: 1, exp: 6, reply: 'Joe delikatnie poprawia kołnierz: „Jesteś jak postać z najpiękniejszej powieści. Mam też dla Ciebie mały prezent.”' },
        { text: 'Dziękuję za zwrot zguby — to było bardzo uprzejme.', obsession: 1, coins: 10, tickets: 0, exp: 5, reply: '„Zawsze możesz na mnie liczyć. Zawsze jestem gdzieś w pobliżu.”' },
        { text: 'Skąd właściwie byłeś pod bramą mojego pałacu w środku nocy?!', obsession: -10, coins: 0, tickets: 0, exp: 8, reply: '„Tylko wieczorny spacer... Miasto nocą bywa niebezpieczne. Chciałem mieć pewność, że bezpiecznie wróciłaś.”' }
      ]
    },
    {
      id: 'jd5',
      line: 'Cześć, Ty. Odłożyłem dla Ciebie w księgarni starą powieść romantyczną w skórzanej oprawie. Zakreśliłem ołówkiem trzy zdania, które przypomniały mi Twoje piwne oczy...',
      options: [
        { text: 'Przeczytam każde z tych zdań dziś przed snem... 📖🖤', obsession: 11, coins: 20, tickets: 1, exp: 6, reply: '„Wiedziałem, że masz duszę romantyczki. W środku między stronami włożyłem małą niespodziankę.”' },
        { text: 'Lubię klasykę, zajrzę do niej w wolnej chwili.', obsession: 2, coins: 10, tickets: 0, exp: 5, reply: '„Daj znać, która strona spodobała Ci się najbardziej.”' },
        { text: 'Nie przyjmuję prezentów od kogoś, kto śledzi mój rozkład dnia.', obsession: -10, coins: 0, tickets: 0, exp: 8, reply: '„To nie śledzenie, tylko przeznaczenie... ale dobrze, odłożę książkę na półkę.”' }
      ]
    },
    {
      id: 'jd6',
      line: 'Ta czarna czapka z daszkiem jest niesamowita — ludzie zupełnie przestają Cię zauważać, gdy ją założysz. Wtedy widać wszystko: kto się śmieje, kto kłamie... i kto naprawdę Cię kocha.',
      options: [
        { text: 'A kiedy patrzysz na mnie spod tej czapki — co widzisz, Joe? 🧢', obsession: 13, coins: 24, tickets: 1, exp: 7, reply: '„Widzę kogoś, kto zasługuje na cały świat — i na ochronę przed każdym, kto stanie Ci na drodze.”' },
        { text: 'Trochę jak niewidzialna peleryna, co? Sprytne.', obsession: 2, coins: 9, tickets: 0, exp: 5, reply: '„Dokładnie tak. Niewidzialność daje ogromną przewagę.”' },
        { text: 'Właśnie dlatego powinieneś przestać się chować po kątach!', obsession: -11, coins: 0, tickets: 0, exp: 8, reply: 'Joe poprawia daszek i cofa się o krok: „Skoro wolisz mnie w pełnym świetle — niech będzie.”' }
      ]
    },
    {
      id: 'jd7',
      line: 'Widziałem dziś Gertrudę, jak rzucała Ci zawistne spojrzenia na ulicy. Nienawidzę ludzi, którzy próbują zgasić Twój blask. Wystarczy jedno słowo, a... przekonam ją, żeby dała Ci spokój.',
      options: [
        { text: 'Podoba mi się, że tak o mnie walczysz, ale nie rób nic szalonego... 🖤', obsession: 13, coins: 26, tickets: 1, exp: 7, reply: '„Dla Ciebie jestem gotów na wiele, ale obiecuję — tylko dyskretna przysługa. Łap ten drobiazg.”' },
        { text: 'Z Gertrudą radzę sobie sama w pojedynkach, nie trzeba jej straszyć.', obsession: 0, coins: 10, tickets: 0, exp: 5, reply: '„Silna i piękna. Nic dziwnego, że nie potrafię przestać o Tobie myśleć.”' },
        { text: 'Trzymaj się z daleka od moich znajomych i rywalek, Joe!', obsession: -12, coins: 0, tickets: 0, exp: 8, reply: '„Jasne... żadnego mieszania się. Obiecuję, że będę tylko cichym widzem.”' }
      ]
    },
    {
      id: 'jd8',
      line: 'Cześć, Ty... Stałaś dziś przy oknie w swoim buduarze dokładnie o 20:15. Światło żyrandola w Twoich blond włosach wyglądało jak kadr z filmu. Nie mogłem przejść obojętnie.',
      options: [
        { text: 'Może następnym razem nie stój na ulicy, tylko zapukaj... 🌙🧢', obsession: 14, coins: 25, tickets: 1, exp: 7, reply: 'Joe wstrzymuje oddech: „Naprawdę? To najpiękniejsze zaproszenie w moim życiu. Przyjmij ten upominek.”' },
        { text: 'Chyba powinnam częściej zasłaniać zasłony wieczorem.', obsession: -2, coins: 8, tickets: 0, exp: 5, reply: '„Nie zasłaniaj — świat byłby wtedy o wiele ciemniejszy.”' },
        { text: 'Podglądanie pod moim oknem to przesada! Zaraz wezwę Caitlyn!', obsession: -13, coins: 0, tickets: 0, exp: 9, reply: 'Twarz Joe na ułamek sekundy twardnieje: „Caitlyn? Spokojnie, już odchodzę. Nie ma potrzeby robić zamieszania.”' }
      ]
    },
    {
      id: 'jd9',
      line: 'Naprawiałem dziś wieczorem stare wydanie sonetów w piwnicy antykwariatu i cały czas miałem przed oczami ten Twój ostatni strój. Wszystko, co zakładasz, staje się dziełem sztuki.',
      options: [
        { text: 'Masz oko poety, Joe — który detal spodobał Ci się najbardziej? ✨', obsession: 11, coins: 22, tickets: 1, exp: 6, reply: '„Każdy. Ale najbardziej sposób, w jaki idziesz, jakby cały świat należał do Ciebie.”' },
        { text: 'Dziękuję, spędzam sporo czasu w Garderobie Królewskiej!', obsession: 2, coins: 10, tickets: 0, exp: 5, reply: '„Widać. Masz gust, któremu nikt nie dorówna.”' },
        { text: 'Twoja piwnica brzmi trochę zbyt przerażająco, trzymajmy się z daleka.', obsession: -10, coins: 0, tickets: 0, exp: 8, reply: '„To tylko regały z książkami i kontrola wilgotności! Haha... naprawdę nic strasznego.”' }
      ]
    },
    {
      id: 'jd10',
      line: 'Cześć, Ty. Zauważyłem, że ostatnio często bywasz w kasynie. Te światła, tłum, hazard... Uważaj tam na siebie. Zostawiłem Ci w kopercie coś na szczęście, gdyby krupier próbował oszukiwać.',
      options: [
        { text: 'Mój prywatny anioł stróż w czapce z daszkiem? Biorę tę kopertę! 🃏🧢', obsession: 12, coins: 20, tickets: 1, exp: 6, reply: '„Zawsze po Twojej stronie. Graj śmiało — będę patrzył z kąta sali.”' },
        { text: 'Dziękuję za troskę, ale znam zasady kasyna.', obsession: 1, coins: 10, tickets: 0, exp: 5, reply: '„Wierzę w Ciebie. Wygrywasz wszystko, czego dotkniesz.”' },
        { text: 'Chodzisz za mną nawet do kasyna?! Zostaw mnie w spokoju!', obsession: -11, coins: 0, tickets: 0, exp: 8, reply: '„Tylko przechodziłem obok... Dobrze, już znikam w tłumie.”' }
      ]
    },
    {
      id: 'jd11',
      line: 'Kupiłem dwa bilety na nocny seans starego kina noir. Nikogo nie będzie w ostatnich rzędach. Tylko ciemność, srebrny ekran i my dwoje...',
      options: [
        { text: 'Kino noir i tajemniczy księgarz? Brzmi jak kuszący dreszczyk emocji... 🎬🖤', obsession: 13, coins: 24, tickets: 1, exp: 7, reply: '„Wiedziałem, że nie boisz się odrobiny mroku! Masz tu coś ode mnie na dobry wieczór.”' },
        { text: 'Uwielbiam stare kino, może kiedyś wybierzemy się w dzień.', obsession: 2, coins: 9, tickets: 0, exp: 5, reply: '„W dzień czy w nocy — każde miejsce z Tobą jest idealne.”' },
        { text: 'Nie pójdę z Tobą do ciemnego kina, zapomnij.', obsession: -10, coins: 0, tickets: 0, exp: 8, reply: '„Rozumiem. Jeszcze nie jesteś gotowa. Jestem cierpliwy.”' }
      ]
    },
    {
      id: 'jd12',
      line: 'Cześć, Ty... Zastanawiałaś się kiedyś, czy ludzie, którzy dają Ci najdroższe diamenty, naprawdę znają Twoje serce — czy po prostu chcą mieć piękną ozdobę?',
      options: [
        { text: 'A Ty, Joe? Czego Ty ode mnie tak naprawdę chcesz? 🖤', obsession: 13, coins: 24, tickets: 1, exp: 7, reply: '„Chcę tylko widzieć Cię szczęśliwą i bezpieczną. I może... żebyś czasem spojrzała wyłącznie na mnie.”' },
        { text: 'Luksus i uczucia wcale się nie wykluczają.', obsession: 0, coins: 10, tickets: 0, exp: 5, reply: '„Ciekawe podejście. Zawsze mnie zaskakujesz.”' },
        { text: 'Nie próbuj nastawiać mnie przeciwko Mamusi, Joe!', obsession: -11, coins: 0, tickets: 0, exp: 8, reply: '„Tylko głośno myślę... Przepraszam, jeśli dotknąłem czułego punktu.”' }
      ]
    },
    {
      id: 'jd13',
      line: 'Znalazłem w antykwariacie stary pamiętnik z pustymi kartkami ze złoconymi brzegami. Pomyślałem o Tobie... Bo każda Twoja historia zasługuje na to, żeby ją zapisać.',
      options: [
        { text: 'Zapiszę w nim nasze sekrety... tylko nie podglądaj! 📓✨', obsession: 12, coins: 22, tickets: 1, exp: 6, reply: 'Joe uśmiecha się półgębkiem: „Słowo księgarza. A w środku znajdziesz mały bonus.”' },
        { text: 'Piękne wydanie, naprawdę masz dobry gust do książek.', obsession: 2, coins: 10, tickets: 0, exp: 5, reply: '„Dla Ciebie wybieram tylko najrzadsze perełki.”' },
        { text: 'Zatrzymaj go dla siebie, nie potrzebuję Twoich pamiątek.', obsession: -10, coins: 0, tickets: 0, exp: 8, reply: '„Szkoda... myślałem, że sprawi Ci radość.”' }
      ]
    },
    {
      id: 'jd14',
      line: 'Deszcz zmył dziś wszystkich z ulicy, więc mogłem spokojnie odprowadzić Cię wzrokiem aż pod sam taras. Wyglądałaś jak księżniczka uciekająca z własnego zamku.',
      options: [
        { text: 'Czasem naprawdę mam ochotę uciec przed wszystkimi... może z Tobą? 🌧️🧢', obsession: 14, coins: 26, tickets: 1, exp: 7, reply: '„Powiedz tylko słowo, a znikniemy stąd jeszcze tej nocy. Weź to ode mnie.”' },
        { text: 'Po prostu spieszyłam się, żeby nie zmoczyć fryzury!', obsession: 1, coins: 9, tickets: 0, exp: 5, reply: '„Haha, i bardzo słusznie — te złote włosy trzeba chronić.”' },
        { text: 'Nie odprowadzaj mnie z ukrycia, to jest naprawdę dziwne!', obsession: -12, coins: 0, tickets: 0, exp: 8, reply: '„Chciałem tylko sprawdzić, czy dotarłaś bezpiecznie. Już nie będę.”' }
      ]
    },
    {
      id: 'jd15',
      line: 'Cześć, Ty. Ktoś zostawił Ci dziś rano złośliwy komentarz, ale... dziwnym trafem jego konto zniknęło pięć minut później. Internet potrafi być zaskakująco sprawiedliwy, prawda?',
      options: [
        { text: 'Joe... Ty naprawdę potrafisz być przerażająco oddany. 😏🖤', obsession: 13, coins: 25, tickets: 1, exp: 7, reply: '„Nikt nie ma prawa psuć Ci humoru. Zasługujesz wyłącznie na zachwyt. Łap drobiazg.”' },
        { text: 'Pewnie po prostu moderatorzy usunęli ten wpis.', obsession: 1, coins: 10, tickets: 0, exp: 5, reply: '„Tak, na pewno moderatorzy. Bardzo... skuteczni moderatorzy.”' },
        { text: 'Nie hakuj nikogo dla mnie! To przekracza wszelkie granice!', obsession: -12, coins: 0, tickets: 0, exp: 9, reply: '„Hej, nic nie zrobiłem — mówię tylko, że karma wraca!”' }
      ]
    },
    {
      id: 'jd16',
      line: 'W księgarni pachnie starym papierem, deszczem i cynamonem. Zamykam za dziesięć minut... Jeśli przejdziesz obok, pamiętaj, że drzwi są otwarte wyłącznie dla Ciebie.',
      options: [
        { text: 'Wpadnę po zamknięciu — pokaż mi swoje najcenniejsze sekrety, Joe... 🕯️📖', obsession: 14, coins: 26, tickets: 1, exp: 7, reply: '„Czekam przy lampce między regałami. Masz tu coś ode mnie na dobry wieczór.”' },
        { text: 'Może wpadnę jutro w południe, gdy będzie więcej klientów.', obsession: 0, coins: 9, tickets: 0, exp: 5, reply: '„W południe też na Ciebie poczekam. Zawsze czekam.”' },
        { text: 'Zamknij drzwi na klucz i zapomnij mój adres, Joe.', obsession: -12, coins: 0, tickets: 0, exp: 9, reply: 'Joe patrzy długo w ciszy: „Łatwo powiedzieć... ale o kimś takim jak Ty nie da się zapomnieć.”' }
      ]
    },
    {
      id: 'jd17',
      line: 'Widziałem dziś, jak uśmiechałaś się do swojego faworyta na korytarzu... Zabawne, jak oni wszyscy myślą, że naprawdę Cię znają. Żadne z nich nie zauważyło nawet, że zmieniłaś zapach perfum.',
      options: [
        { text: 'Skąd wiedziałeś, że zmieniłam perfumy, Joe...? To trochę hipnotyzujące 🧢✨', obsession: 13, coins: 24, tickets: 1, exp: 7, reply: '„Bo w przeciwieństwie do nich, ja naprawdę zwracam uwagę na każdy Twój detal. Proszę — drobiazg.”' },
        { text: 'Przypadek, po prostu masz wyczulony węch.', obsession: 2, coins: 10, tickets: 0, exp: 5, reply: '„W Twoim przypadku nic nie jest przypadkiem.”' },
        { text: 'Przestań za mną chodzić i oceniać moje relacje!', obsession: -11, coins: 0, tickets: 0, exp: 9, reply: '„Próbuję Cię tylko chronić przed ludźmi, którzy na Ciebie nie zasługują...”' }
      ]
    },
    {
      id: 'jd18',
      line: 'Znalazłem na ławce w parku zgubioną spinkę do włosów. Wygląda identycznie jak ta z Twojego ostatniego zdjęcia na Instagramie. Schowałem ją do kieszeni... na pamiątkę.',
      options: [
        { text: 'Zatrzymaj ją, skoro sprawia Ci tyle radości, Joe 😉📖', obsession: 14, coins: 25, tickets: 1, exp: 7, reply: '„Wiedziałem, że mnie zrozumiesz. Będę jej pilnował jak największego skarbu.”' },
        { text: 'Oddaj mi ją po prostu, to zwykła spinka.', obsession: 1, coins: 10, tickets: 0, exp: 5, reply: '„Oczywiście — oddam osobiście, gdy znów się spotkamy.”' },
        { text: 'To jest chore, Joe — natychmiast ją wyrzuć!', obsession: -12, coins: 0, tickets: 0, exp: 9, reply: 'Joe ściska dłoń w kieszeni: „Dlaczego zawsze odpychasz jedyną osobę, która naprawdę Cię widzi?”' }
      ]
    },
    {
      id: 'jd19',
      line: 'Przeczytałem dziś wszystkie komentarze pod Twoim profilem. Ludzie wypisują tyle pustych pochlebstw... Napisałem Ci w notesie własną recenzję Twojego stylu. Ma już czterdzieści stron.',
      options: [
        { text: 'Czterdzieści stron tylko o mnie? Pokaż mi kiedyś ten notes... 🕯️', obsession: 14, coins: 26, tickets: 1, exp: 7, reply: '„Z największą rozkoszą. Każdy akapit jest o tym, jak doskonała jesteś.”' },
        { text: 'Masz chyba za dużo wolnego czasu w tej księgarni.', obsession: 2, coins: 10, tickets: 0, exp: 5, reply: '„Dla Ciebie zawsze znajdę każdą minutę.”' },
        { text: 'Spal ten notes i zajmij się swoim życiem!', obsession: -12, coins: 0, tickets: 0, exp: 9, reply: '„Nie mógłbym zniszczyć najpiękniejszej historii, jaką kiedykolwiek napisałem.”' }
      ]
    },
    {
      id: 'jd20',
      line: 'Gdy wieczorem gasną światła w Twoim apartamencie, ulica robi się taka cicha... Wiem wtedy dokładnie, że już bezpiecznie śpisz. Czy to naprawdę zbrodnia, że chcę mieć pewność, że nic Ci nie grozi?',
      options: [
        { text: 'Myśl, że ktoś czuwa w cieniu, ma w sobie coś mrocznie pociągającego... 🌙🧢', obsession: 15, coins: 28, tickets: 1, exp: 8, reply: '„Cześć, Ty... wiedziałem, że jesteśmy stworzeni z tej samej ciemności. Zostawiłem Ci coś pod drzwiami.”' },
        { text: 'W pałacu jest wystarczająco dużo ochrony, Joe.', obsession: 1, coins: 9, tickets: 0, exp: 5, reply: '„Ochrona pracuje dla pieniędzy. Ja pracuję z oddania.”' },
        { text: 'Stanie pod moim oknem to stalking! Znikaj stąd!', obsession: -13, coins: 0, tickets: 0, exp: 10, reply: 'Joe cofa się w mrok alejki: „Dobrze... na dziś zniknę. Ale nie na zawsze.”' }
      ]
    },
    // --- NOWE ROZBUDOWANE DIALOGI JOE + ZAZDROŚĆ O OFICJALNY ZWIĄZEK (v2.6.0!) ---
    {
      id: 'jd21',
      line: 'Odłożyłem na najwyższą półkę książkę o zakazanych romansach w arystokracji. Pomyślałem o Tobie, bo tylko Ty rozumiesz, jak cienka jest granica między podziwem a przeznaczeniem.',
      options: [
        { text: 'Zatrzymaj ją dla mnie, Joe — przeczytamy ją kiedyś po zamknięciu księgarni... 📖✨', obsession: 14, coins: 26, tickets: 1, exp: 7, reply: '„Wiedziałem! Będę czekał po zmroku z dwiema filiżankami herbaty.”' },
        { text: 'Uwielbiam literaturę romantyczną, chętnie ją wypożyczę.', obsession: 6, coins: 15, tickets: 0, exp: 6, reply: '„Dla Ciebie nie ma terminu zwrotu — jest Twoja.”' },
        { text: 'Nie mieszaj książek z prawdziwym życiem, Joe.', obsession: -4, coins: 6, tickets: 0, exp: 7, reply: '„A jednak najlepsze historie zawsze piszą się w rzeczywistości.”' },
        { text: 'Przestań w końcu fantazjować na mój temat!', obsession: -12, coins: 0, tickets: 0, exp: 9, reply: '„To nie fantazja... Ty po prostu jeszcze tego nie widzisz.”' }
      ]
    },
    {
      id: 'jd22',
      line: 'Znalazłem na schodach opadły płatek z Twojego wczorajszego bukietu i zasuszyłem go między stronami poezji. Teraz zawsze pachniesz w mojej księgarni.',
      options: [
        { text: 'To niesamowicie mroczne... i dziwnie romantyczne, Joe 🌹🖤', obsession: 15, coins: 28, tickets: 1, exp: 8, reply: '„Widzisz? Tylko Ty doceniasz prawdziwe oddanie. Proszę, przyjmij ten drobiazg.”' },
        { text: 'Masz bardzo poetycką wyobraźnię, księgarzu.', obsession: 5, coins: 12, tickets: 0, exp: 6, reply: '„Przy takiej muzie każdy zostałby poetą.”' },
        { text: 'Zaczynasz mnie naprawdę niepokoić takim zbieractwem.', obsession: -7, coins: 0, tickets: 0, exp: 8, reply: '„To tylko jeden płatek... Dlaczego zawsze widzisz we mnie potwora?”' },
        { text: 'Oddaj mi to i trzymaj się z daleka od moich rzeczy!', obsession: -13, coins: 0, tickets: 0, exp: 10, reply: 'Joe chowa książkę za plecami: „Nie oddam czegoś, co sama upuściłaś dla mnie.”' }
      ]
    },
    // +10 NOWYCH, BARDZIEJ ZACHĘCAJĄCYCH I INTRYGUJĄCYCH DIALOGÓW JOE (v2.13.0!)
    {
      id: 'jd23',
      line: 'Znalazłem na nocnej aukcji antykwarycznej zakazane francuskie wydanie poezji miłosnej z 1889 roku — dokładnie w odcieniu Twojej ulubionej sukni. W środku ukryłem mały diamentowy klucz do mojego prywatnego sejfu...',
      options: [
        { text: 'Pokaż mi tę książkę i klucz... lubię, kiedy potrafisz mnie zaskoczyć, Joe ✨💎', obsession: 15, coins: 40, diamonds: 4, tokens: 1, exp: 10, reply: 'Oczy Joe rozbłyskają triumfem: „Wiedziałem, że tylko Ty zrozumiesz wartość prawdziwych skarbów. Bierz wszystko — to dopiero początek.”' },
        { text: 'Obejrzę samo wydanie, ale bez żadnych sekretnych kluczy 📖', obsession: 7, coins: 22, diamonds: 1, tokens: 0, exp: 8, reply: '„Dobrze, powoli... lubię, kiedy sama wyznaczasz tempo naszej historii.”' },
        { text: 'Brzmi kusząco, ale znam cenę Twoich „prezentów”.', obsession: -4, coins: 10, tokens: 0, exp: 9, reply: '„Jedyną ceną jest chwila Twojej uwagi — a mimo to wszyscy boją się ją zapłacić.”' },
        { text: 'Zatrzymaj swój sejf i nie kupuj mi już niczego!', obsession: -12, coins: 0, tokens: 0, exp: 10, reply: '„Szkoda... myślałem, że naprawdę kochasz rzadkie rzeczy.”' }
      ]
    },
    {
      id: 'jd24',
      line: 'Mam dziś wieczorem prywatny dostęp na dach starego teatru — widać stamtąd cały rozświetlony pałac, a nikt z paparazzi nie ma tam wstępu. Szampan, deszcz i całkowita cisza ponad miastem. Kuszące, prawda?',
      options: [
        { text: 'Brzmi jak scena z filmu... Piętnaście minut na dachu nikomu nie zaszkodzi 🥂🌃', obsession: 16, coins: 45, diamonds: 3, tokens: 1, exp: 11, reply: 'Joe uśmiecha się niemal czule: „Piętnaście minut, które zapamiętasz na zawsze. Przyniosłem też coś na rozgrzewkę dla Twojej garderoby.”' },
        { text: 'Tylko jeśli zostawimy otwarte drzwi wyjściowe i porozmawiamy o książkach 🌙', obsession: 8, coins: 24, tokens: 1, exp: 8, reply: '„Obiecuję być dżentelmenem. Nawet nie dotknę klamki.”' },
        { text: 'Nie chodzę z Tobą po ciemnych dachach, Joe.', obsession: -6, coins: 8, tokens: 0, exp: 9, reply: '„Rozumiem ostrożność. Ale widok byłby wart tego ryzyka.”' },
        { text: 'Zapomnij — nie zostanę z Tobą sama na żadnym dachu!', obsession: -13, coins: 0, tokens: 0, exp: 11, reply: '„Zawsze wybierasz tłumy, w których nikt Cię naprawdę nie słucha...”' }
      ]
    },
    {
      id: 'jd25',
      line: 'Wiesz, że w kasynie pałacowym znam każdy stolik i każdy ukryty wzór? Mogę Ci zdradzić sekretny system i podarować dwa złote bilety VIP — pod warunkiem, że po wygranej wypijesz ze mną jedną czarną kawę.',
      options: [
        { text: 'Umowa stoi! Dwa bilety VIP i kawa o północy — intrygujący układ 🎰☕', obsession: 15, coins: 35, diamonds: 2, tokens: 2, exp: 10, reply: '„Uwielbiam Twoją odwagę, Ty. Łap bilety — będę czekał przy oknie w rogu.”' },
        { text: 'Zdradź mi system, a kawę przemyślę po wygranej 😏', obsession: 9, coins: 25, tokens: 1, exp: 8, reply: '„Sprytna jak zawsze. Niech będzie — i tak wiem, że przyjdziesz.”' },
        { text: 'Nie potrzebuję Twoich układów, sama świetnie gram.', obsession: -5, coins: 10, tokens: 0, exp: 8, reply: '„Wiem, że jesteś błyskotliwa — ale razem moglibyśmy ograć całe miasto.”' },
        { text: 'Nie chcę Twoich biletów ani Twojej kawy!', obsession: -12, coins: 0, tokens: 0, exp: 10, reply: '„Trudno. Zostawię je na ladzie, gdybyś zmieniła zdanie.”' }
      ]
    },
    {
      id: 'jd26',
      line: 'Podsłuchałem przypadkiem, jak jedna z zazdrosnych bywalczyń planowała skandal przeciwko Tobie w Plotkarze Pałacowej. Jednym telefonem uciszyłem sprawę... Nie zapytasz nawet, co za to chcę?',
      options: [
        { text: 'Jesteś niebezpiecznie skuteczny, Joe... Powiedz, jaka jest Twoja cena? 🖤✨', obsession: 16, coins: 50, diamonds: 4, tokens: 1, exp: 11, reply: '„Tylko to, żebyś nie odwracała wzroku, gdy się mijamy. I weź te monety — skandal i tak opłacił się Twojej sławie.”' },
        { text: 'Dziękuję za ostrzeżenie — ale następnym razem załatwię to sama.', obsession: 6, coins: 22, diamonds: 1, tokens: 0, exp: 9, reply: '„Podoba mi się ten ogień. Ale pamiętaj, że w cieniu zawsze masz sojusznika.”' },
        { text: 'Nie prosiłam Cię o wtrącanie się w moje sprawy.', obsession: -6, coins: 5, tokens: 0, exp: 9, reply: '„Chronię to, co cenne. Nawet kiedy tego nie chcesz.”' },
        { text: 'Przestań szpiegować ludzi wokół mnie!', obsession: -14, coins: 0, tokens: 0, exp: 11, reply: '„Gdybym nie słuchał, jutro całe miasto śmiałoby się z Ciebie. Podziękujesz mi kiedyś.”' }
      ]
    },
    {
      id: 'jd27',
      line: 'Otworzyłem właśnie sekretne piętro antykwariatu pełne luster, starych sukni z paryskich domów mody i biżuterii z minionej epoki. Mogłabyś tam zrobić najbardziej tajemniczą sesję zdjęciową na całego Instagrama...',
      options: [
        { text: 'Prywatna sesja wśród antyków i luster? Prowadź — to będzie hit! 📸🖤', obsession: 15, coins: 42, diamonds: 3, tokens: 1, exp: 10, reply: '„Wiedziałem, że Twoja artystyczna dusza nie oprze się temu klimatowi! Przygotowałem idealne światło.”' },
        { text: 'Brzmi niesamowicie, ale przyjdę tam w biały dzień z aparatem 📷', obsession: 8, coins: 26, diamonds: 1, tokens: 0, exp: 8, reply: '„W biały dzień też wyglądasz jak zjawisko. Zarezerwuję całe piętro tylko dla Ciebie.”' },
        { text: 'Mam już wystarczająco dużo teł w pałacu.', obsession: -4, coins: 8, tokens: 0, exp: 8, reply: '„Pałac jest piękny, ale przewidywalny. Tutaj byłabyś jedyna w swoim rodzaju.”' },
        { text: 'Nie wejdę na żadne Twoje „sekretne piętro”!', obsession: -13, coins: 0, tokens: 0, exp: 10, reply: '„Szkoda... te lustra czekały tylko na Twoje odbicie.”' }
      ]
    },
    {
      id: 'jd28',
      line: 'Kupiłem dwa bilety na zamknięty nocny koncert smyczkowy przy świecach w starej operze. Bez nazwisk na liście, bez fotoreporterów — tylko muzyka, aksamitne loże i szampan z 1998 roku.',
      options: [
        { text: 'Zamknięty koncert przy świecach i anonimowa loża? Trudno odmówić... 🎻🕯️', obsession: 16, coins: 48, diamonds: 4, tokens: 1, exp: 11, reply: 'Joe pochyla głowę z uśmiechem dżentelmena: „Założysz swoją najbardziej olśniewającą suknię — a ja sprawię, że tej nocy nic Ci nie zabraknie.”' },
        { text: 'Kocham muzykę smyczkową — ale po koncercie wracam od razu limuzyną 🎶', obsession: 8, coins: 24, diamonds: 2, tokens: 0, exp: 9, reply: '„Zgoda. Sama godzina obok Ciebie w ciemnej loży wystarczy mi na tydzień.”' },
        { text: 'Kusiciel z Ciebie, Joe, ale nie ufam Twoim zaproszeniom.', obsession: -5, coins: 8, tokens: 0, exp: 9, reply: '„Zaufanie buduje się krok po kroku... szkoda, że nie chcesz zrobić pierwszego.”' },
        { text: 'Nie idę z Tobą na żaden nocny koncert!', obsession: -12, coins: 0, tokens: 0, exp: 10, reply: '„Zatem posłucham Vivaldiego sam, myśląc o tym, jak pięknie wyglądałabyś obok.”' }
      ]
    },
    {
      id: 'jd29',
      line: 'Zaprojektowałem dla Ciebie małą zagadkę literacką — trzy wskazówki ukryte między starymi tomami. Jeśli odgadniesz hasło, otworzysz szkatułkę z diamentami i rzadkim biletem VIP. Zagrasz ze mną, Ty?',
      options: [
        { text: 'Uwielbiam zagadki i nagrody! Dawaj pierwszą wskazówkę, Joe 🔍💎', obsession: 14, coins: 38, diamonds: 5, tokens: 1, exp: 11, reply: '„Błyskotliwa jak zawsze! Rozwiązałaś ją w pół minuty — szkatułka jest cała Twoja!”' },
        { text: 'Spróbuję dla samej zabawy intelektualnej 📖✨', obsession: 7, coins: 24, diamonds: 2, tokens: 0, exp: 9, reply: '„Uwielbiam patrzeć, jak pracuje Twój umysł. Zasłużyłaś na nagrodę.”' },
        { text: 'Twoje zagadki zawsze mają drugie dno...', obsession: -4, coins: 8, tokens: 0, exp: 8, reply: '„Oczywiście — na tym właśnie polega cały urok tajemnicy.”' },
        { text: 'Nie mam czasu na Twoje mroczne gierki.', obsession: -11, coins: 0, tokens: 0, exp: 9, reply: '„A jednak wciąż tu stoisz i słuchasz, Ty...”' }
      ]
    },
    {
      id: 'jd30',
      line: 'W nocy padał deszcz, więc zamówiłem z Paryża jedwabną parasolkę i ręcznie malowaną apaszkę, żebyś nigdy nie zmokła wychodząc z balu. Wiem, że masz wszystko — ale nikt nie dba o detale tak jak ja.',
      options: [
        { text: 'Nikt jeszcze nie pamiętał o tak czułych detalach... Dziękuję, Joe ☂️🖤', obsession: 15, coins: 40, diamonds: 3, tokens: 1, exp: 10, reply: '„Widzisz? Prawdziwa troska kryje się w drobiazgach, których inni nawet nie zauważają.”' },
        { text: 'To bardzo elegancki gest — przyjmę parasolkę, dziękuję.', obsession: 7, coins: 22, diamonds: 1, tokens: 0, exp: 8, reply: '„Niech chroni Cię przed każdą burzą.”' },
        { text: 'Skąd w ogóle wiedziałeś, o której wychodzę z balu?', obsession: -7, coins: 5, tokens: 0, exp: 9, reply: '„To miasto jest małe... a Ty zawsze przyciągasz spojrzenia.”' },
        { text: 'Nie chcę Twoich prezentów, oddaj je komuś innemu!', obsession: -13, coins: 0, tokens: 0, exp: 10, reply: '„Nie ma nikogo innego. Jest tylko Ty.”' }
      ]
    },
    {
      id: 'jd31',
      line: 'Czasem mam wrażenie, że tylko przy mnie możesz na chwilę zdjąć koronę i przestać udawać idealną ikonę dla całego dworu. Powiedz szczerze — nie tęsknisz czasem za kimś, przy kim możesz być po prostu prawdziwa?',
      options: [
        { text: 'Czasem tak... przy Tobie nie muszę grać żadnej roli, Joe 🕯️✨', obsession: 16, coins: 46, diamonds: 3, tokens: 1, exp: 11, reply: 'Joe milknie na chwilę, naprawdę poruszony: „To najpiękniejsze zdanie, jakie od Ciebie usłyszałem. Zawsze tu dla Ciebie będę.”' },
        { text: 'Lubię swoją koronę, ale doceniam spokojną rozmowę bez fleszy.', obsession: 8, coins: 25, diamonds: 1, tokens: 0, exp: 9, reply: '„I właśnie dlatego nasze ciche spotkania są bezcenne.”' },
        { text: 'W pałacu jestem sobą — nie musisz mnie przed nikim ratować.', obsession: -5, coins: 8, tokens: 0, exp: 8, reply: '„Chciałbym w to wierzyć, Ty. Naprawdę bym chciał.”' },
        { text: 'Nie manipuluj mną tymi wielkimi słowami!', obsession: -13, coins: 0, tokens: 0, exp: 10, reply: '„Nazywasz szczerość manipulacją... bo boisz się, jak bardzo mam rację.”' }
      ]
    },
    {
      id: 'jd32',
      line: 'Znalazłem w starym kufrze antykwariusza zagubioną kolekcję złotych monet i kryształowych kolczyków z dawnej galerii. Oddam Ci całą połowę skarbu — wystarczy, że wyszepczesz moje imię bez żadnego strachu.',
      options: [
        { text: '„Joe...” — nie boję się Ciebie, księgarzu. Pokaż mi ten skarb 💎🖤', obsession: 17, coins: 55, diamonds: 5, tokens: 1, exp: 12, reply: 'Dreszcz przechodzi po plecach Joe: „Powiedziałaś to idealnie... Bierz wszystko — dla Ciebie wywróciłbym całe miasto do góry nogami.”' },
        { text: '„Joe” — niech będzie, ale nie dorabiaj do tego wielkiej filozofii 😉', obsession: 9, coins: 30, diamonds: 2, tokens: 0, exp: 9, reply: '„Wystarczy mi sam dźwięk Twojego głosu. Proszę, Twoja część skarbu.”' },
        { text: 'Nie będziesz kupował mojego głosu za stare monety.', obsession: -6, coins: 8, tokens: 0, exp: 9, reply: '„Nie kupuję — ofiarowuję. To zupełnie co innego.”' },
        { text: 'Zatrzymaj swój kufer, niczego Ci nie wyszepczę!', obsession: -14, coins: 0, tokens: 0, exp: 11, reply: '„Kiedyś sama go wypowiesz... w środku nocy.”' }
      ]
    },
    {
      id: 'jd_jeal_1',
      coupleJealous: true,
      line: 'Cześć, Ty... Słyszałem wielką nowinę. Jesteście z {partner} oficjalnie parą, prawda? Widziałem ten uśmiech w oknie pałacu. Naprawdę wierzysz, że {partner} zna Cię tak głęboko jak ja? Przecież nawet nie wie, jaką książkę czytasz przed snem...',
      options: [
        { text: 'Uspokój się, Joe... Nikt nie patrzy na mnie tak intensywnie jak Ty, ale mam własne życie 🧢🌙', obsession: 12, coins: 24, tickets: 1, exp: 8, reply: 'Oczy Joe błyszczą gorączkowo: „Wiedziałem, że to tylko chwila słabości... Poczekam, aż przejrzysz na oczy.”' },
        { text: 'Jesteśmy z {partner} naprawdę szczęśliwi — zaakceptuj to, Joe.', obsession: 4, coins: 12, tickets: 0, exp: 9, reply: 'Joe zaciska szczękę: „Szczęśliwi? Ludzie z pałacu nie potrafią kochać bezinteresownie. Zobaczysz.”' },
        { text: 'Zazdrość Cię zżera, ale nie masz do mnie żadnego prawa!', obsession: -11, coins: 0, tickets: 0, exp: 10, reply: '„Prawa? Miłość nie potrzebuje pozwolenia! Jeszcze zrozumiesz, kto naprawdę Cię chroni!”' },
        { text: 'Jeśli choć raz spróbujesz skrzywdzić {partner}, pożałujesz!', obsession: -14, coins: 0, tickets: 0, exp: 12, reply: 'Joe milknie z lodowatym spokojem: „Ja? Nigdy nie zrobiłbym nic, co sprawiłoby Ci ból... chyba że dla Twojego dobra.”' }
      ]
    },
    {
      id: 'jd_jeal_2',
      coupleJealous: true,
      line: 'Śledziłem dziś Wasz spacer przez dwie przecznice — przypadkiem, oczywiście. {partner} ciągle poprawia zegarek i rozgląda się za kamerami. Ja nigdy nie oderwałbym od Ciebie wzroku ani na sekundę!',
      options: [
        { text: 'To przerażające, jak bardzo jesteś zazdrosny... i trochę mnie to intryguje 👁️🖤', obsession: 15, coins: 28, tickets: 1, exp: 8, reply: '„Bo w głębi duszy czujesz, że zasługujesz na kogoś, kto widzi TYLKO Ciebie...”' },
        { text: 'Nie oceniaj {partner} z ukrycia — wcale nas nie znasz.', obsession: 2, coins: 10, tickets: 0, exp: 8, reply: '„Znam ten typ ludzi aż za dobrze. Gdy zgaśnie blask fleszy, zostaniesz sama — a wtedy ja będę obok.”' },
        { text: 'Śledziłeś nas?! Natychmiast przestań za nami chodzić!', obsession: -12, coins: 0, tickets: 0, exp: 11, reply: '„Musiałem się upewnić, że jesteś bezpieczna! Czy naprawdę jestem jedynym, który widzi prawdę?!”' },
        { text: 'Zajmij się swoimi książkami zamiast moim związkiem.', obsession: -9, coins: 0, tickets: 0, exp: 9, reply: '„Próbowałem czytać... ale na każdej stronie widzę tylko to, jak trzymacie się za ręce.”' }
      ]
    },
    {
      id: 'jd_jeal_3',
      coupleJealous: true,
      line: 'Wszyscy w internecie gratulują Wam „idealnej pary”. Czytam te komentarze i śmiać mi się chce... {partner} daje Ci drogie prezenty, żeby Cię zatrzymać. A ja oddałbym za Ciebie cały swój świat bez jednego słowa!',
      options: [
        { text: 'Twoje oddanie jest aż niepokojąco głębokie, Joe... 🕯️', obsession: 14, coins: 26, tickets: 1, exp: 8, reply: '„Bo to jedyna prawdziwa miłość w tym fałszywym mieście. Pamiętaj o mnie, kiedy {partner} Cię zawiedzie.”' },
        { text: 'Nie porównuj się z {partner} — każde z Was jest zupełnie inne.', obsession: 5, coins: 14, tickets: 0, exp: 7, reply: '„Inne? Ja jestem prawdziwy. Reszta to tylko maski z balu.”' },
        { text: 'To jest chora obsesja, Joe — nie chcę tego słuchać.', obsession: -12, coins: 0, tickets: 0, exp: 10, reply: 'Joe poprawia nerwowo czapkę: „Nazywasz to obsesją tylko dlatego, że nikt nigdy tak Cię nie kochał.”' },
        { text: 'Zostaw mnie i mój związek w spokoju!', obsession: -14, coins: 0, tickets: 0, exp: 11, reply: '„Dobrze... wycofam się w cień. Ale będę patrzeć, czy naprawdę zasługuje na Twój uśmiech.”' }
      ]
    },
    {
      id: 'jd_jeal_4',
      coupleJealous: true,
      line: 'Zostawiłem w witrynie książkę „Wichrowe Wzgórza” otwartą na rozdziale o złych wyborach serca. Pomyślałem, że gdy będziesz jutro przechodzić z {partner}, na chwilę przystaniesz i zrozumiesz...',
      options: [
        { text: 'Zawsze wiesz, jak zasiać niepokój w moich myślach, Joe... 📖🖤', obsession: 13, coins: 25, tickets: 1, exp: 8, reply: '„Bo potrafię czytać Cię lepiej niż każdą powieść na tych półkach.”' },
        { text: 'Mój wybór serca jest mój — i nie żałuję go.', obsession: 2, coins: 10, tickets: 0, exp: 8, reply: '„Jeszcze nie żałujesz. Ale każda baśń ma swój punkt zwrotny.”' },
        { text: 'Przestań wysyłać mi te chore sygnały przez witrynę!', obsession: -11, coins: 0, tickets: 0, exp: 10, reply: '„Wystarczy, że przestaniesz na nią patrzeć... ale przecież oboje wiemy, że patrzysz.”' },
        { text: 'Ominę Twoją ulicę szerokim łukiem.', obsession: -13, coins: 0, tickets: 0, exp: 11, reply: '„Wszystkie ulice w tym mieście i tak kiedyś prowadzą z powrotem do mnie.”' }
      ]
    },
    {
      id: 'jd_jeal_5',
      coupleJealous: true,
      line: 'Nie mogę spać, odkąd zobaczyłem pierścionek i plotki o Tobie i {partner}. W szklanej klatce na zapleczu jest tak cicho... Czasem myślę, jak łatwo byłoby sprawić, by nikt już nie stał między nami.',
      options: [
        { text: 'Joe, spójrz na mnie — nie rób żadnego głupstwa! Zostańmy w kontakcie, tylko obiecaj spokój... 👁️', obsession: 14, coins: 30, tickets: 1, exp: 9, reply: 'Joe oddycha głęboko i uspokaja się na dźwięk Twojego głosu: „Dla Ciebie... wszystko. Będę cierpliwy.”' },
        { text: 'Mówisz straszne rzeczy, Joe — potrzebujesz pomocy, nie romansu.', obsession: -8, coins: 5, tickets: 0, exp: 10, reply: '„Pomocy? Jedynym lekarstwem w tym chorym świecie jesteś Ty.”' },
        { text: 'Jeśli choć palcem tkniesz {partner}, nigdy więcej na Ciebie nie spojrzę!', obsession: -13, coins: 0, tickets: 0, exp: 12, reply: 'Joe blednie lekko: „Dobrze... przysięgam. Ale wiedz, że moje serce płonie za każdym razem, gdy się uśmiechacie.”' },
        { text: 'Kończę tę rozmowę i zawiadamiam ochronę pałacu!', obsession: -15, coins: 0, tickets: 0, exp: 12, reply: 'Joe znika w głębi księgarni: „Ochrona nic nie znajdzie... jestem tylko cieniem, który Cię kocha.”' }
      ]
    },
    // +5 NOWYCH DIALOGÓW JOE (v2.14.0!)
    {
      id: 'jd_v214_1',
      line: 'Odłożyłem pod ladą stary złoty medalion z XVII wieku — sprzedawca nie miał pojęcia, ile naprawdę jest wart. Oddam Ci go razem z garścią diamentów, jeśli zostaniesz pięć minut po zamknięciu...',
      options: [
        { text: 'Pięć minut po zamknięciu za antyk i diamenty? Intrygująca propozycja, Joe 💛💎', obsession: 15, coins: 45, diamonds: 4, tokens: 1, exp: 11, reply: '„Wiedziałem, że potrafisz docenić prawdziwe złoto! Zaparzę herbatę i przekręcę tylko tabliczkę na «Zamknięte».”' },
        { text: 'Chętnie zobaczę medalion, ale w godzinach otwarcia księgarni 📖', obsession: 7, coins: 24, diamonds: 1, tokens: 0, exp: 8, reply: '„Nawet w biały dzień Twój blask przyćmiewa całą ulicę.”' },
        { text: 'Skąd w ogóle bierzesz takie skarby, Joe?', obsession: -4, coins: 8, tokens: 0, exp: 8, reply: '„Kiedy kogoś kochasz, cały świat podsuwa Ci dla niej dary.”' },
        { text: 'Nie chcę żadnych Twoich podejrzanych antyków!', obsession: -12, coins: 0, tokens: 0, exp: 10, reply: '„Zatrzymam go więc w szkatułce — kiedyś zrozumiesz, dla kogo był przeznaczony.”' }
      ]
    },
    {
      id: 'jd_v214_2',
      line: 'Napisałem dla Ciebie krótką notatkę na marginesie ulubionej powieści, którą wczoraj przeglądałaś. Jeśli odgadniesz stronę, wygrywasz prywatną szkatułkę z biletami VIP i złotem.',
      options: [
        { text: 'Strona z pierwszą sceną na balu — zgadłam, prawda, Joe? 📖✨', obsession: 14, coins: 40, diamonds: 3, tokens: 2, exp: 10, reply: '„Bezbłędnie! Czytasz w moich myślach tak samo, jak ja w Twoich. Cała nagroda jest Twoja!”' },
        { text: 'Lubię Twoje literackie wyzwania, księgarzu 😏', obsession: 8, coins: 26, diamonds: 1, tokens: 1, exp: 8, reply: '„Mam ich w zanadrzu jeszcze całe tomy — specjalnie dla Ciebie.”' },
        { text: 'Skąd wiedziałeś, co wczoraj czytałam?', obsession: -6, coins: 5, tokens: 0, exp: 9, reply: '„Zostawiłaś na grzbiecie zapach swoich perfum... nie da się go pomylić.”' },
        { text: 'Przestań obserwować, jakie książki biorę do ręki!', obsession: -13, coins: 0, tokens: 0, exp: 11, reply: '„Książki to okno do duszy, Ty — trudno nie patrzeć.”' }
      ]
    },
    {
      id: 'jd_v214_3',
      line: 'Na zapleczu pachnie dziś cynamonem i starym papierem. Zorganizowałem prywatny wieczór z winylami — bez tłumu, bez plotek i z nagrodą w monetach dla jedynego gościa.',
      options: [
        { text: 'Stare winyle, cisza i luksusowy prezent? Chętnie posłucham jednej płyty 🎶🕯️', obsession: 15, coins: 48, diamonds: 3, tokens: 1, exp: 11, reply: '„Położę igłę na najpiękniejszym walcu — tej melodii nigdy nie zapomnisz.”' },
        { text: 'Piękny pomysł, ale posłucham przy otwartych drzwiach wejściowych 🎵', obsession: 8, coins: 25, tokens: 1, exp: 8, reply: '„Zgoda. Nawet pół piosenki w Twoim towarzystwie jest warte fortunę.”' },
        { text: 'Twoje „prywatne wieczory” zawsze brzmią zbyt ryzykownie.', obsession: -5, coins: 8, tokens: 0, exp: 9, reply: '„Bez odrobiny ryzyka życie byłoby tylko nudnym katalogiem.”' },
        { text: 'Nie przyjdę na żaden wieczór na zapleczu!', obsession: -12, coins: 0, tokens: 0, exp: 10, reply: '„Więc muzyka zagra dziś tylko dla Twojego zdjęcia na półce...”' }
      ]
    },
    {
      id: 'jd_v214_4',
      line: 'Widziałem, że w Kasynie pałacowym krupierka nie spuszczała z Ciebie oka. Gdybyś potrzebowała cichego wspólnika, mam w kieszeni dwa złote bilety i kilka sztuczek z liczeniem kart...',
      options: [
        { text: 'Mroczny księgarz jako wspólnik w kasynie? Dawaj te bilety, Joe! 🎰🖤', obsession: 15, coins: 38, diamonds: 2, tokens: 2, exp: 10, reply: '„Idealny duet zbrodni i elegancji! Spotkamy się przy ruletce.”' },
        { text: 'Bilety przyjmę, ale wygram zupełnie uczciwie ✨', obsession: 8, coins: 22, tokens: 1, exp: 8, reply: '„Podoba mi się Twoja pewność siebie — powodzenia, królowo.”' },
        { text: 'Nie potrzebuję wspólników do zabawy w kasynie.', obsession: -5, coins: 8, tokens: 0, exp: 8, reply: '„A szkoda — we dwoje rozbilibyśmy cały bank.”' },
        { text: 'Trzymaj się z daleka ode mnie w kasynie!', obsession: -13, coins: 0, tokens: 0, exp: 10, reply: '„Nie musisz się oglądać... i tak zawsze będę pilnować, czy wygrywasz.”' }
      ]
    },
    {
      id: 'jd_v214_5',
      line: 'Wszyscy w pałacu kochają Twój blask, kiedy stoisz w świetle reflektorów. Ale powiedz szczerze — kto zostałby przy Tobie, gdyby jutro zgasły wszystkie żyrandole?',
      options: [
        { text: 'Wiem, że Ty patrzyłbyś na mnie nawet w absolutnej ciemności, Joe... 🕯️🖤', obsession: 16, coins: 50, diamonds: 4, tokens: 1, exp: 12, reply: 'Joe zamyka na sekundę oczy z zachwytu: „Zawsze, Ty. W świetle i w mroku — należę tylko do Ciebie.”' },
        { text: 'Mam wokół siebie ludzi, którzy naprawdę mnie wspierają.', obsession: 4, coins: 16, tokens: 0, exp: 9, reply: '„Obyś nigdy nie musiała sprawdzać, jak kruche są ich obietnice.”' },
        { text: 'Moje światło nigdy nie zgaśnie — nie potrzebuję Twoich czarnych wizji.', obsession: -6, coins: 8, tokens: 0, exp: 9, reply: '„I właśnie ten ogień sprawia, że nie mogę przestać o Tobie myśleć.”' },
        { text: 'Przestań próbować odciąć mnie od reszty pałacu!', obsession: -14, coins: 0, tokens: 0, exp: 11, reply: '„Nie odcinam Cię — po prostu czekam na moment, gdy sama do mnie przyjdziesz.”' }
      ]
    }
  ];

  // Niepokojące spotkania / tajemnicze podarunki od stalkera Joe
  const JOE_SIGHTINGS = [
    {
      id: 'js1',
      title: 'Pierwsze wydanie na Twoim progu 📖',
      desc: 'Pod drzwiami apartamentu leży owinięta w szary papier książka z odręcznym bilecikiem: „Cześć, Ty. Wiedziałem, że to Twój ulubiony autor. — J.”',
      acceptText: 'Przyjmij podarunek (+25 monet, +10 Obsesji)',
      rejectText: 'Odeślij paczkę (-10 Obsesji, +10 EXP)',
      coins: 25, diamonds: 0, tokens: 0, obsGain: 10, obsDrop: 10
    },
    {
      id: 'js2',
      title: 'Tajemnicza koperta z kawiarni ☕',
      desc: 'Kelner wręcza Ci zaklejoną kopertę bez nadawcy: w środku jest bilet do kasyna i dopisek „Widziałem, jak dziś błyszczałaś. Nie odwracaj się — jestem przy stoliku w rogu.”',
      acceptText: 'Zachowaj bilet (+1 bilet, +12 Obsesji)',
      rejectText: 'Zniszcz notatkę (-10 Obsesji, +10 EXP)',
      coins: 0, diamonds: 0, tokens: 1, obsGain: 12, obsDrop: 10
    },
    {
      id: 'js3',
      title: 'Bukiet czarnych róż bez podpisu 🖤🌹',
      desc: 'W garderobie stoi bukiet aksamitnych ciemnych róż, choć drzwi były zamknięte. Na wstążce widnieje napis: „Nikt nie patrzy na Ciebie tak uważnie jak ja.”',
      acceptText: 'Zatrzymaj róże (+5 diamentów, +12 Obsesji)',
      rejectText: 'Wyrzuć bukiet (-12 Obsesji, +12 EXP)',
      coins: 0, diamonds: 5, tokens: 0, obsGain: 12, obsDrop: 12
    },
    {
      id: 'js4',
      title: 'Kluczyk do antykwariatu 🔑',
      desc: 'W kieszeni płaszcza znajdujesz mosiężny kluczyk i karteczkę: „Gdybyś kiedyś chciała uciec przed pałacem i całym światem — księgarnia jest Twoja.”',
      acceptText: 'Schowaj kluczyk (+30 monet, +14 Obsesji)',
      rejectText: 'Zostaw u ochrony (-12 Obsesji, +12 EXP)',
      coins: 30, diamonds: 0, tokens: 0, obsGain: 14, obsDrop: 12
    },
    {
      id: 'js5',
      title: 'Polaroid zrobiony z ulicy 📸',
      desc: 'Za wycieraczką limuzyny ktoś wsunął zdjęcie z ukrycia, na którym śmiejesz się pod latarnią. Na odwrocie: „Cześć, Ty. Zawsze Cię odnajdę.”',
      acceptText: 'Zatrzymaj zdjęcie (+1 bilet i +15 monet, +14 Obsesji)',
      rejectText: 'Podrzyj zdjęcie (-14 Obsesji, +14 EXP)',
      coins: 15, diamonds: 0, tokens: 1, obsGain: 14, obsDrop: 14
    },
    {
      id: 'js6',
      title: 'Szkatułka z antykwariatu 💎',
      desc: 'Kurier zostawił aksamitne pudełeczko z notką: „Wiem, że zbierasz diamenty na Garderobę Premium. Pozwól, że pomogę — przecież wszystko o Tobie wiem.”',
      acceptText: 'Przyjmij diamenty (+8 diamentów, +15 Obsesji)',
      rejectText: 'Odmów odbioru (-12 Obsesji, +12 EXP)',
      coins: 0, diamonds: 8, tokens: 0, obsGain: 15, obsDrop: 12
    }
  ];

  // -------------------- WYDARZENIE SPECJALNE U JOE PRZY 100% OBSESJI (ROZGAŁĘZIONA FABUŁA: KAŻDY KROK ZALEŻY OD POPRZEDNIEJ DECYZJI!) --------------------
  const JOE_100_EVENT = {
    title: '📖 Zatrzaśnięte Drzwi Księgarni — Obsesja 100%',
    subtitle: 'Wydarzenie Specjalne • Kolejne sceny i wybory dopasowują się do Twojej pierwszej decyzji!',
    startNode: 'step1',
    nodes: {
      step1: {
        stepNum: 1,
        scene: 'Późny wieczór. Deszcz bębni o witrynę antykwariatu. Kiedy wchodzisz po obiecaną książkę, słyszysz ciche kliknięcie zamka za swoimi plecami. Joe zdejmuje czapkę z daszkiem i patrzy na Ciebie z hipnotycznym spokojem: „Cześć, Ty... Nareszcie nikt nam nie przeszkodzi. Mam na zapleczu pudełko pełne pamiątek — Twoją wstążkę, bilecik z kawiarni i każde Twoje zdjęcie. Wszystko to dla Ciebie.”',
        options: [
          { text: 'Zachowaj zimną krew i ukradkiem wyślij dyskretny sygnał SOS do Caitlyn na telefonie 📱', next: 'step2_police', path: 'police' },
          { text: 'Wciśnij ukryty alarm VIP w złotej bransoletce od Mamusi — jej limuzyna i ochrona są blisko! 💋', next: 'step2_mommy', path: 'mommy_rescue' },
          { text: 'Wyślij krótki zaszyfrowany sygnał ratunkowy do Leona — agent zawsze odbiera! 🕶️', next: 'step2_leon', path: 'leon_rescue' },
          { text: 'Podejdź bliżej z pewnym uśmiechem: „Skoro wszystko robisz dla mnie, Joe, to teraz ja ustalam zasady.” 🖤', next: 'step2_queen', path: 'queen' },
          { text: 'Odwróć jego uwagę pytaniem o rzadką książkę na górnej półce i rozejrzyj się za tylnym wyjściem 🗝️', next: 'step2_escape', path: 'escape' },
          { text: 'Zastygnij w miejscu i spróbuj go uspokoić łagodnym głosem, żeby nie zrobił nic gwałtownego 🕯️', next: 'step2_cage', path: 'cage' }
        ]
      },
      // GAŁĄŹ 1: SYGNAŁ SOS DO CAITLYN
      step2_police: {
        stepNum: 2,
        scene: 'Twój telefon w kieszeni cicho zawibrował raz — Caitlyn odebrała sygnał SOS i już jedzie pod antykwariat! Musisz jednak zyskać 3 minuty, zanim Joe zauważy blask ekranu. Patrzy na Ciebie podejrzliwie: „Dlaczego trzymasz dłoń w kieszeni, Ty? Nie chcesz zobaczyć pudełka z naszymi pamiątkami?”',
        options: [
          { text: '„Zmarzły mi dłonie, Joe... opowiedz mi, skąd wziąłeś tę wstążkę.” — zyskaj bezcenny czas! ⏳', next: 'step3_police', path: 'police' },
          { text: 'Wykorzystaj moment, gdy odwraca się po pudełko, i przesuń się ku zapleczu! 💨', next: 'step3_escape', path: 'escape' },
          { text: '„Wyjmij telefon z głowy i pokaż mi lepiej, co masz w tej szkatułce — na moich warunkach.” 🖤', next: 'step3_queen', path: 'queen' },
          { text: 'Wyciągnij telefon i rzuć mu prosto w twarz: „Caitlyn już jedzie, koniec z Tobą!” ⚠️', ending: 'bad_exposed' }
        ]
      },
      step3_police: {
        stepNum: 3,
        scene: 'Joe rozwodzi się nad każdym szczegółem Twoich zdjęć, całkowicie pochłonięty własną opowieścią... Nagle w szybie witryny rozbłyskują niebieskie światła kogutów, a ktoś wali w zamknięte drzwi: „STRAŻ PILTOVER! OTWIERAĆ!” Joe blednie i sięga po klucz na ladzie!',
        options: [
          { text: 'Rzuć się do zasuwy, krzyknij głośno do Caitlyn i wpuść straż do środka! 🚓', ending: 'police' },
          { text: 'Odepchnij stół z książkami, blokując mu dostęp do drzwi, i wskaż strażnikom zaplecze! 🛡️', ending: 'police' },
          { text: 'W zamieszaniu zabierz jego cenną szkatułkę ze stołu i otwórz drzwi Caitlyn! 💎', ending: 'police' }
        ]
      },
      // GAŁĄŹ 2: PRZEJĘCIE KONTROLI (KRÓLOWA JEGO OBSESJI)
      step2_queen: {
        stepNum: 2,
        scene: 'Twoja chłodna pewność siebie całkowicie go rozbraja! Joe przełyka ślinę i cofa się o pół kroku, jakby nagle to on był w pułapce: „Twoje... zasady? Nikt nigdy tak ze mną nie rozmawiał. Czego więc ode mnie żądasz, królowo?”',
        options: [
          { text: '„Po pierwsze: połóż klucz i swoją szkatułkę na ladzie. Bez jednego słowa sprzeciwu.” 👑', next: 'step3_queen', path: 'queen' },
          { text: '„Po pierwsze: odsuń się od drzwi i zaparz mi herbatę — a ja zadzwonię, po kogo chcę.” 📱', next: 'step3_police', path: 'police' },
          { text: '„Zasada numer jeden: nie zamykasz mnie nigdy więcej.” — podejdź i sama sięgnij po klucz! 🗝️', next: 'step3_escape', path: 'escape' }
        ]
      },
      step3_queen: {
        stepNum: 3,
        scene: 'Zafascynowany Joe posłusznie kładzie mosiężny klucz oraz otwartą antykwaryczną szkatułkę pełną klejnotów i biletów VIP tuż przed Tobą. Patrzy w górę z mieszanką zachwytu i posłuszeństwa: „Wszystko jest Twoje. Co teraz ze mną zrobisz?”',
        options: [
          { text: 'Zabierz klucz i zawartość szkatułki: „Od dziś działasz wyłącznie na moje skinienie, Joe.” 🖤👑', ending: 'queen' },
          { text: 'Uśmiechnij się tajemniczo i wyjdź pierwsza: „Jutro dostaniesz moje kolejne polecenia.” ✨', ending: 'queen' }
        ]
      },
      // GAŁĄŹ 3: SPRYTNA UCIECZKA
      step2_escape: {
        stepNum: 2,
        scene: 'Fortel zadziałał! Joe odruchowo podnosi głowę ku wysokiemu regałowi z białymi krukami i sięga po drabinę: „Pierwsze wydanie z 1894? Zaraz Ci je zdejmę!” Kątem oka widzisz lekko uchylone okno na zapleczu oraz ciężką torbę z jego skarbami na ladzie.',
        options: [
          { text: 'Strąć stos ciężkich encyklopedii między Was i rzuć się pędem na zaplecze! 💨', next: 'step3_escape', path: 'escape' },
          { text: 'Zanim zeskoczy z drabiny, przekręć klucz w przednim zamku i wyślij lokalizację Caitlyn! 🚔', next: 'step3_police', path: 'police' },
          { text: 'Wykorzystaj chwilę, gdy jest wysoko, i naciśnij złoty przycisk alarmowy do Mamusi! 💋', next: 'step3_mommy', path: 'mommy_rescue' },
          { text: 'Otwórz cicho tylną zasuwę na sygnał Leona — widzisz jego latarkę w deszczowej alejce! 🕶️', next: 'step3_leon', path: 'leon_rescue' },
          { text: 'Zatrzymaj go chłodnym głosem, gdy jest na drabinie: „Zejdź i oddaj klucz — ta gra skończyła się właśnie teraz.” 🖤', next: 'step3_queen', path: 'queen' }
        ]
      },
      step3_escape: {
        stepNum: 3,
        scene: 'Książki spadają z ogłuszającym łoskotem, zasypując przejście! Jesteś już na zapleczu — deszcz chłodzi Twoją twarz z uchylonego okna, a tuż obok leży skórzana sakiewka Joe z biletami i diamentami. Słyszysz, jak przedziera się przez stos tomów!',
        options: [
          { text: 'Złap sakiewkę w biegu, przeskocz parapet i zniknij w deszczowej alejce! 🗝️💨', ending: 'escape' },
          { text: 'Zatrzaśnij za sobą drzwi zaplecza na zasuwkę i wyskocz prosto pod światła pałacowej bramy! 🌙', ending: 'escape' },
          { text: 'Zatrzymaj się na chwilę, żeby otworzyć także jego zamkniętą szklaną gablotę z diamentami! 💎⚠️', ending: 'bad_trap' }
        ]
      },
      // GAŁĄŹ 4: ŁAGODNE USPOKAJANIE (NOC W CIENIU ANTYKWARIATU)
      step2_cage: {
        stepNum: 2,
        scene: 'Twój łagodny głos koi jego rozedrgany oddech, ale jednocześnie utwierdza go w złudzeniu, że naprawdę chcesz tu zostać. Joe zapala dwie woskowe świece i przysuwa fotel bliżej drzwi: „Wiedziałem, że zrozumiesz... Posiedzimy tu spokojnie do rana, tylko my dwoje. Bez pałacu, bez fałszywych ludzi.”',
        options: [
          { text: 'Kiwaj głową spokojnie i obiecaj, że wrócisz tu jutro w dzień, jeśli pozwoli Ci odejść o świcie 🕯️', next: 'step3_cage', path: 'cage' },
          { text: 'Gdy nachyla się po zapałki, chwyć mosiężny klucz ze stolika i biegnij do drzwi! 🗝️', next: 'step3_escape', path: 'escape' },
          { text: 'Zmuś go, by usiadł naprzeciwko, i przejmij inicjatywę twardym tonem: „Dość tego, Joe. Słuchaj mnie.” 🖤', next: 'step3_queen', path: 'queen' },
          { text: 'Wypij gorącą herbatę, którą dla Ciebie zaparzył, i zejdź z nim obejrzeć „sekretne zaplecze” 🕳️⚠️', ending: 'bad_cage' }
        ]
      },
      step3_cage: {
        stepNum: 3,
        scene: 'Godziny wloką się w blasku dopalających się świec, gdy w końcu przez witrynę przebija się szary świt. Joe przeciera zmęczone oczy i powoli zbliża się do zamka, ściskając w dłoni diamentową broszkę: „Obiecałaś, że wrócisz, prawda?”',
        options: [
          { text: '„Oczywiście, Joe... tylko otwórz teraz drzwi.” — odbierz broszkę i wybiegnij na poranną ulicę! 🕯️', ending: 'cage' },
          { text: 'Uśmiechnij się ostrożnie, przytaknij i wymknij się w chwili, gdy zamek ustępuje! 🌫️', ending: 'cage' },
          { text: '„Nigdy tu nie wrócę, jesteś szalony!” — wyrwij mu klucz prosto z ręki, zanim odsunie zasuwkę! ⚠️', ending: 'bad_cage' }
        ]
      },
      // GAŁĄŹ 5: ZŁOTY ALARM VIP DO MAMUSI!
      step2_mommy: {
        stepNum: 2,
        scene: 'Ukryty klejnot w Twojej bransoletce drgnął dwukrotnie — prywatna ochrona Mamusi już namierzyła sygnał, a na zegarku miga krótki komunikat: „Trzy minuty, kochanie. Nie daj po sobie poznać. — M.” Joe marszczy brwi, dostrzegając błysk złota na Twoim nadgarstku: „Od kogo masz tę bransoletkę, Ty? Mamusia nie potrafi Cię ochronić tak jak ja...”',
        options: [
          { text: '„Ta bransoletka to tylko pamiątka, Joe... pokaż mi lepiej, jaką książkę dla mnie wybrałeś.” — zyskaj cenne minuty! 💋⏳', next: 'step3_mommy', path: 'mommy_rescue' },
          { text: '„Za minutę sam się przekonasz, na co stać Mamusię.” — cofnij się pewnie w stronę witryny! 👑', next: 'step3_mommy', path: 'mommy_rescue' }
        ]
      },
      step3_mommy: {
        stepNum: 3,
        scene: 'Reflektory czarnej królewskiej limuzyny rozświetlają deszczową ulicę przed księgarnią! Dwóch eleganckich ochroniarzy otwiera drzwi jednym ruchem, a na progu staje Mamusia w kaszmirowym futrze, z lodowatym gniewem w oczach: „Odsuń się od mojej księżniczki, zanim wykupię tę ruderę i zamienię ją w parking. Wsiadaj do auta, skarbie.” Joe cofa się w półmrok między regały!',
        options: [
          { text: 'Podejdź prosto w ramiona Mamusi: „Wiedziałam, że po mnie przyjedziesz...” 💋✨', ending: 'mommy_rescue' },
          { text: 'Zatrzymaj się na progu z królewskim spojrzeniem, zabierz szkatułkę Joe ze stołu i wsiądź do limuzyny Mamusi! 💎👑', ending: 'mommy_rescue' },
          { text: 'Rzuć Joe ostatnie chłodne zdanie: „Nigdy więcej nie zamykaj przede mną drzwi.” i odjedź z Mamusią! 🖤💋', ending: 'mommy_rescue' }
        ]
      },
      // GAŁĄŹ 6: TAKTYCZNA AKCJA RATUNKOWA LEONA!
      step2_leon: {
        stepNum: 2,
        scene: 'Na ekranie Twojego telefonu mignęło ciche, szyfrowane potwierdzenie: „L: Jestem dwie przecznice dalej. Trzymaj go z dala od tylnych drzwi. Bez paniki.” Joe podchodzi o krok bliżej, wyczuwając Twój nagły spokój: „Czemu się uśmiechasz, Ty? Przecież nikt nie wie, że tu jesteś...”',
        options: [
          { text: '„Zdziwiłbyś się, jak szybko ktoś potrafi mnie odnaleźć, Joe.” — stań bliżej lady i odciągnij go od zaplecza! 🕶️⏳', next: 'step3_leon', path: 'leon_rescue' },
          { text: 'Zagadaj go spokojnie o pierwsze wydania kryminałów, czekając na ciche stuknięcie od strony alejki! 📖', next: 'step3_leon', path: 'leon_rescue' }
        ]
      },
      // GAŁĄŹ PODWÓJNA: NA MIEJSCE PRZYBYWAJĄ OBOJE — MAMUSIA I LEON JEDNOCZEŚNIE! (v2.11.0!)
      step3_both_mommy_leon: {
        stepNum: 3,
        dualRescue: true,
        scene: 'W tej samej sekundzie dzieją się dwie rzeczy! Reflektory czarnej limuzyny rozświetlają witrynę i przez frontowe drzwi wpada Mamusia w kaszmirowym futrze z ochroną — a jednocześnie tylne drzwi zaplecza ustępują z trzaskiem i w deszczowej poświacie pojawia się Leon z taktyczną latarką! Joe zastyga bezradnie w pułapce między dwojgiem potężnych rywali. Mamusia wyciąga do Ciebie dłoń z przodu: „Chodź do mnie, skarbie, od razu do limuzyny!” — a Leon wyciąga rękę od strony zaplecza: „Wszystko w porządku, jestem tu. Chodź ze mną.” Oboje patrzą na siebie chłodno, czekając na Twój wybór!',
        options: [
          { text: '💋 Pobiegnij prosto w ramiona Mamusi (wybierasz Mamusię, Leon dostaje -5 rep)', ending: 'mommy_rescue_over_leon' },
          { text: '🕶️ Pobiegnij w stronę Leona (wybierasz Leona, Mamusia dostaje -5 rep)', ending: 'leon_rescue_over_mommy' }
        ]
      },
      step3_leon: {
        stepNum: 3,
        scene: 'Zamek w drzwiach zaplecza klika cicho i bezbłędnie. W smugach deszczu staje Leon S. Kennedy w swojej skórzanej kurtce — snop jego taktycznej latarki oślepia Joe prosto w oczy! „Koniec tej lektury, kolego. Ręce na ladę i odsuń się od niej.” Leon jednym płynnym ruchem staje między Wami i podaje Ci rękę!',
        options: [
          { text: 'Chwyć dłoń Leona i schowaj się za jego ramieniem: „Idealne wyczucie czasu, agencie.” 🕶️💙', ending: 'leon_rescue' },
          { text: 'Zgarnij ze stołu cenną szkatułkę Joe, podczas gdy Leon blokuje mu drogę, i wyjdźcie razem w deszcz! 💎🕶️', ending: 'leon_rescue' },
          { text: 'Pozwól Leonowi narzucić na Ciebie swoją kurtkę i wyjść bocznym wyjściem bez oglądania się za siebie! 🌧️✨', ending: 'leon_rescue' }
        ]
      }
    },
    endings: {
      mommy_rescue: {
        id: 'mommy_rescue',
        title: '💋 Królewski Ratunek Mamusi',
        badge: 'Zakończenie Mamusi',
        portrait: 'assets/char-mommy.jpg',
        epilogue: 'Mamusia nie zostawia swoich skarbów w potrzebie! Jej ochrona błyskawicznie wypędziła Joe na zaplecze, a Ty wróciłaś do pałacu w aksamitnej limuzynie przy kieliszku szampana. „Już nigdy nie pozwolę, żeby ten maniak podszedł tak blisko” — szepnęła Mamusia, przyciskając Cię mocno do siebie i wręczając Ci garść klejnotów na otarcie nerwów!',
        newObsession: 18,
        diamonds: 28,
        coins: 160,
        tokens: 2,
        mommyRep: 25,
        caitlynRep: 0,
        leonRep: 0,
        exp: 45
      },
      mommy_rescue_over_leon: {
        id: 'mommy_rescue_over_leon',
        title: '💋 Wybrałaś Mamusię (Leon odszedł w deszcz...)',
        badge: 'Podwójny Ratunek → Mamusia',
        portrait: 'assets/char-mommy.jpg',
        epilogue: 'Bez wahania podbiegasz w ramiona Mamusi, która z triumfalnym, ale czułym uśmiechem otula Cię swoim futrem i prowadzi do królewskiej limuzyny. Zanim drzwi auta się zamykają, dostrzegasz w szybie Leona — opuścił powoli wyciągniętą dłoń, skinął krótko głową i zniknął w deszczowej alejce wyraźnie ukłuty Twoim wyborem (-5 rep u Leona).',
        newObsession: 18,
        diamonds: 28,
        coins: 160,
        tokens: 2,
        mommyRep: 25,
        caitlynRep: 0,
        leonRep: -5,
        exp: 48
      },
      leon_rescue_over_mommy: {
        id: 'leon_rescue_over_mommy',
        title: '🕶️ Wybrałaś Leona (Mamusia urażona...)',
        badge: 'Podwójny Ratunek → Leon',
        portrait: 'assets/char-leon.jpg?v=2.4.4',
        epilogue: 'Chwytasz wyciągniętą dłoń Leona, który natychmiast osłania Cię ramieniem i narzuca na Ciebie swoją kurtkę, wyprowadzając Cię bezpiecznie z księgarni. Za plecami słyszysz lodowaty stukot szpilek — Mamusia zaciska wargi, mierzy Leona gniewnym spojrzeniem i bez słowa wraca do swojej limuzyny wyraźnie urażona Twoim wyborem (-5 rep u Mamusi).',
        newObsession: 16,
        diamonds: 26,
        coins: 150,
        tokens: 2,
        mommyRep: -5,
        caitlynRep: 0,
        leonRep: 25,
        exp: 48
      },
      leon_rescue: {
        id: 'leon_rescue',
        title: '🕶️ Taktyczna Akcja Ratunkowa Leona',
        badge: 'Zakończenie Leona',
        portrait: 'assets/char-leon.jpg?v=2.4.4',
        epilogue: 'Perfekcyjna robota w stylu agenta specjalnego! Leon bez jednego zbędnego słowa zneutralizował Joe, zabezpieczył jego pudełko z pamiątkami i bezpiecznie odprowadził Cię pod same wrota pałacu pod swoim parasolem. „Następnym razem idziemy po książki razem” — rzucił z tym swoim krzywym, spokojnym uśmiechem.',
        newObsession: 15,
        diamonds: 28,
        coins: 150,
        tokens: 3,
        mommyRep: 0,
        caitlynRep: 0,
        leonRep: 25,
        exp: 45
      },
      police: {
        id: 'police',
        title: '🚓 Interwencja Straży Piltover',
        badge: 'Zakończenie Heroiczne',
        epilogue: 'Twój dyskretny sygnał zadziałał bezbłędnie! Do księgarni wpada oddział straży pod dowództwem czujnej Caitlyn. Joe w ostatniej sekundzie znika przez ukryte przejście między regałami, zostawiając za sobą szkatułkę z diamentami. Jesteś całkowicie bezpieczna, a jego obsesja mocno osłabła!',
        newObsession: 20,
        diamonds: 30,
        coins: 120,
        tokens: 2,
        caitlynRep: 10,
        exp: 40
      },
      queen: {
        id: 'queen',
        title: '🖤 Królowa Jego Obsesji',
        badge: 'Mroczny Sojusz',
        epilogue: 'Odwróciłaś role jak prawdziwa mistrzyni! Zafascynowany Twoją chłodną dominacją Joe bez słowa wręcza Ci klucz oraz całą zawartość antykwarycznej szkatułki z klejnotami i biletami VIP. „Dla Ciebie wszystko, moja królowo” — szepcze, otwierając przed Tobą drzwi.',
        newObsession: 65,
        diamonds: 25,
        coins: 180,
        tokens: 3,
        caitlynRep: 0,
        exp: 35
      },
      escape: {
        id: 'escape',
        title: '🗝️ Sprytna Ucieczka w Deszczu',
        badge: 'Zakończenie Sprytne',
        epilogue: 'Twoja błyskawiczna reakcja całkowicie zaskoczyła księgarza! Zanim Joe zdążył podnieść rozsypane tomy, już wybiegłaś przez zaplecze w chłodną noc, zabierając po drodze jego cenną sakiewkę z biletami i diamentami. Wracasz do pałacu z podniesioną głową!',
        newObsession: 30,
        diamonds: 18,
        coins: 100,
        tokens: 2,
        caitlynRep: 0,
        exp: 35
      },
      cage: {
        id: 'cage',
        title: '🕯️ Noc w Cieniu Antykwariatu',
        badge: 'Zakończenie Napięte',
        epilogue: 'Spędziłaś długie godziny na ostrożnej rozmowie przy świecach, aż pierwsze promienie świtu przekonały Joe, by odsunął zasuwkę. W pośpiechu zgubiłaś część monet z torebki, ale Joe wcisnął Ci w dłoń diamentową broszkę z mrożącym krew dopiskiem: „Jeszcze tu wrócisz, Ty.”',
        newObsession: 55,
        diamonds: 12,
        coins: -35,
        tokens: 1,
        caitlynRep: 0,
        exp: 25
      },
      bad_cage: {
        id: 'bad_cage',
        isBadEnding: true,
        title: '💀 Złe Zakończenie: Szklana Klatka w Piwnicy',
        badge: '💀 Złe Zakończenie',
        portrait: 'assets/char-joe.jpg',
        epilogue: 'Zimne kliknięcie zamka za pancerną szybą zmroziło Ci krew w żyłach... Zbyt pochopny krok sprawił, że Joe zamknął Cię na całą noc w swojej słynnej Szklanej Klatce na zapleczu księgarni! Zabrał Twój telefon, wysłał chłodne wymówki w Twoim imieniu do pałacu i wypuścił Cię dopiero o zmierzchu następnego dnia — gdy straciłaś już pieniądze, bilet i zaufanie bliskich. „Widzisz, Ty? Teraz wiesz, że nigdy nie możesz mnie lekceważyć.”',
        newObsession: 82,
        diamonds: 0,
        coins: -120,
        tokens: -1,
        mommyRep: -10,
        caitlynRep: 0,
        leonRep: 0,
        exp: 10
      },
      bad_exposed: {
        id: 'bad_exposed',
        isBadEnding: true,
        title: '🚨 Złe Zakończenie: Zdemaskowany Sygnał SOS',
        badge: '💀 Złe Zakończenie',
        portrait: 'assets/char-joe.jpg',
        epilogue: 'Zdradziłaś swój plan o dwie minuty za wcześnie! W oczach Joe błysnęła lodowata panika — błyskawicznie wyrwał Ci telefon, wyłączył nadajnik i zamknął Cię w ukrytym przejściu za regałami, zanim ratunek w ogóle zdążył zapukać do drzwi! Kiedy w końcu wypuścił Cię o świcie w bocznej alejce, z Twojej torebki zniknęły monety i bilet, a w pałacu wybuchł skandal o Twoje tajemnicze zniknięcie.',
        newObsession: 80,
        diamonds: 0,
        coins: -110,
        tokens: -1,
        mommyRep: -10,
        caitlynRep: -6,
        leonRep: 0,
        exp: 10
      },
      bad_trap: {
        id: 'bad_trap',
        isBadEnding: true,
        title: '🕳️ Złe Zakończenie: Pułapka na Zapleczu',
        badge: '💀 Złe Zakończenie',
        portrait: 'assets/char-joe.jpg',
        epilogue: 'Chwila zwłoki kosztowała Cię wolność! Gdy sięgnęłaś po zamkniętą gablotę ze skarbami, Joe błyskawicznie odciął drogę do okna i zatrzasnął za Tobą ciężkie drzwi zaplecza. Spędziłaś koszmarną noc pod jego czujnym spojrzeniem, tracąc monety, bilet i cenną reputację w pałacu — a jego obsesja niemal nie opadła!',
        newObsession: 80,
        diamonds: 0,
        coins: -125,
        tokens: -1,
        mommyRep: -10,
        caitlynRep: 0,
        leonRep: 0,
        exp: 10
      }
    }
  };

  // ==================== 2 NOWE WARIANTY WYDARZENIA SPECJALNEGO 100% OBSESJI JOE (v2.13.0!) ====================
  // Wszystkie 3 scenariusze w pełni wspierają uniwersalny rejestr ratowników (JOE_100_RESCUERS) oraz podwójne finały!
  const JOE_100_EVENTS = [
    { id: 'bookshop', ...JOE_100_EVENT },
    {
      id: 'conservatory',
      title: '🌧️ Nocna Burza w Opuszczonej Oranżerii — Obsesja 100%',
      subtitle: 'Wariant Specjalny II • Szklany ogród pod burzowym niebem — każda Twoja decyzja zmienia finał!',
      startNode: 'step1',
      nodes: {
        step1: {
          stepNum: 1,
          scene: 'Gwałtowna ulewa zmusza Cię do schronienia w starej szklanej oranżerii na skraju królewskiego parku. Kiedy błyskawica rozświetla wilgotne paprocie, ciężka kuta brama za Tobą zatrzaskuje się na łańcuch. Z cienia orchidei wychodzi Joe z latarenką i aksamitnym kuferkiem: „Cześć, Ty... Cały pałac myśli, że wróciłaś do komnat. A tutaj — pod deszczem i szkłem — nareszcie mam Cię tylko dla siebie.”',
          options: [
            { text: 'Schowaj dłoń w fałdach sukni i wyślij cichy sygnał GPS do Caitlyn 📱💙', next: 'step2_police', path: 'police' },
            { text: 'Aktywuj kryształowy nadajnik VIP od Mamusi — jej ochrona przeczesuje ogród! 💋', next: 'step2_mommy', path: 'mommy_rescue' },
            { text: 'Wyślij krótki zaszyfrowany impuls ratunkowy do Leona — zawsze zna ścieżki w parku! 🕶️', next: 'step2_leon', path: 'leon_rescue' },
            { text: 'Podejdź prosto w blask latarenki z lodowatym uśmiechem: „Świetna sceneria, Joe. Ale to ja rozdaję tu karty.” 🖤', next: 'step2_queen', path: 'queen' },
            { text: 'Zauważ stare boczne drzwi do szklarni różanej i odwróć uwagę Joe pytaniem o egzotyczną orchideę 🌿🗝️', next: 'step2_escape', path: 'escape' },
            { text: 'Mów do niego spokojnie, łagodząc napięcie, dopóki burza nie ucichnie 🕯️', next: 'step2_cage', path: 'cage' }
          ]
        },
        step2_police: {
          stepNum: 2,
          scene: 'Sygnał przeszedł! Na ekranie mignęło krótkie „C: Namierzyłam oranżerię, 2 minuty!” Joe podnosi latarenkę bliżej Twojej twarzy, mrużąc oczy: „Dlaczego tak uważnie patrzysz na bramę, Ty? Przecież nikt nie usłyszy Cię w taką burzę...”',
          options: [
            { text: '„Podziwiam błyskawice, Joe... opowiedz mi, co ukryłeś w tym kuferku.” — kup bezcenny czas! ⏳', next: 'step3_police', path: 'police' },
            { text: 'Kiedy stawia latarnię na kamiennym stole, rzuć się ku bocznym drzwiom szklarni! 💨', next: 'step3_escape', path: 'escape' },
            { text: '„Połóż kuferek przede mną i słuchaj mnie uważnie, Joe.” 🖤', next: 'step3_queen', path: 'queen' },
            { text: 'Krzyknij wściekle: „Straż Piltover już tu biegnie, zaraz Cię zamkną!” ⚠️', ending: 'bad_exposed' }
          ]
        },
        step3_police: {
          stepNum: 3,
          scene: 'Przez mokre szyby oranżerii przebijają się nagle jasne reflektory radiowozów i głos Caitlyn przez megafon: „STRAŻ PILTOVER! OTWORZYĆ BRAMĘ ORANŻERII!” Łańcuch brzęczy, a Joe odruchowo chwyta swój kuferek!',
          options: [
            { text: 'Podbiegnij do kutej bramy, krzyknij do Caitlyn i wskaż strażnikom ukryte przejście! 🚓', ending: 'police' },
            { text: 'Strąć marmurową donicę na ścieżkę Joe, zatrzymaj go i zgarnij kuferek dla siebie! 💎', ending: 'police' }
          ]
        },
        step2_queen: {
          stepNum: 2,
          scene: 'Błyskawica rozświetla Twoje pewne spojrzenie. Joe zamiera zafascynowany, jakby w jednej sekundzie stał się Twoim poddanym: „Jesteś niesamowita... W burzy wyglądasz jak królowa ciemności. Czego żądasz?”',
          options: [
            { text: '„Otwórz łańcuch, wręcz mi cały aksamitny kuferek i zniknij, zanim policzę do trzech.” 👑', next: 'step3_queen', path: 'queen' },
            { text: '„Postaw latarnię i cofnij się — sama zadecyduję, kto po mnie przyjedzie.” 📱', next: 'step3_police', path: 'police' }
          ]
        },
        step3_queen: {
          stepNum: 3,
          scene: 'Joe posłusznie zdejmuje kłódkę z bramy i kładzie przed Tobą otwarty kuferek pełen diamentów, złotych monet i biletów VIP. Patrzy z niemym uwielbieniem: „Wszystko należy do Ciebie, moja królowo.”',
          options: [
            { text: 'Zabierz skarb i wyjdź w deszcz z podniesioną głową: „Pamiętaj, kto tu rządzi, Joe.” 🖤👑', ending: 'queen' },
            { text: 'Uśmiechnij się tajemniczo: „Dobra robota, księgarzu — jeszcze się zobaczymy.” ✨', ending: 'queen' }
          ]
        },
        step2_escape: {
          stepNum: 2,
          scene: 'Joe uśmiecha się dumny ze swojej wiedzy botanicznej i odwraca ku rzadkiej czarnej orchidei za szklanym przepierzeniem! Boczna furtka do ogrodu różanego jest zaledwie pięć kroków od Ciebie, a na kamiennym stoliku leży jego sakiewka z biletami!',
          options: [
            { text: 'Zgaś gwałtownie latarnię, chwyć sakiewkę i rzuć się ku furtce w ulewę! 💨🌿', next: 'step3_escape', path: 'escape' },
            { text: 'Zamiast uciekać w ciemność, wyślij szybko lokalizację Caitlyn! 💙', next: 'step3_police', path: 'police' },
            { text: 'Wciśnij ukryty alarm VIP do Mamusi! 💋', next: 'step3_mommy', path: 'mommy_rescue' },
            { text: 'Daj znak światłem telefonu przez szybę — widzisz sylwetkę Leona między drzewami! 🕶️', next: 'step3_leon', path: 'leon_rescue' }
          ]
        },
        step3_escape: {
          stepNum: 3,
          scene: 'Oranżeria pogrąża się w mroku! Przeskakujesz nad mokrymi liśćmi, otwierasz zardzewiałą zasuwę i wypadasz w pachnący deszczem ogród różany, słysząc w oddali wściekłe nawoływanie Joe!',
          options: [
            { text: 'Pobiegnij prosto ku rozświetlonym tarasom pałacu z sakiewką w dłoni! 🗝️💨', ending: 'escape' },
            { text: 'Zatrzaśnij furtkę od zewnątrz na klamkę i zniknij bezpiecznie w alejce! 🌙', ending: 'escape' },
            { text: 'Wróć na moment po jego zamknięty aksamitny kuferek pod orchideami! 💎⚠️', ending: 'bad_trap' }
          ]
        },
        step2_cage: {
          stepNum: 2,
          scene: 'Twój spokojny ton sprawia, że Joe opuszcza ramiona i stawia na ławce termos z gorącą herbatą jaśminową: „Wiedziałem, że tylko Ty potrafisz docenić ciszę podczas burzy... Poczekamy razem, aż deszcz ustanie.”',
          options: [
            { text: 'Rozmawiaj z nim łagodnie przy herbacie i przekonaj go, by otworzył bramę po burzy 🕯️', next: 'step3_cage', path: 'cage' },
            { text: 'Gdy nalewa herbatę, podkradnij klucz od kłódki z jego kieszeni i biegnij! 🗝️', next: 'step3_escape', path: 'escape' },
            { text: 'Zmień ton na chłodny i stanowczy: „Koniec tej gry, Joe. Oddaj klucz teraz.” 🖤', next: 'step3_queen', path: 'queen' },
            { text: 'Wypij jego dziwnie słodką herbatę jaśminową i usiądź w głębi zamkniętej szklarni 🕳️⚠️', ending: 'bad_cage' }
          ]
        },
        step3_cage: {
          stepNum: 3,
          scene: 'Nad ranem ulewa cichnie, a przez szklaną kopułę wpada chłodny błękitny świt. Joe w końcu otwiera łańcuch, wciskając Ci w dłoń kryształową spinkę z oranżerii: „Ta noc zostanie naszym sekretem, prawda?”',
          options: [
            { text: 'Przytaknij ostrożnie, weź spinkę i natychmiast opuść oranżerię! 🕯️', ending: 'cage' },
            { text: 'Rzuć mu spinką w twarz: „Nigdy więcej się do mnie nie zbliżaj!” — zanim zdjął łańcuch! ⚠️', ending: 'bad_cage' }
          ]
        },
        step2_mommy: {
          stepNum: 2,
          scene: 'Nadajnik VIP mignął różanym światłem — na zegarku pojawia się wiadomość: „M: Ochrona już otwiera południową bramę parku. Trzymaj go na dystans, skarbie!” Joe zauważa błysk i podchodzi bliżej: „Znowu wzywasz Mamusię? Ona nie widzi Cię tak jak ja!”',
          options: [
            { text: '„To tylko odbicie błyskawicy, Joe... pokaż mi tę czarną orchideę.” — graj na czas! 💋⏳', next: 'step3_mommy', path: 'mommy_rescue' },
            { text: '„Zaraz usłyszysz jej szpilki na żwirze, księgarzu.” — cofnij się spokojnie pod bramę! 👑', next: 'step3_mommy', path: 'mommy_rescue' }
          ]
        },
        step3_mommy: {
          stepNum: 3,
          scene: 'Ochroniarze Mamusi przecinają łańcuch jednym ruchem, a przez wrota oranżerii wchodzi Mamusia pod czarnym jedwabnym parasolem z gniewnym błyskiem w oczach: „Ani kroku bliżej do mojego skarbu, albo jutro nie będziesz miał nawet półki z książkami!”',
          options: [
            { text: 'Podbiegnij prosto pod parasol Mamusi i przytul się do niej! 💋✨', ending: 'mommy_rescue' },
            { text: 'Zgarnij ze stolika aksamitny kuferek Joe i wróć z Mamusią do pałacu! 💎👑', ending: 'mommy_rescue' }
          ]
        },
        step2_leon: {
          stepNum: 2,
          scene: 'Krótka wibracja w dłoni: „L: Jestem przy szklarni. Odsuń się od łańcucha za 30 sekund.” Joe rozgląda się niespokojnie po mokrych szybach: „Coś jest nie tak... Czemu nagle przestałaś się bać?”',
          options: [
            { text: '„Bo wiem, kto zawsze przychodzi, kiedy robi się niebezpiecznie.” — odciągnij go w głąb szklarni! 🕶️', next: 'step3_leon', path: 'leon_rescue' },
            { text: 'Zajmij go rozmową o starym parku, odliczając sekundy do wejścia Leona! ⏳', next: 'step3_leon', path: 'leon_rescue' }
          ]
        },
        step3_leon: {
          stepNum: 3,
          scene: 'Boczne szklane drzwi otwierają się bezszelestnie! Leon wpada do środka z taktyczną latarką, oślepiając Joe i błyskawicznie odcinając mu drogę: „Spacery po nocy się skończyły, kolego. Wszystko dobrze, księżniczko?”',
          options: [
            { text: 'Chwyć dłoń Leona i schowaj się za jego bezpiecznym ramieniem! 🕶️💙', ending: 'leon_rescue' },
            { text: 'Zabierz kuferek Joe ze stolika i wyjdźcie razem w deszcz pod kurtką Leona! 💎🌧️', ending: 'leon_rescue' }
          ]
        },
        step3_both_mommy_leon: JOE_100_EVENT.nodes.step3_both_mommy_leon
      },
      endings: {
        ...JOE_100_EVENT.endings,
        queen: {
          ...JOE_100_EVENT.endings.queen,
          title: '🖤 Królowa Szklanej Oranżerii',
          epilogue: 'W blasku burzy przejęłaś absolutną kontrolę! Oczarowany Twoją siłą Joe bez słowa zdjął łańcuch i oddał cały aksamitny kuferek pełen diamentów, monet i biletów VIP. Wracasz do pałacu jak prawdziwa władczyni nocy!'
        },
        escape: {
          ...JOE_100_EVENT.endings.escape,
          title: '🌿 Sprytna Ucieczka przez Ogród Różany',
          epilogue: 'Zgaszenie latarni całkowicie zmyliło Joe! Zanim odnalazł drogę między mokrymi paprociami, już wybiegłaś przez ogród różany z jego sakiewką pełną diamentów i biletów!'
        },
        bad_cage: {
          ...JOE_100_EVENT.endings.bad_cage,
          title: '💀 Złe Zakończenie: Więzień Szklanej Oranżerii',
          epilogue: 'Deszcz zagłuszył Twoje krzyki... Joe zamknął za Tobą kuty łańcuch i odciął Cię od pałacu aż do następnego wieczora! Zarekwirował telefon, w Twoim imieniu odwołał wszystkie spotkania i zostawił Cię z pustszą torebką oraz rysą na reputacji.'
        }
      }
    },
    {
      id: 'elevator',
      title: '🎭 Zatrzymana Winda na 40. Piętrze — Obsesja 100%',
      subtitle: 'Wariant Specjalny III • Prywatna przeszklona winda nad światłami miasta — decydujesz w 3 krokach!',
      startNode: 'step1',
      nodes: {
        step1: {
          stepNum: 1,
          scene: 'Wsiadasz wieczorem do prywatnej przeszklonej windy prowadzącej na taras penthouse’u. W ostatniej sekundzie między zamykające się drzwi wsuwa się Joe w eleganckim czarnym płaszczu i przekręca mosiężny klucz awaryjnego postoju! Winda zatrzymuje się na 40. piętrze nad rozświetlonym miastem. Joe uśmiecha się cicho: „Cześć, Ty... Czterdzieści pięter nad ziemią nikt nam nie przerwie. Mam w kieszeni klucz do sejfu VIP — i całe życie, żeby Cię wysłuchać.”',
          options: [
            { text: 'Uruchom dyskretnie aplikację alarmową Straży Piltover — Caitlyn ma dostęp do wieżowca! 📱💙', next: 'step2_police', path: 'police' },
            { text: 'Wciśnij ukryty alarm VIP dla Mamusi — cały ten budynek należy do niej! 💋', next: 'step2_mommy', path: 'mommy_rescue' },
            { text: 'Wyślij zaszyfrowany sygnał SOS do Leona — zna szyby serwisowe każdego piętra! 🕶️', next: 'step2_leon', path: 'leon_rescue' },
            { text: 'Oprzyj się nonszalancko o aksamitną poręcz: „Zatrzymałeś windę dla mnie? W takim razie klęknij i oddaj mi ten klucz, Joe.” 🖤', next: 'step2_queen', path: 'queen' },
            { text: 'Spójrz na panel serwisowy obok lustra i odwróć uwagę Joe widokiem panoramy miasta! 🗝️', next: 'step2_escape', path: 'escape' },
            { text: 'Zachowaj maksymalny spokój i zacznij łagodną rozmowę, żeby sam zjechał z powrotem na parter 🕯️', next: 'step2_cage', path: 'cage' }
          ]
        },
        step2_police: {
          stepNum: 2,
          scene: 'Telefon cicho drgnął — Caitlyn przejęła właśnie sterowanie windą z centrum ochrony na parterze! Joe poprawia kołnierz płaszcza i podchodzi o krok bliżej: „Zawsze chciałem zobaczyć to miasto z Tobą z góry... Czemu patrzysz na wyświetlacz pięter?”',
          options: [
            { text: '„Widok jest oszałamiający, Joe... opowiedz mi o tym sejfie VIP.” — graj na czas! ⏳', next: 'step3_police', path: 'police' },
            { text: 'Gdy zerka przez szybę na miasto, sięgnij błyskawicznie po przycisk awaryjnego zjazdu! 💨', next: 'step3_escape', path: 'escape' },
            { text: '„Bo zaraz pojedziemy tam, gdzie JA chcę. Oddaj klucz.” 🖤', next: 'step3_queen', path: 'queen' },
            { text: 'Pokaż mu ekran telefonu: „Caitlyn już przejęła windę, przegrałeś!” ⚠️', ending: 'bad_exposed' }
          ]
        },
        step3_police: {
          stepNum: 3,
          scene: 'Winda nagle rusza gładko w dół pod zdalną kontrolą Caitlyn! Drzwi otwierają się w marmurowym lobby wprost na czekający oddział Straży Piltover z Caitlyn na czele: „Koniec prywatnej przejażdżki, Goldberg!”',
          options: [
            { text: 'Wyjdź pewnie do Caitlyn, gdy strażnicy blokują Joe drogę ucieczki! 🚓', ending: 'police' },
            { text: 'Zabierz w locie upuszczoną przez Joe sakiewkę z diamentami i przywitaj Caitlyn! 💎', ending: 'police' }
          ]
        },
        step2_queen: {
          stepNum: 2,
          scene: 'Joe wpatruje się w Ciebie jak zaczarowany. Powoli wyjmuje z kieszeni mosiężny klucz awaryjny oraz aksamitne etui z biżuterią VIP: „Dla takiej królowej... mogę zjechać na każde piętro, jakie wskażesz.”',
          options: [
            { text: '„W takim razie jedziemy na samą górę — a zawartość etui należy od teraz do mnie.” 👑🖤', next: 'step3_queen', path: 'queen' },
            { text: '„Oddaj klucz i zjeżdżamy do lobby — gdzie czeka już ktoś ważniejszy.” 📱', next: 'step3_police', path: 'police' }
          ]
        },
        step3_queen: {
          stepNum: 3,
          scene: 'Winda sunie gładko na prywatny taras. Joe otwiera przed Tobą drzwi jak osobisty lokaj, kładąc na tacy diamenty, monety i złote bilety kasyna!',
          options: [
            { text: 'Odbierz wszystkie skarby z uśmiechem triumfu: „Znikaj mi z oczu, Joe. Do następnego razu.” 🖤👑', ending: 'queen' }
          ]
        },
        step2_escape: {
          stepNum: 2,
          scene: 'Gdy Joe wskazuje ręką rozświetloną dzielnicę pałacową za szklaną ścianą, zauważasz pod panelem ukryty przycisk resetu awaryjnego — wystarczy jedno kliknięcie, by winda zjechała na 39. piętro serwisowe!',
          options: [
            { text: 'Naciśnij błyskawicznie reset, wyskocz na 39. piętrze i zgarnij jego etui z poręczy! 💨🗝️', next: 'step3_escape', path: 'escape' },
            { text: 'Użyj interkomu alarmowego, aby natychmiast połączyć się z Caitlyn! 💙', next: 'step3_police', path: 'police' },
            { text: 'Aktywuj prywatny kod VIP Mamusi na panelu windy! 💋', next: 'step3_mommy', path: 'mommy_rescue' },
            { text: 'Spójrz w górę na klapę serwisową — słyszysz znajome kroki Leona nad kabiną! 🕶️', next: 'step3_leon', path: 'leon_rescue' }
          ]
        },
        step3_escape: {
          stepNum: 3,
          scene: 'Dzwonek piętra rozbrzmiewa, drzwi otwierają się na 39. piętrze! Zanim zdezorientowany Joe zdąży przekręcić klucz ponownie, już mkniesz marmurowym korytarzem w stronę schodów VIP!',
          options: [
            { text: 'Zbiegnij do holu z cenną sakiewką Joe i bezpiecznie wróć do pałacu! 🗝️💨', ending: 'escape' },
            { text: 'Zostań na 39. piętrze, żeby wyłamać jego prywatny sejf VIP! 💎⚠️', ending: 'bad_trap' }
          ]
        },
        step2_cage: {
          stepNum: 2,
          scene: 'Twoje opanowanie wycisza jego nerwowe gesty. Joe opiera się o lustrzaną ścianę i patrzy w światła miasta: „Wiesz, że moglibyśmy tu zostać choćby do rana? Tylko my i cisza...”',
          options: [
            { text: 'Spokojnie wysłuchaj jego opowieści i namów go, by wreszcie uruchomił windę 🕯️', next: 'step3_cage', path: 'cage' },
            { text: 'Kiedy odwraca wzrok ku szybie, chwyć klucz z panelu i zjedź na dół! 🗝️', next: 'step3_escape', path: 'escape' },
            { text: 'Przejmij kontrolę stanowczym głosem: „Wystarczy tej dramaturgii, Joe. Włącz windę.” 🖤', next: 'step3_queen', path: 'queen' },
            { text: 'Zaufaj mu i pozwól zawieźć się na jego prywatne, zamknięte piętro „tylko na rozmowę” 🕳️⚠️', ending: 'bad_cage' }
          ]
        },
        step3_cage: {
          stepNum: 3,
          scene: 'Po długiej, napiętej rozmowie nad śpiącym miastem Joe wreszcie przekręca mosiężny klucz. Gdy drzwi otwierają się na parterze, wsuwa Ci do dłoni błyszczący diamentowy brelok: „Dziękuję za tę noc, Ty.”',
          options: [
            { text: 'Wyjdź szybko z windy i odetchnij świeżym powietrzem przed wejściem! 🕯️', ending: 'cage' },
            { text: 'Odrzuć jego brelok i zagroź mu strażą, zanim drzwi w pełni się otworzą! ⚠️', ending: 'bad_cage' }
          ]
        },
        step2_mommy: {
          stepNum: 2,
          scene: 'Panel windy mignął nagle złotym herbem Mamusi — z głośnika interkomu rozlega się jej chłodny, bezlitosny głos: „Przełączam sterowanie na mój prywatny apartament. Masz trzydzieści sekund, żeby odsunąć się od mojej dziewczyny.” Joe blednie!',
          options: [
            { text: 'Uśmiechnij się triumfalnie: „Słyszałeś Mamusię, Joe — lepiej cofnij się pod ścianę.” 💋👑', next: 'step3_mommy', path: 'mommy_rescue' },
            { text: 'Zabierz ze stolika jego aksamitne etui, podczas gdy winda pędzi w górę do Mamusi! 💎', next: 'step3_mommy', path: 'mommy_rescue' }
          ]
        },
        step3_mommy: {
          stepNum: 3,
          scene: 'Drzwi otwierają się wprost na prywatny złoty taras penthouse’u! Dwóch ochroniarzy Mamusi błyskawicznie blokuje Joe w kabinie, a Mamusia wyciąga do Ciebie dłoń z kieliszkiem szampana: „Chodź tu, kochanie — już po wszystkim.”',
          options: [
            { text: 'Wejdź prosto w ciepłe ramiona Mamusi! 💋✨', ending: 'mommy_rescue' },
            { text: 'Rzuć Joe ostatnie lodowate spojrzenie i zamknij za nim złote drzwi windy! 👑💋', ending: 'mommy_rescue' }
          ]
        },
        step2_leon: {
          stepNum: 2,
          scene: 'Nad sufitem kabiny słychać ciche, precyzyjne kliknięcie klapy serwisowej! Na ekranie telefonu pojawia się wiadomość od Leona: „L: Jestem nad Wami. Krok w lewo na mój znak.”',
          options: [
            { text: 'Przesuń się płynnie w lewo pod poręcz, udając że poprawiasz suknię! 🕶️⏳', next: 'step3_leon', path: 'leon_rescue' },
            { text: 'Zagadaj Joe, patrząc prosto w jego oczy, żeby nie spojrzał w górę! 🎭', next: 'step3_leon', path: 'leon_rescue' }
          ]
        },
        step3_leon: {
          stepNum: 3,
          scene: 'Klapa otwiera się błyskawicznie — Leon zeskakuje zwinnie wprost między Ciebie a Joe, wyrywając mu klucz awaryjny jednym ruchem! „Zła winda, zła dziewczyna, kolego. Jedziemy na dół.”',
          options: [
            { text: 'Uśmiechnij się z ulgą do Leona: „Jak zwykle wejście godne filmu akcji!” 🕶️💙', ending: 'leon_rescue' },
            { text: 'Zgarnij aksamitne etui Joe z podłogi, gdy Leon uruchamia zjazd na parter! 💎🕶️', ending: 'leon_rescue' }
          ]
        },
        step3_both_mommy_leon: JOE_100_EVENT.nodes.step3_both_mommy_leon
      },
      endings: {
        ...JOE_100_EVENT.endings,
        queen: {
          ...JOE_100_EVENT.endings.queen,
          title: '🖤 Królowa Czterdziestego Piętra',
          epilogue: 'Nawet w zatrzymanej windzie nad miastem to Ty zachowałaś pełną władzę! Zafascynowany Joe oddał klucz i całe etui ze skarbami, otwierając przed Tobą drzwi prosto na oświetlony penthouse.'
        },
        escape: {
          ...JOE_100_EVENT.endings.escape,
          title: '🎭 Błyskawiczna Ucieczka na 39. Piętrze',
          epilogue: 'Twój refleks przy panelu serwisowym całkowicie zaskoczył księgarza! Wyskoczyłaś na 39. piętrze z jego cennym etui zanim zdążył zareagować!'
        },
        bad_cage: {
          ...JOE_100_EVENT.endings.bad_cage,
          title: '💀 Złe Zakończenie: Zamknięty Apartament na 40. Piętrze',
          epilogue: 'Winda ruszyła w górę zamiast w dół... Zanim zdążyłaś zareagować, Joe zablokował wyjście z prywatnego apartamentu bez zasięgu i zabrał Twój telefon aż do kolejnego wieczora! Gdy wreszcie wróciłaś do pałacu, brakowało Ci monet, biletu, a pałac huczał od plotek.'
        }
      }
    }
  ];

  // ==================== EVENTY POPULARNOŚCI INSTAGRAMOWEJ (v2.13.0!) ====================
  const POPULARITY_EVENTS = [
    {
      id: 'pop_vogue_cover',
      milestone: 20,
      badge: '📸 Okładka Magazynu',
      title: 'Zaproszenie na Okładkę „Królewskiego Vogue’a”!',
      desc: 'Twoje ostatnie stylizacje na Instagramie podbiły sieć! Redaktor naczelna luksusowego magazynu mody zaprasza Cię na ekspresową sesję okładkową do pałacowego atelier. Jaką koncepcję wybierasz?',
      choices: [
        { text: '👑 Królewski przepych w blasku diamentów i złota (+90 monet, +6 💎, +12 popularności)', coins: 90, diamonds: 6, popularity: 12, followers: 850, exp: 22, reply: 'Okładka wyprzedała się w dwie godziny! Cały pałac rozmawia o Twoim królewskim blasku.' },
        { text: '🌹 Zmysłowy paryski minimalizm i różowe złoto (+65 monet, +9 💎, +10 popularności)', coins: 65, diamonds: 9, popularity: 10, followers: 720, exp: 22, reply: 'Krytycy mody okrzyknęli sesję nowym standardem elegancji, a sponsor dorzucił premię w diamentach!' },
        { text: '✨ Spontaniczny backstage na żywo z obserwatorami (+50 monet, +4 💎, +16 popularności)', coins: 50, diamonds: 4, popularity: 16, followers: 1400, exp: 24, reply: 'Transmisja zza kulis pobiła rekord wyświetleń — Twoje konto zalała fala nowych fanów!' }
      ]
    },
    {
      id: 'pop_paris_runway',
      milestone: 45,
      badge: '✨ Tydzień Mody',
      title: 'Pierwszy Rząd na Paryskim Tygodniu Mody!',
      desc: 'Dzięki rosnącej popularności otrzymałaś imienne zaproszenie VIP do pierwszego rzędu na pokazie Haute Couture! Organizatorzy pytają, czy chcesz też wyjść w finale na wybieg jako gwiazda wieczoru.',
      choices: [
        { text: '💃 Wyjdź na finałowy wybieg w blasku fleszy! (+120 monet, +8 💎, +18 popularności)', coins: 120, diamonds: 8, popularity: 18, followers: 1850, exp: 28, reply: 'Owacje na stojąco! Twoje przejście po wybiegu trafiło na główne strony wszystkich portali modowych.' },
        { text: '🥂 Zostań w pierwszym rzędzie i rozmawiaj z projektantami (+150 monet, +5 💎, +12 popularności)', coins: 150, diamonds: 5, popularity: 12, followers: 1100, exp: 25, reply: 'Nawiązałaś bezcenne kontakty w świecie mody i podpisałaś lukratywne zlecenie!' },
        { text: '🎁 Podziel się ekskluzywnym vlogiem z pokazu z fanami (+80 monet, +10 💎, +15 popularności)', coins: 80, diamonds: 10, popularity: 15, followers: 1600, exp: 26, reply: 'Twoja relacja stała się viralem, a marka biżuteryjna nagrodziła Cię szkatułką diamentów!' }
      ]
    },
    {
      id: 'pop_rosegold_ambassador',
      milestone: 80,
      badge: '💍 Kontrakt VIP',
      title: 'Ambasadorka Kolekcji Różowego Złota!',
      desc: 'Prestiżowy dom jubilerski zachwycił się Twoim profilem i proponuje Ci zostanie twarzą nowej linii biżuterii z różowego złota. Jaką kampanię zrealizujesz?',
      choices: [
        { text: '💎 Ekskluzywna kampania billboardowa w całym mieście (+140 monet, +12 💎, +16 popularności)', coins: 140, diamonds: 12, popularity: 16, followers: 2100, exp: 30, reply: 'Twoje portrety w różowym złocie zawisły nad największymi bulwarami — jesteś prawdziwą ikoną!' },
        { text: '🎰 Połącz premierę z wieczorem VIP w kasynie (+100 monet, +6 💎, +3 bilety, +14 popularności)', coins: 100, diamonds: 6, tokens: 3, popularity: 14, followers: 1500, exp: 28, reply: 'Wieczór premierowy okazał się sukcesem sezonu, a kasyno dorzuciło Ci złote bilety VIP!' },
        { text: '🎀 Zorganizuj konkurs stylizacyjny dla swoich obserwatorów (+90 monet, +8 💎, +22 popularności)', coins: 90, diamonds: 8, popularity: 22, followers: 2600, exp: 32, reply: 'Tysiące fanów odtworzyło Twój look — Twoja popularność poszybowała w kosmos!' }
      ]
    },
    {
      id: 'pop_live_interview',
      milestone: 125,
      badge: '🎙️ Wywiad Na Żywo',
      title: 'Gorące Pytania w Telewizji Pałacowej!',
      desc: 'Prowadząca najpopularniejszego programu rozrywkowego zaprosiła Cię na wywiad na żywo. W połowie programu niespodziewanie pyta o Twoje sekrety miłosne w pałacu!',
      choices: [
        { text: '😏 Rzuć tajemniczy, flirciarski uśmiech: „Królowa nie zdradza wszystkich kart!” (+110 monet, +9 💎, +20 popularności)', coins: 110, diamonds: 9, popularity: 20, followers: 2400, exp: 30, reply: 'Cały internet oszalał od domysłów! Klip z Twoją odpowiedzią zebrał milion wyświetleń w godzinę.' },
        { text: '👑 Skieruj rozmowę z klasą na swoją karierę i styl (+160 monet, +7 💎, +14 popularności)', coins: 160, diamonds: 7, popularity: 14, followers: 1650, exp: 28, reply: 'Twoja klasa i opanowanie zachwyciły sponsorów, którzy od razu zaproponowali premię!' },
        { text: '🐾 Wspomnij z uśmiechem o swoich ukochanych pupilach (+95 monet, +11 💎, +17 popularności)', coins: 95, diamonds: 11, popularity: 17, followers: 2050, exp: 29, reply: 'Widzowie rozpłynęli się z zachwytu, a fani zasypali Twój profil serduszkami!' }
      ]
    },
    {
      id: 'pop_gala_redcarpet',
      milestone: 180,
      badge: '🌟 Czerwony Dywan',
      title: 'Nominacja do Nagrody „Ikona Stylu Roku”!',
      desc: 'Czerwony dywan, setki aparatów i złota statuetka w zasięgu ręki! Kiedy wywołują Twoje imię na scenę, jak przyjmujesz owacje?',
      choices: [
        { text: '🏆 Wygłoś poruszającą przemowę i pozuj ze statuetką (+180 monet, +12 💎, +22 popularności)', coins: 180, diamonds: 12, popularity: 22, followers: 3200, exp: 36, reply: 'Złota statuetka jest Twoja! Prasa nazywa Cię niekwestionowaną królową pałacowego stylu.' },
        { text: '🥂 Zaproś całą salę na szampański toast VIP (+130 monet, +14 💎, +2 bilety, +18 popularności)', coins: 130, diamonds: 14, tokens: 2, popularity: 18, followers: 2600, exp: 34, reply: 'To było najgłośniejsze przyjęcie roku — wszyscy chcą teraz być w Twoim kręgu!' },
        { text: '📸 Zrób legendarne grupowe selfie prosto ze sceny (+120 monet, +9 💎, +26 popularności)', coins: 120, diamonds: 9, popularity: 26, followers: 3800, exp: 36, reply: 'To zdjęcie pobiło rekord polubień na całym Instagramie!' }
      ]
    },
    {
      id: 'pop_paparazzi_scoop',
      milestone: 245,
      badge: '🕶️ Paparazzi',
      title: 'Niespodziewany Atak Paparazzi przed Butikiem!',
      desc: 'Gdy wychodzisz z ekskluzywnego butiku z torbami pełnymi zakupów, otacza Cię tłum fotoreporterów! Masz pięć sekund, żeby przekuć zamieszanie w swój triumf.',
      choices: [
        { text: '😎 Zatrzymaj się na moment i rzuć ikoniczną pozę modelki (+150 monet, +10 💎, +24 popularności)', coins: 150, diamonds: 10, popularity: 24, followers: 3500, exp: 34, reply: 'Zdjęcia z ulicy wyglądają jak gotowa kampania z Mediolanu! Marki już dzwonią z ofertami.' },
        { text: '💎 Rozdaj fanom autografy i uśmiechnij się do kamer (+115 monet, +14 💎, +20 popularności)', coins: 115, diamonds: 14, popularity: 20, followers: 3100, exp: 34, reply: 'Media wychwalają Twoją klasę i życzliwość — fani są w siódmym niebie!' },
        { text: '🚗 Wsiądź tajemniczo do czarnej limuzyny z ciemnymi okularami (+190 monet, +8 💎, +16 popularności)', coins: 190, diamonds: 8, popularity: 16, followers: 2400, exp: 32, reply: 'Tajemnicza aura gwiazdy Hollywood zadziałała bezbłędnie!' }
      ]
    },
    {
      id: 'pop_perfume_line',
      milestone: 320,
      badge: '🌸 Własna Marka',
      title: 'Premiera Twoich Perfum „Złota Aura”!',
      desc: 'Twoja sława osiągnęła światowy poziom — paryski dom perfumeryjny wypuszcza flakon sygnowany Twoim imieniem! Jaką wersję wypuszczasz w pierwszej limitowanej serii?',
      choices: [
        { text: '🌹 Różane Złoto & Biała Róża — limitowana edycja kryształowa (+220 monet, +15 💎, +24 popularności)', coins: 220, diamonds: 15, popularity: 24, followers: 4200, exp: 40, reply: 'Pierwsze 10 tysięcy flakonów zniknęło w kwadrans! Twój zapach pachnie dziś w całym pałacu.' },
        { text: '🌙 Nocny Jaśmin & Wanilia — zmysłowa edycja wieczorowa (+175 monet, +18 💎, +20 popularności)', coins: 175, diamonds: 18, popularity: 20, followers: 3600, exp: 38, reply: 'Luksusowe perfumerie zamówiły natychmiastową dostawę i wypłaciły ogromną premię w diamentach!' },
        { text: '✨ Rozdaj 500 próbek na żywo swoim najwierniejszym fanom (+140 monet, +12 💎, +30 popularności)', coins: 140, diamonds: 12, popularity: 30, followers: 5200, exp: 42, reply: 'Internet oszalał na punkcie „Złotej Aury” — jesteś na absolutnym szczycie trendów!' }
      ]
    },
    {
      id: 'pop_yacht_afterparty',
      milestone: 410,
      badge: '🥂 Elita Top 1%',
      title: 'Sekretne Afterparty Top 1% na Prywatnym Jachcie!',
      desc: 'Tylko absolutna elita gwiazd dostaje zaproszenie na nocny rejs pod gwiazdami! Wybierz, jak podbijesz tę legendarną noc.',
      choices: [
        { text: '👑 Zostań honorową gospodynią pokładu VIP (+260 monet, +18 💎, +3 bilety, +26 popularności)', coins: 260, diamonds: 18, tokens: 3, popularity: 26, followers: 5500, exp: 45, reply: 'Cały pokład wznosił toasty na Twoją cześć — jesteś niekwestionowaną cesarzową stylu i sławy!' },
        { text: '💎 Zrób nocną sesję pod rozgwieżdżonym niebem (+190 monet, +22 💎, +24 popularności)', coins: 190, diamonds: 22, popularity: 24, followers: 4800, exp: 42, reply: 'Magiczne kadry na tle fal stały się Twoim najbardziej kultowym postem w historii!' },
        { text: '🎶 Rozkręć parkiet aż do złotego świtu (+210 monet, +14 💎, +2 bilety, +30 popularności)', coins: 210, diamonds: 14, tokens: 2, popularity: 30, followers: 6000, exp: 45, reply: 'O tej nocy będą krążyć legendy jeszcze przez wiele sezonów!' }
      ]
    }
  ];

  // -------------------- UNIWERSALNY REJESTR RATOWNIKÓW W EVENCIE JOE 100% (v2.12.0!) --------------------
  // Dodanie tutaj nowej postaci w przyszłości automatycznie włączy ją do podwójnych finałów ratunkowych (-5 rep dla niewybranej osoby)!
  const JOE_100_RESCUERS = [
    {
      id: 'mommy',
      name: 'Mamusia',
      acc: 'Mamusię',
      gen: 'Mamusi',
      inst: 'Mamusią',
      icon: '💋',
      portrait: 'assets/char-mommy.jpg',
      borderColor: 'var(--rose)',
      repKey: 'mommyRep',
      unlockRule: 'always',
      step2Node: 'step2_mommy',
      soloEnding: 'mommy_rescue',
      notifType: 'mommy',
      callOptionText: 'Równocześnie wciśnij ukryty alarm VIP w bransoletce od Mamusi na wypadek komplikacji! 💋',
      arrivalLine: 'Reflektory czarnej limuzyny rozświetlają witrynę i przez frontowe drzwi wpada Mamusia w kaszmirowym futrze z ochroną!',
      handLine: 'Mamusia wyciąga do Ciebie dłoń: „Chodź do mnie, skarbie, prosto do limuzyny!”',
      chooseBtnText: '💋 Pobiegnij prosto w ramiona Mamusi',
      chosenEpilogue: 'Bez wahania podbiegasz w ramiona Mamusi, która z triumfalnym, ale czułym uśmiechem otula Cię swoim futrem i prowadzi do królewskiej limuzyny.',
      unchosenReaction: 'Za plecami słyszysz lodowaty stukot szpilek — Mamusia zaciska wargi i bez słowa wraca do swojej limuzyny wyraźnie urażona Twoim wyborem (-5 rep u Mamusi).',
      smsText: 'Kochanie, już jesteś bezpieczna w pałacu 💋 Cieszę się, że wybrałaś moje ramiona — nawet gdy w drzwiach pojawiła się konkurencja.',
      smsReaction: 'Dziękuję, Mamusiu — przy Tobie czuję się najbezpieczniej 💋',
      rewards: { newObsession: 18, diamonds: 28, coins: 160, tokens: 2, repGain: 25, exp: 48 }
    },
    {
      id: 'caitlyn',
      name: 'Caitlyn',
      acc: 'Caitlyn',
      gen: 'Caitlyn',
      inst: 'Caitlyn',
      icon: '💙',
      portrait: 'assets/char-caitlyn.jpg',
      borderColor: '#62a4ff',
      repKey: 'caitlynRep',
      unlockRule: 'level3',
      step2Node: 'step2_police',
      soloEnding: 'police',
      notifType: 'caitlyn',
      callOptionText: 'Wykorzystaj moment i wyślij też dyskretny sygnał SOS do Caitlyn! 💙📱',
      arrivalLine: 'Niebieskie koguty rozcinają deszcz — przez próg wpada Caitlyn na czele straży Piltover z gotowym karabinem!',
      handLine: 'Caitlyn wyciąga ku Tobie pewną dłoń: „Jesteś już bezpieczna! Chodź szybko do mnie, wyprowadzę Cię stąd!”',
      chooseBtnText: '💙 Pobiegnij prosto do Caitlyn',
      chosenEpilogue: 'Biegniesz w stronę Caitlyn, która natychmiast osłania Cię swoim płaszczem, zabezpiecza wejście i z czułą ulgą przytula Cię przed radiowozem.',
      unchosenReaction: 'Caitlyn zamiera na ułamek sekundy z ręką zawieszoną w powietrzu, po czym poprawia kołnierz i z bolesnym chłodem odwraca wzrok, ruszając do raportu (-5 rep u Caitlyn).',
      smsText: 'Odprowadziłam Cię bezpiecznie i złożyłam raport 💙 Nie ukrywam, że kamień spadł mi z serca, kiedy wybrałaś właśnie mnie.',
      smsReaction: 'Zawsze mogę na Ciebie liczyć, Caitlyn 💙✨',
      rewards: { newObsession: 18, diamonds: 30, coins: 145, tokens: 2, repGain: 20, exp: 48 }
    },
    {
      id: 'leon',
      name: 'Leon',
      acc: 'Leona',
      gen: 'Leona',
      inst: 'Leonem',
      icon: '🕶️',
      portrait: 'assets/char-leon.jpg?v=2.4.4',
      borderColor: '#7ab8ff',
      repKey: 'leonRep',
      unlockRule: 'leon',
      step2Node: 'step2_leon',
      soloEnding: 'leon_rescue',
      notifType: 'info',
      callOptionText: 'Jednocześnie puść krótki zaszyfrowany sygnał taktyczny do Leona! 🕶️',
      arrivalLine: 'Tylne drzwi zaplecza ustępują z cichym kliknięciem i w smugach deszczu staje Leon z taktyczną latarką!',
      handLine: 'Leon wyciąga rękę od strony zaplecza: „Wszystko w porządku, jestem tu. Chodź ze mną.”',
      chooseBtnText: '🕶️ Pobiegnij w stronę Leona',
      chosenEpilogue: 'Chwytasz wyciągniętą dłoń Leona, który natychmiast osłania Cię ramieniem i narzuca na Ciebie swoją skórzaną kurtkę, wyprowadzając Cię bezpiecznie z księgarni.',
      unchosenReaction: 'Leon powoli opuszcza wyciągniętą dłoń, skina krótko głową z cieniem zawodu w oczach i bez słowa znika w deszczowej alejce (-5 rep u Leona).',
      smsText: 'Sprawdziłem okolicę pod pałacem — czysto 🕶️ Dziękuję, że w tym chaosie zaufałaś właśnie mnie. Najważniejsze, że nic Ci nie jest.',
      smsReaction: 'Jesteś niezawodny, agencie — dziękuję! 🕶️✨',
      rewards: { newObsession: 16, diamonds: 28, coins: 155, tokens: 3, repGain: 25, exp: 48 }
    }
  ];

  // -------------------- TAJNE SPOTKANIE W CIEMNO: ROZCZAROWANIE & ROZGAŁĘZIENIA (v2.12.0!) --------------------
  const BLIND_DATE_DISAPPOINT_BRANCHES = {
    mommy: {
      optionText: '😔 „Szczerze mówiąc... liczyłam, że to zaproszenie od kogoś innego.”',
      reaction: 'Mamusia zamiera z kieliszkiem szampana w dłoni. Jej perfekcyjny uśmiech na ułamek sekundy pęka, a w jej oczach pojawia się mieszanka urażonej dumy i szczerego zranienia: „Och... Rozumiem. Czyli kiedy dostałaś tajemniczą kopertę, moje imię wcale nie przyszło Ci na myśl jako pierwsze? Powiedz mi wprost, kochanie — czy ja mam tu jeszcze o co walczyć?”',
      branches: [
        {
          text: '💕 Złap ją czule za dłoń: „Zaskoczyłaś mnie, Mamusiu — nie sądziłam, że przygotujesz aż taką bajkę. Zostańmy tu razem.”',
          rep: 4, diamonds: 6, coins: 30, exp: 18,
          reply: 'Mamusia wypuszcza wstrzymywany oddech i delikatnie całuje Cię w dłoń: „Wystraszyłaś mnie na chwilę, moja łobuziaro... Ale skoro już tu jesteśmy, sprawię, że zapomnisz o wszystkich innych.”'
        },
        {
          text: '🔥 Spojrzyj jej prosto w oczy z zadziornym błyskiem: „A może właśnie chciałam sprawdzić, czy potrafisz mnie dziś oczarować mocniej niż ktokolwiek inny?”',
          rep: 7, diamonds: 8, coins: 45, exp: 20,
          reply: 'W oczach Mamusi natychmiast zapala się ogień rywalizacji: „Rzuciłaś mi wyzwanie, skarbie? Odważnie. Usiądź — zaraz pokażę Ci, dlaczego nikt w tym pałacu nie może się ze mną równać.”'
        },
        {
          text: '❄️ Odwróć wzrok chłodno: „Przepraszam, Mamusiu, ale naprawdę nie mam dziś na to nastroju. Wracam sama do pałacu.”',
          rep: -12, diamonds: 2, coins: 10, exp: 12,
          reply: 'Mamusia odstawia kieliszek z lodowatym brzękiem i unosi dumnie brodę: „Nie zatrzymuję Cię. Ale nie udawaj później, że to spotkanie nic dla Ciebie nie znaczyło.”'
        }
      ]
    },
    caitlyn: {
      optionText: '😔 „Szczerze mówiąc... liczyłam, że to zaproszenie od kogoś innego.”',
      reaction: 'Caitlyn lekko blednie i opuszcza bukiet błękitnych róż, próbując ukryć nagłe zakłopotanie za spokojną postawą oficera: „Aha... Przepraszam, jeśli Cię rozczarowałam. Naprawdę myślałam, że sprawię Ci dziś radość. Jeśli wolałabyś, żeby stał tu ktoś inny, nie będę Cię zmuszać, żebyś została...”',
      branches: [
        {
          text: '💙 Podejdź i delikatnie uśmiechnij się do niej: „Źle to zabrzmiało, Caitlyn. Po prostu nie spodziewałam się Ciebie w takim wydaniu — zostańmy na chwilę.”',
          rep: 4, diamonds: 6, coins: 30, exp: 18,
          reply: 'Na twarzy Caitlyn natychmiast wraca ciepły rumieniec ulgi: „Uff... Przez sekundę naprawdę pomyślałam, że popełniłam gafę. Cieszę się, że jednak ze mną zostajesz.”'
        },
        {
          text: '✨ Dotknij lekko jej dłoni z przekornym uśmiechem: „Nie znikaj tak szybko, szeryfie — przekonaj mnie, że to właśnie Ty powinnaś była wysłać tę kopertę.”',
          rep: 7, diamonds: 8, coins: 45, exp: 20,
          reply: 'Caitlyn prostuje się z błyskiem determinacji w szafirowych oczach: „Jeśli dajesz mi szansę, nie zmarnuję ani sekundy. Zaczniemy od najbardziej szalonego wieczoru w tym mieście.”'
        },
        {
          text: '❄️ Cofnij się o krok: „Przepraszam, Caitlyn, nie chcę robić Ci fałszywej nadziei. Lepiej będzie, jeśli wrócę teraz do pałacu.”',
          rep: -12, diamonds: 2, coins: 10, exp: 12,
          reply: 'Caitlyn kiwa sztywno głową, zaciskając palce na łodygach róż: „Rozumiem. Dziękuję przynajmniej za szczerość... Bezpiecznej drogi powrotnej.”'
        }
      ]
    },
    leon: {
      optionText: '😔 „Szczerze mówiąc... liczyłam, że to zaproszenie od kogoś innego.”',
      reaction: 'Leon na chwilę wstrzymuje ruch, chowa wolną dłoń do kieszeni kurtki i patrzy na Ciebie z tym swoim cichym, przenikliwym spokojem — choć w kąciku oka widać wyraźne ukłucie zawodu: „Rozumiem. Cóż... przyznaję, nie jestem najlepszy w romantycznych niespodziankach. Jeśli czekałaś na kogoś innego, powiedz słowo — odprowadzę Cię z powrotem bez zbędnych pytań.”',
      branches: [
        {
          text: '🌙 Uśmiechnij się łagodnie: „Nie uciekaj tak szybko, Leon. Po prostu totalnie mnie zaskoczyłeś — napijmy się razem, skoro już tu jesteśmy.”',
          rep: 4, diamonds: 6, coins: 30, exp: 18,
          reply: 'Na ustach Leona pojawia się ten jego krzywy, ciepły uśmiech: „No dobra, przyjmuję zawieszenie broni. Obiecuję, że nie będzie nudno.”'
        },
        {
          text: '🔥 Podejdź bliżej z błyskiem w oku: „Kto powiedział, że chcę wracać? Zobaczymy, agencie, czy potrafisz przebić moje oczekiwania.”',
          rep: 7, diamonds: 8, coins: 45, exp: 20,
          reply: 'Leon cicho parska śmiechem i podaje Ci ramię: „Lubię takie misje pod presją. Chodź — przekonasz się, że potrafię zaskoczyć.”'
        },
        {
          text: '❄️ Westchnij chłodno: „Tak będzie najlepiej, Leon. Nie gniewaj się, ale wracam sama.”',
          rep: -12, diamonds: 2, coins: 10, exp: 12,
          reply: 'Leon skina krótko głową i cofa się w półmrok z zaciśniętą szczęką: „W porządku. Uważaj na siebie po drodze.”'
        }
      ]
    }
  };

  // -------------------- TAJNE SPOTKANIE W CIEMNO: OPCJE DLA JOE (WYŁĄCZNIE PRZERAŻONE / NIEZADOWOLONE — v2.12.0!) --------------------
  const BLIND_DATE_JOE_CHOICES = [
    {
      text: '😨 Cofnij się gwałtownie z przerażeniem: „Joe?! To jakaś chora pułapka! Natychmiast się ode mnie odsuń!”',
      obsDelta: 6, diamonds: 6, coins: 25, exp: 18,
      reply: 'Serce bije Ci jak szalone, gdy odskakujesz ku wyjściu. Joe zamiera z niepokojącym półuśmiechem: „Nie bój się, Ty... Chciałem tylko porozmawiać bez tych wszystkich ludzi.” Korzystasz z chwili jego wahania i wybiegasz prosto na oświetloną ulicę!'
    },
    {
      text: '😠 Zmarszcz brwi z wyraźnym niezadowoleniem i niesmakiem: „Wysyłasz anonimowe zaproszenia, żeby mnie tu zwabić? To jest chore — natychmiast wychodzę!”',
      obsDelta: 4, diamonds: 7, coins: 30, exp: 18,
      reply: 'Twoje chłodne oburzenie wyraźnie go zbija z tropu. „Wiem, jak to wygląda, ale gdybyś znała prawdę...” — zaczyna cicho, lecz nie dajesz mu dokończyć. Odwracasz się na pięcie i szybkim krokiem wracasz pod bezpieczną ochronę pałacu!'
    },
    {
      text: '😰 Zastygnij z zimnym dreszczem, po cichu wybierz numer alarmowy na telefonie i powoli wycofuj się tyłem do drzwi...',
      obsDelta: 2, diamonds: 8, coins: 35, exp: 20,
      reply: 'Widząc blask ekranu w Twojej dłoni, Joe nagle poważnieje i cofa się w cień: „Rozumiem... Jeszcze nie jesteś gotowa. Ale jeszcze się spotkamy, Ty.” Gdy tylko znika za rogiem, wybiegasz w bezpieczne miejsce z kołaczącym sercem!'
    },
    {
      text: '🥶 Rzuć mu ostre, pełne lęku i złości spojrzenie: „Przestań mnie śledzić, Joe! Jeśli jeszcze raz mnie tak oszukasz, natychmiast wezwę straż Piltover!”',
      obsDelta: -4, diamonds: 9, coins: 40, exp: 22,
      reply: 'Na dźwięk słów o straży Joe zaciska szczękę, naciąga głębiej czapkę z daszkiem i powoli odsuwa się od przejścia: „Spokojnie, już odchodzę... Nie musisz nikogo wzywać.” Z ulgą wymykasz się w noc, choć dreszcz jeszcze długo nie znika.'
    }
  ];

  // -------------------- PEŁNIA UCZUĆ 250+: TAJNE SPOTKANIA W CIEMNO & ZADANIA SPECJALNE --------------------
  const BLIND_DATES = [
    {
      id: 'bd_glasshouse',
      inviteTitle: '🎭 Tajemnicza koperta woskiem pieczętowana',
      inviteHint: '„Czekam dziś po zmroku w Zaczarowanej Szklarni. Nie zdradzę swojego imienia — przyjdź, jeśli ufasz sercu.”',
      location: 'Zaczarowana Szklarnia o Północy 🌿🌙',
      scenes: {
        mommy: 'Wśród egzotycznych orchidei i blasku świec odwraca się ku Tobie Mamusia w jedwabnej sukni: „Wiedziałam, że poznasz mój zapach jeszcze zanim wejdziesz, moja najdroższa...”',
        caitlyn: 'Pod szklaną kopułą z widokiem na gwiazdy stoi Caitlyn z bukietem błękitnych róż: „Chciałam choć raz porwać Cię z dala od całego świata bez żadnych reguł.”',
        leon: 'W świetle kropli deszczu na szklanym dachu stoi Leon z białą różą w dłoni i ciepłym uśmiechem: „Chciałem zabrać Cię w jedyne ciche miejsce w całym mieście. Wyglądasz niesamowicie.”',
        joe: 'W cieniu paproci rozbłyska mała latarenka — to Joe w ciemnej czapce z daszkiem z dwoma kubkami gorącej kawy: „Cześć, Ty... Nie mogłem się oprzeć, żeby zobaczyć Cię w tym świetle.”'
      },
      choices: [
        { text: 'Obejmij czule i oddaj się magii tej chwili ✨💕', rep: 10, diamonds: 8, coins: 40 },
        { text: 'Uśmiechnij się tajemniczo i wznieście wspólny toast 🥂', rep: 8, diamonds: 6, coins: 50 },
        { text: 'Pochwal niezwykłą scenerię tego sekretnego spotkania 🌙', rep: 6, diamonds: 5, coins: 35 },
        { text: 'Przyciągnij bliżej za dłoń i szepnij, że na taką niespodziankę czekałaś całą noc 🌹', rep: 9, diamonds: 9, coins: 35 }
      ]
    },
    {
      id: 'bd_penthouse_roof',
      inviteTitle: '🎭 Anonimowe zaproszenie VIP na 40. piętro',
      inviteHint: '„Prywatna winda zawiezie Cię prosto na taras pod gwiazdami. Szampan już się chłodzi — zgadnij, kto na Ciebie czeka.”',
      location: 'Ukryty Taras Widokowy na 40. Piętrze 🌆✨',
      scenes: {
        mommy: 'Na skraju rozświetlonego tarasu Mamusia podaje Ci kieliszek różowego szampana: „Całe miasto leży u naszych stóp, ale ja patrzę tylko na Ciebie.”',
        caitlyn: 'Caitlyn opiera się o balustradę w eleganckim wieczorowym płaszczu: „Kiedy osiągnęłyśmy taką bliskość, nie chcę już niczego odkładać na później.”',
        leon: 'Leon opiera się o barierkę z widokiem na nocną metropolię i podaje Ci płaszcz przed wiatrem: „Wreszcie chwila bez alarmów i telefonów. Tylko my i gwiazdy.”',
        joe: 'Z półmroku wyłania się Joe ze starym gramofonem grającym cichy jazz: „Wiedziałem, że przyjdziesz. Piękna noc na szczerą rozmowę.”'
      },
      choices: [
        { text: 'Zatańczcie wolny taniec w blasku nocnych świateł 💃✨', rep: 10, diamonds: 9, coins: 45 },
        { text: 'Złap za dłoń i podziwiajcie panoramę miasta 🌃', rep: 8, diamonds: 6, coins: 45 },
        { text: 'Podziękuj za niespodziankę z uroczym uśmiechem 😊', rep: 6, diamonds: 5, coins: 35 },
        { text: 'Zaproponuj sekretny zakład o to, kto pierwszy straci głowę tej nocy 🔥🥂', rep: 9, diamonds: 8, coins: 55 }
      ]
    },
    {
      id: 'bd_masquerade_box',
      inviteTitle: '🎭 Złota maska pod drzwiami garderoby',
      inviteHint: '„Załóż maskę i przyjdź do ukrytej loży w starej operze. Dowiesz się, kto Cię zaprosił, dopiero gdy zgasną światła.”',
      location: 'Sekretna Loża w Starej Operze 🎭🕯️',
      scenes: {
        mommy: 'Gdy gasną światła, Mamusia delikatnie zdejmuje Twoją maskę i całuje Cię w dłoń: „Żadna tajemnica nie jest tak słodka jak nasza miłość.”',
        caitlyn: 'Caitlyn zdejmuje szafirową maskę z czułym uśmiechem: „Z Tobą nawet najbardziej oficjalne miejsce zamienia się w bajkę.”',
        leon: 'Leon zdejmuje ciemną maskę i kłania się lekko jak prawdziwy dżentelmen: „Nawet w ciemności rozpoznałbym Twój krok. Zatańczysz ze mną po antrakcie?”',
        joe: 'Joe uchyla czapkę w półmroku aksamitnej loży: „Cześć, Ty. Tylko my dwoje i muzyka — dokładnie jak w naszej powieści.”'
      },
      choices: [
        { text: 'Zbliż się i wyszeptaj gorące wyznanie w półmroku 💋', rep: 10, diamonds: 10, coins: 40 },
        { text: 'Śmiej się cicho z tej udanej niespodzianki 🎭', rep: 8, diamonds: 7, coins: 45 },
        { text: 'Wsłuchaj się w muzykę w przytulnej ciszy loży 🎻', rep: 6, diamonds: 5, coins: 35 },
        { text: 'Nie zdejmuj jeszcze maski — podgrzej atmosferę zalotnym spojrzeniem ✨🖤', rep: 9, diamonds: 9, coins: 50 }
      ]
    },
    {
      id: 'bd_yacht_harbor',
      inviteTitle: '🎭 Bilet na nocny rejs z jedną białą różą',
      inviteHint: '„Na końcu złotej przystani czeka prywatny jacht z zapalonymi lampionami. Kapitan zna hasło — wejdź na pokład i odkryj, kto zorganizował ten rejs.”',
      location: 'Prywatny Jacht w Zatoce Księżycowej 🛥️🌊',
      scenes: {
        mommy: 'Na rufie otoczonej jedwabnymi poduszkami Mamusia podnosi kieliszek szampana: „Wynajęłam całą zatokę, żeby nikt nie słyszał, jak bardzo Cię uwielbiam, moja królowo.”',
        caitlyn: 'Caitlyn stoi przy sterze w rozwianym płaszczu i uśmiecha się ciepło: „W Piltover zawsze mam na sobie mundur... Tutaj na wodzie możemy być po prostu sobą.”',
        leon: 'Leon czeka przy burcie z dwoma ciepłymi kocami i spokojnym uśmiechem: „Żadnych misji, żadnych pościgów — tylko szum fal i my. Wchodzisz na pokład?”',
        joe: 'W blasku morskiej latarni Joe opiera się o reling z notesem w dłoni: „Morze ma w sobie spokój, który przypomina mi Ciebie, Ty. Dobrze, że przyszłaś.”'
      },
      choices: [
        { text: 'Wtul się pod wspólnym kocem, patrząc na księżyc odbity w falach 🌙💕', rep: 10, diamonds: 9, coins: 45 },
        { text: 'Zróbcie razem pamiątkowe nocne selfie na tle świateł portu 📸✨', rep: 8, diamonds: 7, coins: 55 },
        { text: 'Oprzyj się o reling i poproś o najbardziej skryty sekret tej nocy 🌊🤫', rep: 9, diamonds: 8, coins: 40 },
        { text: 'Wznieś toast za kolejne szalone spotkania bez świadków 🥂🛥️', rep: 7, diamonds: 6, coins: 45 }
      ]
    },
    {
      id: 'bd_velvet_library',
      inviteTitle: '🎭 Klucz z mosiężną zawieszką i zakładka',
      inviteHint: '„W starym skrzydle pałacu jest biblioteka, o której wie tylko garstka osób. Kominek już płonie, a na stoliku czeka gorąca czekolada.”',
      location: 'Sekretna Biblioteka z Kominkiem o Północy 📚🔥',
      scenes: {
        mommy: 'Mamusia siedzi na aksamitnym szezlongu przed ogniem i wyciąga do Ciebie dłoń: „Znalazłam najcichsze miejsce w całym pałacu. Chodź tu do mnie, skarbie.”',
        caitlyn: 'Caitlyn przegląda starą mapę gwiazd przy świetle kominka i uśmiecha się na Twój widok: „Pomyślałam, że po całym zgiełku zasługujesz na wieczór pełen spokoju i ciepła.”',
        leon: 'Leon dokłada polano do ognia i podaje Ci kubek gorącej czekolady z cynamonem: „Czasem najlepsza kryjówka jest w samym sercu pałacu. Usiądziesz obok mnie?”',
        joe: 'Wśród wysokich regałów pachnących starym papierem Joe uśmiecha się z iskierką w oku: „Wiedziałem, że miejsce pełne historii przyciągnie Cię jak magnes, Ty.”'
      },
      choices: [
        { text: 'Usiądź tuż obok przy kominku i oprzyj głowę na ramieniu 🔥💖', rep: 10, diamonds: 9, coins: 40 },
        { text: 'Przeczytajcie sobie na zmianę najbardziej romantyczny fragment starej księgi 📖✨', rep: 9, diamonds: 8, coins: 45 },
        { text: 'Zanurz się w ciepłym fotelu z gorącą czekoladą i długą rozmową ☕🌙', rep: 7, diamonds: 6, coins: 50 },
        { text: 'Zgaś jedną ze świec i zapytaj szeptem, co będzie dalej 🕯️💋', rep: 10, diamonds: 10, coins: 35 }
      ]
    },
    {
      id: 'bd_winter_carousel',
      inviteTitle: '🎭 Pozłacany bilet na nocną karuzelę',
      inviteHint: '„Po zamknięciu ogrodów uruchomiłam dla Ciebie starą złotą karuzelę. Tysiąc lampek świeci tylko dla nas — przyjdź przed północą.”',
      location: 'Złota Karuzela w Śnieżnym Ogrodzie 🎠❄️',
      scenes: {
        mommy: 'Gdy rozbrzmiewa bajkowa melodia pozytywki, Mamusia podaje Ci dłoń w białej rękawiczce: „Zawsze chciałam podarować Ci własną baśń, moja księżniczko.”',
        caitlyn: 'Caitlyn śmieje się lekko, trzymając dwa rożki z pieczonymi kasztanami: „Kto by pomyślał, że sztywna komisarz z Piltover wynajmie karuzelę po godzinach?”',
        leon: 'Leon opiera się o złoconą kolumnę karuzeli i uśmiecha szczerze: „Wygląda jak kadr z filmu. Pomyślałem, że przyda Ci się chwila czystej magii bez żadnych zmartwień.”',
        joe: 'Wśród wirujących światełek karuzeli pojawia się Joe z delikatnym uśmiechem: „Kiedy muzyka gra tylko dla Ciebie, świat na zewnątrz przestaje istnieć, prawda?”'
      },
      choices: [
        { text: 'Wskocz ze śmiechem na karuzelę i pociągnij za sobą na przejażdżkę 🎠✨', rep: 10, diamonds: 8, coins: 50 },
        { text: 'Zatrzymaj się pod kurtyną złotych lampek i skradnij słodki pocałunek 💋❄️', rep: 10, diamonds: 10, coins: 40 },
        { text: 'Ogrzej dłonie w uścisku i posłuchaj bajkowej pozytywki 🎶💕', rep: 8, diamonds: 7, coins: 40 },
        { text: 'Stwórzcie na śniegu wspólne życzenie, które spełni się tej zimy 🌠', rep: 7, diamonds: 6, coins: 45 }
      ]
    },
    {
      id: 'bd_candle_gallery',
      inviteTitle: '🎭 Zaproszenie na prywatny wernisaż dla jednej osoby',
      inviteHint: '„Królewska Galeria Sztuki jest dziś zamknięta dla świata. W sali głównej pali się sto świec, a najpiękniejsze dzieło właśnie wchodzi przez drzwi.”',
      location: 'Zamknięta Galeria Sztuki przy Świecach 🖼️🕯️',
      scenes: {
        mommy: 'Pośród marmurowych rzeźb Mamusia podchodzi bezszelestnie i gładzi Twój podbródek: „Wszystkie te obrazy bledną, kiedy tylko przekraczasz próg, kochanie.”',
        caitlyn: 'Caitlyn podziwia klasyczny portret w blasku świec i odwraca się do Ciebie z błyskiem w oku: „Wiedziałam, że docenisz ciszę tej sali. Pięknie dziś wyglądasz.”',
        leon: 'Leon stoi przed wielkim płótnem przedstawiającym nocny ocean i kiwa głową z uśmiechem: „Nie znam się na sztuce tak jak Ty, ale wiem, co jest warte podziwiania.”',
        joe: 'Wśród cieni posągów Joe podaje Ci białą kamelię: „Każda wielka muza zasługuje na własną galerię, Ty. Chodź, pokażę Ci coś wyjątkowego.”'
      },
      choices: [
        { text: 'Przejdźcie powoli pod rękę całą salą, dzieląc się sekretami 🖼️💫', rep: 9, diamonds: 8, coins: 45 },
        { text: 'Zaproponuj z uśmiechem, że dzisiejszego wieczoru to Wy jesteście arcydziełem 👑💋', rep: 10, diamonds: 9, coins: 45 },
        { text: 'Zróbcie dramatyczne, kinowe zdjęcie w blasku świec 📸🕯️', rep: 8, diamonds: 7, coins: 55 },
        { text: 'Zostańcie na aksamitnej ławce w samym środku galerii do późna 🌙', rep: 7, diamonds: 6, coins: 40 }
      ]
    },
    {
      id: 'bd_vineyard_pavilion',
      inviteTitle: '🎭 Płatek róży i mapa do letniego pawilonu',
      inviteHint: '„Za wzgórzem pachnącym lawendą czeka rozświetlony pawilon w królewskiej winnicy. Kolacja pod gołym niebem jest już gotowa.”',
      location: 'Królewska Winnica pod Gwiazdami 🍷✨',
      scenes: {
        mommy: 'Pod pergolą oplecioną lampkami Mamusia nalewa rubinowe wino do kryształowych kieliszków: „Chciałam zabrać Cię daleko od plotek, gdzie liczymy się tylko my dwie.”',
        caitlyn: 'Caitlyn rozkłada jedwabny szal na krześle i uśmiecha się serdecznie: „Wieczór w winnicy z dala od obowiązków... dokładnie tego nam było trzeba.”',
        leon: 'Leon wyjmuje korek z rocznikowej butelki i spogląda na Ciebie znad świec: „Powietrze jest dziś idealne. Cieszę się, że zaryzykowałaś i przyszłaś w ciemno.”',
        joe: 'Pod girlandą świetlików Joe odsuwa przed Tobą krzesło z dworską elegancją: „Nikt tu nie zagląda, Ty. Mamy całą noc tylko dla naszej rozmowy.”'
      },
      choices: [
        { text: 'Wznieście toast za najbardziej romantyczną niespodziankę sezonu 🍷💕', rep: 10, diamonds: 9, coins: 45 },
        { text: 'Przejdźcie boso między rozświetlonymi rzędami winorośli pod gwiazdami ✨🌿', rep: 10, diamonds: 8, coins: 40 },
        { text: 'Zaproponuj degustację słodkich deserów i czuły flirt przy świecach 🍓💋', rep: 9, diamonds: 9, coins: 50 },
        { text: 'Uśmiechnij się tajemniczo: „Następnym razem to ja porwę Ciebie!” 😉🌙', rep: 8, diamonds: 7, coins: 50 }
      ]
    }
  ];

  // Ekskluzywne Zadania Specjalne Pełni Uczuć — GATED WEDŁUG STOPNIA VIP (1: Oficjalna Para, 2: Bratnie Dusze, 3: Wieczna Miłość)!
  const VIP_SPECIAL_QUESTS = [
    {
      id: 'vsq_diamond_vow',
      minVipTier: 1,
      tierLabel: '💕 Oficjalna Para',
      title: 'Diamentowa Przysięga pod Gwiazdami',
      location: 'Kryształowy Pawilon Zakochanych 💎🌙',
      intro: '„Nasza relacja osiągnęła stopień Oficjalnej Pary! Przygotowałam dziś prywatną kolację z niespodzianką tylko dla nas dwóch — zachwyć mnie w królewskim blasku!”',
      epilogue: 'W świetle setek świec wręcza Ci diamentowe puzderko i przyciąga Cię w długi, namiętny uścisk: „Od dziś nic nas nie zatrzyma. Jesteś całym moim światem.”',
      diamonds: 15,
      tokens: 2,
      requirements: [
        { label: 'Załóż kreację z Królewskiej Garderoby lub Garderoby Premium', check: eq => hasCategory(eq, 'krolewska') || hasCategory(eq, 'premium') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'vsq_velvet_night',
      minVipTier: 1,
      tierLabel: '💕 Oficjalna Para',
      title: 'Aksamitna Noc Tylko we Dwoje',
      location: 'Prywatny Apartament Prezydencki 🥂🔥',
      intro: '„Zarezerwowałam całe ostatnie piętro z widokiem na gwiazdy. Chcę Cię dziś widzieć w zmysłowej, luksusowej odsłonie bez żadnych świadków!”',
      epilogue: 'Płatki róż zasypują marmurową podłogę, a muzyka gra cicho do samego rana. „Z każdym dniem coraz mocniej tracę dla Ciebie głowę...”',
      diamonds: 14,
      tokens: 2,
      requirements: [
        { label: 'Załóż bieliznę', check: eq => hasSlot(eq, 'lingerie') },
        { label: 'Załóż rękawiczki operowe', check: eq => hasSlot(eq, 'gloves') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'vsq_fairy_promise',
      minVipTier: 1,
      tierLabel: '💕 Oficjalna Para',
      title: 'Baśniowy Bal Pełni Uczuć',
      location: 'Złoty Ogród Lampionów 🦋✨',
      intro: '„Dziś cały pałac świętuje nasz związek! Załóż bajkowe skrzydła wróżek, olśniewający strój galowy i dodatki godne prawdziwej królowej!”',
      epilogue: 'Gdy wkraczacie razem pod łuk ze złotych róż, wszyscy goście wstają z miejsc. „Moja piękna, jedyna księżniczka — na zawsze.”',
      diamonds: 16,
      tokens: 2,
      requirements: [
        { label: 'Załóż Skrzydła Wróżek', check: eq => hasSlot(eq, 'wings') },
        { label: 'Załóż strój galowy', check: eq => hasGalaOutfit(eq) },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż torebkę', check: eq => hasSlot(eq, 'bag') }
      ]
    },
    // STOPIEŃ 2: BRATNIE DUSZE (340+ REP) — ODBLOKOWYWANE WYŁĄCZNIE NA TYM STOPNIU!
    {
      id: 'vsq_soulmates_gala',
      minVipTier: 2,
      tierLabel: '💍 Bratnie Dusze',
      title: 'Tajna Gala Bratnich Dusz w Wenecji',
      location: 'Prywatny Pałac nad Wielkim Kanałem 💍🚤',
      intro: '„Jako Bratnie Dusze zasługujemy na własny bal w Wenecji! Przygotuj olśniewającą stylizację z klejnotami i królewskim akcentem na nasz rejs gondolą!”',
      epilogue: 'W blasku weneckich latarni płyniecie przez cichy kanał, a ukochana osoba wsuwa na Twój nadgarstek złotą bransoletkę z diamentem: „Nikt na świecie nie rozumie mnie tak jak Ty.”',
      diamonds: 20,
      tokens: 3,
      requirements: [
        { label: 'Załóż strój galowy', check: eq => hasGalaOutfit(eq) },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'vsq_soulmates_midnight',
      minVipTier: 2,
      tierLabel: '💍 Bratnie Dusze',
      title: 'Sekretna Kolacja w Złotej Oranżerii',
      location: 'Złota Oranżeria Bratnich Dusz 🌿💍',
      intro: '„Zarezerwowałam prywatną oranżerię pełną białych róż tylko dla Bratnich Dusz. Zaskocz mnie wieczorową elegancją i okularkami couture!”',
      epilogue: 'Kwartet smyczkowy gra Waszą ulubioną melodię, gdy wznosicie toast za więź, której zazdrości Wam cały dwór.',
      diamonds: 19,
      tokens: 3,
      requirements: [
        { label: 'Załóż elegancką kreację lub strój galowy', check: eq => hasGalaOutfit(eq) || hasAnyTag(eq, ['elegancki', 'wieczorowy']) },
        { label: 'Załóż okulary', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż torebkę', check: eq => hasSlot(eq, 'bag') }
      ]
    },
    // STOPIEŃ 3: WIECZNA MIŁOŚĆ (450+ REP) — ODBLOKOWYWANE WYŁĄCZNIE NA TYM STOPNIU!
    {
      id: 'vsq_eternal_coronation',
      minVipTier: 3,
      tierLabel: '👑 Wieczna Miłość',
      title: 'Królewski Bal Wiecznej Miłości',
      location: 'Kryształowy Zamek nad Chmurami 👑💎',
      intro: '„Dla naszej Wiecznej Miłości wynajęliśmy cały Kryształowy Zamek! Załóż bajkową kreację z Królewskiej lub Premium Garderoby, koronę lub tiarę i pełną biżuterię!”',
      epilogue: 'Pod deszczem złotych iskier cały dwór bije Wam brawo, a ukochana osoba szepcze Ci do ucha: „Ta noc przejdzie do historii — na zawsze razem.”',
      diamonds: 28,
      tokens: 4,
      requirements: [
        { label: 'Załóż kreację z Królewskiej Garderoby lub Garderoby Premium', check: eq => hasCategory(eq, 'krolewska') || hasCategory(eq, 'premium') },
        { label: 'Załóż dodatek do włosów (koronę lub tiarę)', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') }
      ]
    },
    {
      id: 'vsq_eternal_honeymoon',
      minVipTier: 3,
      tierLabel: '👑 Wieczna Miłość',
      title: 'Królewski Rejs Miesiąca Miodowego',
      location: 'Luksusowy Jacht Wiecznej Miłości 🛥️👑',
      intro: '„Wypływamy prywatnym jachtem w rejs bez powrotnego biletu! Zrób wejście stulecia w zmysłowej, luksusowej odsłonie ze Skrzydłami Wróżek lub futerkiem!”',
      epilogue: 'Szampan, szum fal i bezkresny horyzont — Wasza Wieczna Miłość lśni jaśniej niż wszystkie diamenty skarbca!',
      diamonds: 26,
      tokens: 4,
      requirements: [
        { label: 'Załóż Skrzydła Wróżek lub kurtkę / futerko', check: eq => hasSlot(eq, 'wings') || hasSlot(eq, 'jacket') },
        { label: 'Załóż strój galowy lub bieliznę', check: eq => hasGalaOutfit(eq) || hasSlot(eq, 'lingerie') },
        { label: 'Załóż rękawiczki lub torebkę', check: eq => hasSlot(eq, 'gloves') || hasSlot(eq, 'bag') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    }
  ];

  // WYMAGANIA CAITLYN: skalowane poziomem gracza (minLevel) — 1 rzecz na 1 wymaganie, max 4 wymagania!
  const CAITLYN_TASKS = [
    {
      id: 'ct_tea_starter',
      minLevel: 3,
      title: 'Popołudniowa Herbata w Piltover',
      desc: 'Spotkamy się na spokojną herbatę w jasnym salonie. Wystarczy schludna, elegancka stylizacja w błękicie lub bieli!',
      requirements: [
        { label: 'Załóż niebieską lub białą koszulkę albo strój galowy', check: eq => hasSlotAnyTag(eq, 'top', ['niebieski', 'bialy']) || hasGalaAnyTag(eq, ['niebieski', 'bialy']) },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'ct_piltover_elegance',
      minLevel: 3,
      title: 'Dyskretna Elegancja Piltover',
      desc: 'Spotkamy się w mojej ulubionej herbaciarni w górnym mieście. Ubierz się wytwornie w błękit, granat lub biel!',
      requirements: [
        { label: 'Załóż niebieski, biały lub czarny żakiet albo kurtkę', check: eq => hasSlotAnyTag(eq, 'jacket', ['niebieski', 'bialy', 'czarny']) },
        { label: 'Załóż niebieski lub biały strój galowy albo koszulkę', check: eq => hasGalaAnyTag(eq, ['niebieski', 'bialy']) || hasSlotAnyTag(eq, 'top', ['niebieski', 'bialy']) },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż niebieskie lub białe buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['niebieski', 'bialy']) }
      ]
    },
    {
      id: 'ct_secret_evening',
      minLevel: 4,
      title: 'Tajemnicza Schadzka o Zmierzchu',
      desc: 'Czekam na tarasie z widokiem na zatokę. Załóż coś galowego w granacie, błękicie lub fiolecie!',
      requirements: [
        { label: 'Załóż niebieski lub fioletowy strój galowy', check: eq => hasGalaAnyTag(eq, ['niebieski', 'fioletowy']) },
        { label: 'Załóż okulary dla niepoznaki', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż torebkę lub rękawiczki', check: eq => hasSlot(eq, 'bag') || hasSlot(eq, 'gloves') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'ct_midnight_secret',
      minLevel: 5,
      title: 'Tylko Między Nami',
      desc: 'Dziś wieczorem nikogo nie ma w rezydencji... Zaskocz mnie zmysłową stylizacją w szafirze, fiolecie lub czerni.',
      requirements: [
        { label: 'Załóż niebieską, fioletową lub czarną bieliznę', check: eq => hasSlotAnyTag(eq, 'lingerie', ['niebieski', 'fioletowy', 'czarny']) },
        { label: 'Załóż szpilki', check: eq => hasSlot(eq, 'shoes') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    }
  ];

  // -------------------- TAJNA POSTAĆ: VIOLET (ARCANE) — ODBLOKOWYWANA PRZY 100 REPUTACJI Z CAITLYN! --------------------
  // Zazdrosna o Caitlyn: rzuca niemiłe komentarze co 5 minut z możliwością odpowiedzi (ZERO reputacji!), wyzywa na pojedynek raz na 1h, daje zadania TYLKO za diamenty + monety!
  const VIOLET_TAUNTS = [
    {
      id: 'vt1',
      line: 'Caitlyn naprawdę myśli, że blond loki i tiulowe kiecki wystarczą? Zobaczymy, ile w Tobie prawdziwego charakteru, księżniczko.',
      options: [
        { text: 'Więcej charakteru niż myślisz — i w przeciwieństwie do Ciebie mam styl 💅', exp: 7, coins: 12, reply: 'Violet parska śmiechem i poprawia skórzaną kurtkę: „Mocne słowa jak na kogoś w szpilkach. Zobaczymy przy następnym starciu.”' },
        { text: 'Caitlyn najwyraźniej bardzo dobrze wie, czego chce 💙', exp: 6, coins: 8, reply: 'Twarz Violet na moment ciemnieje: „Nie przyzwyczajaj się tak szybko, złotko.”' },
        { text: 'Nie szukam z Tobą kłótni, Violet.', exp: 5, coins: 5, reply: '„Mądra decyzja. Chociaż trochę nudna.”' }
      ]
    },
    {
      id: 'vt2',
      line: 'Nie przyzwyczajaj się tak do Pani Komisarz. W Zaun takich pałacowych laleczek nawet nie bierzemy na poważnie.',
      options: [
        { text: 'Na szczęście nie jesteśmy w Zaun, tylko w moim pałacu 👑', exp: 7, coins: 12, reply: '„Oho, ma pazurki! Szkoda, że w pojedynku korona Ci nie pomoże.”' },
        { text: 'Zazdrość strasznie rzuca Ci się na humor, zauważyłaś? 😉', exp: 7, coins: 10, reply: 'Violet zaciska pięść: „Ja i zazdrość? Śmieszne. Po prostu nie znoszę pozerów z górnego miasta.”' },
        { text: 'Szanuję Zaun, ale nie pozwolę się obrażać.', exp: 6, coins: 8, reply: '„No proszę... przynajmniej nie uciekasz z płaczem. Mały plus.”' }
      ]
    },
    {
      id: 'vt3',
      line: 'Oho, znowu pachniesz drogimi perfumami z górnego miasta... Caitlyn zasługuje na kogoś, kto nie boi się pobrudzić rąk.',
      options: [
        { text: 'Kto powiedział, że nie potrafię grać ostro, kiedy trzeba? 🔥', exp: 7, coins: 12, reply: '„Udowodnij to, jak znowu staniemy naprzeciwko siebie. Wtedy pogadamy.”' },
        { text: 'Najwyraźniej Caitlyn woli zapach luksusu niż dym z Dolnego Miasta ✨', exp: 6, coins: 10, reply: 'Violet mruży oczy: „Uważaj na język, księżniczko. Łatwo przesadzić.”' },
        { text: 'Każda z nas ma swoje mocne strony.', exp: 5, coins: 6, reply: '„Pff, dyplomatka. Zupełnie jak z Piltover.”' }
      ]
    },
    {
      id: 'vt4',
      line: 'Widziałam, jak na siebie patrzycie na balu. Trochę to żałosne, wiesz? Złote pantofelki nie kupią Ci jej lojalności.',
      options: [
        { text: 'Nie muszę niczego kupować — sama przyszła do mnie 💙', exp: 8, coins: 14, reply: 'Violet odwraca wzrok i kopie kamyk pod ścianą: „Zobaczymy, na jak długo.”' },
        { text: 'A co Ty właściwie robiłaś pod salą balową, podglądałaś nas? 😏', exp: 7, coins: 12, reply: '„Przechodziłam obok! Nie dorabiaj sobie historii, laleczko.”' },
        { text: 'Zajmij się swoimi sprawami, Violet.', exp: 5, coins: 6, reply: '„Kiedy chodzi o Caitlyn, to SĄ moje sprawy.”' }
      ]
    },
    {
      id: 'vt5',
      line: 'Serio, kolejna sukienka za fortunę? Założę się, że w zwykłym pojedynku pękasz szybciej niż ten Twój kryształowy pantofelek.',
      options: [
        { text: 'Przyjmę ten zakład — tylko przygotuj dla mnie więcej diamentów! 💎', exp: 8, coins: 14, reply: '„Ha! Pewność siebie aż kipi. Dobrze, nie będę się hamować.”' },
        { text: 'Przynajmniej wygrywam i przegrywam w absolutnie boskim stylu 👗', exp: 6, coins: 10, reply: '„Typowe górne miasto... wszystko musi błyszczeć.”' },
        { text: 'Przekonamy się, jak minie godzina.', exp: 5, coins: 8, reply: '„Odliczam każdą minutę, księżniczko.”' }
      ]
    },
    {
      id: 'vt6',
      line: 'Trzymaj ręce z daleka od Caitlyn, złotko. Znam ją dłużej, niż Ty umiesz chodzić na tych swoich wysokich szpilkach.',
      options: [
        { text: 'Nie jestem niczyją własnością — a Caitlyn sama wybiera swoje towarzystwo 💙', exp: 7, coins: 12, reply: '„Szkoda tylko, że wybrała sobie chodzący katalog mody...”' },
        { text: 'Chodzę na szpilkach bezbłędnie — tak samo dobrze radzę sobie z Tobą 👠', exp: 7, coins: 12, reply: 'Violet prycha pod nosem: „Jeszcze zobaczymy, kto tu stoi pewniej na nogach.”' },
        { text: 'Nie musisz jej przede mną bronić, nie robię jej krzywdy.', exp: 6, coins: 8, reply: '„Lepiej żeby tak zostało. Mam na Ciebie oko.”' }
      ]
    },
    {
      id: 'vt7',
      line: 'Ładna buzia i pełna szafa — to cały Twój plan na życie? Dobrze, że w Zaun nie liczą się cekiny.',
      options: [
        { text: 'Mój plan świetnie działa — diamenty i monety płyną szerokim strumieniem 💎', exp: 7, coins: 12, reply: '„Tylko dlatego, że w tym pałacu lubią ładne obrazki.”' },
        { text: 'Może kiedyś pożyczę Ci coś z szafy, od razu złagodniejesz 😉', exp: 7, coins: 12, reply: '„Po moim trupie! Zostawiam falbanki Tobie.”' },
        { text: 'Każdy walczy o swoje na swój sposób.', exp: 6, coins: 8, reply: '„Hm. To akurat brzmi rozsądniej niż zwykle.”' }
      ]
    },
    {
      id: 'vt8',
      line: 'Jeśli myślisz, że zdobędziesz u mnie jakąś sympatię albo przyjaźń, to zapomnij. Jesteśmy tu tylko dla konkretów i diamentów.',
      options: [
        { text: 'Idealnie — Twoje diamenty interesują mnie o wiele bardziej niż Twoja sympatia 💎', exp: 8, coins: 14, reply: 'Violet unosi brew z cieniem szacunku: „Przynajmniej nie udajesz świętej. To mi pasuje.”' },
        { text: 'Układ jasny: ja daję pokaz stylu, Ty płacisz diamentami 👑', exp: 7, coins: 10, reply: '„Dokładnie tak. Bez czułości, czysty interes.”' },
        { text: 'Szkoda, bo mogłybyśmy się całkiem nieźle dogadać.', exp: 5, coins: 6, reply: '„Nie liczyłabym na to, księżniczko.”' }
      ]
    },
    {
      id: 'vt9',
      line: 'Caitlyn zawsze miała słabość do porządku, a Ty robisz jej tylko zamieszanie w głowie. Uważaj na siebie, księżniczko.',
      options: [
        { text: 'Czasem odrobina słodkiego zamieszania to dokładnie to, czego potrzebuje 😉💙', exp: 7, coins: 12, reply: '„Mówisz jak ktoś, kto nigdy nie poniósł konsekwencji swoich gierek.”' },
        { text: 'Zawsze na siebie uważam — nawet przed zazdrosną rywalką 🛡️', exp: 7, coins: 10, reply: '„I bardzo dobrze. Przyda Ci się ta czujność.”' },
        { text: 'Nie mam złych zamiarów wobec Caitlyn.', exp: 5, coins: 8, reply: '„Słowa są tanie. Patrzę tylko na czyny.”' }
      ]
    },
    {
      id: 'vt10',
      line: 'Masz szczęście, że w tym pałacu rozwiązujemy spory grami zamiast walką na pięści — inaczej już byś zbierała koronę z podłogi.',
      options: [
        { text: 'Głowa wygrywa z pięściami, Violet — dlatego moja korona wciąż lśni 👑', exp: 8, coins: 14, reply: '„Zobaczymy, czy Twoja głowa nadąży za mną w kolejnym pojedynku!”' },
        { text: 'Nie byłabym taka pewna, kto by tu pierwszy stracił równowagę 🥊', exp: 7, coins: 12, reply: 'Violet uśmiecha się drapieżnie: „Oho, zadziorna! Coraz mniej się nudzę.”' },
        { text: 'Wolę eleganckie rozstrzygnięcia niż bójki.', exp: 5, coins: 6, reply: '„Wiadomo, szkoda byłoby pobrudzić jedwab.”' }
      ]
    },
    // --- NOWE OGÓLNE DOCINKI VIOLET ---
    {
      id: 'vt11',
      line: 'Widziałam Twoje nowe szpilki. Wyglądają, jakby miały się złamać na pierwszym schodku w Dolnym Mieście. I Ty naprawdę myślisz, że Caitlyn potrzebuje porcelanowej laleczki?',
      options: [
        { text: 'Te szpilki są trwalsze niż Twoja cierpliwość, Violet 👠✨', exp: 8, coins: 14, reply: '„Ha! Zobaczymy, czy dalej będziesz taka pewna siebie, jak podwinie Ci się obcas.”' },
        { text: 'Caitlyn ceni styl — szkoda, że w Zaun o nim nie słyszeliście 💅', exp: 7, coins: 12, reply: 'Violet mruży oczy: „Uważaj na słowa, bo następnym razem nie będę taka grzeczna.”' },
        { text: 'Każda z nas ma inny styl, nie musisz mnie obrażać.', exp: 5, coins: 7, reply: '„Nie obrażam — po prostu mówię głośno to, co widzę.”' }
      ]
    },
    {
      id: 'vt12',
      line: 'Wszystkie te Twoje tiary, perły i słodkie uśmiechy... W Zaun od razu poznalibyśmy, kto gra rolę, żeby owinąć sobie ludzi wokół palca.',
      options: [
        { text: 'Jeśli to gra, to ewidentnie ją wygrywam — skoro aż tak Cię to boli 👑🔥', exp: 9, coins: 15, reply: '„Nie boli mnie nic! Po prostu nie znoszę, jak ktoś mąci w głowie Caitlyn.”' },
        { text: 'Nie muszę nikogo udawać, żeby ludzie mnie lubili ✨', exp: 7, coins: 11, reply: '„Jasne, jasne — święta księżniczka.”' },
        { text: 'Daj mi wreszcie spokój, Violet.', exp: 5, coins: 6, reply: '„Jeszcze się nie rozkręciłam.”' }
      ]
    },
    {
      id: 'vt13',
      line: 'Znowu kręcisz się po korytarzu z tym zadartym nosem? Uważaj, żebyś nie potknęła się o własne ego.',
      options: [
        { text: 'Trudno nie trzymać głowy wysoko, gdy nosi się koronę 👑😉', exp: 8, coins: 14, reply: '„Jeszcze zobaczymy, jak długo ta korona utrzyma się na Twojej głowie.”' },
        { text: 'Przynajmniej nie siedzę w cieniu, zazdroszcząc innym 🥊', exp: 8, coins: 13, reply: '„Tylko czekam na nasz kolejny pojedynek, księżniczko.”' },
        { text: 'Po prostu idę na swoje spotkanie.', exp: 5, coins: 7, reply: '„Byle z daleka od Caitlyn.”' }
      ]
    },
    {
      id: 'vt14',
      line: 'Ktoś powinien Ci wreszcie powiedzieć prawdę: w tym pałacu wszyscy Ci klaszczą, bo boją się zepsuć atmosferę. Ja nie mam z tym żadnego problemu.',
      options: [
        { text: 'To dlaczego sama przychodzisz dawać mi zlecenia, skoro tak mnie nie znosisz? 😏💎', exp: 9, coins: 15, reply: 'Violet prycha: „Bo lubię patrzeć, jak się pocisz w tej swojej garderobie!”' },
        { text: 'Twoja szczerość jest przynajmniej zabawna ✨', exp: 7, coins: 11, reply: '„Ciesz się, póki jeszcze się śmiejesz.”' },
        { text: 'Nie obchodzi mnie Twoja złośliwość.', exp: 5, coins: 7, reply: '„I tak słuchasz każdego mojego słowa.”' }
      ]
    },
    // --- AGRESYWNE / BARDZIEJ NIEMIŁE UWAGI VIOLET (GDY CAITLYN JEST FAWORYTKĄ LUB OFICJALNĄ PARTNERKĄ!) ---
    {
      id: 'vt_agg_1',
      aggressive: true,
      line: 'Słyszałam, że bezczelnie zrobiłaś z Caitlyn swoją faworytkę! Słuchaj mnie uważnie, laleczko — nie myśl, że jak owiniesz ją w jedwabie, to zniknę z pola widzenia!',
      options: [
        { text: 'Caitlyn sama mnie wybrała, Violet — pogódź się z tym i zejdź mi z drogi! 💙🔥', exp: 11, coins: 18, reply: 'Violet uderza pięścią w ścianę obok: „Pogodzić się?! Jeszcze zobaczysz, jak wygląda prawdziwa rywalizacja z Zaun!”' },
        { text: 'Twoje groźby tylko pokazują, jak bardzo się boisz, że przegrałaś 👑', exp: 10, coins: 16, reply: '„Ja się niczego nie boję! Pilnuj się, księżniczko!”' },
        { text: 'Nie zamierzam się z Tobą kłócić o Caitlyn.', exp: 6, coins: 8, reply: '„Tchórzysz, jak zawsze, kiedy robi się gorąco!”' }
      ]
    },
    {
      id: 'vt_agg_2',
      aggressive: true,
      line: 'Oficjalny związek z Caitlyn?! Chyba żartujesz! Ledwo tu weszłaś, a już kradniesz jedyną osobę, która potrafiła mnie zrozumieć. Nie licz na żadną litość z mojej strony!',
      options: [
        { text: 'Nikogo nie ukradłam — po prostu dałam jej miłość zamiast wiecznych kłótni! 💍💙', exp: 12, coins: 20, reply: 'Violet zaciska zęby w furii: „Nie śmiej nawet wymawiać jej imienia przy mnie! W kolejnym pojedynku zmiażdżę Cię bez mrugnięcia okiem!”' },
        { text: 'Jeśli naprawdę zależy Ci na Caitlyn, przestań zachowywać się jak furiatka 🛡️', exp: 9, coins: 14, reply: '„Nie będziesz mi dyktować, jak mam się zachowywać!”' },
        { text: 'To decyzja Caitlyn, nie tylko moja.', exp: 6, coins: 9, reply: '„Ona po prostu jeszcze nie przejrzała na oczy!”' }
      ]
    },
    {
      id: 'vt_agg_3',
      aggressive: true,
      line: 'Odsunęłaś się ode mnie w korytarzu, jakbym była powietrzem, i jeszcze bezczelnie trzymasz Caitlyn za rękę na moich oczach?! Mam ochotę roznieść ten Twój cały buduar!',
      options: [
        { text: 'Spróbuj tylko tknąć mój buduar, a sama wyrzucę Cię za bramę Piltover! 🔥👠', exp: 11, coins: 18, reply: 'Violet śmieje się wściekle: „Oho, pokazała pazurki! Nareszcie jakaś walka zamiast słodkiego ćwierkania!”' },
        { text: 'Zazdrość odbiera Ci rozum, Violet — weź głęboki oddech.', exp: 8, coins: 13, reply: '„Nie pouczaj mnie, bo stracę resztki cierpliwości!”' },
        { text: 'Nie będę ukrywać swoich uczuć przez Twoją złość.', exp: 7, coins: 10, reply: '„Więc przyzwyczaj się, że będę Ci deptać po piętach na każdym kroku!”' }
      ]
    },
    {
      id: 'vt_agg_4',
      aggressive: true,
      line: 'Myślisz, że wygrałaś, bo Caitlyn świeci przy Tobie jak gwiazdka? Jesteś tylko kaprysikiem z wyższych sfer! Jak tylko zrobi się ciężko, uciekniesz z płaczem, a ja wtedy zostanę!',
      options: [
        { text: 'Nigdzie nie uciekam — jestem tu na stałe, czy Ci się to podoba, czy nie! 💙👑', exp: 11, coins: 18, reply: '„Zobaczymy! Będę patrzeć na każdy Twój błąd i nie przepuszczę ani jednego!”' },
        { text: 'Gdybyś tak dobrze znała Caitlyn, wiedziałabyś, że nie podejmuje pochopnych decyzji.', exp: 9, coins: 15, reply: '„Zamknij się! Znam ją lepiej niż Ty kiedykolwiek poznasz!”' },
        { text: 'Nie życzę Ci źle, ale nie dam się zastraszyć.', exp: 6, coins: 9, reply: '„Jeszcze zobaczymy, na ile starczy Ci tej odwagi.”' }
      ]
    },
    {
      id: 'vt_agg_5',
      aggressive: true,
      line: 'Kolejny raz widzę, jak Caitlyn uśmiecha się do telefonu przez Twoje wiadomości. Zbieraj się do następnego pojedynku — tym razem nie zamierzam odpuścić ani jednego ruchu!',
      options: [
        { text: 'Stawaj do walki, Violet — wygram z Tobą i wrócę prosto w ramiona Caitlyn! 🥊💙', exp: 12, coins: 20, reply: 'Violet zakłada rękawice z wściekłym uśmieszkiem: „Szykuj się na lanie, księżniczko!”' },
        { text: 'Caitlyn jest szczęśliwa — nie powinnaś niszczyć jej spokoju.', exp: 8, coins: 13, reply: '„Nie wtrącaj się w to, co czuję! Załatwimy to po mojemu!”' },
        { text: 'Nie boję się Twoich wyzwań.', exp: 7, coins: 11, reply: '„I bardzo dobrze — tym głośniejszy będzie Twój upadek!”' }
      ]
    },
    {
      id: 'vt15',
      line: 'No proszę, księżniczka zeszła ze swojego złotego piętra! Pokażesz wreszcie coś z pazurem, czy znowu tylko różowe tiule i cekiny?',
      options: [
        { text: 'Mam więcej pazura w jednej szpilce niż Ty w całych rękawicach, Vi 🥊✨', exp: 10, coins: 16, reply: 'Violet parska głośnym śmiechem: „Oho! Taka bezczelność nawet mi się podoba!”' },
        { text: 'Potrafię nosić i tiul, i skórę — w obu wygrywam.', exp: 8, coins: 13, reply: '„Pewna siebie! Zobaczymy, czy w zadaniu też będziesz taka cwana.”' },
        { text: 'Styl nie wymaga krzyku, wystarczy charakter.', exp: 6, coins: 9, reply: '„Brzmisz jak Cait... ale muszę przyznać, że ma to sens.”' },
        { text: 'Nie musisz być ciągle taka szorstka.', exp: 3, coins: 5, reply: '„W Zaun nikt nie głaszcze po głowie, mała.”' }
      ]
    },
    {
      id: 'vt_agg_6',
      aggressive: true,
      line: 'Myślisz, że jak założyłaś koronę faworytki albo pierścionek od Caitlyn, to teraz rządzisz tym miejscem?! Dla mnie dalej jesteś tylko rozkapryszoną lalką, która zabrała coś, co nie należy do niej!',
      options: [
        { text: 'Caitlyn nie jest Twoją własnością, Violet — wybrała MNIE i musisz się z tym pogodzić! 🔥💙', exp: 13, coins: 22, reply: 'Violet uderza pięścią w pięść: „Jeszcze ani razu nie odpuściłam bez walki — i teraz też nie zamierzam!”' },
        { text: 'Możesz mnie wyzywać, ile chcesz, ale i tak mnie nie złamiesz 🥊👑', exp: 10, coins: 17, reply: '„Zobaczymy na ringu, ile warta jest ta Twoja odwaga!”' },
        { text: 'Wiem, że cierpisz, ale wyładowywanie się na mnie nic nie zmieni.', exp: 8, coins: 12, reply: '„Nie udawaj psycholog z górnego miasta! Działasz mi na nerwy!”' },
        { text: 'Zejdź mi z drogi, nie mam czasu na Twoje napady złości.', exp: 6, coins: 10, reply: '„O nie, księżniczko — dopiero zaczynam Ci wchodzić w drogę!”' }
      ]
    },
    // --- NOWE KWESTIE VIOLET: SZCZĘŚLIWA Z NASZEGO OFICJALNEGO ZWIĄZKU Z MAMUSIĄ + POCIESZANIE CAITLYN (v2.10.0!) ---
    {
      id: 'vt_mom_vip_1',
      mommyCoupleHappy: true,
      line: 'Ha! Słyszałam, że wreszcie oficjalnie związałaś się z Mamusią! Najlepsza wiadomość tego miesiąca, księżniczko — przynajmniej w końcu zostawiłaś serce Caitlyn wolne dla kogoś, kto naprawdę na nią zasługuje!',
      options: [
        { text: 'Nie ciesz się zbyt wcześnie, Violet — Caitlyn wciąż o mnie pamięta 😉💙', exp: 9, coins: 15, reply: 'Violet szeroko się uśmiecha i poprawia kołnierz kurtki: „Pamięta? Spokojnie, już się postaram, żeby szybko zapomniała. Trzymaj się swojej Mamusi, mała!”' },
        { text: 'Jestem szczęśliwa z Mamusią — a Ty wreszcie przestałaś warczeć 💋👑', exp: 10, coins: 16, reply: '„Ha! Bo pierwszy raz od dawna podjęłaś dobrą decyzję! Bądźcie sobie szczęśliwe, a ja idę dotrzymać towarzystwa Cait.”' },
        { text: 'Bądź dla Caitlyn delikatna, dobrze? Ona naprawdę ma wrażliwe serce.', exp: 8, coins: 12, reply: 'Twarz Violet na chwilę łagodnieje: „Nie musisz mnie uczyć, jak dbać o Cupcake. Zrobię wszystko, żeby znów się uśmiechała.”' }
      ]
    },
    {
      id: 'vt_mom_vip_2',
      mommyCoupleHappy: true,
      line: 'Dzięki wielkie, księżniczko! Naprawdę! Od kiedy ogłosiłaś oficjalny związek z Mamusią, mogę wreszcie bez przeszkód pocieszać Caitlyn. Właśnie idę jej zaparzyć ulubioną herbatę z Piltover!',
      options: [
        { text: 'Oho, twardzielka z Zaun parzy herbatkę? To już naprawdę poważne 😏☕', exp: 10, coins: 16, reply: 'Violet lekko się rumieni, ale nie traci rezonu: „Dla Caitlyn nawet porcelanę ogarnę! A Ty wracaj do swojej Mamusi, bo tu już nie masz czego szukać!”' },
        { text: 'Wiesz dobrze, że wykorzystujesz jej złamane serce, prawda? 🔥', exp: 9, coins: 14, reply: '„Nie wykorzystuję — po prostu jestem przy niej, kiedy Ty wybrałaś kogoś innego. Ktoś musi ją pocieszyć!”' },
        { text: 'Cieszę się, że nie jest teraz sama.', exp: 7, coins: 11, reply: '„Nigdy nie będzie sama, dopóki tu jestem. Dzięki, że zwolniłaś miejsce, laleczko.”' }
      ]
    },
    {
      id: 'vt_mom_vip_3',
      mommyCoupleHappy: true,
      line: 'Muszę przyznać — Ty i Mamusia to idealna para! Dwie królowe luksusu w jedwabiach. A ja? Ja właśnie zabieram przybitą Caitlyn na wieczorny spacer po tarasach, żeby ją trochę pocieszyć i rozweselić.',
      options: [
        { text: 'Tylko uważaj, żeby podczas tego „pocieszania” nie wspomniała mojego imienia 💅', exp: 10, coins: 16, reply: 'Violet śmieje się pewnie: „Spokojnie, zadbam o to, żeby miała głowę zajętą wyłącznie mną!”' },
        { text: 'Brzmisz podejrzanie radośnie, jak na naszą największą buntowniczkę ✨', exp: 9, coins: 14, reply: '„Bo wygrałam rundę bez zadawania jednego ciosu! Wybrałaś Mamusię — więc Caitlyn jest w moich rękach.”' },
        { text: 'Mam nadzieję, że poprawisz jej humor, Violet.', exp: 8, coins: 12, reply: '„Zawsze umiałam ją rozśmieszyć. Możesz wracać do swoich balów z Mamusią!”' }
      ]
    },
    {
      id: 'vt_mom_vip_4',
      mommyCoupleHappy: true,
      line: 'Widziałam, jak Caitlyn siedziała sama na balkonie po tym, jak wybrałaś Mamusię... Nie martw się, księżniczko — otarłam jej łzy, oddałam swoją kurtkę i powiedziałam, że zasługuje na kogoś, kto nigdy jej nie zostawi.',
      options: [
        { text: 'Czyli zamieniłaś się w jej osobistego rycerza w skórzanej kurtce? 🥊💙', exp: 10, coins: 17, reply: '„Dokładnie tak! I w przeciwieństwie do Ciebie, nie biegam do każdego, kto pomacha mi szampanem!”' },
        { text: 'W głębi duszy aż podskakujesz z radości, że związałam się z Mamusią, co? 😏', exp: 9, coins: 15, reply: '„Nie będę kłamać — to najlepszy prezent, jaki mogłaś mi sprawić! Trzymaj się Mamusi jak najdłużej!”' },
        { text: 'Dziękuję, że się nią zaopiekowałaś.', exp: 7, coins: 11, reply: '„Zawsze się nią zaopiekuję. Od teraz to moje zadanie, nie Twoje.”' }
      ]
    },
    {
      id: 'vt_mom_vip_5',
      mommyCoupleHappy: true,
      line: 'Wiesz co? Pierwszy raz nie mam ochoty z Tobą walczyć! Twój oficjalny związek z Mamusią sprawił, że Caitlyn wreszcie przejrzała na oczy i przyszła porozmawiać ze mną. Dziś wieczorem pocieszam ją przy kominku!',
      options: [
        { text: 'To dlaczego wciąż rzucasz mi modowe wyzwania, skoro jesteś taka szczęśliwa? 💎😉', exp: 10, coins: 16, reply: '„Bo lubię patrzeć, jak się starasz — a przy okazji mogę się pochwalić, że Cait śmieje się dziś ze mną, a nie z Tobą!”' },
        { text: 'Mamusia daje mi wszystko, czego chcę — powodzenia z Caitlyn 💋', exp: 9, coins: 15, reply: '„I świetnie! Zostańcie przy sobie na zawsze, a ja będę cierpliwie składać serce Caitlyn w jedną całość.”' },
        { text: 'Nie spiesz się z triumfem — w pałacu uczucia potrafią się szybko zmienić.', exp: 8, coins: 13, reply: 'Violet mruży oczy z uśmiechem: „Nie tym razem, księżniczko. Teraz to ja mam przewagę!”' }
      ]
    },
    {
      id: 'vt_mom_vip_6',
      mommyCoupleHappy: true,
      line: 'Kupiłam dziś błękitne róże — tak, dobrze słyszysz, JA kupiłam kwiaty! Caitlyn była taka przygaszona przez Twój związek z Mamusią, że musiałam jej przypomnieć, kto jest jej wierny niezależnie od wszystkiego.',
      options: [
        { text: 'Violet z bukietem błękitnych róż?! Chyba zapiszę to w Plotkarze Pałacowej! 📸😂', exp: 11, coins: 18, reply: '„Spróbuj tylko, a pożałujesz! Ale przyznaj — dla uśmiechu Caitlyn warto było nawet wejść do kwiaciarni.”' },
        { text: 'Wygląda na to, że naprawdę Ci na niej zależy...', exp: 9, coins: 14, reply: '„Oczywiście, że mi zależy! Dlatego tak się cieszę, że wybrałaś Mamusię i zeszłaś mi z drogi.”' },
        { text: 'Przynajmniej nikt nie mówi, że nie walczysz fair o jej serce 💙', exp: 8, coins: 13, reply: '„W Zaun walczymy do końca. A dziś wieczorem idę ją pocieszyć — baw się dobrze z Mamusią!”' }
      ]
    },
    // --- NOWE KWESTIE VIOLET: PRAWDZIWA RYWALKA O SERCE CAITLYN (v2.10.0!) ---
    {
      id: 'vt_rival_1',
      rivalMode: true,
      line: 'Zanim w ogóle otworzyłaś dziś swoją garderobę, już zdążyłam zanieść Caitlyn gorącą kawę na taras. Jeśli myślisz, że oddam Ci jej serce bez walki, to grubo się mylisz, księżniczko!',
      options: [
        { text: 'Jedna kawa nie pobije moich randek — Caitlyn i tak patrzy tylko na mnie! 💙👑', exp: 10, coins: 17, reply: 'Violet uśmiecha się drapieżnie: „Zobaczymy, kto będzie przy niej stać, kiedy zgasną światła balu!”' },
        { text: 'Oho, oficjalnie ogłaszasz rywalizację o serce Caitlyn? Przyjmuję wyzwanie! 🔥', exp: 11, coins: 18, reply: '„Nareszcie! Uczciwa walka — tylko Ty, ja i to, dla kogo naprawdę zabije serce Cupcake!”' },
        { text: 'Caitlyn to nie trofeum do wygrania, Violet.', exp: 8, coins: 12, reply: '„Wiem o tym lepiej niż Ty! Właśnie dlatego nie pozwolę, żebyś ją rozczarowała.”' }
      ]
    },
    {
      id: 'vt_rival_2',
      rivalMode: true,
      line: 'Wiesz, co powiedziała mi dziś Caitlyn podczas spaceru po ogrodach? Że przy mnie nie musi udawać idealnej damy. A przy Tobie? Ciągle tylko pozuje do zdjęć i liczy sukienki!',
      options: [
        { text: 'Przy mnie może być sobą — i jeszcze wygląda przy tym jak bogini ✨💙', exp: 10, coins: 16, reply: '„Taa, jasne! Zobaczymy, czy powtórzysz to, jak następnym razem to mnie wybierze na wieczorny spacer.”' },
        { text: 'Próbujesz wzbudzić we mnie zazdrość, Violet? Słaba próba 😏', exp: 9, coins: 15, reply: '„Nie muszę nic wzbudzać — po prostu informuję rywalkę, że nie śpię!”' },
        { text: 'Dobrze, że ma kogoś, z kim może pogadać... ale jej serce zdobędę ja.', exp: 9, coins: 14, reply: '„Ha! Lubię ten błysk w oku! Przekonamy się, która z nas wygra.”' }
      ]
    },
    {
      id: 'vt_rival_3',
      rivalMode: true,
      line: 'Uważaj na każdy krok, księżniczko. Jeśli tylko zranisz Caitlyn, albo jeśli znów będziesz flirtować na boku — będę pierwszą osobą, która ją pocieszy i pokaże, kto naprawdę jest jej wart!',
      options: [
        { text: 'Nie doczekasz się żadnego mojego błędu — Caitlyn jest ze mną bezpieczna! 🛡️💙', exp: 10, coins: 17, reply: '„Trzymam Cię za słowo. Bo jeśli się potkniesz, nie dostaniesz drugiej szansy.”' },
        { text: 'Czyli czyhasz w cieniu jak prawdziwa rywalka? Przynajmniej jesteś szczera 🥊', exp: 9, coins: 15, reply: '„Zawsze gram w otwarte karty. Chcę jej serca tak samo mocno jak Ty — albo i bardziej!”' },
        { text: 'Nie musisz mi grozić, Violet.', exp: 6, coins: 9, reply: '„To nie groźba, tylko obietnica.”' }
      ]
    },
    {
      id: 'vt_rival_4',
      rivalMode: true,
      line: 'Właśnie uczyłam Caitlyn paru chwytów bokserskich na dziedzińcu. Śmiała się tak głośno, że aż strażnicy się odwracali! Kiedy ostatnio sprawiłaś, żeby tak się rozluźniła, hę?',
      options: [
        { text: 'Wczoraj wieczorem, kiedy patrzyła na mnie przy świecach — chcesz szczegóły? 😉🔥', exp: 11, coins: 18, reply: 'Violet zaciska rękawice: „Oszczędź sobie, laleczko! Jeszcze nie wygrałaś tej wojny!”' },
        { text: 'Brzmi uroczo — ale po treningu i tak biegnie prosto na spotkanie ze mną 👑', exp: 10, coins: 16, reply: '„Nie na długo, księżniczko! Każdego dnia odbieram Ci po kawałku przewagi!”' },
        { text: 'Cieszę się, że ją rozśmieszyłaś — zdrowa rywalizacja mi nie straszna.', exp: 8, coins: 13, reply: '„Zdrowa albo ostra — byle na końcu Caitlyn wiedziała, kto naprawdę walczył o nią do końca.”' }
      ]
    },
    {
      id: 'vt_rival_5',
      rivalMode: true,
      line: 'Słyszałam plotki, że szykujesz dla Caitlyn kolejny drogi prezent z butiku. Myślisz, że kupisz jej uczucia złotymi monetami? Ja daję jej lojalność, której nie kupisz za żadne skarby!',
      options: [
        { text: 'Daję jej i serce, i najpiękniejsze gesty — Ty możesz tylko patrzeć i zazdrościć 💎💙', exp: 11, coins: 18, reply: '„Zobaczymy, co będzie dla niej ważniejsze, kiedy przyjdzie prawdziwa próba!”' },
        { text: 'Jeśli jesteś taka pewna swojej lojalności, to dlaczego aż tak denerwujesz się na mój widok? 😏', exp: 10, coins: 16, reply: 'Violet prycha: „Bo nie znoszę, jak ktoś próbuje zająć moje miejsce obok niej!”' },
        { text: 'Obie chcemy jej szczęścia, nawet jeśli walczymy o to samo serce.', exp: 8, coins: 12, reply: '„Hm. Może i tak... ale i tak zamierzam wygrać tę rywalizację.”' }
      ]
    },
    {
      id: 'vt_rival_6',
      rivalMode: true,
      line: 'Caitlyn zaprosiła mnie dziś na dachy Piltover, żeby popatrzeć na zachód słońca. Nie martw się — przekazałam jej pozdrowienia od „tej blondynki z garderoby”!',
      options: [
        { text: '„Tej blondynki”, o której Caitlyn nie potrafi przestać myśleć nawet przy Tobie! 🔥👑', exp: 11, coins: 19, reply: 'Violet śmieje się wściekle, ale z cieniem podziwu: „Ostry język! Teraz tym bardziej chcę Ci ją odbić!”' },
        { text: 'Zobaczymy, kogo zaprosi na kolejny wieczór — zakład? 💙', exp: 10, coins: 16, reply: '„Zakład stoi, księżniczko! Szykuj się na porażkę!”' },
        { text: 'Bardzo zabawne, Violet...', exp: 6, coins: 10, reply: '„Mnie bawiło świetnie!”' }
      ]
    },
    // +5 NOWYCH DIALOGÓW VIOLET (v2.14.0!)
    {
      id: 'vt_v214_1',
      line: 'Widziałam Twoje nowe kozaki na korytarzu — niezły styl, jak na dziewczynę, która pewnie nigdy nie przebiegła w nich nawet pół ulicy w Zaun!',
      options: [
        { text: 'W tych kozakach dogoniłabym Cię i jeszcze wygrała pojedynek, Violet! 👢🔥', exp: 10, coins: 17, reply: 'Violet uśmiecha się zadziornie: „Oho, lubię taki ogień! Może faktycznie nie jesteś tylko porcelanową laleczką!”' },
        { text: 'Dziękuję za komplement — z Twoich ust brzmi jak złoto ✨', exp: 8, coins: 13, reply: '„To nie był komplement! ...No dobra, może w jednej dziesiątej.”' },
        { text: 'Nie muszę biegać po Zaun, żeby wyglądać bosko.', exp: 6, coins: 9, reply: '„Klasyczna księżniczka Piltover!”' }
      ]
    },
    {
      id: 'vt_v214_2',
      line: 'Zastanawiam się, ile godzin spędzasz przed tym wielkim lustrem, zanim wyjdziesz z pokoju. Ja potrzebuję pięciu minut, rękawic i jestem gotowa na wszystko!',
      options: [
        { text: 'Prawdziwa królowa robi wejście w dwie minuty — reszta to czysta charyzma 👑😎', exp: 10, coins: 16, reply: '„Haha, dobra riposta! Szkoda tylko, że wciąż wchodzisz mi w drogę.”' },
        { text: 'Każda z nas ma swoją broń: Ty rękawice, ja haute couture 🥊💎', exp: 9, coins: 15, reply: '„Hm. Uczciwy podział. Zobaczymy, czyja broń jest skuteczniejsza!”' },
        { text: 'Dbanie o siebie to żaden wstyd, Violet.', exp: 6, coins: 9, reply: '„Jasne, jasne, popraw sobie jeszcze tiarę.”' }
      ]
    },
    {
      id: 'vt_v214_3',
      line: 'Słyszałam, że Twoje zdjęcia na Instagramie biją rekordy. Ciekawe, ile z tych serduszek kliknęłabyś sama, gdybyś musiała stanąć ze mną na ringu!',
      options: [
        { text: 'Gdybym stanęła z Tobą na ringu, to dopiero byłby post na milion polubień! 📸🥊', exp: 11, coins: 18, reply: 'Violet wybucha śmiechem: „Wiesz co? Zaczyna mi się podobać ta Twoja bezczelność!”' },
        { text: 'Nie muszę klikać sama — styl broni się bez rękawic bokserskich ✨', exp: 8, coins: 14, reply: '„Zobaczymy na naszym kolejnym pojedynku, gwiazdeczko.”' },
        { text: 'Zazdrościsz popularności, Violet?', exp: 6, coins: 10, reply: '„Mnie interesuje tylko jedna osoba w tym pałacu, nie tłumy w sieci!”' }
      ]
    },
    {
      id: 'vt_v214_4',
      line: 'Gdybyś kiedyś naprawdę pokonała mnie w uczciwym starciu, może nawet przyznałabym, że zasługujesz na moje złote kozaki. Ale na razie... nawet o tym nie marz!',
      options: [
        { text: 'Szykuj już te złote kozaki, Violet — wygram je szybciej, niż myślisz! 💛🥊', exp: 11, coins: 18, reply: '„Twarde słowa! Trzymam Cię za nie, laleczko!”' },
        { text: 'Wyzwanie przyjęte — lubię stawkę w prawdziwym złocie ✨', exp: 9, coins: 15, reply: '„To się jeszcze okaże, kto wyjdzie z tego z nagrodą!”' },
        { text: 'Nie potrzebuję Twoich rzeczy.', exp: 5, coins: 8, reply: '„Bo wiesz, że i tak nie dasz rady ich zdobyć!”' }
      ]
    },
    {
      id: 'vt_v214_5',
      line: 'W całym tym złotym pałacu jesteś chyba jedyną osobą, która nie ucieka, kiedy podnoszę głos. Muszę Ci oddać jedno — masz charakter, księżniczko.',
      options: [
        { text: 'Bo nie boję się ani Zaun, ani Twoich rękawic — możemy być godnymi rywalkami! 🔥👑', exp: 11, coins: 19, reply: 'Violet stuka pięścią o pięść z krzywym uśmiechem: „Godne rywalki? Podoba mi się to. Ale nie liczę na żadne taryfy ulgowe!”' },
        { text: 'Miło usłyszeć choć pół dobrego słowa od twardzielki z Zaun 😉', exp: 9, coins: 15, reply: '„Nie przyzwyczajaj się — jutro wracamy do ostrej gry!”' },
        { text: 'Po prostu nie robią na mnie wrażenia puste krzyki.', exp: 7, coins: 11, reply: '„Puste?! Zaraz Ci pokażę, czy są puste!”' }
      ]
    }
  ];

  // -------------------- INTERAKCJE VIOLET & CAITLYN (POWIADOMIENIA + PLOTKARA PAŁACOWA — v2.10.0!) --------------------
  const VIOLET_CAITLYN_EVENTS = [
    // TRYB POCIESZANIA (gdy jesteśmy w oficjalnym związku z Mamusią lub Caitlyn jest zraniona!)
    {
      id: 'vce_comfort_1',
      mode: 'comfort',
      notifTitle: '🥊💙 Violet pociesza Caitlyn na tarasie!',
      notifBody: 'Zauważono Violet, jak okrywa swoją skórzaną kurtką przygnębioną Caitlyn po wieściach o Twoim związku z Mamusią i szepcze jej, że zawsze przy niej będzie...',
      gossipTag: '💔 POCIESZENIE W PILTOVER',
      gossipHeadline: 'Violet pociesza złamane serce Caitlyn na pałacowym tarasie! Czy rodzi się nowy romans?',
      gossipBody: 'Po oficjalnym ogłoszeniu związku księżniczki z Mamusią, komisarz Caitlyn była wyraźnie przygaszona. Na pomoc natychmiast ruszyła Violet z Zaun — świadkowie widzieli, jak przyniosła jej ciepłą herbatę, otarła łzę i nie odstępowała jej na krok aż do północy!',
      gossipHot: '🔥 6.2 tys. komentarzy!'
    },
    {
      id: 'vce_comfort_2',
      mode: 'comfort',
      notifTitle: '💐 Violet przyniosła Caitlyn błękitne róże!',
      notifBody: 'Violet została przyłapana w pałacowych ogrodach z wielkim bukietem błękitnych róż dla Caitlyn — uśmiechała się szeroko, wyraźnie zachwycona, że wybrałaś Mamusię!',
      gossipTag: '🌹 SZOK W OGRODACH',
      gossipHeadline: 'Buntowniczka Violet widziana z bukietem błękitnych róż pod drzwiami Caitlyn!',
      gossipBody: 'Nikt w całym pałacu nie spodziewał się takiego widoku! Twarda wojowniczka z Zaun osobiście wręczyła Caitlyn bukiet błękitnych róż, mówiąc ponoć: „Nie przejmuj się księżniczką i Mamusią — teraz ja pokażę Ci, na kogo naprawdę możesz liczyć”. Caitlyn po raz pierwszy od dni się uśmiechnęła!',
      gossipHot: '💎 Sensacja tygodnia!'
    },
    {
      id: 'vce_comfort_3',
      mode: 'comfort',
      notifTitle: '☕ Wieczorna herbata Violet i Caitlyn przy kominku',
      notifBody: 'Gdy Ty świętowałaś z Mamusią, Violet zaprosiła Caitlyn do cichego salonu z kominkiem, żeby odwrócić jej myśli i dotrzymać jej towarzystwa do późna.',
      gossipTag: '🕯️ BLISKI WIECZÓR',
      gossipHeadline: 'Violet nie odstępuje Caitlyn na krok — długie rozmowy przy kominku aż do świtu!',
      gossipBody: 'Podczas gdy pałac żyje oficjalnym związkiem naszej księżniczki z Mamusią, w zachodnim skrzydle Violet cierpliwie pociesza Caitlyn. Służba donosi o cichym śmiechu, dwóch kubkach gorącego kakao i bardzo czułych spojrzeniach między paniami.',
      gossipHot: '💬 Pałac aż huczy!'
    },
    {
      id: 'vce_comfort_4',
      mode: 'comfort',
      notifTitle: '🌃 Violet zabrała Caitlyn na nocny spacer po dachach',
      notifBody: 'Violet porwała smutną Caitlyn na nocny spacer nad miastem, mówiąc głośno, że „górne miasto nie zasługiwało na jej łzy” — Caitlyn oparła głowę o jej ramię!',
      gossipTag: '🌙 NOCNY SPACER',
      gossipHeadline: 'Caitlyn wtulona w ramię Violet podczas spaceru po dachach Piltover!',
      gossipBody: 'Paparazzi uchwycili niezwykle wzruszającą scenę: przybita Caitlyn i opiekuńcza Violet pod rozgwieżdżonym niebem. Wszystko wskazuje na to, że po wyborze Mamusi to właśnie Violet najmocniej wykorzystuje szansę na zdobycie serca komisarz!',
      gossipHot: '📸 Hit Plotkary!'
    },
    {
      id: 'vce_comfort_5',
      mode: 'comfort',
      notifTitle: '🥊 Violet rozśmiesza Caitlyn na dziedzińcu',
      notifBody: 'Violet specjalnie urządziła pokaz bokserski na dziedzińcu, żeby wywołać uśmiech na twarzy Caitlyn — i patrząc na oklaski komisarz, w pełni jej się to udało!',
      gossipTag: '💙 NOWY ROZDZIAŁ?',
      gossipHeadline: 'Czy Violet wyleczy złamane serce Caitlyn? Komisarz znów się śmieje!',
      gossipBody: 'Jeszcze wczoraj Caitlyn unikała wszystkich przyjęć po wieści o oficjalnym związku księżniczki z Mamusią. Dziś dzięki żartom i trosce Violet znów promienieje — a Violet wygląda na najszczęśliwszą osobę w całym pałacu!',
      gossipHot: '🔥 Gorący temat!'
    },
    // TRYB AKTYWNEJ RYWALIZACJI O SERCE CAITLYN!
    {
      id: 'vce_rival_1',
      mode: 'rival',
      notifTitle: '🥊⚡ Rywalka w akcji! Violet porwała Caitlyn na kawę!',
      notifBody: 'Zanim zdążyłaś zaprosić Caitlyn, Violet pojawiła się pod jej gabinetem z dwoma kubkami espresso i zabrała ją na prywatną rozmowę na balkonie!',
      gossipTag: '🥊 WALKA O SERCE',
      gossipHeadline: 'Trójkąt w Piltover! Violet próbuje odbić Caitlyn naszej księżniczce!',
      gossipBody: 'Wojna o serce komisarz Caitlyn nabiera rumieńców! Dziś rano Violet uprzedziła księżniczkę i zaskoczyła Caitlyn świeżą kawą oraz pełnym uroku uśmiechem. Która z nich ostatecznie zdobędzie serce niebieskowłosej piękności?',
      gossipHot: '🔥 Rywalizacja #1!'
    },
    {
      id: 'vce_rival_2',
      mode: 'rival',
      notifTitle: '🥊 Sparing Violet i Caitlyn w pałacowym ogrodzie!',
      notifBody: 'Violet uczyła Caitlyn nowych ciosów obronnych w ogrodzie — obie skończyły roześmiane, a Violet rzuciła w Twoją stronę zwycięskie spojrzenie!',
      gossipTag: '⚡ ISKRY NA DZIEDZIŃCU',
      gossipHeadline: 'Violet i Caitlyn przyłapane na wspólnym treningu — iskry aż latały w powietrzu!',
      gossipBody: 'Kto potrzebuje balowych sukien, skoro można zaimponować siłą i charyzmą? Violet znów udowadnia, że jest najgroźniejszą rywalką księżniczki w walce o uwagę Caitlyn — a komisarz wyraźnie świetnie bawiła się w jej towarzystwie!',
      gossipHot: '💥 4.9 tys. reakcji!'
    },
    {
      id: 'vce_rival_3',
      mode: 'rival',
      notifTitle: '💙 Violet i Caitlyn spacerują ramię w ramię!',
      notifBody: 'Strażnicy widzieli Violet i Caitlyn podczas długiego wieczornego spaceru nad rzeką. Violet nie odpuszcza — naprawdę walczy z Tobą o serce Caitlyn!',
      gossipTag: '🌉 WIECZÓR NAD RZEKĄ',
      gossipHeadline: 'Caitlyn w rozdarciu? Najpierw randki z księżniczką, a wieczorem spacer z Violet!',
      gossipBody: 'Cały dwór zadaje sobie jedno pytanie: kogo wybierze komisarz Piltover? Kiedy księżniczka przymierza kolejne kreacje, Violet konsekwentnie spędza z Caitlyn każdą wolną chwilę i nie ukrywa swoich uczuć!',
      gossipHot: '👀 Cały dwór patrzy!'
    },
    {
      id: 'vce_rival_4',
      mode: 'rival',
      notifTitle: '🥊 Violet podrzuciła Caitlyn liścik pod drzwi!',
      notifBody: 'Ktoś widział, jak Violet wsuwa pod drzwi Caitlyn karteczkę z napisem: „Gdy znudzą Ci się jedwabie i koronki, wiesz gdzie mnie znaleźć — Vi”.',
      gossipTag: '💌 SEKRETNY LIŚCIK',
      gossipHeadline: 'Zuchwały ruch Violet! Tajemniczy liścik w gabinecie komisarz Caitlyn!',
      gossipBody: 'Rywalizacja o serce Caitlyn właśnie weszła na nowy poziom! Buntowniczka z Zaun bez ogródek rzuca wyzwanie naszej księżniczce, zostawiając komisarz pełne ognia zaproszenia na nocne eskapady.',
      gossipHot: '🔥 Skandal dnia!'
    },
    {
      id: 'vce_rival_5',
      mode: 'rival',
      notifTitle: '🥊 Violet pilnuje Caitlyn na pałacowym przyjęciu!',
      notifBody: 'Na dzisiejszym bankiecie Violet nie odchodziła od Caitlyn na krok, szepcząc jej zabawne komentarze o gościach i rzucając Ci prowokujące uśmieszki.',
      gossipTag: '🥂 POJEDYNEK SPOJRZEŃ',
      gossipHeadline: 'Napięcie na balu! Księżniczka i Violet toczą cichą wojnę o każdy uśmiech Caitlyn!',
      gossipBody: 'Goście mogli niemal wyczuć elektryczność w powietrzu! Violet nie zamierza oddać Caitlyn bez walki — przez cały wieczór starała się skupić na sobie uwagę komisarz i udowodnić, że nikt nie zna jej lepiej niż dziewczyna z Zaun.',
      gossipHot: '👑 Wybuchowa drama!'
    }
  ];

  // -------------------- KĄŚLIWE DIALOGI GERTRUDY (RYWALKI W PAŁACU) --------------------
  const GERTRUDA_TAUNTS = [
    {
      id: 'gt1',
      line: 'Och, kochanieńka... Naprawdę myślisz, że te Twoje złote włosy i pożyczony blask wystarczą, żeby mnie pokonać? Jestem legendą tego pałacu!',
      options: [
        { text: 'Legendą, której czas właśnie dobiega końca, Gertrudo 👑💅', exp: 7, coins: 10, reply: 'Gertruda parska ze złością: „Bezczelna smarkula! Zobaczymy w kolejnym pojedynku!”' },
        { text: 'Moje włosy i styl bronią się same — bez jadu ✨', exp: 6, coins: 8, reply: '„Słodka jak lukier i równie mdła!”' }
      ]
    },
    {
      id: 'gt2',
      line: 'Słyszałam, że wszyscy w pałacu biegają za Tobą z różami. Jakie to przewidywalne! Ludzie zawsze lecą na świeżą, błyszczącą zabawkę.',
      options: [
        { text: 'A Ciebie boli, że nikt już nie przynosi róż do Twojej wieży? 🌹😉', exp: 8, coins: 12, reply: '„Uważaj na język, bo zamknę Cię w tej wieży razem z Twoją garderobą!”' },
        { text: 'Wystarczy być miłą dla ludzi — spróbuj kiedyś!', exp: 6, coins: 8, reply: '„Miłą? Dobre sobie — uprzejmość jest dla słabych!”' }
      ]
    },
    {
      id: 'gt3',
      line: 'Twoja ostatnia stylizacja na Instagramie? Proszę Cię... Gdybym założyła coś takiego, sama usunęłabym konto ze wstydu!',
      options: [
        { text: 'Dziwne — moi obserwujący twierdzą coś zupełnie odwrotnego 📸✨', exp: 8, coins: 11, reply: '„Tłum nie zna się na prawdziwej sztuce! Tylko ja mam tu gust!”' },
        { text: 'Krytykujesz, bo sama nie mieścisz się w takie fasony 💅', exp: 7, coins: 10, reply: 'Gertruda aż purpurowieje: „Jak śmiesz?!”' }
      ]
    },
    {
      id: 'gt4',
      line: 'Myślisz, że jesteś sprytna, bo wygrałaś ze mną raz czy dwa? Przygotowałam nową strategię — następnym razem zmiażdżę Cię bez litości!',
      options: [
        { text: 'Śmiało, Gertrudo — zawsze chętnie przyjmę kolejne darmowe diamenty 💎😉', exp: 8, coins: 12, reply: '„Śmiej się, póki możesz! Moja zemsta będzie słodka!”' },
        { text: 'Jestem gotowa na każde Twoje wyzwanie 🛡️', exp: 6, coins: 9, reply: '„Zobaczymy, czy dalej będziesz taka odważna!”' }
      ]
    },
    {
      id: 'gt5',
      line: 'Kiedyś to ja byłam jedyną gwiazdą tej sali balowej. Potem zjawiłaś się Ty — i nagle wszyscy stracili rozum!',
      options: [
        { text: 'Czas ustąpić miejsca młodszej królowej, Gertrudo 👑✨', exp: 8, coins: 12, reply: '„Nigdy! Nie oddam tego pałacu bez walki!”' },
        { text: 'W pałacu starczy miejsca dla każdej z nas, gdybyś tylko przestała atakować.', exp: 6, coins: 8, reply: '„Na tronie jest miejsce tylko dla jednej!”' }
      ]
    },
    {
      id: 'gt6',
      line: 'Ten Twój pupil plącze się wszędzie po korytarzach. Jeszcze raz wejdzie mi pod szpilki, a zrobię awanturę na cały dwór!',
      options: [
        { text: 'Tknij tylko mojego pupila, a pożałujesz, Gertrudo! 🐾🔥', exp: 8, coins: 11, reply: '„Oho, ależ obrończyni! Pilnuj lepiej swoich monet na nasz pojedynek!”' },
        { text: 'Mój zwierzak ma więcej uroku niż całe Twoje otoczenie ✨', exp: 7, coins: 10, reply: '„Bezczelność nie zna granic!”' }
      ]
    },
    {
      id: 'gt7',
      line: 'Wiesz, co mówią na korytarzu? Że jak tak dalej będziesz zmieniać faworytów, w końcu wszyscy się od Ciebie odwrócą — i wtedy ja wrócę na szczyt!',
      options: [
        { text: 'Marzysz o tym każdej nocy, prawda? Niestety jeszcze długo poczekasz 💅👑', exp: 8, coins: 12, reply: '„Zobaczymy! Ja mam czas, kochanieńka!”' },
        { text: 'Zajmij się własnym życiem zamiast moimi sprawami.', exp: 6, coins: 8, reply: '„Twoje potknięcia to moja ulubiona rozrywka!”' }
      ]
    },
    {
      id: 'gt8',
      line: 'Nieważne ile sukien haute couture jeszcze kupisz — prawdziwej potęgi nie da się kupić w garderobie. Udowodnię Ci to już za chwilę!',
      options: [
        { text: 'W takim razie spotkajmy się na planszy — wygram i w stylu, i w grze! ⚔️✨', exp: 8, coins: 12, reply: '„Dobrze powiedziane! Szykuj się na zasadzki!”' },
        { text: 'Prawdziwa potęga to spokój, którego Ty nigdy nie miałaś.', exp: 7, coins: 9, reply: '„Spokój?! Wyprowadzasz mnie z równowagi jednym zdaniem!”' }
      ]
    },
    {
      id: 'gt9',
      line: 'Słyszałam te wszystkie plotki o zazdrości na korytarzach... Ach, jak ja kocham patrzeć, kiedy Twoje romanse zaczynają płonąć! Podaję popcorn, kochanieńka!',
      options: [
        { text: 'Trzymaj swój popcorn, Gertrudo — i tak zawsze wychodzę z tego jako królowa 👑💅', exp: 9, coins: 14, reply: '„Zobaczymy, jak długo utrzymasz tę koronę, gdy cały pałac pęknie z zazdrości!”' },
        { text: 'Przynajmniej o mnie mówią — o Tobie przypominają sobie tylko przy zasadzkach ✨', exp: 8, coins: 12, reply: 'Gertruda aż syczy ze złości: „Bezczelna! Już ja Ci przypomnę, kim jestem!”' },
        { text: 'Lepiej pilnuj własnych spraw niż pałacowych plotek.', exp: 6, coins: 8, reply: '„Ależ Twoje dramaty to najlepsza rozrywka w całym królestwie!”' }
      ]
    },
    {
      id: 'gt10',
      line: 'Nowa fryzura, nowe szpilki, nowe bolerko... Naprawdę starasz się jak możesz, żeby wszyscy patrzyli tylko na Ciebie. Żałosne!',
      options: [
        { text: 'Nie muszę się nawet starać — i właśnie to boli Cię najbardziej, Gertrudo 💋✨', exp: 9, coins: 14, reply: '„Oszaleję! Jeszcze jedna taka uwaga, a wyzwę Cię od razu na rewanż!”' },
        { text: 'Dziękuję, że tak uważnie śledzisz każdą moją stylizację! 📸', exp: 8, coins: 12, reply: '„Nie śledzę! Po prostu nie da się przejść korytarzem bez tego blasku!”' },
        { text: 'Możesz też czasem zajrzeć do garderoby — dobrze Ci zrobi.', exp: 6, coins: 9, reply: '„Mój gotycki szyk jest ponadczasowy, smarkulo!”' }
      ]
    },
    // +5 NOWYCH DIALOGÓW GERTRUDY (v2.14.0!)
    {
      id: 'gt_v214_1',
      line: 'Nowy welon, nowe kozaki, nowe diamenty... Naprawdę wierzysz, że ten cały błysk przykryje fakt, że dopiero co przekroczyłaś próg tego pałacu?',
      options: [
        { text: 'Wystarczyło kilka dni, żebym przyćmiła Cię na Twoim własnym terenie, Gertrudo 👑🔥', exp: 10, coins: 16, reply: 'Gertruda aż czerwienieje ze złości: „Bezczelna smarkulo! Zobaczymy, jak długo utrzyma się ta Twoja sława!”' },
        { text: 'Prawdziwa królowa nie potrzebuje lat, żeby zabłysnąć ✨', exp: 9, coins: 14, reply: '„Pycha zawsze kroczy przed upadkiem, pamiętaj moje słowa!”' },
        { text: 'Po prostu dobrze się bawię modą.', exp: 6, coins: 9, reply: '„Baw się, póki jeszcze masz za co!”' }
      ]
    },
    {
      id: 'gt_v214_2',
      line: 'Słyszałam, jak dwór zachwycał się Twoimi blond włosami. Pff — ja znam sekrety urody, o których Twoje drogie spa nawet nie śniło!',
      options: [
        { text: 'Szkoda tylko, że żaden z tych sekretów nie poprawia Ci humoru, Gertrudo 😏💅', exp: 10, coins: 17, reply: '„Mój humor jest wyśmienity — psuje go wyłącznie Twój widok!”' },
        { text: 'Zazdrość nie służy cerze — mogę polecić Ci krem ze Spa & Butiku 🌸', exp: 9, coins: 15, reply: '„Nie potrzebuję Twoich rad ani Twojego spa!”' },
        { text: 'Każda z nas ma zupełnie inny styl.', exp: 6, coins: 9, reply: '„Mój przynajmniej budzi respekt!”' }
      ]
    },
    {
      id: 'gt_v214_3',
      line: 'W całym pałacu huczy od plotek o Twoich romansach. Kiedy ja rozdawałam tu karty, nikt nie śmiał przyćmić mojego wejścia na salę balową!',
      options: [
        { text: 'Czasy się zmieniły, Gertrudo — teraz wszystkie reflektory świecą na mnie ✨👑', exp: 10, coins: 17, reply: '„Jeszcze nie powiedziałam ostatniego słowa, droga księżniczko!”' },
        { text: 'Możesz zawsze usiąść w drugim rzędzie i popatrzeć, jak robią to mistrzynie 💋', exp: 9, coins: 15, reply: '„W drugim rzędzie?! Prędzej zamknę Cię w wieży!”' },
        { text: 'Plotki szybko przemijają.', exp: 6, coins: 9, reply: '„Ale moja pamięć jest długa jak moja suknia!”' }
      ]
    },
    {
      id: 'gt_v214_4',
      line: 'Trzymam w swojej komnacie złote futerko warte małą fortunę — ale możesz o nim zapomnieć, bo nigdy w życiu nie wygrasz ze mną żadnego pojedynku!',
      options: [
        { text: 'Złote futerko będzie na mnie leżeć obłędnie — szykuj się na porażkę, Gertrudo! 💛⚔️', exp: 11, coins: 18, reply: '„Ha! Tylko spróbuj — zaraz przekonasz się, kto tu rządzi!”' },
        { text: 'Uwielbiam wygrywać luksusowe trofea w uczciwym pojedynku 🏆', exp: 9, coins: 15, reply: '„Tylko w Twoich snach, blondynko!”' },
        { text: 'Zatrzymaj je sobie, mam własną garderobę.', exp: 6, coins: 9, reply: '„Oczywiście, że zatrzymam — i tak byś do niego nie dorosła!”' }
      ]
    },
    {
      id: 'gt_v214_5',
      line: 'Znowu te Twoje uśmiechy do paparazzi i słodkie minki do zwierzaków... Nie robi Ci się niedobrze od tego całego lukru?',
      options: [
        { text: 'Całemu pałacowi bardzo smakuje — tylko Ty masz kwaśną minę! 🍓👑', exp: 10, coins: 17, reply: 'Gertruda prycha wściekle: „Jeszcze przyjdzie dzień, kiedy zmyję ten uśmiech z Twojej twarzy!”' },
        { text: 'Słodycz i elegancja wygrywają z jadem za każdym razem ✨', exp: 9, coins: 14, reply: '„Zobaczymy, kto będzie się śmiał ostatni!”' },
        { text: 'Każdy ma prawo cieszyć się życiem.', exp: 6, coins: 9, reply: '„Byle z daleka od mojej wieży!”' }
      ]
    }
  ];

  // -------------------- EKSKLUZYWNE ZADANIA FAWORYTA (DOSTĘPNE WYŁĄCZNIE DLA AKTUALNEGO FAWORYTA!) --------------------
  const FAVORITE_EXCLUSIVE_QUESTS = {
    mommy: [
      {
        id: 'fav_m1',
        who: 'mommy',
        title: '👑 Prywatny Pokaz Wybranki Mamusi',
        location: 'Złoty Salon Audiencyjny',
        intro: '„Skoro jestem Twoim jedynym priorytetem w pałacu, chcę zobaczyć Cię w kreacji godnej mojej królowej. Załóż coś absolutnie olśniewającego — czeka królewska nagroda!”',
        epilogue: 'Mamusia klaszcze zachwycona i zakłada Ci na szyję swój sekretny klucz: „Nikt w tym pałacu nie dorasta Ci do pięt, moja grzeczna dziewczynko!”',
        diamonds: 6,
        tokens: 1,
        requirements: [
          { label: 'Załóż elegancką suknię lub królewską kreację', check: eq => hasGalaOutfit(eq) || hasCategory(eq, 'krolewska') || hasCategory(eq, 'premium') },
          { label: 'Załóż dodatek do włosów (tiara/korona/kokarda)', check: eq => hasSlot(eq, 'hairAcc') },
          { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
          { label: 'Załóż buty na obcasie', check: eq => hasSlot(eq, 'shoes') }
        ]
      },
      {
        id: 'fav_m2',
        who: 'mommy',
        title: '👑 Szampański Wieczór na Wyłączność',
        location: 'Prywatny Taras Buduaru',
        intro: '„Tylko dla mojej najwierniejszej faworytki! Wystrój się w zmysłowy róż, czerwień lub złoto z biżuterią i dodatkiem na rękę — ten wieczór należy tylko do nas.”',
        epilogue: 'Przy blasku świec Mamusia wznosi kieliszek szampana: „Wybierając mnie pierwszą, zapewniłaś sobie wszystko, co najcenniejsze w pałacu.”',
        diamonds: 6,
        tokens: 1,
        requirements: [
          { label: 'Załóż różowy, czerwony lub złoty strój (sukienka lub top)', check: eq => hasGalaAnyTag(eq, ['rozowy', 'czerwony', 'zloty']) || hasSlotAnyTag(eq, 'top', ['rozowy', 'czerwony', 'zloty']) },
          { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
          { label: 'Załóż dodatek na rękę (torebka, rękawiczki lub bransoletki)', check: eq => hasSlot(eq, 'bag') || hasSlot(eq, 'gloves') || hasSlot(eq, 'handAcc') },
          { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
        ]
      }
    ],
    caitlyn: [
      {
        id: 'fav_c1',
        who: 'caitlyn',
        title: '👑 Tajna Gala Rady Piltover',
        location: 'Kryształowy Pawilon Piltover',
        intro: '„Jako moja wybrana faworytka wchodzisz ze mną na zamkniętą galę Rady! Zachwyć wszystkich szafirem, bielą lub wieczorową elegancją, kolczykami i szpilkami.”',
        epilogue: 'Caitlyn z dumą przedstawia Cię radnym, ściskając czule Twoją dłoń: „Każdy w tej sali zazdrości mi, że stoisz właśnie przy mnie.”',
        diamonds: 6,
        tokens: 1,
        requirements: [
          { label: 'Załóż niebieski, biały lub elegancki strój galowy', check: eq => hasGalaAnyTag(eq, ['niebieski', 'bialy', 'elegancki']) },
          { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
          { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
          { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
        ]
      },
      {
        id: 'fav_c2',
        who: 'caitlyn',
        title: '👑 Księżycowy Spacer Szafiru',
        location: 'Wieża Zegarowa nad Piltover',
        intro: '„Tylko dla Ciebie, moja faworytko — wieczór pod gwiazdami bez świadków. Postaw na szykowne okulary lub dodatek do włosów, okrycie i elegancki komplet!”',
        epilogue: 'Na szczycie wieży Caitlyn całuje Cię w dłoń: „Z Tobą u boku nawet najbardziej burzliwa noc w Piltover zamienia się w bajkę.”',
        diamonds: 6,
        tokens: 1,
        requirements: [
          { label: 'Załóż kurtkę, żakiet, bolerko lub pelerynę', check: eq => hasSlot(eq, 'jacket') },
          { label: 'Załóż okulary lub dodatek do włosów', check: eq => hasSlot(eq, 'glasses') || hasSlot(eq, 'hairAcc') },
          { label: 'Załóż torebkę lub rękawiczki', check: eq => hasSlot(eq, 'bag') || hasSlot(eq, 'gloves') },
          { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
        ]
      }
    ],
    leon: [
      {
        id: 'fav_l1',
        who: 'leon',
        title: '👑 Eskorta Dżentelmena pod Gwiazdami',
        location: 'Nocny Dziedziniec Pałacu',
        intro: '„Skoro obdarzyłaś mnie zaufaniem jako swojego faworyta, chcę zabrać Cię na wyjątkową, bezpieczną kolację w blasku księżyca. Postaw na szykowną czerń, granat lub biel z okryciem.”',
        epilogue: 'Leon otwiera przed Tobą drzwi samochodu i uśmiecha się z prawdziwą dumą: „Wyglądasz olśniewająco. Dla mnie to najpiękniejszy wieczór od lat.”',
        diamonds: 6,
        tokens: 1,
        requirements: [
          { label: 'Załóż czarny, biały lub niebieski strój (sukienka lub top)', check: eq => hasGalaAnyTag(eq, ['czarny', 'bialy', 'niebieski']) || hasSlotAnyTag(eq, 'top', ['czarny', 'bialy', 'niebieski']) },
          { label: 'Załóż kurtkę, żakiet lub bolerko', check: eq => hasSlot(eq, 'jacket') },
          { label: 'Załóż naszyjnik lub kolczyki', check: eq => hasSlot(eq, 'necklace') || hasSlot(eq, 'earrings') },
          { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
        ]
      },
      {
        id: 'fav_l2',
        who: 'leon',
        title: '👑 Prywatny Walc Wybranki Leona',
        location: 'Kameralna Sala Kominkowa',
        intro: '„Tylko dla mojej faworytki — żadnych misji, żadnego pośpiechu. Załóż wieczorową suknię, dodatek do włosów i torebkę lub rękawiczki, a zatańczymy do rana.”',
        epilogue: 'Przy trzasku ognia w kominku Leon prowadzi Cię płynnie w walcu: „Dziękuję, że wybrałaś właśnie mnie. Będę Cię chronił i wspierał każdego dnia.”',
        diamonds: 6,
        tokens: 1,
        requirements: [
          { label: 'Załóż strój galowy (sukienkę)', check: eq => hasGalaOutfit(eq) },
          { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
          { label: 'Załóż torebkę, rękawiczki lub bransoletki', check: eq => hasSlot(eq, 'bag') || hasSlot(eq, 'gloves') || hasSlot(eq, 'handAcc') },
          { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
        ]
      }
    ]
  };

  // -------------------- WYJĄTKOWY GEST FAWORYTA (DOSTĘPNY TYLKO U AKTUALNEGO FAWORYTA!) --------------------
  const FAVORITE_GESTURES = {
    mommy: [
      { title: '👑 Prywatna Audiencja u Mamusi', text: 'Mamusia z dumą zaprasza Cię przed wszystkimi na szampana i chwali przed całym dworem!', rep: 6, coins: 25, diamonds: 1 },
      { title: '💋 Złoty Przywilej Faworytki', text: 'Mamusia gładzi Twój policzek: „Moja wierna, grzeczna dziewczynka zawsze dostaje to, co najlepsze.”', rep: 6, coins: 30, diamonds: 1 }
    ],
    caitlyn: [
      { title: '👑 Prywatna Herbata Kirammanów', text: 'Caitlyn z uśmiechem nalewa Ci herbaty i opowiada z dumą o planach na Wasz wspólny weekend!', rep: 6, coins: 25, diamonds: 1 },
      { title: '💙 Szafirowy Przywilej Faworytki', text: 'Caitlyn podaje Ci małą aksamitną szkatułkę: „Dla mojego absolutnego numeru jeden w Piltover!”', rep: 6, coins: 30, diamonds: 1 }
    ],
    leon: [
      { title: '👑 Wieczorna Eskorta Faworytki', text: 'Leon z dżentelmeńską dumą podaje Ci ramię na spacerze pod gwiazdami i wręcza biały kwiat!', rep: 6, coins: 25, diamonds: 1 },
      { title: '🕶️ Prywatny Upominek od Leona', text: 'Leon uśmiecha się ciepło: „Skoro postawiłaś na mnie, chcę żebyś wiedziała, jak wiele to dla mnie znaczy.”', rep: 6, coins: 30, diamonds: 1 }
    ]
  };

  // Zadania Violet: BARDZO WYMAGAJĄCE I SUROWE (4 ścisłe wymogi, ZERO reputacji — WYŁĄCZNIE Diamenty i Monety!)
  const VIOLET_TASKS = [
    {
      id: 'vt_zaun_edge',
      title: 'Surowy Test z Dolnego Miasta',
      desc: '„Nie przychodź do mnie w cukierkowych falbankach, bo nawet nie spojrzę. Czarna lub czerwona kurtka, czarny dół, ciemne buty i rękawiczki — zero fuszerki, albo nie dostaniesz ani jednego diamentu.”',
      diamonds: 16,
      coins: 75,
      requirements: [
        { label: 'Załóż czarną lub czerwoną kurtkę albo ramoneskę', check: eq => hasSlotAnyTag(eq, 'jacket', ['czarny', 'czerwony']) },
        { label: 'Załóż czarne spodnie lub czarną spódnicę', check: eq => hasSlotAnyTag(eq, 'bottom', ['czarny']) },
        { label: 'Załóż czarne lub czerwone buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['czarny', 'czerwony']) },
        { label: 'Załóż rękawiczki (pełna gotowość!)', check: eq => hasSlot(eq, 'gloves') }
      ]
    },
    {
      id: 'vt_piltover_mock',
      title: 'Bezlitośnie Idealne Piltover',
      desc: '„Skoro udajesz wielką damę dla Caitlyn, to pokaż to bez najmniejszej skazy: niebieska suknia galowa, okulary, niebieskie albo białe buty i kolczyki. Jak czegoś zabraknie, wracaj do szafy.”',
      diamonds: 15,
      coins: 70,
      requirements: [
        { label: 'Załóż niebieski strój galowy (sukienkę)', check: eq => hasGalaAnyTag(eq, ['niebieski']) },
        { label: 'Załóż okulary', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż niebieskie lub białe buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['niebieski', 'bialy']) },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') }
      ]
    },
    {
      id: 'vt_neon_rebel',
      title: 'Neonowy Bunt Zaun (Poziom Mistrzowski)',
      desc: '„Mnie nie zaimponujesz byle błyskotką. Wymagam kompletu z pazurem: fioletowy lub czerwony strój, rękawiczki, kolczyki ORAZ czarne lub czerwone buty. Spełnij wszystko co do joty!”',
      diamonds: 18,
      coins: 85,
      requirements: [
        { label: 'Załóż fioletowy lub czerwony strój galowy albo top', check: eq => hasSlotAnyTag(eq, 'top', ['fioletowy', 'czerwony']) || hasGalaAnyTag(eq, ['fioletowy', 'czerwony']) },
        { label: 'Załóż rękawiczki', check: eq => hasSlot(eq, 'gloves') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż czarne lub czerwone buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['czarny', 'czerwony']) }
      ]
    },
    {
      id: 'vt_midnight_clash',
      title: 'Nocne Starcie pod Mostem',
      desc: '„Bez taryfy ulgowej, księżniczko. Czarna lub czerwona bielizna, konkretna kurtka, torebka i naszyjnik — inaczej szkoda mojego czasu i diamentów.”',
      diamonds: 17,
      coins: 80,
      requirements: [
        { label: 'Załóż czarną lub czerwoną bieliznę', check: eq => hasSlotAnyTag(eq, 'lingerie', ['czarny', 'czerwony']) },
        { label: 'Załóż kurtkę lub żakiet', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Załóż torebkę', check: eq => hasSlot(eq, 'bag') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') }
      ]
    },
    {
      id: 'vt_gold_challenge',
      title: 'Królewski Zakład Bez Kompromisów',
      desc: '„Chcesz moją najwyższą stawkę? Pokaż prawdziwy ciężki kaliber z Garderoby Królewskiej lub Premium, z koroną albo ozdobą włosów, naszyjnikiem i złotymi lub białymi butami. Zero wymówek!”',
      diamonds: 20,
      coins: 95,
      requirements: [
        { label: 'Załóż kreację z Garderoby Królewskiej lub Premium', check: eq => hasCategory(eq, 'krolewska') || hasCategory(eq, 'premium') },
        { label: 'Załóż dodatek do włosów lub koronę', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż złote lub białe buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['zloty', 'bialy']) }
      ]
    }
  ];

  // -------------------- TELEFON: WIADOMOŚCI (SMS) & PORTAL PLOTKARSKI „PLOTKARA PAŁACOWA” --------------------
  // Uwaga: wiadomości flirtujące od Mamusi, Caitlyn i Leona mają minRep: 150 (odblokowane dopiero od Poziomu Bliskości!)
  const PHONE_MESSAGES = [
    // SPOKOJNE, NIEFLIRTUJĄCE WIADOMOŚCI (0+ rep — przed Poziomem Bliskości!)
    { id: 'pm00', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Witaj w pałacu! Jeśli potrzebujesz inspiracji na nowe stylizacje, zajrzyj do Garderoby Królewskiej — właśnie dotarły świeże kroje. 👑', reaction: 'Dziękuję, chętnie je obejrzę! ✨' },
    { id: 'pm02', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Pamiętaj, że na moim dworze reputacja otwiera każde drzwi — wykonuj zadania modowe, a szybko zdobędziesz uznanie. 👑', reaction: 'Z przyjemnością pokażę swój styl! ✨' },
    { id: 'pm03', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Widziałam Twoje ostatnie zakupy w Garderobie Królewskiej — masz świetne oko do detali i kolorystyki! 💎', reaction: 'Miło to słyszeć, dziękuję! 😊' },
    { id: 'pm04', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Słyszałam od ochrony, że Gertruda znowu kręci się w pobliżu kasyna. Nie daj jej wygrać ani jednej monety! ⚔️', reaction: 'Spokojnie, obronię każdą monetę! 🛡️' },
    { id: 'pm05', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Mój prywatny stylista przysłał nową partię haute couture — zajrzyj do Garderoby i wypróbuj różne warianty kolorystyczne! ✨', reaction: 'Zaraz wszystko przymierzę! 👗' },
    { id: 'pm07', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 0, text: 'Oficjalny komunikat z posterunku: zachowaj wieczorem czujność podczas spacerów po bulwarze — straż patroluje całą dzielnicę.', reaction: 'Dziękuję za ostrzeżenie, Pani Komisarz! 💙' },
    { id: 'pm08', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 0, text: 'Dzień dobry! W Piltover właśnie trwa sezon wystaw mody — Twoje stylizacje z pałacu świetnie wpisałyby się w ten klimat. 🏛️', reaction: 'Bardzo dziękuję za miłe słowo! ✨' },
    { id: 'pm09b', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 0, text: 'Krótka przerwa na herbatę Earl Grey między raportami. Mam nadzieję, że Twój dzień w pałacu mija spokojnie! 🍵', reaction: 'Dziękuję, spokojnego dyżuru! 💙' },
    // WIADOMOŚCI LEONA (od Poziomu 5!)
    { id: 'pm_leon1', sender: 'leon', name: 'Leon 🕶️', avatar: 'assets/char-leon.jpg?v=2.4.4', minLevel: 5, minRep: 0, text: 'Dobry wieczór. Na zewnątrz zapowiadają ulewę — gdybyś wracała późno z kasyna lub balu, daj znać, odprowadzę Cię pod same drzwi. ☔', reaction: 'Dziękuję, Leon — to bardzo miłe! 🕶️' },
    { id: 'pm_leon2', sender: 'leon', name: 'Leon 🕶️', avatar: 'assets/char-leon.jpg?v=2.4.4', minLevel: 5, minRep: 0, text: 'Właśnie skończyłem poranny raport i piję czarną kawę. Życzę Ci spokojnego i udanego dnia w pałacu. ☕', reaction: 'Wzajemnie, spokojnego dnia! ✨' },
    { id: 'pm_leon3', sender: 'leon', name: 'Leon 🕶️', avatar: 'assets/char-leon.jpg?v=2.4.4', minLevel: 5, minRep: 150, flirty: true, text: 'Cały wieczór pada deszcz, a ja nie mogę przestać myśleć o naszym ostatnim spotkaniu... Zarezerwowałem cichy stolik tylko dla nas dwojga. 🖤🌙', reaction: 'Już się szykuję, Leon! ✨🖤' },
    // FLIRTUJĄCE WIADOMOŚCI (ODBLOKOWANE DOPIERO OD 150 REPUTACJI — POZIOM BLISKOŚCI!)
    { id: 'pm01', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 150, flirty: true, text: 'Skarbie, właśnie zamówiłam dostawę szampana do penthouse’u. Wpadnij dziś wieczorem w czymś naprawdę kuszącym... 🥂🔥', reaction: 'Już wybieram najpiękniejszą kreację! 💋' },
    { id: 'pm01b', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 150, flirty: true, text: 'Cały dzień nie mogę przestać myśleć o Twoim spojrzeniu i naszych wieczorach sam na sam... tęsknię za Tobą, złotko. 😘💖', reaction: 'Ja za Tobą jeszcze bardziej, Mamusiu! 🔥' },
    { id: 'pm06', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 150, flirty: true, text: 'Dyskretna wiadomość z gabinetu: dziś wieczorem na tarasie Piltover jest wyjątkowo pusto... Nie mogę przestać o Tobie myśleć. 💙🌙', reaction: 'Wymknę się na spotkanie jak tylko zapadnie zmrok! 🤫' },
    { id: 'pm09', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 150, flirty: true, text: 'Pamiętaj o dyskrecji na Instagramie — Mamusia ma oczy szeroko otwarte, a nasze noce należą tylko do nas! 🤫💙', reaction: 'Będę bardzo ostrożna, kochanie! 💙' },
    { id: 'pm10', sender: 'gertruda', name: 'Gertruda ⚔️', avatar: 'assets/char-gertruda.jpg', text: 'Nie myśl sobie, że te Twoje nowe sukienki robią na kimś wrażenie. Następny pojedynek będzie należał do mnie! 🖤', reaction: 'Zobaczymy na arenie, Gertrudo! 💅' },
    { id: 'pm11', sender: 'gertruda', name: 'Gertruda ⚔️', avatar: 'assets/char-gertruda.jpg', text: 'Podobno przesiadujesz w kasynie przy Kole Fortuny. Zaoszczędź sobie trudu — i tak zabiorę Ci te monety! 😏', reaction: 'Najpierw musiałabyś mnie pokonać! 👑' },
    { id: 'pm12', sender: 'gertruda', name: 'Gertruda ⚔️', avatar: 'assets/char-gertruda.jpg', text: 'Kto w ogóle nosi tyle brokatu przed południem? Cały pałac musi zakładać okulary przeciwsłoneczne! 🙄', reaction: 'Po prostu nie potrafisz znieść mojego blasku! ✨' },
    // Nadawca: Joe (odblokowany przy 30 popularności na IG LUB poziomie 4!)
    {
      id: 'pm13', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Cześć, Ty... Zostawiłaś dziś zapalone światło w garderobie przez dwanaście minut dłużej niż zwykle. Nowa sukienka? 📖',
      reaction: 'Skąd masz mój numer, Joe?! 👀',
      replies: [
        { text: 'Skąd masz mój numer i czemu patrzysz w moje okna?! 🚨', obs: -6, exp: 6, toast: 'Zasłoniłaś rolety — na ulicy zniknęła ciemna sylwetka... Obsesja -6.' },
        { text: 'Przestań mnie obserwować, Joe. Blokuję ten numer! 🚫', obs: -5, exp: 5, toast: 'Postawiłaś twardą granicę, ale serce wciąż bije szybciej... Obsesja -5.' },
        { text: 'Masz dziwne poczucie humoru, Joe... 👀', obs: 4, exp: 5, toast: 'Joe uznał, że ta gra Ci się podoba... Obsesja +4.' }
      ]
    },
    {
      id: 'pm14', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Widziałem, jak uśmiechałaś się do telefonu w kawiarni. Mam nadzieję, że ten uśmiech był przynajmniej trochę dla mnie. ☕',
      reaction: 'Przestań mnie obserwować... 🧢',
      replies: [
        { text: 'Śledziłeś mnie w kawiarni?! Natychmiast przestań! 😠', obs: -6, exp: 6, toast: 'Wyraźnie dałaś mu do zrozumienia, żeby się nie zbliżał. Obsesja -6.' },
        { text: 'Ten uśmiech na pewno nie był dla Ciebie. Zostaw mnie! 🚫', obs: -5, exp: 5, toast: 'Cisza na ekranie, ale czujesz niepokój... Obsesja -5.' },
        { text: 'A skąd wiesz, do kogo się uśmiechałam...? ☕', obs: 5, exp: 5, toast: 'Joe zapamiętał każde słowo tej odpowiedzi... Obsesja +5.' }
      ]
    },
    {
      id: 'pm15', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Odłożyłem na górnej półce księgarni tomik poezji, który pachnie dokładnie jak ten deszczowy wieczór. Drzwi są otwarte. 🕯️',
      reaction: 'Nie przyjdę do Twojej księgarni po zmroku! 🚫',
      replies: [
        { text: 'Nie przyjdę do Twojej księgarni — przestań wysyłać zaproszenia! 🚫', obs: -6, exp: 6, toast: 'Odmówiłaś stanowczo i zabezpieczyłaś drzwi. Obsesja -6.' },
        { text: 'To brzmi jak pułapka, Joe. Trzymaj się z daleka! 🚨', obs: -5, exp: 6, toast: 'Twój instynkt samozachowawczy nie zawodzi! Obsesja -5.' },
        { text: 'Może kiedyś zajrzę po książkę... ale w biały dzień. 🕯️', obs: 5, exp: 5, toast: 'Joe już odlicza godziny do Twojej wizyty... Obsesja +5.' }
      ]
    },
    {
      id: 'pm16', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Ktoś dziś krzywo na Ciebie spojrzał na deptaku. Nie przejmuj się — już więcej nie pojawi się w Twojej dzielnicy. 🖤',
      reaction: 'Joe, co Ty mu zrobiłeś?! Wzywam straż! 😱',
      replies: [
        { text: 'CO MU ZROBIŁEŚ?! Natychmiast zgłaszam tę wiadomość straży! 🚨', obs: -7, exp: 7, toast: 'Ochrona otrzymała zrzut ekranu wiadomości! Obsesja -7.' },
        { text: 'Przerażasz mnie, Joe! Nie potrzebuję takiego „obrońcy”! 😰', obs: -6, exp: 6, toast: 'Ciarki przeszły Ci po plecach — trzymasz dystans! Obsesja -6.' },
        { text: 'Joe, nie rób nic szalonego — proszę, uspokój się! 🖤', obs: 3, exp: 5, toast: 'Joe odebrał Twoją prośbę jako troskę o niego... Obsesja +3.' }
      ]
    },
    // NOWE CREEPY WIADOMOŚCI JOE (v2.16.0!)
    {
      id: 'pm_jcr01', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Cześć, Ty... Zostawiłem malutką karteczkę w Twoim lewym bucie w przedpokoju. Napisz, jak ją znajdziesz — poczekam pod latarnią. 🕯️',
      reaction: 'BYŁEŚ W MOIM PRZEDPOKOJU?! Wzywam ochronę! 🚨',
      replies: [
        { text: 'BYŁEŚ W MOIM PRZEDPOKOJU?! Wzywam ochronę, Joe! 🚨😱', obs: -7, exp: 7, toast: 'Sprawdziłaś buty — w środku leżała zasuszona róża... Ochrona wezwana! Obsesja -7.' },
        { text: 'Przestań się włamywać do mojego życia, psychopato! 🚫', obs: -6, exp: 6, toast: 'Postawiłaś twardą granicę, ale serce wciąż wali jak młot. Obsesja -6.' },
        { text: 'Joe... jak w ogóle dostałeś się do środka?! 😰', obs: 4, exp: 5, toast: 'Joe uśmiechnął się w ciemności, widząc Twoją odpowiedź... Obsesja +4.' }
      ]
    },
    {
      id: 'pm_jcr02', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Właśnie policzyłem, ile razy dziś poprawiłaś włosy przed lustrem. Dwanaście. Przy siódmym uśmiechnęłaś się dokładnie tak, jak lubię. 👁️',
      reaction: 'Jesteś obłąkany! Zasłaniam okna i wzywam straż! 🚨',
      replies: [
        { text: 'Jesteś obłąkany! Zasłaniam okna i zgłaszam Cię straży! 🚨', obs: -7, exp: 7, toast: 'Zasłoniłaś wszystkie okna — cień z naprzeciwka zniknął. Obsesja -7.' },
        { text: 'To jest absolutnie chore, Joe. Odczep się ode mnie! 😠', obs: -6, exp: 6, toast: 'Zablokowałaś wątek z lodowatym spokojem. Obsesja -6.' },
        { text: 'Przerażasz mnie... proszę, po prostu odejdź. 😰', obs: -3, exp: 5, toast: 'Przez chwilę nic nie pisał, aż wysłał samo „Dobranoc, Ty.” Obsesja -3.' }
      ]
    },
    {
      id: 'pm_jcr03', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Twoja filiżanka w kawiarni wciąż była ciepła, kiedy usiadłem na Twoim miejscu. Kelner nawet nie zauważył, że ją zabrałem na pamiątkę. ☕🖤',
      reaction: 'Zabrałeś moją filiżankę?! To jest obrzydliwe! 🤢',
      replies: [
        { text: 'Zabrałeś moją filiżankę?! To jest obrzydliwe i chore! 🤢', obs: -7, exp: 6, toast: 'Zmieniasz kawiarnię od jutra! Obsesja -7.' },
        { text: 'Jeśli jeszcze raz podejdziesz tak blisko, pożałujesz! 🛡️', obs: -6, exp: 6, toast: 'Stanowcza reakcja ostudziła jego zapał... na razie. Obsesja -6.' },
        { text: 'Joe, potrzebujesz pomocy — nie rób mi takich rzeczy! 😰', obs: -4, exp: 5, toast: 'Joe nie uważa, że zrobił cokolwiek złego... Obsesja -4.' }
      ]
    },
    {
      id: 'pm_jcr04', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Widzę, że znowu pisałaś z kimś z pałacu. Nie martw się — już sprawdziłem jego plan dnia. Niedługo nikt nie będzie nam przeszkadzał. 🧢',
      reaction: 'Nawet nie waż się nikogo tknąć! Ostrzegam ochronę! 🚨',
      replies: [
        { text: 'Nawet nie waż się nikogo tknąć! Ostrzegam ochronę! 🚨😠', obs: -8, exp: 7, toast: 'Natychmiast ostrzegłaś pałacową straż o groźbach Joe! Obsesja -8.' },
        { text: 'Nie ma żadnego „nas”, Joe! Zostaw moich bliskich w spokoju! 🚫', obs: -6, exp: 6, toast: 'Zimna, jednoznaczna odmowa! Obsesja -6.' },
        { text: 'Co Ty wyprawiasz?! Przestań szpiegować ludzi wokół mnie! 😱', obs: -5, exp: 6, toast: 'Zacisnęłaś dłonie na telefonie — ten człowiek jest niebezpieczny! Obsesja -5.' }
      ]
    },
    {
      id: 'pm_jcr05', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'Nie śpisz jeszcze? Słyszałem, jak otwierałaś drzwi na taras. Z tego dachu naprzeciwko doskonale widać blask Twojej sukienki. 🌙👁️',
      reaction: 'STAWIAM OCHRONĘ NA NOGI! ZŁAŹ Z TEGO DACHU! 🚨',
      replies: [
        { text: 'STAWIAM OCHRONĘ NA NOGI! ZŁAŹ Z TEGO DACHU! 🚨😱', obs: -8, exp: 7, toast: 'Reflektory ochrony omiotły dach naprzeciwko — nikogo już nie było! Obsesja -8.' },
        { text: 'Wracam do środka i zamykam wszystko na klucz. Koniec tego! 🔒', obs: -6, exp: 6, toast: 'Bezpiecznie za grubymi drzwiami — ale sen nie przyjdzie łatwo... Obsesja -6.' },
        { text: 'Ile czasu tam siedzisz, Joe?! To jest szaleństwo! 😰', obs: 3, exp: 5, toast: 'Joe uznał, że się o niego troszczysz... Obsesja +3.' }
      ]
    },
    {
      id: 'pm_jcr06', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', requiresJoe: true, creepy: true,
      text: 'W mojej piwnicy wszystko jest już posprzątane i ciche. Brakuje tam tylko jednej rzeczy, ale bądź spokojna — cierpliwość to moja najmocniejsza strona. 🗝️',
      reaction: 'NIGDY nie zbliżę się do Twojej księgarni! Wzywam straż! 🚨',
      replies: [
        { text: 'NIGDY nie zbliżę się do Twojej księgarni! Wzywam straż! 🚨', obs: -8, exp: 7, toast: 'Przekazałaś treść wiadomości straży — księgarnia jest pod obserwacją! Obsesja -8.' },
        { text: 'Brzmisz jak maniak! Blokuję Cię wszędzie! 🚫😱', obs: -6, exp: 6, toast: 'Zablokowałaś numer, czując lodowaty dreszcz na karku. Obsesja -6.' },
        { text: 'O jakiej piwnicy mówisz?! To brzmi przerażająco... 😰', obs: 5, exp: 5, toast: 'Joe odpisał tylko jedno słowo: „Zobaczysz.” Obsesja +5.' }
      ]
    },
    // ANONIMOWE CREEPY WIADOMOŚCI Z NUMERÓW ZASTRZEŻONYCH (v2.16.0 — dostępne od poziomu 1!)
    {
      id: 'pm_cr01', sender: 'unknown', name: 'Numer Zastrzeżony 👁️', avatar: null, icon: '👁️', creepy: true,
      text: 'Zostawiłaś dziś uchylone okno na balkonie... Wiatr poruszał Twoją jedwabną zasłoną przez pół godziny. Piękny widok z ulicy.',
      reaction: 'Kim jesteś?! Natychmiast zamykam okno i wzywam ochronę! 🚨',
      replies: [
        { text: 'Kim jesteś?! Natychmiast zamykam okno i wzywam ochronę! 🚨', exp: 6, toast: 'Ochrona sprawdziła balkon — z ulicy zniknął ciemny cień... 🛡️' },
        { text: 'To wcale nie jest zabawne. Blokuję ten numer! 🚫', exp: 5, toast: 'Numer został zablokowany, ale dreszcz na plecach pozostał... 👁️' },
        { text: 'Lepiej dla Ciebie, żebym Cię tam nie zobaczyła. 😠', exp: 5, toast: 'Brak odpowiedzi — tylko status „Przeczytano” sekundę później... 🕯️' }
      ]
    },
    {
      id: 'pm_cr02', sender: 'unknown', name: 'Brak ID 🕯️', avatar: null, icon: '🕯️', creepy: true,
      text: 'Właśnie zgasiłaś światło w garderobie. A mimo to wciąż widzę zimną poświatę ekranu na Twojej twarzy...',
      reaction: 'Zasłaniam wszystkie rolety! Kto mi wysyła te chore wiadomości?! 😰',
      replies: [
        { text: 'Zasłaniam wszystkie rolety! Kto wysyła mi te chore wiadomości?! 😰', exp: 6, toast: 'Zasłoniłaś okna i przekręciłaś klucz w zamku dwa razy... 🔒' },
        { text: 'Zgłaszam ten numer straży pałacowej — namierzą Cię! 🛡️', exp: 6, toast: 'Wiadomość zniknęła z podglądu, jakby ktoś szybko rozłączył numer... 👁️' },
        { text: 'Przestań mnie straszyć, chory psychopato! 🚫', exp: 5, toast: 'Cisza na linii. Ale na korytarzu skrzypnęła podłoga... 🕯️' }
      ]
    },
    {
      id: 'pm_cr03', sender: 'unknown', name: 'Nieznany Numer 🗝️', avatar: null, icon: '🗝️', creepy: true,
      text: 'Znalazłem na schodach złotą spinkę z Twoich włosów. Pachnie dokładnie Twoimi perfumami. Nie oddam jej.',
      reaction: 'Oddaj ją natychmiast albo zawołam ochronę! 😠',
      replies: [
        { text: 'Oddaj ją natychmiast albo zawołam ochronę! 😠', exp: 6, toast: 'Nikt nie odpisał — pod drzwiami znalazłaś tylko pustą kopertę... ✉️' },
        { text: 'Obrzydliwe... Jesteś chory, nie pisz do mnie więcej! 🤢', exp: 5, toast: 'Zablokowałaś nadawcę i sprawdziłaś, czy zamek dobrze trzyma. 🔒' },
        { text: 'Skąd wszedłeś na moje piętro?! Wzywam straż! 🚨', exp: 6, toast: 'Strażnicy sprawdzili klatkę schodową — nikogo już nie było... 🛡️' }
      ]
    },
    {
      id: 'pm_cr04', sender: 'unknown', name: 'Ukryty Nadawca 🪞', avatar: null, icon: '🪞', creepy: true,
      text: 'Nie odwracaj się, kiedy będziesz dziś mijać lustro w korytarzu. Czasem odbicie uśmiecha się sekundę później niż Ty.',
      reaction: 'Co za chory żart... Blokuję i usuwam! 🚫',
      replies: [
        { text: 'Co za chory żart... Blokuję i usuwam! 🚫', exp: 5, toast: 'Ominęłaś lustro szerokim łukiem i zamknęłaś drzwi... 🪞' },
        { text: 'Przestań do mnie pisać, mam dość tych gierek! 😠', exp: 5, toast: 'Na ekranie mignęło „pisze...”, a potem zapadła martwa cisza. 👁️' },
        { text: 'Przekazuję ten numer ochronie pałacu. Koniec zabawy! 🚨', exp: 6, toast: 'Zgłoszenie przyjęte — korytarz ma od dziś dodatkowy patrol! 🛡️' }
      ]
    },
    {
      id: 'pm_cr05', sender: 'unknown', name: 'Numer Zastrzeżony 👁️', avatar: null, icon: '👁️', creepy: true,
      text: 'Przymierzałaś dziś kreacje przed lustrem przez dwadzieścia minut. Najbardziej podobała mi się ta ostatnia — idealnie leży w tym świetle.',
      reaction: 'Skąd to wiesz?! Czy ktoś podgląda mój apartament?! 😱',
      replies: [
        { text: 'Skąd to wiesz?! Czy ktoś podgląda mój apartament?! 😱', exp: 6, toast: 'Sprawdziłaś wszystkie kąty pokoju — ciarki nie odpuszczają... 👁️' },
        { text: 'Dość tego stalkingu! Wzywam straż i zmieniam zamki! 🚨', exp: 6, toast: 'Ochrona przeszukała korytarz i wymieniła kody dostępu! 🔒' },
        { text: 'Nie rozmawiam ze stalkerami. Blokada! 🚫', exp: 5, toast: 'Zablokowałaś zastrzeżony numer bez wdawania się w dyskusję. 🛡️' }
      ]
    },
    {
      id: 'pm_cr06', sender: 'unknown', name: 'Brak ID 🖤', avatar: null, icon: '🖤', creepy: true,
      text: 'Stał ktoś pod Twoimi drzwiami o 2:14 w nocy. Słuchał, czy już śpisz. Spokojnie — tej nocy tylko słuchał.',
      reaction: 'To jest przerażające! Natychmiast dzwonię po ochronę! 🚨',
      replies: [
        { text: 'To jest przerażające! Natychmiast dzwonię po ochronę! 🚨😰', exp: 6, toast: 'Ochrona stanęła pod Twoimi drzwiami na resztę nocy! 🛡️' },
        { text: 'Jeśli jeszcze raz podejdziesz pod moje drzwi, pożałujesz! 😠', exp: 6, toast: 'Na korytarzu pusto, ale serce wciąż bije jak szalone... 🖤' },
        { text: 'Zostaw mnie w spokoju, potworze! Blokuję ten numer! 🚫', exp: 5, toast: 'Zablokowano numer — sprawdzasz jeszcze raz zasuwkę w drzwiach. 🔒' }
      ]
    },
    {
      id: 'pm_cr07', sender: 'unknown', name: 'Nieznany Numer 📸', avatar: null, icon: '📸', creepy: true,
      text: 'Zrobiłem Ci dziś siedem zdjęć w kawiarni. Na szóstym spojrzałaś prosto w mój obiektyw i nawet o tym nie wiedziałaś...',
      reaction: 'Natychmiast usuń te zdjęcia! To jest karalne! 😠',
      replies: [
        { text: 'Natychmiast usuń te zdjęcia! To jest karalne! 😠🚨', exp: 6, toast: 'Zgłosiłaś stalking — ochrona monitoruje teraz Twoją kawiarnię! 🛡️' },
        { text: 'Robi mi się niedobrze... Przestań za mną chodzić! 😰', exp: 5, toast: 'Odłożyłaś telefon z drżącymi dłońmi i zasunęłaś zasłony... 👁️' },
        { text: 'Kimkolwiek jesteś — nie boję się Ciebie, ale blokuję ten numer! 🚫', exp: 5, toast: 'Zablokowano nadawcę. Od dziś rozglądasz się uważniej na mieście. 🔒' }
      ]
    },
    {
      id: 'pm_cr08', sender: 'unknown', name: 'Numer Zastrzeżony 🗝️', avatar: null, icon: '🗝️', creepy: true,
      text: 'Nie musisz sprawdzać, czy drzwi są zamknięte na klucz. Sprawdziłem za Ciebie pięć minut temu. Były otwarte.',
      reaction: 'CO?! BIEGNĘ ZAMKNĄĆ DRZWI I WZYWAM OCHRONĘ! 😱🚨',
      replies: [
        { text: 'CO?! BIEGNĘ ZAMKNĄĆ DRZWI I WZYWAM OCHRONĘ! 😱🚨', exp: 7, toast: 'Zamek przekręcony na dwa spusty! Ochrona już patroluje piętro! 🛡️' },
        { text: 'Kłamiesz, żeby mnie nastraszyć! Zgłaszam ten numer! 😠', exp: 6, toast: 'Drzwi były zamknięte, ale klamka wciąż była lekko chłodna... 🗝️' },
        { text: 'Nigdy więcej nie zbliżaj się do mojego pokoju! 🚫', exp: 5, toast: 'Zablokowano numer — od dziś zawsze sprawdzasz zamek podwójnie. 🔒' }
      ]
    },
    // Wiadomości Violet — trafiają na telefon TYLKO po odblokowaniu Violet (100 rep u Caitlyn)!
    { id: 'pm17', sender: 'violet', name: 'Violet 🥊', avatar: 'assets/char-violet.jpg', requiresViolet: true, text: 'Hej, księżniczko. Słyszałam, że kręcisz się coraz bliżej Caitlyn. Lepiej pilnuj tej swojej korony, bo zaraz sprawdzę, ile jesteś warta.', reaction: 'Nie boję się Ciebie, Violet! 🥊' },
    { id: 'pm18', sender: 'violet', name: 'Violet 🥊', avatar: 'assets/char-violet.jpg', requiresViolet: true, text: 'Nie pisz do mnie jak do przyjaciółki. Jeśli chcesz zarobić diamenty i monety, zrób moje zlecenie — i trzymaj dystans od Cait.', reaction: 'Diamenty chętnie zgarnę, a reszta to moja sprawa! 💎' },
    { id: 'pm19', sender: 'violet', name: 'Violet 🥊', avatar: 'assets/char-violet.jpg', requiresViolet: true, text: 'Za godzinę znowu wpadnę rozbić Ci ten idealny makijaż w pojedynku. Ćwicz refleks, laleczko z górnego miasta.', reaction: 'Będę gotowa na pojedynek! ⚔️' }
  ];

  const GOSSIP_ARTICLES = [
    {
      id: 'gs01',
      tag: '🔥 SKANDAL PAŁACOWY',
      headline: 'Mamusia wykupiła całą paryską kolekcję dla swojej tajemniczej blond faworytki!',
      body: 'Świadkowie z butiku przy Złotym Deptaku donoszą, że Mamusia zamknęła salon na dwie godziny i wyjechała z bagażnikiem pełnym pudeł haute couture. „To najgorętszy duet tego sezonu” — komentują bywalcy sali balowej.',
      hot: '98% czytelników plotkuje!'
    },
    {
      id: 'gs02',
      tag: '💙 TAJNE DONIESIENIA',
      minLevel: 3,
      headline: 'Komisarz Caitlyn widziana późnym wieczorem na pałacowym tarasie — dla kogo zrezygnowała z patrolu?',
      body: 'Zawsze opanowana i nieugięta Caitlyn z Piltover miała ostatnio coraz częściej odwiedzać skrzydło gościnne. Czyżby chłodna perfekcjonistka straciła głowę dla pewnej blond piękności?',
      hot: '412 komentarzy na forum!'
    },
    {
      id: 'gs03',
      tag: '⚔️ WOJNA NA SALONACH',
      headline: 'Gertruda wściekła po ostatnim pokazie! „Te złote włosy i tiul to czysta przesada!”',
      body: 'Znana z ostrego języka rywalka miała trzasnąć drzwiami w sali kasynowej, widząc tłumy fotografów wokół naszej gwiazdy. Podobno już planuje kolejne podstępne pojedynki, by odzyskać uwagę dworu.',
      hot: 'Gorący temat dnia!'
    },
    {
      id: 'gs04',
      tag: '🧢 MROCZNA ZAGADKA',
      requiresJoe: true,
      headline: 'Kim jest tajemniczy księgarz w czarnej czapce z daszkiem widywany pod oknami pałacu?',
      body: 'Klienci lokalnej kawiarni zwrócili uwagę na uprzejmego, lecz wyjątkowo intensywnie wpatrującego się mężczyznę z książką w ręku. „Zawsze siedzi przy stoliku z widokiem na wejście i zna imiona wszystkich gwiazd Instagrama” — zdradza baristka.',
      hot: 'Czytelnicy mają ciarki!'
    },
    {
      id: 'gs05',
      tag: '🎰 WIELKA WYGRANA',
      headline: 'Królewskie Kasyno w ogniu emocji: Złoty Pegaz i Karmazynowa Strzała faworytami wyścigów!',
      body: 'Bukmacherzy zacierają ręce, a krupierzy przy stoliku Black Jacka potwierdzają — bilety do kasyna są dziś cenniejsze niż szampan rocznikowy. Plotka głosi, że na Kole Fortuny wciąż czeka legendarna suknia cesarzowej!',
      hot: 'Trenduje w Kasynie!'
    },
    {
      id: 'gs06',
      tag: '👗 RAPORT MODOWY',
      headline: 'Haute Couture podbija pałac! Welurowe topy, koronki i królewskie peleryny absolutnym hitem!',
      body: 'Redakcja Plotkary Pałacowej oceniła najnowsze stylizacje na 10/10. Szczególny zachwyt wzbudzają spersonalizowane warianty kolorystyczne oraz nowe zestawy biżuterii i koron.',
      hot: 'Hit Instagrama!'
    },
    {
      id: 'gs07',
      tag: '🐾 PAŁACOWE PUPILKI',
      headline: 'Królewskie zwierzaki podbijają serca fanów — weterynarz apeluje o umiar z przekąskami!',
      body: 'Od Błękitnego Ptaszka aż po majestatycznego Tygryska Rajsia — pupile stały się obowiązkowym dodatkiem na czerwonym dywanie. Gabinet weterynaryjny przypomina jednak: nie przekarmiajcie swoich małych skarbów!',
      hot: '95% słodkości!'
    },
    {
      id: 'gs08',
      tag: '💋 GORĄCA PLOTKA',
      headline: 'Mamusia nie znosi konkurencji! Co dzieje się za zamkniętymi drzwiami penthouse’u?',
      body: 'Osoby z bliskiego otoczenia Mamusi ostrzegają: potrafi rozpieszczać bez granic, ale każdy tajny romans w komentarzach na Instagramie może ją doprowadzić do szału. Czy ktoś odważy się zagrać na dwa fronty?',
      hot: '1.2 tys. wyświetleń!'
    },
    {
      id: 'gs09',
      tag: '📸 KRÓLOWA FEEDU',
      headline: 'Influencerka @blond_ksiezniczka bije rekordy serduszek — postacie walczą o jej uwagę w komentarzach!',
      body: 'Każdy opis pod nowym zdjęciem wywołuje natychmiastową lawinę reakcji. Fani zauważyli, że zarówno Mamusia, jak i tajemniczy komentatorzy czytają każde jej słowo z lupą.',
      hot: 'Viral tygodnia!'
    },
    {
      id: 'gs10',
      tag: '💎 Z ŻYCIA WYŻSZYCH SFER',
      headline: 'Związek na poziomie VIP? Eksperci zdradzają, kiedy w pałacu padają pierwsze zaproszenia na randki!',
      body: 'Czasy łatwych zdobyczy minęły! Dziś prawdziwe uczucie wymaga zaufania — dopiero po zdobyciu solidnej reputacji pałacowe sławy otwierają swoje serca i zapraszają na najbardziej ekskluzywne wieczory.',
      hot: 'Poradnik Plotkary!'
    },
    {
      id: 'gs11',
      tag: '🧢 TAJEMNICZA PRZESYŁKA',
      requiresJoe: true,
      headline: 'Czarne róże bez podpisu w korytarzu! Czy ktoś próbuje zdobyć serce naszej księżniczki po swojemu?',
      body: 'Pokojówki znalazły nad ranem elegancki bukiet ciemnych róż i stare pierwsze wydanie romansu. Karta była podpisana tylko jedną literą: „J.”. Caitlyn miała już przejrzeć nagrania z monitoringu.',
      hot: 'Tajemnica tygodnia!'
    },
    {
      id: 'gs_leon1',
      tag: '🕶️ NOWY DŻENTELMEN',
      minLevel: 5,
      headline: 'Tajemniczy agent Leon S. Kennedy przybył do miasta! Cały salon szepcze o jego manierach i skórzanej kurtce!',
      body: 'Po głośnych operacjach specjalnych do naszej stolicy zawitał opanowany, niezwykle szarmancki agent Leon. Świadkowie z kawiarni mówią, że zawsze trzyma parasol w pogotowiu i pilnuje bezpieczeństwa pewnej blond księżniczki...',
      hot: '🔥 Gorący debiut!'
    },
    {
      id: 'gs12',
      tag: '⚔️ KULISY RYWALIZACJI',
      headline: 'Gertruda trenuje Kamień, Papier, Nożyce przed lustrem?!',
      body: 'Służba przyłapała Gertrudę na gorączkowym ćwiczeniu nieprzewidywalnych kombinacji przed kolejnym atakiem. „Tym razem nikt nie rozgryzie mojego wzorca!” — miała krzyczeć do swojego odbicia.',
      hot: 'Komedia pałacowa!'
    },
    // Artykuły o Violet — pojawiają się w Plotkarze TYLKO po odblokowaniu Violet (100 rep u Caitlyn)!
    {
      id: 'gs13',
      tag: '🥊 ZAZDROŚĆ Z ZAUN!',
      requiresViolet: true,
      headline: 'SZOK W PAŁACU! Buntowniczka Violet wpadła do Piltover i jest wściekła o zażyłość z Caitlyn!',
      body: 'Czerwona skórzana kurtka, różowe włosy i spojrzenie, które mrozi krew w żyłach! Tajemnicza Violet z Zaun pojawiła się tuż po tym, jak Twoja relacja z Caitlyn osiągnęła szczyt. Świadkowie twierdzą, że iskry zazdrości widać z daleka!',
      hot: '🔥 BOMBA SEZONU!'
    },
    {
      id: 'gs14',
      tag: '🥊 GORĄCE STARCIE',
      requiresViolet: true,
      headline: 'Violet rzuca wyzwania co godzinę i płaci diamentami bez żadnych sentymentów!',
      body: '„Nie interesuje mnie żadna reputacja ani herbatki z górnego miasta” — miała rzucić Violet do dziennikarzy Plotkary. Za wykonane dla niej zadania sypie jednak diamentami i monetami jak mało kto!',
      hot: 'Całe Piltover huczy!'
    },
    {
      id: 'gs15',
      tag: '💙⚡ TRÓJKĄT NAPIĘCIA',
      requiresViolet: true,
      headline: 'Caitlyn między dwiema silnymi kobietami! Czy Violet odpuści pałacowej księżniczce?',
      body: 'Na korytarzach mówi się tylko o jednym: ognista zazdrość Violet nie słabnie ani na sekundę, a jej uszczypliwe komentarze na Instagramie stają się legendą. Jedno jest pewne — nuda już tu nie grozi!',
      hot: '2.4 tys. udostępnień!'
    },
    // ZMYŚLONE OSOBISTOŚCI Z ELITY PAŁACU (jeszcze nieobecne w grze — ożywiają portal plotkarski!)
    {
      id: 'gs16',
      tag: '💎 ZAGINIONY KLEJNOT',
      headline: 'Księżna Aurelia von Berg zgubiła brylantową kolię na balu w Wenecji — czyżby to sprawka tajemniczego złodzieja?',
      body: 'Cała śmietanka towarzyska wstrzymała oddech, gdy podczas fajerwerków z szyi księżnej Aurelii zniknął naszyjnik wart pół miliona monet. Podobno ktoś widział w ogrodzie eleganckiego nieznajomego w białej masce!',
      hot: 'Sensacja salonów!'
    },
    {
      id: 'gs17',
      tag: '🖤 POKAZ SEZONU',
      headline: 'Ekscentryczna projektantka Vivienne Noir szykuje tajną kolekcję wyłącznie z czarnego aksamitu i diamentowego pyłu!',
      body: 'Nikt nie wie, kiedy dokładnie otworzy swoje atelier w stolicy, ale na liście zaproszonych ma się podobno znaleźć tylko dziesięć najbardziej stylowych kobiet świata. Czy dostaniesz złote zaproszenie?',
      hot: 'Modowy hit tygodnia!'
    },
    {
      id: 'gs18',
      tag: '🃏 FORTUNA W JEDNĄ NOC',
      headline: 'Baron Maksymilian Złoty przegrał wczoraj swój prywatny jacht przy stoliku Black Jacka!',
      body: 'Stały bywalec wyższych sfer miał dobrać kartę przy dziewiętnastu punktach i... zaliczyć spektakularną furę! „Nigdy więcej nie gram po trzecim kieliszku szampana” — żalił się fotografom pod wyjściem z kasyna.',
      hot: 'Śmiech w całym mieście!'
    },
    {
      id: 'gs19',
      tag: '🎭 SKANDAL W OPERZE',
      headline: 'Słynna diwa Klara Bellini odrzuciła oświadczyny księcia z Północy prosto ze sceny Wielkiej Opery!',
      body: 'Gdy książę wniósł na scenę bukiet ze stu róż i pierścionek wielkości orzecha, Klara uśmiechnęła się chłodno i zaśpiewała bis o wolności. Publiczność nagrodziła ją dziesięciominutową owacją na stojąco!',
      hot: '1.8 tys. komentarzy!'
    },
    {
      id: 'gs20',
      tag: '👯‍♀️ WOJNA NA DYWANIE',
      headline: 'Bliźniaczki de la Rose przyszły na galę w IDENTYCZNYCH sukniach — Celina wylała na Lidię szampana!',
      body: 'Siostry Celina i Lidia od miesięcy rywalizują o miano królowej czerwonego dywanu. Tym razem obydwie zamówiły tę samą szmaragdową syrenkę u dwóch różnych krawców. Flesze nie gasły przez godzinę!',
      hot: 'Dramat roku!'
    },
    {
      id: 'gs21',
      tag: '🌹 TAJEMNICZY ARYSTOKRATA',
      headline: 'Kim jest przystojny Lord Julian z Północy widywany codziennie w kawiarni z bukietem białych orchidei?',
      body: 'Elegancki nieznajomy w długim kaszmirowym płaszczu właśnie kupił starą posiadłość nad jeziorem. Plotki głoszą, że szuka w stolicy pewnej wyjątkowej damy o złotych włosach...',
      hot: 'Czytelniczki wzdychają!'
    },
    {
      id: 'gs22',
      tag: '🎭 BAL DEKADY',
      headline: 'Hrabia Sebastian d’Or sprowadza do pałacu kryształowe żyrandole i orkiestrę z Wiednia!',
      body: 'Zaproszenia na jego przyszłomiesięczny bal maskowy osiągają zawrotne ceny na czarnym rynku. Hrabia obiecuje nagrodę dla kobiety, która oczaruje wszystkich najpiękniejszą kreacją wieczoru.',
      hot: 'Wszyscy szyją suknie!'
    },
    {
      id: 'gs23',
      tag: '📸 OKŁADKA ROKU',
      headline: 'Słynna fotografka mody Sofia Lumière przyleciała z Paryża w poszukiwaniu nowej muzy do „Royal Vogue”!',
      body: 'Sofia znana jest z bezlitosnego oka do detali — odrzuciła już czterdzieści kandydatek. Podobno zwróciła uwagę na pewne zdjęcia z Instagrama, które ostatnio podbijają pałacowe statystyki...',
      hot: 'Trzymamy kciuki!'
    },
    {
      id: 'gs24',
      tag: '🐩 LUKSUS BEZ GRANIC',
      headline: 'Markiza Izabela de Valois kupiła swojemu pudlowi diamentową obrożę i osobistego szofera!',
      body: 'Królewski pudel „Monsieur Pompon” podróżuje po deptaku wyłącznie różową limuzyną i jada wyłącznie ręcznie wybierane przysmaki gourmet. Pałacowy weterynarz załamuje ręce nad jego dietą!',
      hot: '99% uroczej przesady!'
    },
    {
      id: 'gs25',
      tag: '✈️ GOŚĆ Z MEDIOLANU',
      headline: 'Tajemniczy Kolekcjoner z Mediolanu wykupił cały pierwszy rząd na pokazie mody dla jednej osoby!',
      body: 'Organizatorzy potwierdzają: wszystkie dwanaście foteli VIP pozostało pustych poza jednym, na którym leżała pojedyncza złota róża. Kogo czeka tak ekstrawaganckie zaproszenie?',
      hot: 'Tajemnica miesiąca!'
    },
    // +20 NOWYCH PLOTEK: WSZYSTKIE POSTACIE Z GRY + BARWNI GOŚCIE SPOZA GRY (v2.8.0!)
    {
      id: 'gs26',
      tag: '💋 TAJNA AUKCJA',
      headline: 'Mamusia przelicytowała trzech książąt, żeby zdobyć różowy diament dla swojej ulubienicy!',
      body: 'Na zamkniętej aukcji w Genewie Mamusia nie mrugnęła okiem, podbijając stawkę trzykrotnie. „Niektóre klejnoty mają tylko jedną właściwą właścicielkę” — miała rzucić, zamykając kieliszek szampana.',
      hot: '🔥 3.1 tys. reakcji!'
    },
    {
      id: 'gs27',
      tag: '💙 STRZELNICA PILTOVER',
      minLevel: 3,
      headline: 'Komisarz Caitlyn pobiła rekord strzelnicy — ale myślami była zupełnie gdzie indziej!',
      body: 'Funkcjonariusze donoszą, że Caitlyn trafiła dziesięć razy w sam środek tarczy, a potem przez kwadrans uśmiechała się do wiadomości w telefonie. Czyżby pałacowy romans dodawał jej skrzydeł?',
      hot: 'Hit Piltover!'
    },
    {
      id: 'gs28',
      tag: '🕶️ NOCNY PATROL',
      minLevel: 5,
      headline: 'Leon S. Kennedy uratował przemoczonego kotka pod pałacową fontanną, osłaniając go skórzaną kurtką!',
      body: 'Świadkowie nie mogą wyjść z podziwu: twardy agent specjalny, który stawał oko w oko z najgroźniejszymi potworami, kupił potem maluchowi miseczkę śmietanki i oddał go pod opiekę pałacowego weterynarza.',
      hot: '99% roztopionych serc!'
    },
    {
      id: 'gs29',
      tag: '🕶️ MOTOCYKL POD BRAMĄ',
      minLevel: 5,
      headline: 'Czarny motocykl Leona zaparkowany pod złotą bramą wywołał zazdrosne spojrzenia całej straży!',
      body: 'Plotka głosi, że Leon przyjechał tylko na pięć minut, by zostawić pojedynczą białą różę na recepcji z bilecikiem: „Uważaj na siebie dziś wieczorem.” Kto jest adresatką?',
      hot: 'Serca biją szybciej!'
    },
    {
      id: 'gs30',
      tag: '🧢 NOCNE ŚWIATŁO W ANTYKWARIACIE',
      requiresJoe: true,
      headline: 'Sąsiedzi księgarni słyszeli w nocy tajemniczy monolog — Joe znowu pisze poematy o „Niej”!',
      body: 'Przechodnie widzieli światło lampki na zapleczu o trzeciej nad ranem. W oknie stała tylko jedna książka otwarta na stronie z zakładką z różowej wstążki. Mrocznie romantyczne czy przerażające?',
      hot: 'Gęsia skórka!'
    },
    {
      id: 'gs31',
      tag: '🥊 REKORD W ZAUN',
      requiresViolet: true,
      headline: 'Violet rozbiła nowy worek treningowy w dziesięć minut, gdy ktoś wspomniał o kolacji Caitlyn w pałacu!',
      body: 'Barman z Zaun potwierdza: „Wystarczyło jedno zdjęcie z pałacowego Instagrama, a Vi kazała sobie podać najmocniejszą kawę i rzuciła, że zaraz sama pokaże wszystkim, kto ma charakter.”',
      hot: 'Iskry lecą!'
    },
    {
      id: 'gs32',
      tag: '⚔️ WPADKA GERTRUDY',
      headline: 'Eliksir młodości Gertrudy zamienił jej wieczorową suknię w żabą zieleń tuż przed balem!',
      body: 'Krawcowa z płaczem uciekła z garderoby, gdy Gertruda wylała fiolkę tajemniczego serum prosto na aksamitny tren. „To na pewno sabotaż tej blond księżniczki!” — grzmiała przez cały korytarz.',
      hot: 'Skandal komediowy!'
    },
    {
      id: 'gs33',
      tag: '💃 GOŚĆ W SZKARŁACIE',
      headline: 'Tajemnicza Ada Wong w szkarłatnej sukni z rozcięciem pojawiła się w Królewskim Kasynie — szukała pewnego agenta!',
      body: 'Elegancka nieznajoma (której w pałacu jeszcze nikt nie zatrzymał na stałe!) ograła krupiera w Black Jacka w trzy rozdania, zostawiła zapach jaśminu i zapytała z półuśmiechem, czy „pewien chłopak w skórzanej kurtce” wciąż tu bywa.',
      hot: '🔥 Tajemnica tygodnia!'
    },
    {
      id: 'gs34',
      tag: '💥 NEONOWY CHAOS',
      headline: 'Niebieskowłosa Jinx przemalowała marmurową fontannę w Ogrodzie Wróżek na neonowy róż i uciekła na rakiecie!',
      body: 'Straż Piltover jeszcze zdrapuje brokatowe graffiti z napisem „NUDAA!!” z pałacowego muru. Podobno zostawiła Caitlyn pocztówkę z rysunkiem wybuchającej babeczki.',
      hot: 'Całe miasto się śmieje!'
    },
    {
      id: 'gs35',
      tag: '👑 KRADZIEŻ W MUZEUM',
      headline: 'Zuchwały Flynn Rider znowu narzeka, że na pałacowych listach gończych źle narysowali mu nos!',
      body: 'Słynny czarujący łotrzyk spoza naszego dworu próbował w nocy podziwiać królewską koronę z bliska, ale zamiast uciekać — zostawił strażnikom poprawiony szkic własnego profilu.',
      hot: '2.1 tys. śmieszków!'
    },
    {
      id: 'gs36',
      tag: '🦇 WYSOKIE PROGI',
      headline: 'Dwumetrowa Hrabina Alcina Dimitrescu skarży się, że żyrandole w naszej Sali Balowej wiszą stanowczo za nisko!',
      body: 'Słynna arystokratka z górskiego zamku odwiedziła pałac przejazdem w swoim wielkim kapeluszu i musiała schylać się przy każdym łuku. „Piękne suknie, ale architekt był chyba krasnoludem!” — prychnęła.',
      hot: 'Sensacja arystokracji!'
    },
    {
      id: 'gs37',
      tag: '🕶️ LODOWATE SPOJRZENIE',
      headline: 'Bezlitosna naczelna „Vogue” Miranda Priestly zajrzała do stołecznych butików — jej recenzja zmroziła projektantów!',
      body: 'Na widok wiosennych sukni w kwiaty naczelna modowa dyktatorka podniosła jedynie brew i wyszeptała: „Kwiaty na wiosnę? Jakże odkrywcze.” Tylko nasza pałacowa księżniczka dostała od niej skinienie aprobaty!',
      hot: 'Modowy dreszcz!'
    },
    {
      id: 'gs38',
      tag: '💖 POJEDYNEK Z MALIBU',
      headline: 'Barbie z Malibu przyleciała różowym odrzutowcem, by zobaczyć, kto naprawdę nosi najlepszy róż na świecie!',
      body: 'Paparazzi przyłapali słynną blond ikonę z Kalifornii z kubkiem matcha latte przed pałacem. „Podobno tutejsza księżniczka ma lepsze skrzydła wróżki niż ja — muszę to sprawdzić osobiście!”',
      hot: 'Viral na IG!'
    },
    {
      id: 'gs39',
      tag: '🔍 ŚLEDZTWO W PAŁACU',
      headline: 'Sherlock Holmes wezwany do zbadania zagadki znikających przekąsek ze sklepu dla pupili!',
      body: 'Słynny detektyw z Baker Street obejrzał okruszki przez lupę w dziesięć sekund i ogłosił: „Elementarne! Sprawca ma cztery łapy, puszysty ogon i nieodparty urok.” Winowajca pozostał bezkarny.',
      hot: 'Zagadka rozwiązana!'
    },
    {
      id: 'gs40',
      tag: '🍕 SKANDAL NA BANKIECIE',
      headline: 'Tajemniczy gość w czerwonym płaszczu o imieniu Dante zamówił pięć gorących pizz wprost na środek balu królewskiego!',
      body: 'Kiedy orkiestra grała walca, białowłosy ekscentryk rozsiadł się na aksamitnej sofie z pudełkiem pepperoni i stwierdził, że pałacowe koreczki są za małe. Ochrona nie miała odwagi zabrać mu kawałka.',
      hot: 'Hit salonów!'
    },
    {
      id: 'gs41',
      tag: '❄️ ZAMROŻONY SZAMPAN',
      headline: 'Królowa Elsa z Arendelle przypadkiem zamroziła całą fontannę szampana, gdy ktoś nadepnął jej na tren!',
      body: 'Goście myśleli początkowo, że lodowa rzeźba to specjalna atrakcja wieczoru — dopiero gdy kieliszki przymarzły do stołu, wszyscy zorientowali się, że królowa Północy straciła cierpliwość.',
      hot: 'Mroźna sensacja!'
    },
    {
      id: 'gs42',
      tag: '🎰 TAJEMNICZY MILIARDER',
      headline: 'Hrabia Monte Christo wykupił wszystkie żetony przy stoliku ruletki i rozdał wygraną kelnerom!',
      body: 'Nikt nie wie, skąd wziął się ten magnetyczny dżentelmen z przeszłością owianą legendą, ale po jednej nocy w naszym kasynie cała obsługa pałacu mogła pojechać na luksusowe wakacje.',
      hot: 'Klasa sama w sobie!'
    },
    {
      id: 'gs43',
      tag: '🥂 GORĄCA NOWOŚĆ',
      headline: 'Królewskie Spa & Butik Prezentów otwarte! Cała śmietanka rezerwuje złote maseczki i sesje okładkowe!',
      body: 'Plotka głosi, że po jednym dniu w nowym pałacowym Spa można zabłysnąć na okładce „Royal Vogue”, wymienić góry złotych monet na diamenty, a nawet wyprawić bal charytatywny dla całego dworu!',
      hot: 'Nowy trend #1!'
    },
    {
      id: 'gs44',
      tag: '💔 SZTUKA PRZEPROSIN',
      headline: 'Serca z lodu topnieją! Eksperci dworscy zdradzają, jak wrócić do łask po wielkiej kłótni!',
      body: 'Nawet najbardziej urażona arystokratka czy chłodny agent nie oprą się szczerym listom, rozmowie na korytarzu i wielkiemu gestowi pojednania. Najważniejsze to nie poddawać się, gdy temperatura spada poniżej zera!',
      hot: 'Poradnik sercowy!'
    },
    {
      id: 'gs45',
      tag: '👑 TAJEMNICZY DZIENNIK',
      headline: 'Kto naprawdę jest numerem jeden w sercu naszej księżniczki? Bukmacherzy przyjmują zakłady!',
      body: 'Mamusia, komisarz Caitlyn czy tajemniczy agent Leon? Nawet personel kuchenny ma własną tablicę z typami! Jedno jest pewne: każda zmiana faworyta wywołuje w pałacu trzęsienie ziemi.',
      hot: '4.5 tys. głosów!'
    },
    {
      id: 'gs46',
      requiresViolet: true,
      tag: '🥊💙 RYWALIZACJA O SERCE',
      headline: 'Violet oficjalnie rzuca rękawicę księżniczce! „Nie oddam Caitlyn bez walki!”',
      body: 'Służba podsłuchała ognistą rozmowę na dziedzińcu: buntowniczka z Zaun nie kryje, że traktuje naszą księżniczkę jak swoją największą rywalkę o serce komisarz Caitlyn. Pałac szykuje się na emocjonujący pojedynek o uczucia!',
      hot: '🔥 5.4 tys. komentarzy!'
    },
    {
      id: 'gs47',
      requiresViolet: true,
      tag: '☕ SEKRETNE SPOTKANIE',
      headline: 'Violet i Caitlyn przyłapane o świcie w małej kawiarni na skraju Piltover!',
      body: 'Zanim jeszcze pałacowe dzwony wybiły ósmą, obie panie siedziały razem przy gorącej kawie i śmiały się jak za dawnych czasów. Czy Violet powoli odrabia straty w wyścigu o serce Caitlyn?',
      hot: '👀 Gorąca plotka!'
    },
    {
      id: 'gs48',
      requiresViolet: true,
      tag: '💙 RAMIĘ DO WYPŁAKANIA',
      headline: 'Kiedy Caitlyn ma gorszy dzień, Violet pojawia się w ciągu pięciu minut!',
      body: 'Dworskie kronikarki są zgodne: niezależnie od tego, jak bardzo księżniczka zawróciła w głowie komisarz Piltover, Violet zawsze czuwa tuż obok — gotowa pocieszyć Caitlyn przy pierwszym zawahaniu lub złamanym sercu.',
      hot: '💬 Wielka debata!'
    },
    {
      id: 'gs49',
      requiresViolet: true,
      tag: '🌹 BITWA NA GESTY',
      headline: 'Księżniczka daje diamenty i bale, a Violet — skórzaną kurtkę i nocne spacery! Co woli Caitlyn?',
      body: 'W pałacowej ankiecie głosy podzieliły się niemal po równo! Jedni kibicują królewskiemu blaskowi naszej księżniczki, inni twierdzą, że szczerość i ognisty charakter Violet mają w sercu Caitlyn specjalne miejsce.',
      hot: '📊 Głosowanie trwa!'
    }
  ];

  // -------------------- KRÓLEWSKIE SPA, BUTIK PREZENTÓW & KANTOR (WYDAWANIE MONET — v2.8.0!) --------------------
  const BOUTIQUE_ITEMS = [
    // 1. KRÓLEWSKIE SPA & WIZERUNEK (LEKKO PODNIESIONE CENY v2.11.0)
    {
      id: 'spa_rose_mask',
      group: 'spa',
      icon: '🧖‍♀️',
      name: 'Złota Maseczka & Masaż Różany',
      desc: 'Relaksujący rytuał piękności z 24-karatowym złotem i olejkami różanymi.',
      cost: 145,
      cooldownSec: 25,
      rewards: { exp: 65, igPop: 8, diamonds: 3 },
      rewardLabel: '+65 EXP • +8 Pop. IG • +3 💎'
    },
    {
      id: 'spa_vogue_shoot',
      group: 'spa',
      icon: '📸',
      name: 'Okładkowa Sesja „Royal Vogue”',
      desc: 'Profesjonalna sesja w pałacowym studiu z paryską fotografką Sofią Lumière!',
      cost: 290,
      cooldownSec: 40,
      rewards: { exp: 120, igPop: 18, igFollowers: 120, diamonds: 5 },
      rewardLabel: '+120 EXP • +18 Pop. IG • +120 obs. • +5 💎'
    },
    {
      id: 'spa_champagne_dinner',
      group: 'spa',
      icon: '🥂',
      name: 'Kolacja Degustacyjna z Szampanem Vintage',
      desc: 'Ekskluzywna uczta w kryształowej oranżerii z paczką wejściówek VIP do Kasyna.',
      cost: 380,
      cooldownSec: 45,
      rewards: { exp: 150, diamonds: 10, tickets: 3 },
      rewardLabel: '+150 EXP • +10 💎 • +3 bilety'
    },
    {
      id: 'spa_charity_ball',
      group: 'spa',
      icon: '👑',
      name: 'Wypraw Królewski Bal Charytatywny',
      desc: 'Wielka gala na Twoją cześć! Zyskujesz podziw WSZYSTKICH odblokowanych postaci i szał w mediach!',
      cost: 720,
      cooldownSec: 90,
      rewards: { exp: 250, allRep: 15, igPop: 25, diamonds: 8 },
      rewardLabel: '+250 EXP • +15 Rep u wszystkich • +25 Pop. IG • +8 💎'
    },
    // 2. BUTIK LUKSUSOWYCH PREZENTÓW (DLA WYBRANEJ POSTACI: MAMUSIA / CAITLYN / LEON — WSPÓLNY COOLDOWN 5 MIN!)
    {
      id: 'gift_100_roses',
      group: 'gifts',
      icon: '💐',
      name: 'Bukiet 100 Róż ze Złotą Wstążką',
      desc: 'Olśniewający, pachnący bukiet dostarczony prosto do rąk wybranej postaci.',
      cost: 180,
      cooldownSec: 300,
      rewards: { targetRep: 8, exp: 35 },
      rewardLabel: '+8 Reputacji u wybranej postaci • +35 EXP'
    },
    {
      id: 'gift_couture_perfume',
      group: 'gifts',
      icon: '🧴',
      name: 'Limitowane Perfumy Haute Couture',
      desc: 'Unikatowy kryształowy flakon stworzony specjalnie w paryskiej perfumerii.',
      cost: 330,
      cooldownSec: 300,
      rewards: { targetRep: 15, exp: 60 },
      rewardLabel: '+15 Reputacji u wybranej postaci • +60 EXP'
    },
    {
      id: 'gift_luxury_watch',
      group: 'gifts',
      icon: '⌚',
      name: 'Szwajcarski Zegarek / Diamentowa Broszka VIP',
      desc: 'Ekstrawagancki prezent z najwyższej półki, który robi piorunujące wrażenie!',
      cost: 540,
      cooldownSec: 300,
      rewards: { targetRep: 24, exp: 95, diamonds: 5 },
      rewardLabel: '+24 Reputacji u wybranej postaci • +95 EXP • +5 💎'
    },
    // 3. KANTOR PAŁACOWY (WYMIANA MONET BEZ COOLDOWNU!)
    {
      id: 'exch_tickets_5',
      group: 'exchange',
      icon: '🎟️',
      name: 'Pakiet 5 Biletów Kasyna',
      desc: 'Błyskawiczna wymiana monet na bilety do Koła Fortuny, Ruletki, Black Jacka i Wyścigów!',
      cost: 215,
      cooldownSec: 0,
      rewards: { tickets: 5 },
      rewardLabel: '+5 Biletów Kasyna'
    },
    {
      id: 'exch_diamonds_10',
      group: 'exchange',
      icon: '💎',
      name: 'Szkatułka 10 Diamentów',
      desc: 'Bezpieczna wymiana złotych monet na lśniące diamenty w królewskim skarbcu.',
      cost: 420,
      cooldownSec: 0,
      rewards: { diamonds: 10 },
      rewardLabel: '+10 Diamentów'
    },
    {
      id: 'exch_diamonds_30',
      group: 'exchange',
      icon: '💠',
      name: 'Królewski Skarbiec 30 Diamentów',
      desc: 'Hurtowa wymiana z rabatem — idealna na Garderobę Premium i luksusowe akcesoria!',
      cost: 1140,
      cooldownSec: 0,
      rewards: { diamonds: 30 },
      rewardLabel: '+30 Diamentów (oszczędzasz 120 monet!)'
    },
    // 4. DIAMENTOWY SALON VIP (NOWE SPOSOBY WYDAWANIA DIAMENTÓW — v2.11.0!)
    {
      id: 'dia_casino_vip_pass',
      group: 'diamonds',
      icon: '🎰',
      name: 'Złota Wejściówka VIP do Kasyna',
      desc: 'Wymień diamenty na paczkę 6 ekskluzywnych biletów do Koła Fortuny, Ruletki i Wyścigów!',
      cost: 0,
      diamondCost: 14,
      cooldownSec: 0,
      rewards: { tickets: 6, exp: 40 },
      rewardLabel: '+6 Biletów Kasyna • +40 EXP'
    },
    {
      id: 'dia_billboard_fame',
      group: 'diamonds',
      icon: '🌟',
      name: 'Kampania Billboard „Królowa Pałacu”',
      desc: 'Twoje zdjęcie zdobi główny bulwar! Ogromny skok popularności na Instagramie i deszcz monet.',
      cost: 0,
      diamondCost: 18,
      cooldownSec: 45,
      rewards: { igPop: 35, igFollowers: 260, coins: 180, exp: 140 },
      rewardLabel: '+35 Pop. IG • +260 obs. • +180 monet • +140 EXP'
    },
    {
      id: 'dia_time_elixir',
      group: 'diamonds',
      icon: '⏳',
      name: 'Diamentowy Eliksir Czasu',
      desc: 'Natychmiast zeruje cooldowny wszystkich rozmów, dawania róż, czułych gestów i Butiku Prezentów!',
      cost: 0,
      diamondCost: 16,
      cooldownSec: 60,
      rewards: { resetCooldowns: true, exp: 55 },
      rewardLabel: 'Natychmiastowy reset cooldownów rozmów, róż i prezentów • +55 EXP'
    },
    {
      id: 'dia_royal_brooch_gift',
      group: 'diamonds',
      icon: '💎',
      name: 'Królewska Diamentowa Broszka dla Postaci',
      desc: 'Ekskluzywny klejnot na zamówienie dla wybranej postaci powyżej (omija 5-minutowy limit zwykłych prezentów!).',
      cost: 0,
      diamondCost: 22,
      cooldownSec: 120,
      needsTarget: true,
      rewards: { targetRep: 20, exp: 110 },
      rewardLabel: '+20 Reputacji u wybranej postaci • +110 EXP'
    },
    {
      id: 'dia_pet_golden_spa',
      group: 'diamonds',
      icon: '🐾',
      name: 'Złote Spa dla Wszystkich Pupili',
      desc: 'Leczy wszystkie chore zwierzaki i natychmiast przywraca im 100% Najedzenia oraz 100% Zadowolenia!',
      cost: 0,
      diamondCost: 12,
      cooldownSec: 45,
      rewards: { healAllPets: true, exp: 60 },
      rewardLabel: '100% zdrowia, najedzenia i radości pupili • +60 EXP'
    }
  ];

  // -------------------- AKTYWNE ZACZEPIANIE POSTACI PRZY REPUTACJI PONIŻEJ -50 (ŁATWIEJSZY POWRÓT Z MINUSU — v2.8.0!) --------------------
  const COLD_REACHOUT_ACTIONS = [
    {
      id: 'apology_letter',
      icon: '💌',
      name: 'Wyślij szczery list z przeprosinami',
      desc: 'Napisz od serca, jak bardzo żałujesz chłodnej ściany między Wami.',
      cost: 0,
      cooldownSec: 25,
      rep: 12,
      replies: {
        mommy: 'Mamusia czyta Twój list przy oknie, wolno odkładając kieliszek. „Przynajmniej w końcu potrafisz przeprosić... Nie myśl, że już wszystko wybaczyłam, ale przeczytałam każde słowo.”',
        caitlyn: 'Caitlyn przez chwilę milczy nad otwartą kopertą, po czym lekko wzdycha. „Doceniam szczerość. Trudno mi zapomnieć, ale to pierwszy rozsądny krok z Twojej strony.”',
        leon: 'Leon składa kartkę równo na pół i chowa ją do kieszeni kurtki. „Słowa łatwo napisać... ale widzę, że naprawdę się starasz. Doceniam to.”'
      }
    },
    {
      id: 'hallway_chat',
      icon: '☕',
      name: 'Zaczep na korytarzu i poproś o krótką rozmowę',
      desc: 'Podejdź osobiście z filiżanką ulubionego napoju i spójrz prosto w oczy.',
      cost: 0,
      cooldownSec: 30,
      rep: 16,
      replies: {
        mommy: 'Mamusia unosi brew, ale bierze od Ciebie filiżankę. „Masz tupet, że tak po prostu do mnie podchodzisz... Dobrze. Daję Ci pięć minut. Przekonaj mnie.”',
        caitlyn: 'Caitlyn zatrzymuje się na korytarzu i bierze łyk herbaty. „Trafiłaś w mój ulubiony smak. Może rzeczywiście zasługujesz na krótką rozmowę bez gardy.”',
        leon: 'Leon patrzy na Ciebie uważnie, po czym opiera się o ścianę i bierze kubek czarnej kawy. „Odwagi Ci nie brakuje. No dobrze... słucham Cię.”'
      }
    },
    {
      id: 'peace_bouquet',
      icon: '💐',
      name: 'Przynieś osobiście bukiet na zgodę',
      desc: 'Piękny gest z bilecikiem, który potrafi roztopić nawet najgrubszy lód.',
      cost: 60,
      cooldownSec: 20,
      rep: 24,
      replies: {
        mommy: 'W oczach Mamusi na ułamek sekundy pojawia się dawny blask. „Piękne kwiaty... Umiesz trafić w czuły punkt, moja niegrzeczna księżniczko. Jesteśmy o krok bliżej zgody.”',
        caitlyn: 'Na twarzy Caitlyn pojawia się pierwszy od dawna cieplejszy uśmiech. „Nie musiałabyś kupować aż takiego bukietu... ale przyznaję, że zrobiło mi się naprawdę miło.”',
        leon: 'Leon przyjmuje bukiet lekko zaskoczony, a kącik jego ust drga w cichym uśmiechu. „Nikt jeszcze nie próbował mnie tak rozbroić. Działa lepiej, niż myślałem.”'
      }
    },
    {
      id: 'grand_gesture',
      icon: '🎶',
      name: 'Zrób Wielki Gest Pojednania w Pałacu',
      desc: 'Kwartet smyczkowy na tarasie, płatki róż i szczere wyznanie skruchy przed całym dworem!',
      cost: 120,
      cooldownSec: 45,
      rep: 34,
      replies: {
        mommy: 'Mamusia wychodzi na taras wyraźnie poruszona i delikatnie dotyka Twojego policzka. „Tylko Ty potrafisz urządzić coś tak spektakularnego... Lód właśnie pękł, kochanie.”',
        caitlyn: 'Caitlyn stoi w blasku tarasowych lamp, wyraźnie wzruszona. „Zamurowało mnie... Jeśli potrafisz zdobyć się na taki gest, to nie mogę już dłużej udawać obojętnej.”',
        leon: 'Leon kręci głową z niedowierzaniem i miękkim uśmiechem. „Cały pałac o tym huczy, a ja nawet nie potrafię być już na Ciebie zły. Wracamy na dobrą drogę.”'
      }
    }
  ];

  // -------------------- PETS & PET FOOD STORE (AI GENERATED PNG SPRITES + UNIKALNY EFEKT KAŻDEGO PUPILA!) --------------------
  const PETS = [
    {
      id: 'bird', name: 'Błękitny Ptaszek', species: 'Ptaszek', unlockLevel: 1, price: 75,
      img: 'assets/pet-bird.png',
      portraitBg: 'radial-gradient(circle at 45% 35%, #5fd3ff 0%, #1d579e 70%, #0f254f 100%)',
      effectType: 'coins', maxBonus: 8,
      effectShort: '+8% monet z zadań i nagród',
      effectDesc: 'Śpiew Ptaszka przynosi szczęście finansowe: zwiększa zdobywane monety z zadań modowych, wyzwań i Instagrama (do +8% przy pełnym najedzeniu; zaniedbany nakłada karę -6% monet!).',
      stagePos: { right: '10px', bottom: '14px', size: '104px', anim: 'pet-float' }
    },
    {
      id: 'chameleon', name: 'Kameleon Pascalito', species: 'Kameleon', unlockLevel: 3, price: 145,
      img: 'assets/pet-chameleon.png',
      portraitBg: 'radial-gradient(circle at 45% 35%, #84f59f 0%, #1d7548 70%, #0c3322 100%)',
      effectType: 'exp', maxBonus: 10,
      effectShort: '+10% EXP za wszystkie akcje',
      effectDesc: 'Sprytny Kameleon uczy się błyskawicznie: zwiększa zdobywane doświadczenie (EXP) ze wszystkich aktywności i przyspiesza wbijanie poziomów (do +10%; zaniedbany nakłada karę -8% EXP!).',
      stagePos: { right: '10px', bottom: '12px', size: '106px', anim: 'pet-bob' }
    },
    {
      id: 'puppy', name: 'Królewski Szczeniaczek', species: 'Szczeniaczek', unlockLevel: 5, price: 240,
      img: 'assets/pet-puppy.png',
      portraitBg: 'radial-gradient(circle at 45% 35%, #ffe6b3 0%, #9c5b34 70%, #3d1d14 100%)',
      effectType: 'rep', maxBonus: 10,
      effectShort: '+10% reputacji u postaci',
      effectDesc: 'Urok Szczeniaczka roztapia serca: zwiększa zdobywaną reputację u Mamusi, Caitlyn i Leona podczas rozmów, zadań i randek (do +10%; zaniedbany nakłada karę -8% reputacji!).',
      stagePos: { right: '8px', bottom: '10px', size: '112px', anim: 'pet-bob' }
    },
    {
      id: 'kitten', name: 'Biały Kotek Królewski', species: 'Kotek', unlockLevel: 7, price: 345,
      img: 'assets/pet-kitten.png',
      portraitBg: 'radial-gradient(circle at 45% 35%, #ffd6ec 0%, #8f4779 70%, #361333 100%)',
      effectType: 'ig', maxBonus: 18,
      effectShort: '+18% popularności i obserwujących IG',
      effectDesc: 'Fotogeniczny Kotek podbija algorytmy: każde zdjęcie na Instagramie zdobywa do +18% więcej popularności, serduszek i nowych obserwujących (zaniedbany daje -12% IG!).',
      stagePos: { right: '10px', bottom: '10px', size: '104px', anim: 'pet-bob' }
    },
    {
      id: 'fawn', name: 'Leśny Jelonek', species: 'Jelonek', unlockLevel: 9, price: 450,
      img: 'assets/pet-fawn.png',
      portraitBg: 'radial-gradient(circle at 45% 35%, #ffdfb3 0%, #637a3a 70%, #1f331c 100%)',
      effectType: 'casino', maxBonus: 12,
      effectShort: '+12% wygranych w Kasynie',
      effectDesc: 'Leśna aura szczęścia: zwiększa wygrane w Black Jacku i Wyścigach Konnych oraz daje szansę na bonusowy bilet przy kręceniu Kołem Fortuny (do +12%; zaniedbany daje -10% wygranych!).',
      stagePos: { right: '6px', bottom: '10px', size: '116px', anim: 'pet-bob' }
    },
    {
      id: 'tiger', name: 'Tygrysek Rajś', species: 'Tygrys', unlockLevel: 11, price: 620,
      img: 'assets/pet-tiger.png',
      portraitBg: 'radial-gradient(circle at 45% 35%, #ffd280 0%, #9e4314 70%, #3b130c 100%)',
      effectType: 'diamonds', maxBonus: 2,
      effectShort: '+2 💎 bonusu za każde zadanie',
      effectDesc: 'Królewski strażnik skarbca: każde ukończone zadanie modowe, fabularne lub VIP przynosi dodatkowe diamenty (do +2 💎 przy pełnym najedzeniu; zaniedbany odejmuje -1 💎 z nagród!).',
      stagePos: { right: '6px', bottom: '10px', size: '118px', anim: 'pet-bob' }
    }
  ];

  const PET_FOODS = [
    { id: 'crumbs', name: 'Lekki Przysmak', icon: '🍪', price: 6, hunger: 5, happiness: 2, desc: '+5 najedzenia, +2 zadowolenia' },
    { id: 'berries', name: 'Królewskie Owoce', icon: '🍓', price: 13, hunger: 25, happiness: 5, desc: '+25 najedzenia, +5 zadowolenia' },
    { id: 'gourmet', name: 'Karma Królewska Gourmet', icon: '🥩', price: 22, hunger: 45, happiness: 12, desc: '+45 najedzenia, +12 zadowolenia' }
  ];

  // PRESETY ZDJĘĆ PROFILOWYCH NA INSTAGRAMIE (+ możliwość wgrania własnego zdjęcia lub miniatury lalki!)
  const IG_AVATAR_PRESETS = [
    { id: 'crown', icon: '👑', label: 'Korona', bg: 'linear-gradient(135deg,#ffe294,#d44d8a)' },
    { id: 'doll', icon: '👗', label: 'Moja Lalka', bg: 'linear-gradient(135deg,#3d2458,#1a0e29)' },
    { id: 'heart', icon: '💖', label: 'Serce', bg: 'linear-gradient(135deg,#ff8fb8,#a82064)' },
    { id: 'star', icon: '✨', label: 'Gwiazda', bg: 'linear-gradient(135deg,#ffd97d,#7c35c9)' },
    { id: 'fairy', icon: '🦋', label: 'Wróżka', bg: 'linear-gradient(135deg,#78d4ff,#7c4dff)' },
    { id: 'diamond', icon: '💎', label: 'Diament', bg: 'linear-gradient(135deg,#99f0ff,#2b6cb0)' },
    { id: 'rose', icon: '🌹', label: 'Róża', bg: 'linear-gradient(135deg,#ff6e88,#7a1432)' }
  ];

  // -------------------- INSTAGRAM: KOMENTARZE NIEFLIRCIARSKIE (ETAP 1–2) & FLIRCIARSKIE (OD POZIOMU BLISKOŚCI >= 90 REP!) --------------------
  const IG_COMMENTS = [
    // SPOKOJNE, MODOWE KOMENTARZE MAMUSI (ETAP 1–2: przed Poziomem Bliskości — zero mocnego flirtu!)
    { id: 'ig_m_p1', author: 'mommy', minStage: 1, maxStage: 2, text: 'Bardzo udana stylizacja! Widać świetne wyczucie koloru i proporcji. 👑✨', replies: [{ text: 'Dziękuję, cieszę się że przypadła Ci do gustu! ✨', rep: 7 }, { text: 'Starałam się dobrać każdy detal!', rep: 5 }] },
    { id: 'ig_m_p2', author: 'mommy', minStage: 1, maxStage: 2, text: 'Elegancki wybór na dzisiaj — bardzo stylowe zestawienie w pałacowym klimacie. 👗', replies: [{ text: 'Dziękuję za miłą opinię, Mamusiu! 🌸', rep: 7 }, { text: 'Uwielbiam klasyczną elegancję!', rep: 5 }] },
    { id: 'ig_m_p3', author: 'mommy', minStage: 1, maxStage: 2, text: 'Pięknie dobrane dodatki i tło — zdjęcie prezentuje się jak z magazynu modowego! 📸', replies: [{ text: 'To ogromny komplement, dziękuję! ✨', rep: 7 }, { text: 'Dobrze się bawiłam przy tej sesji!', rep: 5 }] },
    { id: 'ig_m_p4', author: 'mommy', minStage: 1, maxStage: 2, text: 'Królewska Garderoba naprawdę służy Twojemu stylowi. Tak trzymaj! 💎', replies: [{ text: 'Z Twoimi radami coraz łatwiej komponować zestawy! 👑', rep: 7 }, { text: 'Dziękuję pięknie!', rep: 5 }] },
    { id: 'ig_m_p5', author: 'mommy', minStage: 1, maxStage: 2, text: 'Świetna harmonia kroju i fryzury. Bardzo dopracowany look! ✨', replies: [{ text: 'Dziękuję! Fryzura zajęła mi chwilę, ale było warto 😊', rep: 7 }, { text: 'Cieszę się, że wszystko współgra!', rep: 5 }] },
    { id: 'ig_m_p6', author: 'mommy', minStage: 1, maxStage: 2, text: 'Z przyjemnością oglądam Twój profil — każda kolejna stylizacja jest coraz ciekawsza. 🌟', replies: [{ text: 'Dziękuję za wsparcie, to bardzo motywuje! 💖', rep: 7 }, { text: 'Już planuję kolejne zdjęcia!', rep: 5 }] },

    // SPOKOJNE, UPRZEJME KOMENTARZE CAITLYN (ETAP 1–2: przed Poziomem Bliskości — zero flirtu i zero ryzyka!)
    { id: 'ig_c_p1', author: 'caitlyn', minStage: 1, maxStage: 2, text: 'Bardzo elegancka i dobrze przemyślana stylizacja. Świetny gust! 💙', replies: [{ text: 'Dziękuję za miłą opinię, Caitlyn!', rep: 6, risky: false, safe: true }, { text: 'Cieszę się, że Ci się podoba!', rep: 5, risky: false, safe: true }] },
    { id: 'ig_c_p2', author: 'caitlyn', minStage: 1, maxStage: 2, text: 'Klasa i umiar — w górnym mieście Piltover ten zestaw zebrałby mnóstwo pochwał. 🏛️', replies: [{ text: 'To wielki komplement, dziękuję pięknie!', rep: 6, risky: false, safe: true }, { text: 'Miło widzieć Cię na moim profilu!', rep: 5, risky: false, safe: true }] },
    { id: 'ig_c_p3', author: 'caitlyn', minStage: 1, maxStage: 2, text: 'Świetne światło na tym zdjęciu i nienagannie dobrane dodatki. ✨', replies: [{ text: 'Dziękuję, zależało mi na dopracowaniu szczegółów!', rep: 6, risky: false, safe: true }, { text: 'Bardzo mi miło, dziękuję!', rep: 5, risky: false, safe: true }] },
    { id: 'ig_c_p4', author: 'caitlyn', minStage: 1, maxStage: 2, text: 'Bardzo udany kadr — elegancki styl zawsze się obroni. 📸💙', replies: [{ text: 'Zgadzam się w stu procentach, dziękuję!', rep: 6, risky: false, safe: true }, { text: 'Dziękuję za komentarz i miłego dnia!', rep: 5, risky: false, safe: true }] },
    { id: 'ig_c_p5', author: 'caitlyn', minStage: 1, maxStage: 2, text: 'Imponujące wyczucie mody i świetnie dobrane kolory. Brawo! ✨', replies: [{ text: 'Dziękuję bardzo, Pani Komisarz!', rep: 6, risky: false, safe: true }, { text: 'Cieszę się, że kolory dobrze zagrały!', rep: 5, risky: false, safe: true }] },
    { id: 'ig_c_p6', author: 'caitlyn', minStage: 1, maxStage: 2, text: 'Przyjemnie zobaczyć coś tak stylowego w przerwie między obowiązkami. ☕', replies: [{ text: 'Spokojnego dyżuru i dziękuję za odwiedziny!', rep: 6, risky: false, safe: true }, { text: 'Cieszę się, że zdjęcie poprawiło Ci dzień!', rep: 5, risky: false, safe: true }] },

    // 22 FLIRCIARSKIE KOMENTARZE MAMUSI (OD POZIOMU BLISKOŚCI >= 90 REP!)
    { id: 'ig01', author: 'mommy', text: 'Mój Boże, ten look rozgrzewa lepiej niż szampan... Zostaw ten strój na wieczór tylko dla mnie 💋🔥', replies: [{ text: 'Wszystko dla Ciebie, Mamusiu... już się nie przebieram 😘', rep: 10 }, { text: 'Cieszę się, że Ci się podoba! ✨', rep: 5 }] },
    { id: 'ig02', author: 'mommy', text: 'Wszyscy mogą tylko patrzeć i zazdrościć — moja najpiękniejsza blond księżniczka 👑💖', replies: [{ text: 'Przy Tobie zawsze lśnię najmocniej 💕', rep: 9 }, { text: 'Dziękuję kochanie! 🥂', rep: 5 }] },
    { id: 'ig03', author: 'mommy', text: 'Ta figura i te detale... chyba zaraz przeleję Ci premię na kolejne zakupy 💎✨', replies: [{ text: 'Odwdzięczę Ci się po stokroć tej nocy 🔥', rep: 11 }, { text: 'Zawsze wiesz, jak poprawić mi humor 💖', rep: 6 }] },
    { id: 'ig04', author: 'mommy', text: 'Zatrzymałam całe spotkanie zarządu, żeby popatrzeć na to zdjęcie. Niesamowicie kusząca! 😍', replies: [{ text: 'Uwielbiam być Twoim ulubionym rozproszeniem 💋', rep: 10 }, { text: 'Mam nadzieję, że nikt nie zauważył 😉', rep: 5 }] },
    { id: 'ig05', author: 'mommy', text: 'Prawdziwy luksus ma Twoje imię, złotko. Każdy szczegół leży jak ulał! ✨🥂', replies: [{ text: 'Uczę się od najlepszej! 👑', rep: 9 }, { text: 'Dziękuję, Mamusiu 💖', rep: 5 }] },
    { id: 'ig06', author: 'mommy', text: 'Gdybyś weszła tak do mojego biura, nie wyszłabyś stamtąd do rana... 🔥💋', replies: [{ text: 'W takim razie już zamawiam szofera 😘', rep: 11 }, { text: 'Oho, brzmi niebezpiecznie! ✨', rep: 6 }] },
    { id: 'ig07', author: 'mommy', text: 'Twoje złote włosy i to światło w tle — czysta okładka Vogue’a, skarbie! 📸👑', replies: [{ text: 'Tylko dla Ciebie pozuję tak chętnie 💕', rep: 9 }, { text: 'Dziękuję za komplement! ✨', rep: 5 }] },
    { id: 'ig08', author: 'mommy', text: 'Nie wiem, co błyszczy mocniej — biżuteria czy ten zadziorny błysk w Twoich oczach ✨💖', replies: [{ text: 'To efekt myślenia o naszym wieczorze 😘', rep: 10 }, { text: 'Dobry makijaż i świetny nastrój! 💎', rep: 5 }] },
    { id: 'ig09', author: 'mommy', text: 'Zapisuję to zdjęcie w prywatnym folderze... i wcale się tego nie wstydzę 💋🔥', replies: [{ text: 'Mogę zrobić dla Ciebie jeszcze bardziej prywatną sesję 😉', rep: 11 }, { text: 'Haha, cieszę się że się podoba! 💖', rep: 5 }] },
    { id: 'ig10', author: 'mommy', text: 'Najdroższa kreacja w całym mieście, ale to Ty nadajesz jej prawdziwą wartość 👑💎', replies: [{ text: 'Rozpieszczasz mnie słowami tak samo jak prezentami 💕', rep: 10 }, { text: 'To naprawdę kochane, dziękuję! ✨', rep: 5 }] },
    { id: 'ig11', author: 'mommy', text: 'Szampan już się chłodzi, kochanie — w tym stroju wyglądasz jak milion dolarów 🥂💋', replies: [{ text: 'Już pędzę wznieść z Tobą toast! 🥂🔥', rep: 10 }, { text: 'Zawsze gotowa na lampkę szampana! ✨', rep: 5 }] },
    { id: 'ig12', author: 'mommy', text: 'Królowa mojego serca i najpiękniejsza gwiazda tego portalu! 💖👑', replies: [{ text: 'Twoja i tylko Twoja, Mamusiu 😘', rep: 10 }, { text: 'Aww, dziękuję! 🌸', rep: 5 }] },
    { id: 'ig13', author: 'mommy', text: 'Patrzę na tę stylizację już piąty raz i za każdym razem podoba mi się jeszcze bardziej 🔥✨', replies: [{ text: 'Na żywo robi jeszcze lepsze wrażenie... 💋', rep: 11 }, { text: 'To chyba najlepszy komplement! 💖', rep: 5 }] },
    { id: 'ig14', author: 'mommy', text: 'Paryż, Mediolan, Monako — w każdym z tych miast skradłabyś dzisiaj całe show! 🌍👑', replies: [{ text: 'Zabierzesz mnie tam w weekend? ✈️😘', rep: 10 }, { text: 'Czas podbić wybiegi! ✨', rep: 5 }] },
    { id: 'ig15', author: 'mommy', text: 'Te kolory do Twojej cery i blond loków to absolutny majstersztyk, złotko 🎨💖', replies: [{ text: 'Wiedziałam, że trafię w Twój gust! 💕', rep: 9 }, { text: 'Dziękuję kochanie! ✨', rep: 5 }] },
    { id: 'ig16', author: 'mommy', text: 'Przyznaj się — ile serc dziś złamałaś samym tym jednym ujęciem? 😉🔥', replies: [{ text: 'Interesuje mnie wyłącznie jedno serce — Twoje 💋', rep: 11 }, { text: 'Kto by to liczył! 💅✨', rep: 6 }] },
    { id: 'ig17', author: 'mommy', text: 'Klasa, gracja i ta nutka niegrzecznego blasku, za którą Cię uwielbiam 💋👑', replies: [{ text: 'Wiesz najlepiej, jak mnie rozgryźć 😘', rep: 10 }, { text: 'Taki już mój urok! ✨', rep: 5 }] },
    { id: 'ig18', author: 'mommy', text: 'Kupiłabym cały ten buduar razem z fotografem, byle tylko oglądać takie kadry codziennie 🪞💎', replies: [{ text: 'Dla Ciebie mogę pozować choćby codziennie rano 💕', rep: 10 }, { text: 'Haha, uwielbiam Twój rozmach! 🥂', rep: 5 }] },
    { id: 'ig19', author: 'mommy', text: 'Perfekcja w każdym calu — nawet gwiazdy na niebie mogą się dziś schować ⭐💖', replies: [{ text: 'Przy Tobie zawsze czuję się jak księżniczka 👑', rep: 9 }, { text: 'Dziękuję, Mamusiu! ✨', rep: 5 }] },
    { id: 'ig20', author: 'mommy', text: 'Moja słodka pokusa znowu podnosi temperaturę na całym feedzie 🔥💋', replies: [{ text: 'To dopiero rozgrzewka przed wieczorem 😘', rep: 11 }, { text: 'Staram się! 💖', rep: 5 }] },
    { id: 'ig21', author: 'mommy', text: 'Uwielbiam, kiedy błyszczysz tak pewnie siebie — zasługujesz na wszystkie diamenty świata 💎👑', replies: [{ text: 'Największym diamentem jesteś dla mnie Ty 💕', rep: 10 }, { text: 'Diamentów nigdy dość! ✨', rep: 6 }] },
    { id: 'ig22', author: 'mommy', text: 'Wyłączam powiadomienia od wszystkich innych — teraz oglądam tylko Twój profil 😍✨', replies: [{ text: 'Tak właśnie powinno być, Mamusiu! 💋', rep: 10 }, { text: 'Czuję się wyróżniona! 💖', rep: 5 }] },

    // 14 UNIKALNYCH KOMENTARZY CAITLYN (OD POZIOMU 3 — KAŻDY MA FLIRTY 50% RYZYKA + NIEOZNACZONĄ BEZPIECZNĄ ODPOWIEDŹ!)
    { id: 'ig23', author: 'caitlyn', text: 'Wyglądasz olśniewająco... Trudno oderwać wzrok od Twojego profilu 💙✨', replies: [
      { text: 'Na żywo wygląda jeszcze lepiej... napisz prywatnie 🤫💙', rep: 11, risky: true },
      { text: 'Przy Tobie zawsze chętnie pozuję bliżej... 😘', rep: 8, risky: true },
      { text: 'Dziękuję, miło widzieć Cię na moim profilu!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig24', author: 'caitlyn', text: 'Klasa, szyk i ten błysk w piwnych oczach. Zjawiskowa stylizacja 💙', replies: [
      { text: 'Specjalnie dla Ciebie dodałam ten detal... 🌙💙', rep: 11, risky: true },
      { text: 'Cieszę się, że wpadłam Ci w oko, Caitlyn 😉', rep: 8, risky: true },
      { text: 'Dziękuję za miłą opinię o tej stylizacji!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig25', author: 'caitlyn', text: 'Nawet w całym Piltover nie widziałam dziś równie eleganckiej kreacji 🏛️💙', replies: [
      { text: 'Kiedyś zaprezentuję ją w Twoim gabinecie... 🤫', rep: 11, risky: true },
      { text: 'Dla Pani Komisarz mogę zrobić prywatny pokaz 💙', rep: 8, risky: true },
      { text: 'Ogromny komplement, dziękuję pięknie!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig26', author: 'caitlyn', text: 'To zdjęcie powinno być objęte ochroną — stanowisz poważne zagrożenie dla mojego skupienia 💙', replies: [
      { text: 'W takim razie oddaję się w Twoje ręce 😘💙', rep: 11, risky: true },
      { text: 'Zawsze chętnie rozproszę Cię jeszcze bardziej 😉', rep: 8, risky: true },
      { text: 'Haha, dziękuję — powodzenia w dzisiejszej służbie!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig27', author: 'caitlyn', text: 'Niesamowite wyczucie proporcji i koloru. Zawsze imponujesz mi stylem 💙✨', replies: [
      { text: 'Z Tobą u boku wyglądałabym jeszcze lepiej 🌙', rep: 11, risky: true },
      { text: 'Następną stylizację wybierzemy razem po zmroku 💙', rep: 8, risky: true },
      { text: 'Bardzo dziękuję za ciepłe słowa!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig28', author: 'caitlyn', text: 'Taka gracja i spokój w kadrze — aż chciałoby się zaprosić Cię na wieczorną herbatę 🍵💙', replies: [
      { text: 'Tylko we dwie, przy zamkniętych drzwiach? 🤫💙', rep: 11, risky: true },
      { text: 'Na herbatę z Tobą wymknę się w każdej chwili 😘', rep: 8, risky: true },
      { text: 'Dziękuję, herbata w pałacowym salonie to zawsze miły pomysł!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig29', author: 'caitlyn', text: 'Złote włosy na tym tle wyglądają jak z królewskiego obrazu olejnego 🖼️💙', replies: [
      { text: 'Możesz powiesić moje zdjęcie nad łóżkiem 😉💙', rep: 11, risky: true },
      { text: 'Chętnie zapozuję dla Ciebie prywatnie 🌙', rep: 8, risky: true },
      { text: 'Dziękuję za tak poetycki komplement!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig30', author: 'caitlyn', text: 'Gdyby istniał ranking najbardziej stylowych dam w mieście, właśnie zajęłaś pierwsze miejsce 🏆💙', replies: [
      { text: 'A co jest nagrodą od Pani Komisarz? 💋💙', rep: 11, risky: true },
      { text: 'Odbiorę nagrodę osobiście dziś wieczorem 🤫', rep: 8, risky: true },
      { text: 'To wielki zaszczyt, bardzo dziękuję!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig31', author: 'caitlyn', text: 'Nie potrafię przejść obojętnie obok tego ujęcia — absolutnie urzekające 💙🌙', replies: [
      { text: 'To nie przechodź — spotkajmy się po zmroku 🤫', rep: 11, risky: true },
      { text: 'Wiedziałam, że to zdjęcie przyciągnie Twój wzrok 😘', rep: 8, risky: true },
      { text: 'Bardzo mi miło, dziękuję za komentarz!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig32', author: 'caitlyn', text: 'Ten uśmiech i idealnie dobrane dodatki... masz w sobie prawdziwą magię ✨💙', replies: [
      { text: 'Magię zachowuję na nasze sekretne wieczory 💙', rep: 11, risky: true },
      { text: 'Przy Tobie ta magia działa jeszcze mocniej 😘', rep: 8, risky: true },
      { text: 'Dziękuję pięknie, cieszę się że dodatki pasują!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig33', author: 'caitlyn', text: 'Przerwa w pracy od razu stała się przyjemniejsza, kiedy zobaczyłam ten post ☕💙', replies: [
      { text: 'Mogę wpadać na Twoje przerwy częściej... 😘', rep: 11, risky: true },
      { text: 'Chętnie umilę Ci też czas po pracy 🤫💙', rep: 8, risky: true },
      { text: 'Cieszę się, że zdjęcie poprawiło Ci dzień!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig34', author: 'caitlyn', text: 'Subtelny szyk i niezwykła pewność siebie — właśnie to w Tobie podziwiam 💙', replies: [
      { text: 'Ciekawe, co jeszcze we mnie podziwiasz... 🤫💙', rep: 11, risky: true },
      { text: 'Opowiesz mi o tym przy następnym spotkaniu? 😘', rep: 8, risky: true },
      { text: 'Bardzo to doceniam, miłego dnia!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig35', author: 'caitlyn', text: 'Każdy Twój kolejny post podnosi poprzeczkę jeszcze wyżej — zachwycająca! 💫💙', replies: [
      { text: 'Staram się szczególnie wtedy, gdy wiem, że patrzysz 💙', rep: 11, risky: true },
      { text: 'Zawsze lubię robić na Tobie wrażenie 😘', rep: 8, risky: true },
      { text: 'Dziękuję za miłe wsparcie!', rep: 4, risky: false, safe: true }
    ] },
    { id: 'ig36', author: 'caitlyn', text: 'Prawdziwy klejnot pałacu... aż szkoda, że mogę tylko zostawić komentarz 💙✨', replies: [
      { text: 'Nie musisz poprzestawać na komentarzu... 🌙💙', rep: 11, risky: true },
      { text: 'Napisz do mnie prywatnie, Pani Komisarz 🤫', rep: 8, risky: true },
      { text: 'Każde dobre słowo tutaj bardzo mnie cieszy!', rep: 4, risky: false, safe: true }
    ] },

    // 14 UNIKALNYCH KOMENTARZY GERTRUDY
    { id: 'ig37', author: 'gertruda', text: 'Pff, znowu te same złote włoski i pozowanie? Zobaczymy, czy w pojedynku będziesz równie pewna siebie 🖤', replies: [{ text: 'Zazdrość źle wpływa na cerę, Gertrudo 💅✨', exp: 5 }, { text: 'Zawsze jestem gotowa się obronić 🛡️', exp: 5 }] },
    { id: 'ig38', author: 'gertruda', text: 'Ładna sukienka, szkoda tylko, że i tak nigdy nie dorównasz prawdziwej klasie 🙄', replies: [{ text: 'Liczba serduszek mówi co innego, kochanie 😘', exp: 5 }, { text: 'Dzięki za podbicie zasięgów! 📸', exp: 5 }] },
    { id: 'ig39', author: 'gertruda', text: 'Serio? Tyle filtrów i nadal zero charakteru... ale czego się spodziewać po blond laleczce 🖤', replies: [{ text: 'Zero filtrów — czysta uroda, wiem że to boli 👑', exp: 5 }, { text: 'Mimo to oglądasz mój profil codziennie 😉', exp: 5 }] },
    { id: 'ig40', author: 'gertruda', text: 'Tyle zachodu z garderobą, a ja i tak wyglądam groźniej w jednej czarnej pelerynie 🙄🖤', replies: [{ text: 'Groźniej na pewno, stylowiej — dyskusyjne 💅', exp: 5 }, { text: 'Każda z nas ma swój klimat! ✨', exp: 5 }] },
    { id: 'ig41', author: 'gertruda', text: 'Ktoś tu chyba za bardzo lubi stać przed lustrem. Nie znudziło Ci się jeszcze to pozowanie? 😏', replies: [{ text: 'Przy takim wyglądzie lustro samo prosi o zdjęcie 📸', exp: 5 }, { text: 'Jak widać po lajkach — nikomu się nie nudzi! 💖', exp: 5 }] },
    { id: 'ig42', author: 'gertruda', text: 'Całkiem nieźle, ale widziałam lepsze stylizacje w zeszłym stuleciu... 🖤🙄', replies: [{ text: 'Nic dziwnego, że pamiętasz zeszłe stulecie 😘', exp: 5 }, { text: 'Klasyka zawsze się broni! ✨', exp: 5 }] },
    { id: 'ig43', author: 'gertruda', text: 'Mam nadzieję, że w Kółku i Krzyżyku myślisz szybciej niż przy wybieraniu tych dodatków ⚔️', replies: [{ text: 'Przekonamy się, jak w końcu się odważysz zaatakować 🛡️', exp: 5 }, { text: 'Moje dodatki są bezbłędne — tak jak moja strategia! 👑', exp: 5 }] },
    { id: 'ig44', author: 'gertruda', text: 'Oho, znowu cała sala bije brawo, bo założyłaś coś błyszczącego... strasznie przewidywalne 🙄', replies: [{ text: 'Przewidywalnie olśniewające — dziękuję! ✨', exp: 5 }, { text: 'Błysk zawsze przyciąga spojrzenia 💎', exp: 5 }] },
    { id: 'ig45', author: 'gertruda', text: 'Gdybym miała tyle wolnego czasu co Ty, też bym wrzucała zdjęcia co pięć minut 🖤', replies: [{ text: 'A jednak znalazłaś czas, żeby skomentować jako pierwsza 😉', exp: 5 }, { text: 'Dobra organizacja to podstawa! 💅', exp: 5 }] },
    { id: 'ig46', author: 'gertruda', text: 'Słodko, aż za słodko... brakuje tu odrobiny prawdziwego dramatyzmu 🖤✨', replies: [{ text: 'Dramatyzm zostawiam Tobie, ja wolę luksus 👑', exp: 5 }, { text: 'Czasem słodycz wygrywa z mrokiem! 🌸', exp: 5 }] },
    { id: 'ig47', author: 'gertruda', text: 'Ciekawe, ile monet wydałaś na ten strój — za chwilę i tak przegrasz je ze mną w pojedynku 😏', replies: [{ text: 'Nie licz na łatwe monety, Gertrudo 🛡️', exp: 5 }, { text: 'Stać mnie na jeszcze piękniejsze kreacje! 💎', exp: 5 }] },
    { id: 'ig48', author: 'gertruda', text: 'To tło jest ładniejsze niż sama stylizacja — taka mała szczera opinia 🙄🖤', replies: [{ text: 'Dobrze dobrane tło to sztuka, polecam spróbować 📸', exp: 5 }, { text: 'Dzięki za komentarz, algorytm Cię kocha! 💖', exp: 5 }] },
    { id: 'ig49', author: 'gertruda', text: 'Złote loki, brokat i uśmiech księżniczki... naprawdę myślisz, że to na mnie działa? 🖤', replies: [{ text: 'Skoro tu piszesz, to ewidentnie działa 😘', exp: 5 }, { text: 'Nie musi działać na Ciebie, wystarczy cały pałac! 👑', exp: 5 }] },
    { id: 'ig50', author: 'gertruda', text: 'Naciesz się tymi serduszkami, póki możesz — niedługo znowu sprawdzę Twoją formę! ⚔️🖤', replies: [{ text: 'Czekam spokojnie, moja korona ani drgnie 👑', exp: 5 }, { text: 'Dzięki za zapowiedź, będę gotowa! 🛡️', exp: 5 }] },

    // 14 UNIKALNYCH KOMENTARZY JOE (STALKER „YOU”)
    { id: 'ig51', author: 'joe', text: 'Cześć, Ty... Zauważyłem to zdjęcie sekundę po publikacji. Światło w tym pokoju idealnie wydobywa Twój uśmiech. 🧢', replies: [{ text: 'Zawsze jesteś taki szybki, Joe? 😉', obs: 6, exp: 5 }, { text: 'Trochę przerażające, że obserwujesz każdą sekundę...', obs: -6, exp: 6 }] },
    { id: 'ig52', author: 'joe', text: 'Wszyscy widzą tylko ładny strój... ale ja widzę znacznie więcej. Masz dziś ten wyjątkowy błysk w oczach. 📖', replies: [{ text: 'Ciekawe, co jeszcze widzisz między wierszami... 🖤', obs: 6, exp: 5 }, { text: 'To tylko zdjęcie stylizacji, Joe.', obs: -5, exp: 6 }] },
    { id: 'ig53', author: 'joe', text: 'Zrobiłaś to zdjęcie tuż przy oknie, prawda? Znam dokładnie to światło o tej porze dnia. 🧢✨', replies: [{ text: 'Masz niesamowite oko do detali, Joe...', obs: 7, exp: 5 }, { text: 'Skąd niby wiesz, które okno jest moje?!', obs: -7, exp: 6 }] },
    { id: 'ig54', author: 'joe', text: 'Gdybyś była bohaterką powieści, właśnie dla tego rozdziału czytałbym do rana. 🕯️📖', replies: [{ text: 'To bardzo poetycki komentarz, dziękuję! ✨', obs: 5, exp: 5 }, { text: 'Nie jestem postacią z Twojej książki, Joe.', obs: -6, exp: 6 }] },
    { id: 'ig55', author: 'joe', text: 'Ten krój podkreśla każdą linię — nikt z komentujących nie docenia Cię tak, jak na to zasługujesz. 🧢', replies: [{ text: 'Dobrze wiedzieć, że ktoś docenia każdy detal 😉', obs: 6, exp: 5 }, { text: 'Dzięki, ale mam tu mnóstwo życzliwych osób.', obs: -5, exp: 6 }] },
    { id: 'ig56', author: 'joe', text: 'Cześć, Ty. Włączyłem powiadomienia tylko dla Twojego profilu. Nie mogłem przegapić tej kreacji. 🖤', replies: [{ text: 'Mój najwierniejszy obserwator? 🧢✨', obs: 7, exp: 5 }, { text: 'Może lepiej wyłącz te powiadomienia...', obs: -6, exp: 6 }] },
    { id: 'ig57', author: 'joe', text: 'Przechodziłem przed chwilą obok Twojej kawiarni i myślałem o Tobie — a tu nagle taki post. Przypadek? Nie wierzę w przypadki. ☕', replies: [{ text: 'Przeznaczenie działa w tajemniczy sposób... 😉', obs: 6, exp: 5 }, { text: 'To brzmi jak zwykły stalking, Joe!', obs: -7, exp: 6 }] },
    { id: 'ig58', author: 'joe', text: 'Piękna jak zawsze... choć zastanawiam się, dla kogo właściwie wrzuciłaś to ujęcie dzisiaj. 🧢', replies: [{ text: 'Zgadnij — może dla kogoś w ciemnej czapce? 🤫', obs: 7, exp: 5 }, { text: 'Dla siebie — nie muszę się tłumaczyć.', obs: -6, exp: 6 }] },
    { id: 'ig59', author: 'joe', text: 'Zapisałem tę fotografię w pamięci. Żadne muzeum nie ma takiego portretu. 🖼️', replies: [{ text: 'Komplement godny starego antykwariusza ✨', obs: 5, exp: 5 }, { text: 'Wystarczy polubienie, nie zapisuj moich zdjęć!', obs: -6, exp: 6 }] },
    { id: 'ig60', author: 'joe', text: 'Cześć, Ty... Ta stylizacja ma w sobie coś tajemniczego. Dokładnie jak Ty, gdy myślisz, że nikt nie patrzy. 🌙', replies: [{ text: 'A Ty oczywiście zawsze patrzysz, prawda? 😉', obs: 6, exp: 5 }, { text: 'Przestań pisać takie dziwne komentarze.', obs: -7, exp: 6 }] },
    { id: 'ig61', author: 'joe', text: 'W mojej księgarni jest cisza, deszcz stuka w szybę, a na ekranie pojawia się to zdjęcie... idealny wieczór. 🌧️📖', replies: [{ text: 'Cieszę się, że rozjaśniłam Ci wieczór 🕯️', obs: 6, exp: 5 }, { text: 'Wróć lepiej do układania książek, Joe.', obs: -5, exp: 6 }] },
    { id: 'ig62', author: 'joe', text: 'Ktoś w komentarzach znów próbuje się do Ciebie zbliżyć... ale spokojnie, mam oko na wszystko. 🧢🖤', replies: [{ text: 'Mój tajemniczy obrońca... intrygujące 🤫', obs: 7, exp: 5 }, { text: 'Nie potrzebuję ochrony w komentarzach!', obs: -7, exp: 6 }] },
    { id: 'ig63', author: 'joe', text: 'Te kolory do Twoich blond włosów... zapiera dech. Wiedziałem, że dziś wybierzesz właśnie ten odcień. ✨', replies: [{ text: 'Czytasz mi w myślach, Joe? 😏', obs: 6, exp: 5 }, { text: 'Skąd mogłeś wiedzieć, co wybiorę?!', obs: -6, exp: 6 }] },
    { id: 'ig64', author: 'joe', text: 'Cześć, Ty. Zostawię tu tylko skromny ślad — resztę powiem Ci, gdy znów spotkamy się „przypadkiem”. 🧢', replies: [{ text: 'W takim razie do kolejnego „przypadku” 😉', obs: 7, exp: 5 }, { text: 'Mam nadzieję, że nie będzie żadnych przypadków!', obs: -7, exp: 6 }] },
    // 10 NOWYCH MROCZNYCH / CREEPY KOMENTARZY JOE (v2.16.0!)
    {
      id: 'ig_jcr1', author: 'joe', creepy: true,
      text: 'Cześć, Ty... W lustrze za Twoimi plecami widać otwarty notes na biurku. Nie martw się — przeczytałem go już wczoraj, kiedy wyszłaś po kawę. 📖👁️',
      replies: [
        { text: 'BYŁEŚ W MOIM POKOJU?! Natychmiast wzywam ochronę! 🚨😱', obs: -8, exp: 7 },
        { text: 'Przestań kłamać i znikaj z mojego profilu, psychopato! 🚫', obs: -6, exp: 6 },
        { text: 'Joe... to jest naprawdę przerażające, przestań... 😰', obs: 4, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr2', author: 'joe', creepy: true,
      text: 'Twoje włosy pachniały dziś jaśminem, kiedy mijałem Cię w alejce. Stałem za Tobą tak blisko, że czułem ciepło Twojego płaszcza... i nawet się nie obejrzałaś. 🕯️',
      replies: [
        { text: 'Chodziłeś za mną krok w krok?! Obrzydliwe! Zgłaszam Cię! 🚨', obs: -8, exp: 7 },
        { text: 'Jeśli jeszcze raz podejdziesz tak blisko, zawołam straż! 😠', obs: -6, exp: 6 },
        { text: 'Dlaczego nie powiedziałeś ani słowa, tylko się skradałeś?! 😰', obs: 4, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr3', author: 'joe', creepy: true,
      text: 'Znalazłem urwany guzik z Twojej starej sukienki przed wejściem. Trzymam go w małym pudełeczku razem z Twoim biletem z kina. 🖤',
      replies: [
        { text: 'Zbierasz moje rzeczy jak maniak?! Wyrzuć to natychmiast! 🤢', obs: -7, exp: 7 },
        { text: 'To nie jest urocze, Joe — to jest chore! Blokuję Cię! 🚫', obs: -6, exp: 6 },
        { text: 'Skąd masz w ogóle mój bilet z kina?! 😱', obs: 4, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr4', author: 'joe', creepy: true,
      text: 'Uśmiechasz się na tym zdjęciu do kogoś z pałacu... Szkoda, że nie wiesz, jak bardzo Cię ograniczają. Ja bym Cię przed nimi wszystkimi uchronił. Na zawsze. 🗝️',
      replies: [
        { text: 'Zostaw moich bliskich w spokoju! Ostrzegam ochronę! 🚨😠', obs: -8, exp: 7 },
        { text: 'Nie potrzebuję Twojej „ochrony”, Joe! Odejdź ode mnie! 🚫', obs: -6, exp: 6 },
        { text: 'Brzmisz tak, jakbyś chciał mnie gdzieś zamknąć... 😰', obs: 5, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr5', author: 'joe', creepy: true,
      text: 'Zrobiłaś to zdjęcie o 21:43. Wiem, bo dokładnie o 21:42 zgasła lampa w sąsiednim skrzydle i zobaczyłem błysk Twojego flesza zza drzew. 📸👁️',
      replies: [
        { text: 'PODGLĄDASZ MOJE OKNA ZZA DRZEW?! Wzywam straż! 🚨😱', obs: -8, exp: 7 },
        { text: 'Od dziś zasłaniam wszystkie okna. Jesteś chory! 😠', obs: -6, exp: 6 },
        { text: 'Ile godzin tam stałeś w ciemności, Joe?! 😰', obs: 4, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr6', author: 'joe', creepy: true,
      text: 'Kupiłem tę samą herbatę, którą pijesz wieczorami. Zostawiłaś puste opakowanie przy stoliku... Dobrze wiedzieć, że w tym samym momencie czujemy ten sam smak. 🍵🖤',
      replies: [
        { text: 'Grzebiesz w moich rzeczach po kawiarniach?! Fuj!! 🤢🚫', obs: -7, exp: 6 },
        { text: 'Przestań za mną chodzić, to już przekracza wszelkie granice! 😠', obs: -6, exp: 6 },
        { text: 'To jest naprawdę niepokojące, Joe... proszę, przestań. 😰', obs: -3, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr7', author: 'joe', creepy: true,
      text: 'Kiedy patrzę na to zdjęcie, mam wrażenie, że nikt na tym portalu nie zasługuje, żeby Cię oglądać. Gdybym mógł, zasłoniłbym im wszystkim oczy... 🧢🕯️',
      replies: [
        { text: 'To brzmi jak groźba! Zgłaszam ten komentarz straży! 🚨', obs: -8, exp: 7 },
        { text: 'Nie masz prawa decydować, kto na mnie patrzy! 😠🚫', obs: -6, exp: 6 },
        { text: 'Joe, uspokój się — przerażasz mnie takimi słowami! 😰', obs: 3, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr8', author: 'joe', creepy: true,
      text: 'Nie musisz zakładać żadnych zamków w drzwiach, Ty. Prawdziwe przeznaczenie zawsze znajdzie zapasowy klucz. Piękna sukienka na dziś. 🗝️✨',
      replies: [
        { text: 'Natychmiast wymieniam zamki i stawiam ochronę pod drzwiami! 🚨🔒', obs: -8, exp: 7 },
        { text: 'Zapasowy klucz?! Jeśli przekroczysz próg, pożałujesz! 😠', obs: -6, exp: 6 },
        { text: 'Nie mów tak... teraz będę się bała zasnąć! 😱', obs: 5, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr9', author: 'joe', creepy: true,
      text: 'Śledzę ten profil sekundę po sekundzie. Zauważyłem, że zawsze lekko przekrzywiasz głowę, kiedy jesteś zmęczona... Powinnaś już iść spać. Będę czuwał pod oknem. 🌙',
      replies: [
        { text: 'NIE CZUWAJ POD MOIM OKNEM! Zaraz wyjdzie do Ciebie straż! 🚨', obs: -8, exp: 7 },
        { text: 'Wynoś się spod pałacu, wariacie! 🚫😠', obs: -6, exp: 6 },
        { text: 'Proszę, idź po prostu do domu, Joe... 😰', obs: -3, exp: 5 }
      ]
    },
    {
      id: 'ig_jcr10', author: 'joe', creepy: true,
      text: 'W mojej piwnicy na półce stoi już książka, którą dla Ciebie wybrałem. Wyobrażam sobie, jak czytasz ją w ciszy — tylko Ty, ja i żadnego hałasu świata. 📖🔒',
      replies: [
        { text: 'NIGDY nie zejdę do żadnej piwnicy! Zgłaszam Cię na policję! 🚨😱', obs: -8, exp: 7 },
        { text: 'To brzmi jak porwanie! Zostaw mnie raz na zawsze! 🚫', obs: -7, exp: 6 },
        { text: 'Dlaczego książka stoi w piwnicy, Joe...? Ciarki mnie przeszły... 😰', obs: 5, exp: 5 }
      ]
    },

    // 10 UNIKALNYCH ZAZDROSNYCH KOMENTARZY VIOLET (POJAWIAJĄ SIĘ TYLKO PO ODBLOKOWANIU VIOLET PRZY 100 REP U CAITLYN!)
    { id: 'ig65', author: 'violet', text: 'Serio? I to niby ma robić wrażenie na Caitlyn? Zwykła pałacowa lalka z górnego miasta 🥊🙄', replies: [{ text: 'Caitlyn jakoś nie narzeka, Violet 😘💙', exp: 6 }, { text: 'Zazdrość aż bije z ekranu 💅', exp: 6 }] },
    { id: 'ig66', author: 'violet', text: 'Kolejna sukienka za cenę połowy Zaun... Ciekawe, czy potrafisz cokolwiek poza staniem przed lustrem 🥊', replies: [{ text: 'Przekonasz się w naszym kolejnym pojedynku! ⚔️', exp: 6 }, { text: 'Dzięki za odwiedziny na moim profilu ✨', exp: 6 }] },
    { id: 'ig67', author: 'violet', text: 'Caitlyn chyba miała słabszy dzień, skoro spodobały jej się te słodkie loki i tiule 🙄🥊', replies: [{ text: 'A jednak to ze mną spędza wieczory 💙', exp: 6 }, { text: 'Nie każdy rozumie się na modzie haute couture 👑', exp: 6 }] },
    { id: 'ig68', author: 'violet', text: 'Nie przyzwyczajaj się za bardzo do tych serduszek, księżniczko. Piltover szybko zapomina o takich gwiazdkach 🥊', replies: [{ text: 'Ty za to wyraźnie nie możesz o mnie zapomnieć 😉', exp: 6 }, { text: 'Moja korona trzyma się bardzo mocno! 👑', exp: 6 }] },
    { id: 'ig69', author: 'violet', text: 'Ładne błyskotki, ale zero pazura. W Zaun nie przetrwałabyś w tych szpilkach nawet pięciu minut 🥊🔥', replies: [{ text: 'W tych szpilkach pokonuję Cię w pojedynkach 👠', exp: 6 }, { text: 'Każda z nas ma swoje królestwo ✨', exp: 6 }] },
    { id: 'ig70', author: 'violet', text: 'Znowu oznaczasz klimaty Piltover? Odpuść sobie, Caitlyn zna takich pozerów na wylot 🙄🥊', replies: [{ text: 'Zna mnie aż za dobrze, uwierz mi 🤫💙', exp: 6 }, { text: 'Spokojnie, nie musisz komentować każdego zdjęcia!', exp: 6 }] },
    { id: 'ig71', author: 'violet', text: 'Pff, cukierkowy filtr i uśmieszek aniołka... Nie nabiorę się na to ani przez sekundę 🥊', replies: [{ text: 'Nikogo nie proszę, żebyś się nabierała 💅', exp: 6 }, { text: 'Aniołek, który zgarnia Twoje diamenty 💎', exp: 6 }] },
    { id: 'ig72', author: 'violet', text: 'Jeśli myślisz, że tym zdjęciem zrobisz na mnie wrażenie, to pomyliłaś adresy, złotko 🥊', replies: [{ text: 'To zdjęcie jest dla Caitlyn, nie dla Ciebie 😉', exp: 6 }, { text: 'A jednak zostawiłaś komentarz! 📸', exp: 6 }] },
    { id: 'ig73', author: 'violet', text: 'Za dużo brokatu, za mało charakteru. Za godzinę znowu sprawdzę, jak szybko się poddajesz 🥊⚔️', replies: [{ text: 'Czekam na pojedynek — przygotuj diamenty! 💎', exp: 6 }, { text: 'Zawsze jestem gotowa! 🛡️', exp: 6 }] },
    { id: 'ig74', author: 'violet', text: 'Wypielęgnowane rączki i zero zadrapań... No tak, przecież Ty tylko przebierasz się na baliki 🙄🥊', replies: [{ text: 'I świetnie na tym zarabiam 👑✨', exp: 6 }, { text: 'Przynajmniej mam nienaganny styl! 💅', exp: 6 }] },

    // KOMENTARZE LEONA (od Poziomu 5 — uprzejme na Etapie 1–2, ciepło-romantyczne od Etapu 3 / 150+ rep!)
    { id: 'ig_l_p1', author: 'leon', minStage: 1, maxStage: 2, text: 'Bardzo elegancka stylizacja i świetne wyczucie klasy. Pozdrawiam serdecznie! 🕶️✨', replies: [{ text: 'Dziękuję, Leon — bardzo mi miło! ✨', rep: 7 }, { text: 'Cieszę się, że wpadłeś na mój profil! 😊', rep: 5 }] },
    { id: 'ig_l_p2', author: 'leon', minStage: 1, maxStage: 2, text: 'Świetny kadr i spokojna, ponadczasowa elegancja. Tak trzymaj! ☕', replies: [{ text: 'Dziękuję pięknie, dżentelmenie! 🌸', rep: 7 }, { text: 'Spokojnego wieczoru, Leon!', rep: 5 }] },
    { id: 'ig_l_p3', author: 'leon', minStage: 1, maxStage: 2, text: 'Miło zobaczyć tak stylowe zdjęcie po długim deszczowym dniu na mieście. 🌧️✨', replies: [{ text: 'Cieszę się, że poprawiłam Ci humor! ✨', rep: 7 }, { text: 'Dziękuję i uważaj na siebie na deszczu!', rep: 5 }] },
    { id: 'ig_l_c1', author: 'leon', minStage: 3, text: 'Trudno oderwać wzrok od tego ujęcia... Nawet po najcięższej misji jedno Twoje zdjęcie poprawia mi humor 🖤✨', replies: [{ text: 'Przy Tobie zawsze chętnie błyszczę, Leon 🖤', rep: 10 }, { text: 'Dziękuję, cieszę się że Ci się podoba! ✨', rep: 6 }] },
    { id: 'ig_l_c2', author: 'leon', minStage: 3, text: 'Królewska klasa w każdym calu — czekam, aż zobaczę tę stylizację na żywo dziś wieczorem 🌙🕶️', replies: [{ text: 'Zarezerwowałam ten wieczór wyłącznie dla Ciebie 🖤', rep: 10 }, { text: 'Do zobaczenia wieczorem! ✨', rep: 6 }] },
    { id: 'ig_l_c3', author: 'leon', minStage: 3, text: 'Widzę, że znowu przyciągasz spojrzenia całego pałacu... Dobrze, że stoję tuż obok 🕶️✨', replies: [{ text: 'Możesz być spokojny, patrzę tylko na Ciebie 🖤', rep: 10 }, { text: 'Haha, dziękuję za komentarz, Leon! 😊', rep: 6 }] }
  ];
  // Oznacz klasyczne flirciarskie komentarze Mamusi, Caitlyn i Leona jako odblokowywane od Etapu 3 (Poziom Bliskości >= 150 rep!)
  IG_COMMENTS.forEach((c) => {
    if ((c.author === 'mommy' || c.author === 'caitlyn' || c.author === 'leon') && !c.minStage) {
      c.minStage = 3;
    }
  });

  // KOMENTARZE OBSERWUJĄCYCH NPC NA INSTAGRAMIE (podnoszą zasięgi i ożywiają profil!)
  const IG_NPC_COMMENTS = [
    { handle: '@paris_atelier_fan', icon: '🥐', text: 'OMG ta stylizacja to czyste haute couture!! Skąd ten krój?! 😍✨' },
    { handle: '@royal_vogue_daily', icon: '📸', text: 'Okładkowy look! Redakcja daje zasłużone 10/10! 👑💎' },
    { handle: '@milan_runway_pl', icon: '👠', text: 'Idealnie dobrane dodatki i proporcje — inspiracja tygodnia! 🔥' },
    { handle: '@luna_beauty_diary', icon: '🌙', text: 'Twoje włosy i makijaż zawsze wyglądają obłędnie, daję serduszko! 💖' },
    { handle: '@zloty_deptak_style', icon: '✨', text: 'Najbardziej stylowa księżniczka na całym portalu, obserwuję od dziś! 🙌' },
    { handle: '@velvet_couture_club', icon: '🎀', text: 'Każde kolejne zdjęcie przebija poprzednie! Zostawiam follow! 💕' },
    { handle: '@palace_fashion_watch', icon: '👑', text: 'Cała stolica mówi dziś o tym zdjęciu — klasa sama w sobie! 🥂' },
    { handle: '@glamour_sparkle_99', icon: '💎', text: 'Wyglądasz jak z bajki, absolutny sztos!! ✨😍' }
  ];

  // CREEPY / NIEPOKOJĄCE KOMENTARZE ANONIMOWYCH KONT NA INSTAGRAMIE (v2.16.0 — z adekwatnymi odpowiedziami!)
  const IG_CREEPY_NPC_COMMENTS = [
    {
      id: 'ig_cnpc_01', handle: '@okno_naprzeciwko', icon: '👁️',
      text: 'Na żywo wyglądasz jeszcze lepiej niż na tym zdjęciu. Tylko zgaś lampkę na stoliku, bo odbija się w szybie...',
      replies: [
        { text: 'CO?! Zgłaszam to konto i zasłaniam wszystkie okna! 🚨', exp: 7, toast: 'Konto zostało zgłoszone i zablokowane! 👁️🛡️' },
        { text: 'Kim Ty w ogóle jesteś?! To jest obrzydliwy stalking! 😠', exp: 6, toast: 'Komentarz usunięty, konto zablokowane! 🚫' },
        { text: 'Ochrona pałacu właśnie dostała Twój nick. Koniec żartów! 🛡️', exp: 7, toast: 'Strażnicy sprawdzili okna naprzeciwko — na razie czysto! 🔒' }
      ]
    },
    {
      id: 'ig_cnpc_02', handle: '@cien_z_korytarza', icon: '🕯️',
      text: 'Przybliż lewy górny róg zdjęcia... Na pewno byłaś sama w tym pokoju, kiedy robiłaś to ujęcie? 🪞',
      replies: [
        { text: 'Przestań straszyć ludzi w komentarzach, wariacie! 🚫', exp: 6, toast: 'Zablokowano podejrzane konto, ale i tak obejrzałaś się za siebie... 🪞' },
        { text: 'Sprawdziłam pokój — nikogo tu nie ma. Blokuję Cię! 😠', exp: 6, toast: 'Konto @cien_z_korytarza zostało zablokowane! 🛡️' },
        { text: 'Ciarki mnie przeszły... Zgłaszam ten profil administracji! 😰', exp: 6, toast: 'Zgłoszono konto za nękanie — zniknęło po minucie! 🚨' }
      ]
    },
    {
      id: 'ig_cnpc_03', handle: '@klucz_pod_wycieraczka', icon: '🗝️',
      text: 'Ładna sukienka. Zamek w Twoich drzwiach skrzypi dokładnie tak samo, jak w zeszły wtorek w nocy...',
      replies: [
        { text: 'NATYCHMIAST zmieniam zamki i wzywam straż pałacową! 🚨😱', exp: 7, toast: 'Ślusarz i straż już wezwani! Konto zablokowane! 🔒' },
        { text: 'Skąd wiesz, jak brzmi mój zamek?! Jesteś chory! 😠', exp: 6, toast: 'Konto zniknęło z sieci sekundę po Twojej odpowiedzi... 👁️' },
        { text: 'Zgłoszone jako groźba! Nie podchodź pod mój apartament! 🛡️', exp: 7, toast: 'Ochrona zwiększyła patrole na Twoim piętrze! 🛡️' }
      ]
    },
    {
      id: 'ig_cnpc_04', handle: '@zawsze_trzy_kroki_za', icon: '👣',
      text: 'Świetny styl! Dzisiaj w parku szłaś wyjątkowo szybko — ledwo nadążałem między drzewami 🌲👁️',
      replies: [
        { text: 'CHODZIŁEŚ ZA MNĄ W PARKU?! Wzywam ochronę! 🚨', exp: 7, toast: 'Zgłoszono stalkera — od dziś nie chodzisz sama po zmroku! 🛡️' },
        { text: 'Obrzydliwy psychopata! Blokuję i zgłaszam straży! 🚫', exp: 6, toast: 'Profil zgłoszony i zablokowany na stałe! 🔒' },
        { text: 'Jeśli jeszcze raz zobaczę Cię za sobą, pożałujesz! 😠', exp: 6, toast: 'Twoja stanowcza riposta — fani w komentarzach stanęli po Twojej stronie! 💪' }
      ]
    },
    {
      id: 'ig_cnpc_05', handle: '@kolekcjoner_lalek_00', icon: '🪆',
      text: 'Wydrukowałem już 47 Twoich zdjęć. To powieszę na samym środku ściany — dokładnie naprzeciwko mojego łóżka.',
      replies: [
        { text: 'TO JEST OBŁĄKANE! Blokuję i zgłaszam na policję! 😱🚫', exp: 7, toast: 'Zablokowano profil @kolekcjoner_lalek_00! Ciarki nie mijają... 👁️' },
        { text: 'Usuń natychmiast moje zdjęcia, chory człowieku! 😠', exp: 6, toast: 'Konto zostało zbanowane, ale niesmak pozostał... 🛡️' },
        { text: 'Ochrona już sprawdza to konto. Trzymaj się z daleka! 🚨', exp: 7, toast: 'Wsparcie ochrony uspokoiło sytuację! 🔒' }
      ]
    },
    {
      id: 'ig_cnpc_06', handle: '@oddech_na_szybie', icon: '🌫️',
      text: 'Wczoraj o północy pisałaś na telefonie przy oknie. Twój ekran świecił na niebiesko. Nie martw się — pilnowałem Cię do rana.',
      replies: [
        { text: 'Nikt Cię o to nie prosił! Zostaw mnie w spokoju! 😰🚫', exp: 6, toast: 'Zablokowano konto i zasłonięto wszystkie okna! 🔒' },
        { text: 'To jest czysty horror... Zgłaszam ten profil straży! 🚨', exp: 7, toast: 'Straż pałacowa przejęła sprawę! 🛡️' },
        { text: 'Jesteś żałosnym stalkerem — znikaj z mojego profilu! 😠', exp: 6, toast: 'Konto usunięte z listy obserwujących! 🚫' }
      ]
    },
    {
      id: 'ig_cnpc_07', handle: '@twoje_perfumy_w_windzie', icon: '🥀',
      text: 'Jechałem tą samą windą dwie minuty po Tobie. W powietrzu wciąż unosił się Twój zapach... Stałem tam pięć pięter tylko dla niego.',
      replies: [
        { text: 'FUJ! Przestań za mną chodzić, obrzydliwcu! 🤢🚫', exp: 6, toast: 'Zablokowałaś profil z niesmakiem! 🛡️' },
        { text: 'Od dziś jeżdżę tylko z ochroną! Zgłaszam Cię! 🚨', exp: 7, toast: 'Monitoring windy został zabezpieczony przez ochronę! 🎥' },
        { text: 'To nie jest romantyczne, to jest przerażające! 😰', exp: 6, toast: 'Konto zablokowane — teraz zawsze sprawdzasz windę przed wejściem... 👁️' }
      ]
    },
    {
      id: 'ig_cnpc_08', handle: '@nie_patrz_pod_lozko', icon: '🖤',
      text: 'Piękna kreacja na dzisiaj. Ciekawe, czy jutro też zaśniesz z uchylonymi drzwiami do garderoby... 👁️',
      replies: [
        { text: 'Sprawdzam CAŁĄ garderobę i wołam ochronę! 😱🚨', exp: 7, toast: 'Garderoba pusta, zamek zamknięty, konto zablokowane! 🔒' },
        { text: 'Chore groźby! Zgłaszam to konto natychmiast! 😠', exp: 6, toast: 'Profil zbanowany w ciągu kilku sekund! 🛡️' },
        { text: 'Nie dasz rady mnie zastraszyć, anonimowy tchórzu! 🚫', exp: 6, toast: 'Zablokowano konto — Twoja odwaga zrobiła wrażenie! 💪' }
      ]
    },
    {
      id: 'ig_cnpc_09', handle: '@bez_imienia_999', icon: '📵',
      text: 'Znam kod do głównej bramy i wiem, o której wychodzisz na poranną kawę. Do zobaczenia jutro o 9:15. ☕👁️',
      replies: [
        { text: 'Zmieniamy wszystkie kody bramy! Wzywam straż! 🚨🛡️', exp: 7, toast: 'Ochrona natychmiast zmieniła kody dostępu w pałacu! 🔒' },
        { text: 'Nigdzie nie wyjdę sama — jesteś zgłoszony na policję! 😠', exp: 6, toast: 'Konto zostało zablokowane i przekazane straży! 🚨' },
        { text: 'Przerażasz mnie... zostaw mnie w spokoju! 😰', exp: 6, toast: 'Zablokowałaś nadawcę i poprosiłaś o eskortę na jutro. 🛡️' }
      ]
    },
    {
      id: 'ig_cnpc_10', handle: '@szept_z_balkonu', icon: '🌙',
      text: 'Kiedy dziś śmiałaś się przez telefon, słychać było aż pod żywopłotem. Masz taki delikatny głos w nocy...',
      replies: [
        { text: 'KTO SIEDZIAŁ POD ŻYWOPŁOTEM?! Alarmuję ochronę! 🚨', exp: 7, toast: 'Ochrona przeszukała ogród — znaleziono tylko ślady butów w ziemi... 👣' },
        { text: 'Obrzydliwy podglądacz! Znikaj z mojego profilu! 🚫', exp: 6, toast: 'Konto zablokowane na dobre! 🛡️' },
        { text: 'To już przesada — zgłaszam nękanie! 😠', exp: 6, toast: 'Zgłoszenie przyjęte, komentarz usunięty! 🔒' }
      ]
    },
    {
      id: 'ig_cnpc_11', handle: '@archiwum_ciebie', icon: '📁',
      text: 'Zapisuję każdy Twój post od pierwszego dnia — nawet te, które myślałaś, że usunęłaś. Nic przede mną nie zniknie.',
      replies: [
        { text: 'To jest obsesyjne i chore! Zgłaszam Cię administracji! 🚫', exp: 6, toast: 'Konto @archiwum_ciebie zostało zablokowane! 🛡️' },
        { text: 'Zostaw mnie w spokoju, psychopato! 😠', exp: 6, toast: 'Wyczyściłaś listę podejrzanych obserwujących! 🔒' },
        { text: 'Przekazuję Twój profil straży — szybko Cię namierzą! 🚨', exp: 7, toast: 'Konto momentalnie zniknęło z sieci! 🛡️' }
      ]
    },
    {
      id: 'ig_cnpc_12', handle: '@lalka_w_szkle', icon: '🪞',
      text: 'Taka idealna... szkoda, żeby ktokolwiek inny mógł na Ciebie patrzeć. Najbezpieczniej byłoby zamknąć Cię w cichym miejscu tylko dla siebie.',
      replies: [
        { text: 'CO ZA CHORY TEKST?! Natychmiast zgłaszam na policję! 😱🚨', exp: 7, toast: 'Profil zgłoszony i zablokowany! Ochrona postawiona w stan gotowości! 🛡️' },
        { text: 'Nigdy nie będę niczyją własnością! Blokuję Cię! 😠🚫', exp: 6, toast: 'Mocna odpowiedź — konto zablokowane na zawsze! 💪' },
        { text: 'Czy to kolejne fałszywe konto Joe?! Zostaw mnie! 😰', exp: 7, obs: -4, toast: 'Jeśli to był Joe, wyraźnie dałaś mu do zrozumienia, że się nie dasz! 🛡️' }
      ]
    }
  ];

  // -------------------- INTELIGENTNE ODPOWIEDZI POSTACI NA OPIS POSTA NA INSTAGRAMIE! --------------------
  function buildCaptionAwareComment(author, rawCaption, stage = 1) {
    const clean = String(rawCaption || '').trim().replace(/\s+/g, ' ');
    if (!clean) return null;
    const low = clean.toLowerCase();
    const snippet = clean.length > 52 ? clean.slice(0, 49).trim() + '...' : clean;
    const isClose = stage >= 3;

    // Przed Poziomem Bliskości (< 150 rep): Mamusia, Caitlyn i Leon reagują elegancko — ale wciąż reagują zazdrośnie na wzmiankę o rywalach!
    const mentionsMommy = /mamu|mamusi/.test(low);
    const mentionsCait = /caitlyn|piltover|komisarz/.test(low);
    const mentionsLeon = /leon|kennedy|agent/.test(low);
    const mentionsJoe = /\bjoe\b|księgar|ksiegar|stalk/.test(low);
    const mentionsViolet = /violet|\bvi\b|zaun/.test(low);

    if (author === 'mommy' && (mentionsCait || mentionsLeon || mentionsJoe)) {
      const targetWho = mentionsCait ? 'Caitlyn' : (mentionsLeon ? 'Leonie' : 'tym księgarzu');
      return {
        id: 'cap_jeal_m_' + Date.now(),
        author: 'mommy',
        text: `„${snippet}”... Wspominasz publicznie o ${targetWho}, kotku? Pamiętaj, kto w tym pałacu rozpieszcza Cię najbardziej — nie lubię konkurencji. 👀💋`,
        replies: [
          { text: 'To nic nie znaczy, Mamusiu — Ty zawsze jesteś na pierwszym miejscu! 👑💋', rep: 10 },
          { text: 'Spokojnie, to tylko zwykła znajomość z pałacu!', rep: 4 }
        ]
      };
    }
    if (author === 'caitlyn' && (mentionsMommy || mentionsLeon || mentionsJoe)) {
      const targetWho = mentionsMommy ? 'Mamusi' : (mentionsLeon ? 'Leonie' : 'Joe');
      return {
        id: 'cap_jeal_c_' + Date.now(),
        author: 'caitlyn',
        text: `„${snippet}”... Widzę, że w Twoich opisach pojawia się temat ${targetWho}. Cóż — mam nadzieję, że nie zapominasz, kto naprawdę dba o Twoje bezpieczeństwo... 💙`,
        replies: [
          { text: 'O Tobie nigdy nie zapominam, Caitlyn — jesteś dla mnie wyjątkowa 💙', rep: 10, risky: isClose },
          { text: 'To tylko wzmianka o życiu w pałacu — cenię naszą znajomość!', rep: 5, risky: false, safe: true }
        ]
      };
    }
    if (author === 'leon' && (mentionsMommy || mentionsCait || mentionsJoe)) {
      const targetWho = mentionsMommy ? 'Mamusi' : (mentionsCait ? 'Caitlyn' : 'tym księgarzu');
      return {
        id: 'cap_jeal_l_' + Date.now(),
        author: 'leon',
        text: `„${snippet}”... Wspominasz o ${targetWho}? Szanuję Twoje wybory, ale przyznam szczerze — trochę zazdroszczę im Twojej uwagi. 🕶️`,
        replies: [
          { text: 'Nie musisz być zazdrosny, Leon — przy Tobie zawsze czuję się najlepiej 🖤', rep: 10 },
          { text: 'Bardzo doceniam Twoją szczerość i takt, Leon!', rep: 6 }
        ]
      };
    }
    if (author === 'violet' && (mentionsCait || mentionsLeon || mentionsMommy)) {
      return {
        id: 'cap_jeal_v_' + Date.now(),
        author: 'violet',
        text: `„${snippet}” — jeszcze się tym chwalisz publicznie?! Trzymaj się z daleka od Caitlyn, pałacowa gwiazdko! 🥊🔥`,
        replies: [
          { text: 'Nie będziesz mi dyktować, co mam pisać na własnym profilu 💅', exp: 7 },
          { text: 'Widzę, że zazdrość znów wzięła górę, Violet 😉', exp: 6 }
        ]
      };
    }

    if (!isClose && (author === 'mommy' || author === 'caitlyn' || author === 'leon')) {
      const politeMommy = [
        `„${snippet}” — bardzo stylowy opis i dopracowana kreacja! Świetnie sobie radzisz w pałacu. ✨👑`,
        `Przeczytałam „${snippet}” — pięknie dobrane detale i świetny nastrój zdjęcia! 🌸`,
        `„${snippet}” — bardzo elegancko! Z każdym kolejnym zdjęciem Twój gust zachwyca coraz bardziej. 💎`
      ];
      const politeCaitlyn = [
        `„${snippet}” — świetny opis i bardzo elegancka stylizacja. Klasa sama w sobie! 💙`,
        `Zatrzymałam się przy „${snippet}” — bardzo przemyślany zestaw, gratuluję świetnego oka do mody! ✨`,
        `„${snippet}” — uroczy kadr i bardzo udane połączenie kolorów. Pozdrawiam z Piltover! 🏛️`
      ];
      const politeLeon = [
        `„${snippet}” — bardzo stylowy wpis i świetna prezencja. Miłego wieczoru! 🕶️`,
        `Przeczytałem „${snippet}” — prawdziwa klasa i spokój w każdym detalu. ☕✨`,
        `„${snippet}” — świetnie dobrany strój, jak zawsze z dużym wyczuciem. Pozdrawiam! 🌧️`
      ];
      const arr = author === 'mommy' ? politeMommy : (author === 'leon' ? politeLeon : politeCaitlyn);
      const reps = author === 'mommy'
        ? [{ text: 'Dziękuję bardzo, cieszę się że się podoba! ✨', rep: 7 }, { text: 'Uwielbiam dzielić się swoimi stylizacjami! 🌸', rep: 5 }]
        : (author === 'leon'
          ? [{ text: 'Dziękuję za miłe słowo, Leon! 🕶️', rep: 7 }, { text: 'Miło Cię widzieć w komentarzach! ✨', rep: 5 }]
          : [{ text: 'Dziękuję za miłe słowo, Caitlyn!', rep: 6, risky: false, safe: true }, { text: 'Bardzo mi miło, pozdrawiam!', rep: 5, risky: false, safe: true }]);
      return {
        id: 'cap_p_' + author + '_' + Date.now(),
        author,
        text: arr[Math.floor(Math.random() * arr.length)],
        replies: reps
      };
    }

    const mommyReplies = [
      { text: 'Tylko przy Tobie tak się czuję, Mamusiu... 😘💋', rep: 11 },
      { text: 'Cieszę się, że przeczytałaś mój opis! 💖✨', rep: 6 }
    ];
    const caitlynReplies = [
      { text: 'Ten opis był sekretną wiadomością właśnie dla Ciebie... 🤫💙', rep: 11, risky: true },
      { text: 'Chętnie dopowiem Ci ciąg dalszy dziś po zmroku 😘💙', rep: 8, risky: true },
      { text: 'Dziękuję za miły komentarz, cieszę się że wpadłaś!', rep: 4, risky: false, safe: true }
    ];
    const leonReplies = [
      { text: 'Zawsze wiesz, jak powiedzieć coś dokładnie w punkt, Leon 🖤✨', rep: 10 },
      { text: 'Dziękuję za tak ciepły komentarz! 🕶️', rep: 6 }
    ];
    const gertrudaReplies = [
      { text: 'Mój opis i tak zebrał więcej serduszek niż cały Twój profil 💅👑', exp: 6 },
      { text: 'Dzięki za uważną lekturę, fanko numer jeden! 😘', exp: 5 }
    ];
    const joeReplies = [
      { text: 'Zawsze wyłapujesz każde moje słowo, Joe... 🧢✨', obs: 7, exp: 5 },
      { text: 'Nie analizuj tak każdego mojego opisu, proszę.', obs: -6, exp: 6 }
    ];
    const violetReplies = [
      { text: 'Zazdrość o Caitlyn aż od Ciebie kipi, Violet 💅💙', exp: 6 },
      { text: 'Dzięki za podbicie zasięgów — do zobaczenia w pojedynku! 🥊', exp: 6 }
    ];

    const topics = [
      {
        re: /książ|ksiaz|czyta|księgar|ksiegar|poezj|bibliot|joe|stalk|you\b/,
        mommy: `„${snippet}”... Czytanie jest urocze, skarbie, ale uważaj na podejrzanych typów z księgarni — masz mnie! 💋👑`,
        caitlyn: `„${snippet}”... Uwielbiam, gdy sięgasz po dobrą lekturę — może polecisz mi coś przy herbacie w Piltover? 📖💙`,
        gertruda: `„${snippet}” — oho, nagle udajemy wielką intelektualistkę w sukience? Dramat 🙄🖤`,
        joe: `„${snippet}”... Cześć, Ty. Wspomniałaś o książkach — to nie może być przypadek. Wiedziałem, że myślisz o mojej księgarni. 📖🧢`
      },
      {
        re: /kaw|herbat|kawiarn|latte|match|poran|rano|śniad|sniad/,
        mommy: `„${snippet}”... Następnym razem pijemy poranną kawę i szampana wyłącznie w moim łóżku, złotko ☕💋`,
        caitlyn: `„${snippet}”... Filiżanka dobrej herbaty z Tobą o tej porze byłaby najlepszą częścią mojego dnia 🍵💙`,
        gertruda: `„${snippet}” — wielkie rzeczy, kawa i fotka. Zobaczymy, czy będziesz taka rześka w pojedynku! ☕🙄`,
        joe: `„${snippet}”... Wiem dokładnie, jaką kawę pijesz i w której kawiarni siadasz przy oknie. Piękny poranek. ☕🧢`
      },
      {
        re: /randk|wieczór|wieczor|noc|kolacj|wino|szampan|spacer|kino|teatr/,
        mommy: `„${snippet}”... Ten wieczór zapowiada się gorąco — już chłodzę szampana i czekam na Ciebie w buduarze! 🥂🔥`,
        caitlyn: `„${snippet}”... Gdybym tylko mogła porwać Cię z tego wieczoru na nasz sekretny balkon... 🌙💙`,
        gertruda: `„${snippet}” — romantyczne wieczorki, podczas gdy ja ostrzę taktykę? Słodka naiwność 🖤😏`,
        joe: `„${snippet}”... Wieczorne wyjście w takim stroju? Zadbam z daleka, żeby nikt nie popsuł Ci tej nocy. 🌙🧢`
      },
      {
        re: /mamu|kocha|miłoś|milos|serce|tęskn|teskn|cału|calu|skarb|buzi|seksi|gorąc|gorac/,
        mommy: `„${snippet}”... Mój Boże, kochanie, stopiłaś mnie tym opisem! Już biegnę Cię wycałować 💋🔥👑`,
        caitlyn: `„${snippet}”... Czytając takie słowa aż żałuję, że nie mogę głośno powiedzieć, co sama czuję 💙✨`,
        gertruda: `„${snippet}” — fuj, od tego cukru zaraz dostanę alergii! Trochę umiaru 🙄🖤`,
        joe: `„${snippet}”... Miłość to poważne słowo, Ty. Tylko ja potrafię kochać Cię naprawdę bezgranicznie. 🖤🧢`
      },
      {
        re: /caitlyn|piltover|komisarz|tajem|sekret|niebiesk|szafir/,
        mommy: `„${snippet}”... Hmm, tajemnice i szafiry? Mam nadzieję, że wszystkie Twoje sekrety dotyczą wyłącznie mnie, kotku 👀💋`,
        caitlyn: `„${snippet}”... Uśmiechnęłam się od ucha do ucha, czytając ten opis — dyskrecja przede wszystkim 💙🤫`,
        gertruda: `„${snippet}” — jakieś sekreciki? Ciekawe, co na to powie Twoja ukochana Mamusia... 😏🖤`,
        joe: `„${snippet}”... Zauważyłem, że ostatnio często wspominasz o tajemnicach. Nie martw się — rozgryzę każdą z nich. 🧢`
      },
      {
        re: /kasyn|kart|wyścig|wyscig|koń|koni|pieniądz|pieniadz|monet|diament|bogat|luksus|zakup|vip/,
        mommy: `„${snippet}”... Uwielbiam Twój apetyt na luksus! Czarna karta VIP i żetony już czekają, skarbie 💎🥂`,
        caitlyn: `„${snippet}”... Klasa i rozmach! Trzymam kciuki za Twoje szczęście przy stoliku w kasynie 🃏💙`,
        gertruda: `„${snippet}” — chwalisz się monetami? Zobaczymy, ile z nich zostanie Ci po naszym kolejnym starciu! ⚔️🖤`,
        joe: `„${snippet}”... Pieniądze i błyskotki ich zaślepiają, ale ja wiem, że pod tym luksusem kryje się wrażliwa dusza. 🧢`
      },
      {
        re: /imprez|bal|taniec|tańcz|tancz|muzyk|klub|zabaw|opera/,
        mommy: `„${snippet}”... Królowa parkietu i całej sali balowej! Pierwszy i ostatni taniec należy tylko do mnie 💃💋`,
        caitlyn: `„${snippet}”... Wyglądasz jak zjawisko stworzone na wielki bal — zarezerwujesz dla mnie choć jeden walc? ✨💙`,
        gertruda: `„${snippet}” — znowu balujesz zamiast trenować? Łatwiejsza wygrana dla mnie! 🙄🖤`,
        joe: `„${snippet}”... Tłumy na balu bywają męczące. Jeśli zechcesz na chwilę zniknąć — będę przy wyjściu bocznym. 🧢`
      },
      {
        re: /księżnicz|ksieznicz|królow|krolow|wróżk|wrozk|skrzyd|magi|bajk|pałac|palac|koron/,
        mommy: `„${snippet}”... Najprawdziwsza księżniczka mojego serca — korona leży na Tobie idealnie, skarbie! 👑💖`,
        caitlyn: `„${snippet}”... Czysta magia w każdym detalu — przy Tobie cały pałac nabiera blasku ✨💙`,
        gertruda: `„${snippet}” — „księżniczka”... Serio? Zobaczymy, jak długo ta bajka potrwa! 🖤🙄`,
        joe: `„${snippet}”... Księżniczka w złotej klatce... czasem trzeba kogoś, kto otworzy drzwi i pokaże Ci prawdziwy świat. 👑🧢`
      },
      {
        re: /kot|pies|zwierz|pupil|ptasz|kameleon|jelon|tygry/,
        mommy: `„${snippet}”... Nawet Twój pupil wie, że ma najpiękniejszą i najbardziej stylową właścicielkę! 🐾💖`,
        caitlyn: `„${snippet}”... Urocze! Twoja troska o zwierzaki pokazuje, jak wielkie masz serce 🐾💙`,
        gertruda: `„${snippet}” — słodkie zwierzątka, żeby nabić polubienia? Bardzo sprytne 🙄🖤`,
        joe: `„${snippet}”... Zawsze podziwiałem, jak czule zajmujesz się pupilami. To mówi o Tobie wszystko. 🐾🧢`
      },
      {
        re: /zmęczon|zmeczon|smutn|deszcz|zimn|chłod|chlod|spać|spac|sen|łóżk|lozk/,
        mommy: `„${snippet}”... Chodź szybko do mnie, skarbie — ciepły buduar, masaż i od razu poprawię Ci nastrój 💕🔥`,
        caitlyn: `„${snippet}”... Mam nadzieję, że wieczór przyniesie Ci chwilę ukojenia — gdybyś chciała porozmawiać, jestem tu 💙🌙`,
        gertruda: `„${snippet}” — zmęczona pozowaniem? Ojej, jakie ciężkie życie celebrytki 🙄🖤`,
        joe: `„${snippet}”... Cześć, Ty. Gdy świat Cię męczy, pamiętaj, że jest ktoś, kto zawsze cicho nad Tobą czuwa. 🌧️🧢`
      },
      {
        re: /gertrud|rywal|pojedynek|wygra|walk/,
        mommy: `„${snippet}”... Roznieś ją w pył, kochanie — a potem świętujemy Twoje zwycięstwo szampanem! 👑🥂`,
        caitlyn: `„${snippet}”... Z Twoją inteligencją i stylem żadna rywalka nie ma najmniejszych szans 💙✨`,
        gertruda: `„${snippet}” — mówisz o mnie?! Odważnie! Zaraz sprawdzimy, czy jesteś taka mocna na żywo! ⚔️🖤`,
        joe: `„${snippet}”... Jeśli Gertruda znów wchodzi Ci w drogę, powiedz tylko jedno słowo. Zniknie z Twojego horyzontu. 🧢🖤`
      },
      {
        re: /sukni|sukienk|strój|stroj|outfit|moda|styl|buty|szpilk|torebk|włos|wlos|lok|warkocz|fryzur|blond|bielizn|gorset/,
        mommy: `„${snippet}”... Ten strój to absolutny obłęd! Wyglądasz tak seksownie, że ledwo się powstrzymuję 🔥💋`,
        caitlyn: `„${snippet}”... Masz fenomenalne wyczucie mody — każdy element tej stylizacji współgra idealnie 💙✨`,
        gertruda: `„${snippet}” — znowu zachwycasz się własną szafą? Trochę skromności by nie zaszkodziło 🙄🖤`,
        joe: `„${snippet}”... Ta kreacja i ten kolor — dokładnie zapamiętam ten wygląd. Nikt inny nie nosi tego tak jak Ty. 🧢`
      }
    ];

    const matched = topics.find(t => t.re.test(low));
    let text = '';
    if (matched) {
      text = matched[author] || '';
    } else {
      // Dynamiczna odpowiedź cytująca dowolny własny opis gracza!
      const generic = {
        mommy: [
          `„${snippet}” — uwielbiam, kiedy tak piszesz, skarbie! A w tej stylizacji wyglądasz jeszcze bardziej kusząco 💋🔥`,
          `Przeczytałam „${snippet}” i od razu się uśmiechnęłam! Moja najpiękniejsza gwiazdka 👑💖`,
          `„${snippet}”... Dokładnie tak! Przy takim wyglądzie cały świat leży u Twoich stóp, kochanie ✨🥂`
        ],
        caitlyn: [
          `„${snippet}” — świetny opis i jeszcze piękniejsza stylizacja! Zawsze potrafisz mnie zaintrygować 💙✨`,
          `Zatrzymałam się na chwilę przy słowach „${snippet}”... Masz w sobie niesamowity urok i klasę 💙`,
          `„${snippet}” — brzmi wspaniale! Szkoda, że nie mogę Ci teraz towarzyszyć 🌙💙`
        ],
        gertruda: [
          `Serio napisałaś „${snippet}” pod taką fotką? Dramatycznie słodkie... aż za słodkie 🙄🖤`,
          `„${snippet}” — urocze hasełko, ale w pojedynku ładne opisy Ci nie pomogą! ⚔️🖤`,
          `„${snippet}”... Pff, widzę że kreatywność dzisiaj na pełnych obrotach, blond księżniczko 😏`
        ],
        joe: [
          `„${snippet}”... Cześć, Ty. Zawsze piszesz to, co chcesz, żeby inni widzieli — ale ja czytam między wierszami. 🧢`,
          `Czytam „${snippet}” już trzeci raz... Każde Twoje słowo mówi o Tobie tak wiele. Piękne ujęcie. 📖🖤`,
          `„${snippet}”... Brzmisz dziś wyjątkowo szczerze. Dobrze, że w końcu ktoś naprawdę Cię słucha. 🧢✨`
        ],
        violet: [
          `„${snippet}” — poważnie?! Typowe gadanie rozpuszczonej księżniczki z Piltover. Caitlyn zasługuje na coś prawdziwego 🥊🙄`,
          `Czytam „${snippet}” i przewracam oczami... Ładny opis nie wygra Ci za godzinę pojedynku ze mną! 🥊🔥`,
          `„${snippet}”... Zostaw sobie te słodkie hasełka dla górnego miasta — na mnie to nie działa, złotko 🥊`
        ],
        leon: [
          `„${snippet}” — jak zawsze z niezwykłą klasą. Miło patrzeć na Ciebie po całym dniu w terenie 🖤✨`,
          `Przeczytałem „${snippet}” i od razu zrobiło mi się cieplej mimo tego deszczu za oknem 🕶️🌙`,
          `„${snippet}”... Świetny opis i jeszcze piękniejsza stylizacja — czekam na nasze kolejne spotkanie ☕🖤`
        ]
      };
      const arr = generic[author] || generic.mommy;
      text = arr[Math.floor(Math.random() * arr.length)];
    }
    if (!text && author === 'violet') {
      text = `„${snippet}” — serio? Zobaczymy, czy będziesz taka pewna siebie, gdy znów skrzyżujemy drogi! 🥊🙄`;
    }
    if (!text && author === 'leon') {
      text = `„${snippet}” — świetny nastrój i ponadczasowa klasa. Zawsze dobrze Cię widzieć 🕶️✨`;
    }

    const repliesMap = { mommy: mommyReplies, caitlyn: caitlynReplies, leon: leonReplies, gertruda: gertrudaReplies, joe: joeReplies, violet: violetReplies };
    return {
      id: 'cap_' + author + '_' + Date.now(),
      author,
      text,
      replies: repliesMap[author] || mommyReplies
    };
  }

  // -------------------- LOSOWE OPISY NA INSTAGRAM (GDY GRACZ NIC NIE WPISZE — v2.12.0!) --------------------
  const IG_RANDOM_CAPTIONS = [
    'Nowa pałacowa suknia i błysk diamentów na dziś ✨👑💎',
    'Kto idzie ze mną na późną kawę po pokazie mody? ☕✨',
    'Tajemniczy wieczór w świetle księżyca — zgadnijcie, z kim się dziś widzę 🌙💋',
    'Złoto, jedwab i odrobina królewskiej magii 💛✨',
    'Dzisiejszy look mówi sam za siebie — stylizacja gotowa na wielki bal 👗🔥',
    'Mały sekret między pałacowymi ogrodami a gwiazdami 🌹🤫',
    'Kiedy diamenty lśnią mocniej niż nocne światła miasta 💎🌆',
    'Czy tylko ja mam dziś ochotę na romantyczną randkę przy szampanie? 🥂💕',
    'Nowa fryzura, nowy nastrój i zero zasad na ten wieczór ✨💁‍♀️',
    'Szczęście w kasynie albo szczęście w miłości — dziś biorę jedno i drugie! 🎰💖',
    'Jedno spojrzenie wystarczy, żeby w pałacu zrobiło się gorąco 🔥👑',
    'Różowe chmury, wysoki obcas i styl prosto z wybiegu 👠🎀',
    'Ktoś tu zostawił mi anonimowy liścik pod drzwiami garderoby... 💌🌙',
    'Wieczorny spacer po tarasie — idealny moment na czuły uśmiech ✨🌹',
    'Elegancja to mój ulubiony sposób na wywołanie małego skandalu 💅💎',
    'Tylko muzyka, blask świec i stylizacja, której nikt nie zapomni 🕯️✨',
    'Czy w tym pałacu ktoś jeszcze potrafi dotrzymać mi kroku? 👑😉',
    'Złoty blask i serce gotowe na kolejną wielką przygodę 💛💫'
  ];

  // -------------------- CASINO: WHEEL + 5 HORSES (+30 COINS WIN!) --------------------
  const WHEEL_SLICES = [
    { id: 'grand', label: 'GRAND PRIZE Suknia! 👑', short: 'Grand Prize', color: '#c43b8c', textColor: '#fff7d4', type: 'grandPrize', weight: 6 },
    { id: 'empty1', label: 'Puste pole', short: 'Puste', color: '#2b2236', textColor: '#a89cb8', type: 'empty', weight: 20 },
    { id: 'coins30', label: '30 Monet', short: '+30 Monet', color: '#d4952a', textColor: '#fffbe6', type: 'coins', amount: 30, weight: 22 },
    { id: 'diamonds', label: '15 Diamentów 💎', short: '+15 💎', color: '#2b86c5', textColor: '#ffffff', type: 'diamonds', amount: 15, weight: 14 },
    { id: 'empty2', label: 'Puste pole', short: 'Puste', color: '#382a45', textColor: '#a89cb8', type: 'empty', weight: 20 },
    { id: 'coins60', label: '60 Monet', short: '+60 Monet', color: '#2a8c68', textColor: '#ffffff', type: 'coins', amount: 60, weight: 10 },
    { id: 'token1', label: '1 Bilet Kasyna', short: '+1 Bilet', color: '#8f3ac4', textColor: '#ffffff', type: 'token', amount: 1, weight: 16 }
  ];

  // 5 ZAWODNIKÓW NA WYŚCIGACH KONNYCH!
  const HORSES = [
    { id: 'h1', name: 'Złoty Pegaz', color: '#e6a52c', silk: '👑' },
    { id: 'h2', name: 'Karmazynowa Strzała', color: '#d93262', silk: '🌹' },
    { id: 'h3', name: 'Szafirowy Wicher', color: '#2f80db', silk: '💎' },
    { id: 'h4', name: 'Szmaragdowy Książę', color: '#25a865', silk: '🍀' },
    { id: 'h5', name: 'Fioletowa Kometa', color: '#8f44d9', silk: '⚡' }
  ];

  function getEffectiveItem(itemId) {
    if (!itemId || !window.GameWardrobe) return null;
    const vars = window.GameEngine && window.GameEngine.getState ? window.GameEngine.getState().itemVariants : null;
    if (window.GameWardrobe.getResolvedItem) return window.GameWardrobe.getResolvedItem(itemId, vars);
    return window.GameWardrobe.ITEM_MAP[itemId] || null;
  }

  function hasSlot(equipped, slot) { return Boolean(equipped && equipped[slot]); }
  function itemHasAnyTag(itemId, tags) {
    const item = getEffectiveItem(itemId);
    return Boolean(item && item.tags && tags.some(t => item.tags.includes(t)));
  }
  function hasSlotAnyTag(equipped, slot, tags) {
    return Boolean(equipped && equipped[slot] && itemHasAnyTag(equipped[slot], tags));
  }
  // Góry sukienek (dressTop) i doły sukienek (dressBottom) są w pełni zaliczane do stroju galowego!
  function hasGalaOutfit(equipped) {
    return hasSlot(equipped, 'fullDress') || hasSlot(equipped, 'dressTop') || hasSlot(equipped, 'dressBottom');
  }
  function hasGalaAnyTag(equipped, tags) {
    if (!equipped) return false;
    return ['fullDress', 'dressTop', 'dressBottom'].some(sl => equipped[sl] && itemHasAnyTag(equipped[sl], tags));
  }
  function hasHandAccAnyTag(equipped, tags) {
    if (!equipped) return false;
    return ['handAcc', 'gloves', 'bag'].some(sl => equipped[sl] && itemHasAnyTag(equipped[sl], tags));
  }
  function hasTag(equipped, tag) {
    if (!equipped) return false;
    return Object.values(equipped).some(id => {
      const item = getEffectiveItem(id);
      return item && item.tags && item.tags.includes(tag);
    });
  }
  function hasCategory(equipped, catId) {
    if (!equipped) return false;
    return Object.values(equipped).some(id => {
      const item = getEffectiveItem(id);
      return item && item.category === catId;
    });
  }

  // -------------------- KONFIGURACJA FORMULARZA PROPOZYCJI (DISCORD PROXY) --------------------
  const FEEDBACK_CONFIG = {
    // Publiczny adres proxy (Google Apps Script /exec, Cloudflare Worker lub Netlify) przekazującego zgłoszenia na Discorda.
    // Sam Discord Webhook URL przechowuj WYŁĄCZNIE po stronie prywatnego proxy (nigdy w publicznym repozytorium)!
    endpoint: 'https://script.google.com/macros/s/AKfycbwy_S7W2R4bAHW8v06FEh6X32FUQcmboXRT4myt4bm7CHEUZB9XgVY-hwj9LdYE0f8kSw/exec',
    cooldownSec: 30,
    maxLength: 1200,
    categories: [
      { id: 'idea', icon: '✨', label: 'Nowy pomysł / funkcja' },
      { id: 'wardrobe', icon: '👗', label: 'Nowe ubranie / fryzura / dodatek' },
      { id: 'story', icon: '💬', label: 'Dialogi / fabuła / eventy' },
      { id: 'change', icon: '🔧', label: 'Zmiana / poprawka balansu' },
      { id: 'bug', icon: '🐛', label: 'Błąd do naprawienia' }
    ]
  };

  return {
    GAME_VERSION,
    CHANGELOG,
    FEEDBACK_CONFIG,
    BACKDROPS,
    RELATIONSHIP_STAGES,
    VIP_RELATIONSHIP_TIERS,
    VIP_TIER_EVENTS,
    VIP_INTIMATE_GESTURES,
    COUPLE_PROPOSALS,
    COLD_RECOVERY_DIALOGUES,
    getRelationshipStage,
    getVipRelationshipTier,
    MOMMY_DIALOGUES,
    MOMMY_TASKS,
    MOMMY_STORY_QUESTS,
    DATE_LOCATIONS,
    BLIND_DATES,
    BLIND_DATE_DISAPPOINT_BRANCHES,
    BLIND_DATE_JOE_CHOICES,
    VIP_SPECIAL_QUESTS,
    CAITLYN_FLIRTS,
    CAITLYN_TASKS,
    LEON_DIALOGUES,
    LEON_TASKS,
    JOE_DIALOGUES,
    JOE_SIGHTINGS,
    JOE_100_EVENT,
    JOE_100_EVENTS,
    JOE_100_RESCUERS,
    POPULARITY_EVENTS,
    VIOLET_TAUNTS,
    VIOLET_CAITLYN_EVENTS,
    VIOLET_TASKS,
    GERTRUDA_TAUNTS,
    FAVORITE_EXCLUSIVE_QUESTS,
    FAVORITE_GESTURES,
    PHONE_MESSAGES,
    GOSSIP_ARTICLES,
    BOUTIQUE_ITEMS,
    COLD_REACHOUT_ACTIONS,
    PETS,
    PET_FOODS,
    IG_AVATAR_PRESETS,
    IG_RANDOM_CAPTIONS,
    IG_COMMENTS,
    IG_NPC_COMMENTS,
    IG_CREEPY_NPC_COMMENTS,
    buildCaptionAwareComment,
    WHEEL_SLICES,
    HORSES
  };
})();
