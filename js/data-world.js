// ============================================================================
// CIUSZKI DLA MAMUSI — WORLD DATA, QUESTS, PET FOOD, INSTAGRAM & 5-HORSE RACE
// ============================================================================
// Sugar Mommy: 22 lata, fryzura wolf cut (ukryty opis w kodzie)
// Gertruda: Zła matka Roszpunki (ukryty opis w kodzie)
// Caitlyn: Piltover — Arcane (ukryty opis w kodzie)
// Joe: Stalker wzorowany na Joe Goldbergu z serialu „You” na Netflixie — tajemniczy księgarz z obsesją (ukryty opis w kodzie)
// Violet: Vi z serialu „Arcane” — tajna postać odblokowywana przy 100 reputacji z Caitlyn (ukryty opis w kodzie)

window.GameWorld = (function () {
  const GAME_VERSION = '2.3.0';

  const CHANGELOG = [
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
    { id: 'boudoir', name: 'Buduar', img: 'assets/bg-boudoir.png?v=1.6', icon: '🪞' },
    { id: 'garden', name: 'Ogród Wróżek', img: 'assets/bg-garden.png?v=1.6', icon: '🌸' },
    { id: 'ballroom', name: 'Sala Balowa', img: 'assets/bg-ballroom.png?v=1.6', icon: '✨' },
    { id: 'date', name: 'Taras Nocą', img: 'assets/bg-date.png?v=1.6', icon: '🌙' },
    { id: 'penthouse', name: 'Penthouse', img: 'assets/bg-penthouse.png?v=1.6', icon: '🌆' },
    { id: 'casino', name: 'Kasyno', img: 'assets/bg-casino.png?v=1.6', icon: '👑' }
  ];

  // -------------------- ROZBUDOWANE ETAPY ZWIĄZKÓW (0 -> 75 -> 90 -> 200 REPUTACJI) --------------------
  const RELATIONSHIP_STAGES = [
    {
      stage: 1,
      minRep: 0,
      maxRep: 74,
      name: 'Początek Znajomości',
      icon: '🌱',
      roseRep: 4,
      goodTickets: 0,
      goodCoins: 12,
      rewardLabel: '+12 monet za świetną odpowiedź',
      desc: 'Dopiero się poznajecie — spokojne, eleganckie rozmowy bez mocnego flirtu. Zdobądź 75 reputacji, aby odblokować pierwszą randkę!'
    },
    {
      stage: 2,
      minRep: 75,
      maxRep: 89,
      name: 'Pierwsze Iskry',
      icon: '💫',
      roseRep: 5,
      goodTickets: 1,
      goodCoins: 0,
      rewardLabel: '+1 bilet kasyna za świetną odpowiedź',
      desc: 'Odblokowano zaproszenia na pierwsze randki i cieplejsze rozmowy! Zdobądź 90 reputacji, aby osiągnąć Poziom Bliskości.'
    },
    {
      stage: 3,
      minRep: 90,
      maxRep: 199,
      name: 'Bliska Relacja',
      icon: '🌹',
      roseRep: 6,
      goodTickets: 1,
      goodCoins: 20,
      rewardLabel: '+1 bilet i +20 monet za świetną odpowiedź',
      desc: 'Osiągnięto Poziom Bliskości! Odblokowano zadania fabularne, flirtujące wiadomości i komentarze na Instagramie. Pełnia Uczuć czeka przy 200 reputacji!'
    },
    {
      stage: 4,
      minRep: 200,
      maxRep: Infinity,
      name: 'Pełnia Uczuć VIP',
      icon: '🔥',
      roseRep: 6,
      goodTickets: 2,
      goodCoins: 0,
      rewardLabel: '+2 bilety kasyna za świetną odpowiedź',
      desc: 'Pełnia Uczuć! Odblokowano rozwijające się głębokie stopnie związku, Tajne Spotkania w Ciemno, Zadania Specjalne oraz najwyższe nagrody!'
    }
  ];

  // Głębsze stopnie związku rozwijające się po osiągnięciu Pełni Uczuć (200+ reputacji!)
  const VIP_RELATIONSHIP_TIERS = [
    { minRep: 200, tier: 1, title: 'Oficjalna Para', icon: '💕', perk: 'Tajne Spotkania w Ciemno + Zadania Specjalne', bonusCoins: 15 },
    { minRep: 260, tier: 2, title: 'Bratnie Dusze', icon: '💍', perk: '+10% dodatkowej premii w zadaniach specjalnych + Czułe Wyznania', bonusCoins: 25 },
    { minRep: 330, tier: 3, title: 'Wieczna Miłość', icon: '👑', perk: 'Najwyższy status królewskiego związku + bogatsze prezenty z czułych gestów', bonusCoins: 40 }
  ];

  function getVipRelationshipTier(rep) {
    const r = Number(rep) || 0;
    if (r >= 330) return VIP_RELATIONSHIP_TIERS[2];
    if (r >= 260) return VIP_RELATIONSHIP_TIERS[1];
    if (r >= 200) return VIP_RELATIONSHIP_TIERS[0];
    return null;
  }

  function getRelationshipStage(rep) {
    const r = Number(rep) || 0;
    if (r >= 200) return RELATIONSHIP_STAGES[3];
    if (r >= 90) return RELATIONSHIP_STAGES[2];
    if (r >= 75) return RELATIONSHIP_STAGES[1];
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
    // ETAP 2 (50–74 rep): Pierwsze Iskry — cieplejsze, lekko zalotne rozmowy
    {
      id: 'md_s2_1',
      minStage: 2,
      line: 'Muszę przyznać, że coraz częściej wypatruję Cię na korytarzach pałacu. Zaczynasz robić na mnie naprawdę duże wrażenie...',
      options: [
        { text: 'Cieszę się — bo ja też łapię się na tym, że szukam Cię wzrokiem ✨💕', rep: 12, tokens: 1, isBest: true, reply: 'Ojej, aż się uśmiechnęłam! Zaczynamy się świetnie rozumieć — łap bilet do kasyna.' },
        { text: 'Miło to słyszeć, staram się zawsze dobrze prezentować.', rep: 5, tokens: 0, reply: 'I wychodzi Ci to znakomicie, kochanie.' },
        { text: 'To tylko przypadek, że ciągle na siebie wpadamy.', rep: -4, tokens: 0, reply: 'Przypadek? Mam nadzieję, że jednak trochę mi kibicujesz...' }
      ]
    },
    {
      id: 'md_s2_2',
      minStage: 2,
      line: 'Kiedy wczoraj przeszłaś obok mnie na tarasie, poczułam Twoje perfumy jeszcze długo po tym, jak zniknęłaś. Masz swój mały sekret?',
      options: [
        { text: 'Może następnym razem podejdę bliżej, żebyś mogła go odkryć... 🌸😉', rep: 13, tokens: 1, isBest: true, reply: 'Mmm, zaczynasz ze mną flirtować? Bardzo mi się to podoba! Masz tu bilet w prezencie.' },
        { text: 'To mieszanka wanilii i białych róż — cieszę się, że Ci się podoba.', rep: 5, tokens: 0, reply: 'Wyjątkowo elegancki zapach, idealny dla Ciebie.' },
        { text: 'Zwykłe perfumy ze sklepu, żadna tajemnica.', rep: -4, tokens: 0, reply: 'Skromnisia... ale i tak pachniały cudownie.' }
      ]
    },
    {
      id: 'md_s2_3',
      minStage: 2,
      line: 'Myślę o tym, żebyśmy wybrały się w końcu tylko we dwie poza pałac — na spokojną kolację albo spacer. Co Ty na to?',
      options: [
        { text: 'Nie mogę się doczekać naszej randki, Mamusiu! 🥂💖', rep: 13, tokens: 1, isBest: true, reply: 'Wspaniale! Wkrótce wyślę Ci zaproszenie. A na dobry początek masz bilet do kasyna!' },
        { text: 'Brzmi bardzo przyjemnie, chętnie się wybiorę.', rep: 6, tokens: 0, reply: 'Więc jesteśmy umówione przy najbliższej okazji.' },
        { text: 'Nie wiem, czy powinnyśmy wychodzić same.', rep: -5, tokens: 0, reply: 'Oj, nie bój się odrobiny towarzystwa...' }
      ]
    },
    {
      id: 'md_s2_4',
      minStage: 2,
      line: 'Zastanawiam się, czy wiesz, jak pięknie uśmiechasz się, kiedy przymierzasz nową suknię. Zawsze poprawiasz mi tym dzień.',
      options: [
        { text: 'To zasługa tego, że wiem, kto na mnie patrzy... 😘✨', rep: 13, tokens: 1, isBest: true, reply: 'Rozbrajasz mnie coraz bardziej, złotko! Łap bilet do kasyna.' },
        { text: 'Nowe ubrania zawsze dodają mi mnóstwo energii!', rep: 5, tokens: 0, reply: 'I widać tę iskierkę w Twoich oczach.' },
        { text: 'To tylko zwykły uśmiech.', rep: -4, tokens: 0, reply: 'Wcale nie taki zwykły, uwierz mi.' }
      ]
    },
    {
      id: 'md_s2_5',
      minStage: 2,
      line: 'Kazałam przygotować stolik na naszym słonecznym balkonie z widokiem na ogrody. Dotrzymasz mi dziś towarzystwa przy lampce szampana?',
      options: [
        { text: 'Z przyjemnością — przy Tobie czas płynie stanowczo za szybko 🥂💕', rep: 12, tokens: 1, isBest: true, reply: 'Dokładnie tak samo to czuję! Proszę, mały bilet na szczęście.' },
        { text: 'Chętnie wpadnę na kieliszek szampana!', rep: 5, tokens: 0, reply: 'Super, szampan już się chłodzi.' },
        { text: 'Może innym razem, mam dużo spraw.', rep: -5, tokens: 0, reply: 'No dobrze, poczekam, aż znajdziesz dla mnie chwilę.' }
      ]
    },
    {
      id: 'md_s2_6',
      minStage: 2,
      line: 'Zauważyłam, że coraz częściej ubierasz się w kolory, które szczególnie lubię. Zbieg okoliczności, czy czytasz mi w myślach?',
      options: [
        { text: 'Po prostu chcę, żebyś nie mogła oderwać ode mnie wzroku... 😉💋', rep: 13, tokens: 1, isBest: true, reply: 'I udaje Ci się to znakomicie, skarbie! Masz bilet do kasyna.' },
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
    }
  ];
  // Przypisz progi zaawansowania relacji (Etap 3: 75+, Etap 4: 100+) do zaawansowanych dialogów Mamusi
  MOMMY_DIALOGUES.forEach((d) => {
    if (!d.minStage) {
      const num = parseInt(String(d.id).replace('md', ''), 10);
      d.minStage = (!isNaN(num) && num <= 12) ? 3 : 4;
    }
    if (d.options && d.options[0] && d.options[0].rep >= 10) d.options[0].isBest = true;
  });

  // WYMAGANIA MAMUSI: 1 rzecz na 1 wymaganie, max 4 wymagania — z konkretnymi wymaganiami kolorystycznymi!
  // Góry i doły sukienek są w pełni zaliczane do stroju galowego!
  const MOMMY_TASKS = [
    {
      id: 'mt_boudoir',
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
      id: 'mt_fairy_princess',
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
      id: 'mt_luxury_chic',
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
      id: 'mt_disney_royal',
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
      title: 'Wieczorna Pokusa VIP',
      desc: 'Dziś wieczorem idziemy na zamknięte przyjęcie galowe w czerni, szkarłacie lub szmaragdzie!',
      requirements: [
        { label: 'Załóż czarny, czerwony lub zielony strój galowy', check: eq => hasGalaAnyTag(eq, ['czarny', 'czerwony', 'zielony']) },
        { label: 'Załóż seksowną bieliznę', check: eq => hasSlotAnyTag(eq, 'lingerie', ['seksowny']) },
        { label: 'Załóż czerwony, czarny lub złoty naszyjnik', check: eq => hasSlotAnyTag(eq, 'necklace', ['czerwony', 'czarny', 'zloty']) },
        { label: 'Załóż czarne, czerwone lub zielone buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['czarny', 'czerwony', 'zielony']) }
      ]
    },
    {
      id: 'mt_custom_ballgown',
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
      id: 'mt_cocktail_date',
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
      title: 'Paryski Szyk na Deptaku',
      desc: 'Zrób wrażenie w modnej dzielnicy! Spodnie lub spódnica w wyrazistym kolorze, okrycie i torebka.',
      requirements: [
        { label: 'Załóż czarne, białe lub czerwone spodnie albo spódnicę', check: eq => hasSlotAnyTag(eq, 'bottom', ['czarny', 'bialy', 'czerwony']) },
        { label: 'Załóż czarną, czerwoną lub niebieską kurtkę', check: eq => hasSlotAnyTag(eq, 'jacket', ['czarny', 'czerwony', 'niebieski']) },
        { label: 'Załóż torebkę', check: eq => hasSlot(eq, 'bag') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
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
      choices: [
        { text: 'Przysuń się bliżej i oprzyj głowę na jej ramieniu 💕', rep: 8 },
        { text: 'Wyszeptaj czuły komplement w trakcie seansu ✨', rep: 10 },
        { text: 'Skup się na filmie i uśmiechnij się subtelnie 😊', rep: 5 }
      ]
    },
    {
      id: 'restauracja', name: 'Restauracja', icon: '🥂',
      sceneMommy: 'Blask świec odbija się w kieliszkach z różowym szampanem. Mamusia patrzy na Ciebie z zachwytem: „Przy Tobie nawet najdroższy deser nie jest dość słodki.”',
      sceneCaitlyn: 'Caitlyn zarezerwowała ukryty stolik na tarasie z widokiem na rozświetlone miasto. „Z dala od wszystkich oczu możemy wreszcie pobyć tylko we dwie.”',
      choices: [
        { text: 'Wznieś toast za kolejne wspaniałe wieczory 🥂', rep: 8 },
        { text: 'Dotknij jej dłoni ponad stołem i spójrz głęboko w oczy ✨', rep: 10 },
        { text: 'Pochwal wykwintne menu i atmosferę 🌹', rep: 6 }
      ]
    },
    {
      id: 'pokaz_mody', name: 'Pokaz mody', icon: '✨',
      sceneMommy: 'Flesze fotografów błyskają, gdy zasiadacie w pierwszym rzędzie. „Żadna modelka na wybiegu nie ma w sobie połowy Twojego uroku, kochanie.”',
      sceneCaitlyn: 'Caitlyn podziwia projekty w eleganckim granacie i złocie, ale co chwilę zerka w Twoją stronę z delikatnym uśmiechem.',
      choices: [
        { text: 'Pozujcie razem przed aparatami w czułym uścisku 📸', rep: 9 },
        { text: 'Szepnij, że najchętniej przymierzysz coś dla niej po pokazie 💋', rep: 10 },
        { text: 'Skomentuj profesjonalnie najnowszą kolekcję 👗', rep: 6 }
      ]
    },
    {
      id: 'spacer', name: 'Spacer', icon: '🌙',
      sceneMommy: 'Ciepły wieczorny wiatr niesie zapach róż. Mamusia zakłada Ci kosmyk blond włosów za ucho i zatrzymuje się pod świetlistą pergolą.',
      sceneCaitlyn: 'Z dala od zgiełku pałacu Caitlyn zdejmuje oficjalną maskę. Jej głos staje się cichy i czuły, gdy idziecie ramię w ramię w blasku latarni.',
      choices: [
        { text: 'Zatrzymaj się i podaruj jej czuły pocałunek pod księżycem 💋', rep: 10 },
        { text: 'Spleć Wasze palce i opowiedz jej o swoich marzeniach 🌸', rep: 8 },
        { text: 'Podziwiaj cicho gwiazdy i nocny ogród ⭐', rep: 5 }
      ]
    },
    {
      id: 'park_rozrywki', name: 'Park rozrywki', icon: '🎡',
      sceneMommy: 'Na samym szczycie diabelskiego młyna wagonik zatrzymuje się na chwilę, a światła całego miasta lśnią pod Waszymi stopami!',
      sceneCaitlyn: 'Caitlyn na strzelnicy bez wysiłku trafia w sam środek tarczy i z dumnym uśmiechem wręcza Ci wygraną maskotkę.',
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
      choices: [
        { text: 'Zostańcie na balkonie dłużej, zapominając o drugim akcie 🌙', rep: 10 },
        { text: 'Oprzyj dłoń na jej dłoni i poślij jej ciepłe spojrzenie ✨', rep: 8 },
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
    // ETAP 2 (50–74 rep): Pierwsze Iskry — dyskretny flirt, pierwsze zaproszenia na randki
    {
      id: 'cf_s2_1',
      minStage: 2,
      line: 'Przyznam Ci coś w sekrecie... Od jakiegoś czasu to właśnie nasze krótkie spotkania są najlepszą częścią mojego tygodnia.',
      options: [
        { text: 'Dla mnie też, Caitlyn — może w końcu wybierzemy się na prawdziwą randkę? 💙✨', rep: 13, tokens: 1, isBest: true, reply: 'Caitlyn uśmiecha się ciepło: „Bardzo chętnie! Wypatruj mojego zaproszenia — a na razie łap bilet.”' },
        { text: 'Świetnie się z Tobą rozmawia, lubię nasz wspólny spokój.', rep: 7, tokens: 0, reply: '„Przy Tobie zawsze mogę odłożyć służbową maskę.”' },
        { text: 'Bardzo mi miło, cenna znajomość to w pałacu prawdziwy skarb!', rep: 4, tokens: 0, safe: true, reply: '„Masz rację — cieszę się, że dobrze się dogadujemy.”' },
        { text: 'Lepiej nie przywiązywać się za szybko.', rep: -4, tokens: 0, reply: '„Rozumiem Twoją ostrożność.”' }
      ]
    },
    {
      id: 'cf_s2_2',
      minStage: 2,
      line: 'Zauważyłam, że kiedy stoisz obok, nagle zapominam o połowie raportów na biurku. To zaczyna być lekko niebezpieczne...',
      options: [
        { text: 'W takim razie będę wpadać jeszcze częściej, Pani Komisarz 😉💙', rep: 13, tokens: 1, isBest: true, reply: '„Oj, kusisz los! Ale wcale nie zamierzam Cię zatrzymywać — masz bilet do kasyna.”' },
        { text: 'Chyba po prostu zasługujesz na krótką przerwę od pracy!', rep: 7, tokens: 0, reply: '„Zwłaszcza w tak urokliwym towarzystwie.”' },
        { text: 'Nie będę Ci przeszkadzać w ważnych dokumentach — powodzenia!', rep: 4, tokens: 0, safe: true, reply: '„Dziękuję za wyrozumiałość — odezwę się po pracy.”' },
        { text: 'Powinnaś się lepiej koncentrować.', rep: -4, tokens: 0, reply: '„Łatwiej powiedzieć niż zrobić...”' }
      ]
    },
    {
      id: 'cf_s2_3',
      minStage: 2,
      line: 'Kupiłam dwie filiżanki z błękitnej porcelany. Pomyślałam, że następnym razem mogłybyśmy napić się herbaty tylko we dwie na moim tarasie.',
      options: [
        { text: 'Tylko we dwie na tarasie o zmierzchu? Brzmi jak zaproszenie, któremu nie odmówię 💙🌙', rep: 14, tokens: 1, isBest: true, reply: '„Wspaniale! Przygotuję wszystko na nasz wieczór — i weź ten bilet na szczęście.”' },
        { text: 'Uwielbiam błękitną porcelanę, bardzo chętnie!', rep: 7, tokens: 0, reply: '„Wiedziałam, że docenisz ten detal.”' },
        { text: 'Piękny zakup — chętnie obejrzę porcelanę podczas popołudniowej wizyty!', rep: 4, tokens: 0, safe: true, reply: '„Oczywiście, zapraszam w biały dzień przy otwartych drzwiach.”' },
        { text: 'Nie przepadam za wizytami na tarasie.', rep: -4, tokens: 0, reply: '„Rozumiem, znajdziemy inne spokojne miejsce.”' }
      ]
    },
    {
      id: 'cf_s2_4',
      minStage: 2,
      line: 'Dziś na balu kilka osób pytało mnie, skąd się tak dobrze znamy. Złapałam się na tym, że wolałam zachować odpowiedź dla siebie...',
      options: [
        { text: 'Nasze małe sekrety mają w sobie wyjątkowy urok, prawda? 🤫💙', rep: 14, tokens: 1, isBest: true, reply: '„Oj tak... i coraz bardziej mi się to podoba. Masz tu bilet do kasyna!”' },
        { text: 'Dyskrecja na dworze to zawsze dobry pomysł.', rep: 7, tokens: 0, reply: '„Zgadzam się — im mniej plotek, tym spokojniej.”' },
        { text: 'Przecież znamy się ze spotkań pałacowych — nic nadzwyczajnego!', rep: 4, tokens: 0, safe: true, reply: '„Oczywiście, czysta dworska znajomość.”' },
        { text: 'Nie musimy ukrywać zwykłych rozmów.', rep: -4, tokens: 0, reply: '„Masz rację, pewnie jestem po prostu zbyt ostrożna.”' }
      ]
    },
    {
      id: 'cf_s2_5',
      minStage: 2,
      line: 'Twoje złote włosy w świetle zachodzącego słońca wyglądają niesamowicie. Wybacz, jeśli to zabrzmiało zbyt śmiało...',
      options: [
        { text: 'Możesz być wobec mnie jeszcze śmielsza, Caitlyn... 😉💙', rep: 13, tokens: 1, isBest: true, reply: 'Caitlyn rumieni się lekko: „Zapamiętam to pozwolenie! Łap bilet do kasyna.”' },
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
        { text: 'Z Tobą każde miejsce będzie wyjątkowe — zaskocz mnie zaproszeniem! 🎬💙', rep: 14, tokens: 1, isBest: true, reply: '„Uwielbiam niespodzianki! Wkrótce dostaniesz ode mnie zaproszenie — a na razie masz bilet!”' },
        { text: 'Kameralne kino brzmi super i bardzo dyskretnie.', rep: 7, tokens: 0, reply: '„Świetny wybór, też bardzo lubię dobre filmy.”' },
        { text: 'Oba miejsca są świetne na towarzyskie wyjście w większym gronie!', rep: 4, tokens: 0, safe: true, reply: '„Rozsądna propozycja — zero powodów do plotek.”' },
        { text: 'Wolę zostać w apartamencie.', rep: -4, tokens: 0, reply: '„No dobrze, może następnym razem zmienisz zdanie.”' }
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
    }
  ];
  // Przypisz progi zaawansowania relacji (Etap 3: 75+, Etap 4: 100+) do zaawansowanych dialogów Caitlyn
  CAITLYN_FLIRTS.forEach((d) => {
    if (!d.minStage) {
      const num = parseInt(String(d.id).replace('cf', ''), 10);
      d.minStage = (!isNaN(num) && num <= 12) ? 3 : 4;
    }
    if (d.options && d.options[0] && d.options[0].rep >= 10) d.options[0].isBest = true;
  });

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

  // -------------------- WYDARZENIE SPECJALNE U JOE PRZY 100% OBSESJI (3 ETAPY -> 4 RÓŻNE ZAKOŃCZENIA!) --------------------
  const JOE_100_EVENT = {
    title: '📖 Zatrzaśnięte Drzwi Księgarni — Obsesja 100%',
    subtitle: 'Wydarzenie Specjalne • Twoje wybory zdecydują o zakończeniu',
    steps: [
      {
        scene: 'Późny wieczór. Deszcz bębni o witrynę antykwariatu. Kiedy wchodzisz po obiecaną książkę, słyszysz ciche kliknięcie zamka za swoimi plecami. Joe zdejmuje czapkę z daszkiem i patrzy na Ciebie z hipnotycznym spokojem: „Cześć, Ty... Nareszcie nikt nam nie przeszkodzi. Mam na zapleczu pudełko pełne pamiątek — Twoją wstążkę, bilecik z kawiarni i każde Twoje zdjęcie. Wszystko to dla Ciebie.”',
        options: [
          { text: 'Zachowaj zimną krew i ukradkiem wyślij dyskretny sygnał SOS do Caitlyn na telefonie 📱', path: 'police' },
          { text: 'Podejdź bliżej z pewnym uśmiechem: „Skoro wszystko robisz dla mnie, Joe, to teraz ja ustalam zasady.” 🖤', path: 'queen' },
          { text: 'Odwróć jego uwagę pytaniem o rzadką książkę na górnej półce i rozejrzyj się za tylnym wyjściem 🗝️', path: 'escape' },
          { text: 'Zastygnij w miejscu i spróbuj go uspokoić łagodnym głosem, żeby nie zrobił nic gwałtownego 🕯️', path: 'cage' }
        ]
      },
      {
        scene: 'Joe stawia przed Tobą starą drewnianą szkatułkę i podchodzi o krok bliżej. Jego głos drży od emocji: „W tym pałacu wszyscy chcą tylko Twojego blasku. Ja znam Twoje prawdziwe serce. Powiedz mi jedno — czy uciekniesz ze mną z tego miasta jeszcze dziś w nocy?”',
        options: [
          { text: '„Zostań tu chwilę, Joe... opowiedz mi wszystko od początku.” — graj na czas, aż usłyszysz syreny! 🚔', path: 'police' },
          { text: '„Nigdzie nie uciekam. Oddaj mi tę szkatułkę i udowodnij, ile naprawdę jestem dla Ciebie warta.” 👑', path: 'queen' },
          { text: 'Strąć stos ciężkich ksiąg między Was i rzuć się w stronę uchylonego okna na zapleczu! 💨', path: 'escape' },
          { text: '„Potrzebuję chwili do namysłu, Joe... nie zamykaj mnie tu, proszę.” 😰', path: 'cage' }
        ]
      },
      {
        scene: 'Napięcie w półmroku księgarni sięga zenitu. Zegar wybija północ, a w dłoni Joe błyszczy mosiężny klucz do drzwi wejściowych. To decydująca sekunda!',
        options: [
          { text: 'Rozlega się huk otwieranych drzwi — krzyknij głośno i wskaż strażnikom wyjście! 🚓', path: 'police' },
          { text: 'Wyciągnij rękę po klucz i spójrz mu prosto w oczy: „Od dziś działasz wyłącznie na moje skinienie.” 🖤', path: 'queen' },
          { text: 'Złap klucz ze stołu, przekręć zamek i wyskocz prosto w deszczową noc! 🗝️', path: 'escape' },
          { text: 'Przekonaj go spokojną obietnicą, że wrócisz jutro rano, byle tylko otworzył drzwi o świcie. 🕯️', path: 'cage' }
        ]
      }
    ],
    endings: {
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
      }
    }
  };

  // -------------------- PEŁNIA UCZUĆ 200+: TAJNE SPOTKANIA W CIEMNO & ZADANIA SPECJALNE --------------------
  const BLIND_DATES = [
    {
      id: 'bd_glasshouse',
      inviteTitle: '🎭 Tajemnicza koperta woskiem pieczętowana',
      inviteHint: '„Czekam dziś po zmroku w Zaczarowanej Szklarni. Nie zdradzę swojego imienia — przyjdź, jeśli ufasz sercu.”',
      location: 'Zaczarowana Szklarnia o Północy 🌿🌙',
      scenes: {
        mommy: 'Wśród egzotycznych orchidei i blasku świec odwraca się ku Tobie Mamusia w jedwabnej sukni: „Wiedziałam, że poznasz mój zapach jeszcze zanim wejdziesz, moja najdroższa...”',
        caitlyn: 'Pod szklaną kopułą z widokiem na gwiazdy stoi Caitlyn z bukietem błękitnych róż: „Chciałam choć raz porwać Cię z dala od całego świata bez żadnych reguł.”',
        joe: 'W cieniu paproci rozbłyska mała latarenka — to Joe w ciemnej czapce z daszkiem z dwoma kubkami gorącej kawy: „Cześć, Ty... Nie mogłem się oprzeć, żeby zobaczyć Cię w tym świetle.”'
      },
      choices: [
        { text: 'Obejmij ją czule i oddaj się magii chwili ✨💕', rep: 10, diamonds: 8, coins: 40 },
        { text: 'Uśmiechnij się tajemniczo i wznieście wspólny toast 🥂', rep: 8, diamonds: 6, coins: 50 },
        { text: 'Pochwal niezwykłą scenerię tego sekretnego spotkania 🌙', rep: 6, diamonds: 5, coins: 35 }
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
        joe: 'Z półmroku wyłania się Joe ze starym gramofonem grającym cichy jazz: „Wiedziałem, że przyjdziesz. Piękna noc na szczerą rozmowę.”'
      },
      choices: [
        { text: 'Zatańczcie wolny taniec w blasku nocnych świateł 💃✨', rep: 10, diamonds: 9, coins: 45 },
        { text: 'Złap jej dłoń i podziwiajcie panoramę miasta 🌃', rep: 8, diamonds: 6, coins: 45 },
        { text: 'Podziękuj za niespodziankę z uroczym uśmiechem 😊', rep: 6, diamonds: 5, coins: 35 }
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
        joe: 'Joe uchyla czapkę w półmroku aksamitnej loży: „Cześć, Ty. Tylko my dwoje i muzyka — dokładnie jak w naszej powieści.”'
      },
      choices: [
        { text: 'Zbliż się i wyszeptaj gorące wyznanie w półmroku 💋', rep: 10, diamonds: 10, coins: 40 },
        { text: 'Śmiej się cicho z tej udanej niespodzianki 🎭', rep: 8, diamonds: 7, coins: 45 },
        { text: 'Wsłuchaj się w muzykę u jej boku 🎻', rep: 6, diamonds: 5, coins: 35 }
      ]
    }
  ];

  // Ekskluzywne Zadania Specjalne Pełni Uczuć (odblokowywane przy 200+ reputacji!)
  const VIP_SPECIAL_QUESTS = [
    {
      id: 'vsq_diamond_vow',
      title: 'Diamentowa Przysięga pod Gwiazdami',
      location: 'Kryształowy Pawilon Zakochanych 💎🌙',
      intro: '„Nasza relacja osiągnęła Pełnię Uczuć. Przygotowałam dziś prywatną kolację z niespodzianką tylko dla nas dwóch — zachwyć mnie w królewskim blasku!”',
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
      title: 'Aksamitna Noc Tylko we Dwie',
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
    }
  ];

  // WYMAGANIA CAITLYN: 1 rzecz na 1 wymaganie, max 4 wymagania — z wytycznymi kolorystycznymi!
  const CAITLYN_TASKS = [
    {
      id: 'ct_piltover_elegance',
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
    }
  ];

  // Zadania Violet: ZERO reputacji — dają WYŁĄCZNIE Diamenty i Monety!
  const VIOLET_TASKS = [
    {
      id: 'vt_zaun_edge',
      title: 'Pazur z Dolnego Miasta',
      desc: '„Masz dość lukru i różu? Udowodnij, że potrafisz założyć coś drapieżnego w czerni lub czerwieni — płacę w diamentach i monetach, żadnej przyjaźni.”',
      diamonds: 12,
      coins: 55,
      requirements: [
        { label: 'Załóż czarną lub czerwoną kurtkę albo ramoneskę', check: eq => hasSlotAnyTag(eq, 'jacket', ['czarny', 'czerwony']) },
        { label: 'Załóż czarne spodnie lub spódnicę', check: eq => hasSlotAnyTag(eq, 'bottom', ['czarny']) },
        { label: 'Załóż czarne lub czerwone buty', check: eq => hasSlotAnyTag(eq, 'shoes', ['czarny', 'czerwony']) }
      ]
    },
    {
      id: 'vt_piltover_mock',
      title: 'Królewna z Piltover',
      desc: '„Skoro tak kręcisz się koło Caitlyn, pokaż się w jej ukochanym błękicie i okularach. Zrobię z tego interes: Twoje przebranie za moje diamenty.”',
      diamonds: 11,
      coins: 50,
      requirements: [
        { label: 'Załóż niebieski strój galowy lub niebieską koszulkę', check: eq => hasGalaAnyTag(eq, ['niebieski']) || hasSlotAnyTag(eq, 'top', ['niebieski']) },
        { label: 'Załóż okulary', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'vt_neon_rebel',
      title: 'Neonowy Bunt Zaun',
      desc: '„Fiolet, czerwień i odrobina błysku — tak się nosi ulice po zmroku. Zrób to porządnie, a zgarniesz garść diamentów i monet.”',
      diamonds: 14,
      coins: 65,
      requirements: [
        { label: 'Załóż fioletowy, różowy lub czerwony top albo strój galowy', check: eq => hasSlotAnyTag(eq, 'top', ['fioletowy', 'rozowy', 'czerwony']) || hasGalaAnyTag(eq, ['fioletowy', 'rozowy', 'czerwony']) },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż rękawiczki lub bransoletkę', check: eq => hasSlot(eq, 'gloves') || hasSlot(eq, 'handAcc') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'vt_midnight_clash',
      title: 'Nocne Starcie pod Mostem',
      desc: '„Bez wielkich falban, za to z charakterem. Ciemna bielizna lub top, mocne okrycie i torebka — wtedy rzucę Ci diamenty na stół.”',
      diamonds: 13,
      coins: 60,
      requirements: [
        { label: 'Załóż czarną lub czerwoną bieliznę albo koszulkę', check: eq => hasSlotAnyTag(eq, 'lingerie', ['czarny', 'czerwony']) || hasSlotAnyTag(eq, 'top', ['czarny', 'czerwony']) },
        { label: 'Załóż kurtkę lub żakiet', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Załóż torebkę', check: eq => hasSlot(eq, 'bag') }
      ]
    },
    {
      id: 'vt_gold_challenge',
      title: 'Zakład o Złoto i Diamenty',
      desc: '„Pokaż tę swoją słynną królewską klasę w złocie albo bieli. Nie licz na komplementy, ale wypłata będzie konkretna.”',
      diamonds: 15,
      coins: 75,
      requirements: [
        { label: 'Załóż złoty lub biały strój galowy', check: eq => hasGalaAnyTag(eq, ['zloty', 'bialy']) },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    }
  ];

  // -------------------- TELEFON: WIADOMOŚCI (SMS) & PORTAL PLOTKARSKI „PLOTKARA PAŁACOWA” --------------------
  // Uwaga: wiadomości flirtujące od Mamusi i Caitlyn mają minRep: 90 (odblokowane dopiero od Poziomu Bliskości!)
  const PHONE_MESSAGES = [
    // SPOKOJNE, NIEFLIRTUJĄCE WIADOMOŚCI (0+ rep — przed Poziomem Bliskości!)
    { id: 'pm00', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Witaj w pałacu! Jeśli potrzebujesz inspiracji na nowe stylizacje, zajrzyj do Garderoby Królewskiej — właśnie dotarły świeże kroje. 👑', reaction: 'Dziękuję, chętnie je obejrzę! ✨' },
    { id: 'pm02', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Pamiętaj, że na moim dworze reputacja otwiera każde drzwi — wykonuj zadania modowe, a szybko zdobędziesz uznanie. 👑', reaction: 'Z przyjemnością pokażę swój styl! ✨' },
    { id: 'pm03', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Widziałam Twoje ostatnie zakupy w Garderobie Królewskiej — masz świetne oko do detali i kolorystyki! 💎', reaction: 'Miło to słyszeć, dziękuję! 😊' },
    { id: 'pm04', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Słyszałam od ochrony, że Gertruda znowu kręci się w pobliżu kasyna. Nie daj jej wygrać ani jednej monety! ⚔️', reaction: 'Spokojnie, obronię każdą monetę! 🛡️' },
    { id: 'pm05', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 0, text: 'Mój prywatny stylista przysłał nową partię haute couture — zajrzyj do Garderoby i wypróbuj różne warianty kolorystyczne! ✨', reaction: 'Zaraz wszystko przymierzę! 👗' },
    { id: 'pm07', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 0, text: 'Oficjalny komunikat z posterunku: ktoś w ciemnej czapce z daszkiem znów przechodził pod Twoją kawiarnią. Zachowaj czujność.', reaction: 'Dziękuję za ostrzeżenie, Pani Komisarz! 💙' },
    { id: 'pm08', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 0, text: 'Dzień dobry! W Piltover właśnie trwa sezon wystaw mody — Twoje stylizacje z pałacu świetnie wpisałyby się w ten klimat. 🏛️', reaction: 'Bardzo dziękuję za miłe słowo! ✨' },
    { id: 'pm09b', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 0, text: 'Krótka przerwa na herbatę Earl Grey między raportami. Mam nadzieję, że Twój dzień w pałacu mija spokojnie! 🍵', reaction: 'Dziękuję, spokojnego dyżuru! 💙' },
    // FLIRTUJĄCE WIADOMOŚCI (ODBLOKOWANE DOPIERO OD 90 REPUTACJI — POZIOM BLISKOŚCI!)
    { id: 'pm01', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 90, flirty: true, text: 'Skarbie, właśnie zamówiłam dostawę szampana do penthouse’u. Wpadnij dziś wieczorem w czymś naprawdę kuszącym... 🥂🔥', reaction: 'Już wybieram najpiękniejszą kreację! 💋' },
    { id: 'pm01b', sender: 'mommy', name: 'Mamusia 💋', avatar: 'assets/char-mommy.jpg', minRep: 90, flirty: true, text: 'Cały dzień nie mogę przestać myśleć o Twoim spojrzeniu i naszych wieczorach sam na sam... tęsknię za Tobą, złotko. 😘💖', reaction: 'Ja za Tobą jeszcze bardziej, Mamusiu! 🔥' },
    { id: 'pm06', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 90, flirty: true, text: 'Dyskretna wiadomość z gabinetu: dziś wieczorem na tarasie Piltover jest wyjątkowo pusto... Nie mogę przestać o Tobie myśleć. 💙🌙', reaction: 'Wymknę się na spotkanie jak tylko zapadnie zmrok! 🤫' },
    { id: 'pm09', sender: 'caitlyn', name: 'Caitlyn 💙', avatar: 'assets/char-caitlyn.jpg', minLevel: 3, minRep: 90, flirty: true, text: 'Pamiętaj o dyskrecji na Instagramie — Mamusia ma oczy szeroko otwarte, a nasze noce należą tylko do nas! 🤫💙', reaction: 'Będę bardzo ostrożna, kochanie! 💙' },
    { id: 'pm10', sender: 'gertruda', name: 'Gertruda ⚔️', avatar: 'assets/char-gertruda.jpg', text: 'Nie myśl sobie, że te Twoje nowe sukienki robią na kimś wrażenie. Następny pojedynek będzie należał do mnie! 🖤', reaction: 'Zobaczymy na arenie, Gertrudo! 💅' },
    { id: 'pm11', sender: 'gertruda', name: 'Gertruda ⚔️', avatar: 'assets/char-gertruda.jpg', text: 'Podobno przesiadujesz w kasynie przy Kole Fortuny. Zaoszczędź sobie trudu — i tak zabiorę Ci te monety! 😏', reaction: 'Najpierw musiałabyś mnie pokonać! 👑' },
    { id: 'pm12', sender: 'gertruda', name: 'Gertruda ⚔️', avatar: 'assets/char-gertruda.jpg', text: 'Kto w ogóle nosi tyle brokatu przed południem? Cały pałac musi zakładać okulary przeciwsłoneczne! 🙄', reaction: 'Po prostu nie potrafisz znieść mojego blasku! ✨' },
    // Nadawca: Joe (uwaga wewnętrzna: stalker z księgarni)
    { id: 'pm13', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', text: 'Cześć, Ty... Zostawiłaś dziś zapalone światło w garderobie przez dwanaście minut dłużej niż zwykle. Nowa sukienka? 📖', reaction: 'Skąd masz mój numer, Joe?! 👀' },
    { id: 'pm14', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', text: 'Widziałem, jak uśmiechałaś się do telefonu w kawiarni. Mam nadzieję, że ten uśmiech był przynajmniej trochę dla mnie. ☕', reaction: 'Przestań mnie obserwować... 🧢' },
    { id: 'pm15', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', text: 'Odłożyłem na górnej półce księgarni tomik poezji, który pachnie dokładnie jak ten deszczowy wieczór. Drzwi są otwarte. 🕯️', reaction: 'Może kiedyś zajrzę po książkę...' },
    { id: 'pm16', sender: 'joe', name: 'Nieznany Numer 🧢', avatar: 'assets/char-joe.jpg', text: 'Ktoś dziś krzywo na Ciebie spojrzał na deptaku. Nie przejmuj się — już więcej nie pojawi się w Twojej dzielnicy. 🖤', reaction: 'Joe, nie rób nic szalonego!' },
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
      headline: 'Czarne róże bez podpisu w korytarzu! Czy ktoś próbuje zdobyć serce naszej księżniczki po swojemu?',
      body: 'Pokojówki znalazły nad ranem elegancki bukiet ciemnych róż i stare pierwsze wydanie romansu. Karta była podpisana tylko jedną literą: „J.”. Caitlyn miała już przejrzeć nagrania z monitoringu.',
      hot: 'Tajemnica tygodnia!'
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
    }
  ];

  // -------------------- PETS & PET FOOD STORE (AI GENERATED PNG SPRITES!) --------------------
  const PETS = [
    { id: 'bird', name: 'Błękitny Ptaszek', species: 'Ptaszek', unlockLevel: 1, price: 60, img: 'assets/pet-bird.png', portraitBg: 'radial-gradient(circle at 45% 35%, #5fd3ff 0%, #1d579e 70%, #0f254f 100%)', maxBonus: 5, stagePos: { right: '10px', bottom: '14px', size: '104px', anim: 'pet-float' } },
    { id: 'chameleon', name: 'Kameleon Pascalito', species: 'Kameleon', unlockLevel: 3, price: 120, img: 'assets/pet-chameleon.png', portraitBg: 'radial-gradient(circle at 45% 35%, #84f59f 0%, #1d7548 70%, #0c3322 100%)', maxBonus: 5, stagePos: { right: '10px', bottom: '12px', size: '106px', anim: 'pet-bob' } },
    { id: 'puppy', name: 'Królewski Szczeniaczek', species: 'Szczeniaczek', unlockLevel: 5, price: 200, img: 'assets/pet-puppy.png', portraitBg: 'radial-gradient(circle at 45% 35%, #ffe6b3 0%, #9c5b34 70%, #3d1d14 100%)', maxBonus: 5, stagePos: { right: '8px', bottom: '10px', size: '112px', anim: 'pet-bob' } },
    { id: 'kitten', name: 'Biały Kotek Królewski', species: 'Kotek', unlockLevel: 7, price: 290, img: 'assets/pet-kitten.png', portraitBg: 'radial-gradient(circle at 45% 35%, #ffd6ec 0%, #8f4779 70%, #361333 100%)', maxBonus: 5, stagePos: { right: '10px', bottom: '10px', size: '104px', anim: 'pet-bob' } },
    { id: 'fawn', name: 'Leśny Jelonek', species: 'Jelonek', unlockLevel: 9, price: 380, img: 'assets/pet-fawn.png', portraitBg: 'radial-gradient(circle at 45% 35%, #ffdfb3 0%, #637a3a 70%, #1f331c 100%)', maxBonus: 5, stagePos: { right: '6px', bottom: '10px', size: '116px', anim: 'pet-bob' } },
    { id: 'tiger', name: 'Tygrysek Rajś', species: 'Tygrys', unlockLevel: 11, price: 520, img: 'assets/pet-tiger.png', portraitBg: 'radial-gradient(circle at 45% 35%, #ffd280 0%, #9e4314 70%, #3b130c 100%)', maxBonus: 5, stagePos: { right: '6px', bottom: '10px', size: '118px', anim: 'pet-bob' } }
  ];

  const PET_FOODS = [
    { id: 'crumbs', name: 'Lekki Przysmak', icon: '🍪', price: 4, hunger: 5, happiness: 2, desc: '+5 najedzenia, +2 zadowolenia' },
    { id: 'berries', name: 'Królewskie Owoce', icon: '🍓', price: 10, hunger: 25, happiness: 5, desc: '+25 najedzenia, +5 zadowolenia' },
    { id: 'gourmet', name: 'Karma Królewska Gourmet', icon: '🥩', price: 18, hunger: 45, happiness: 12, desc: '+45 najedzenia, +12 zadowolenia' }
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
    { id: 'ig74', author: 'violet', text: 'Wypielęgnowane rączki i zero zadrapań... No tak, przecież Ty tylko przebierasz się na baliki 🙄🥊', replies: [{ text: 'I świetnie na tym zarabiam 👑✨', exp: 6 }, { text: 'Przynajmniej mam nienaganny styl! 💅', exp: 6 }] }
  ];
  // Oznacz klasyczne flirciarskie komentarze Mamusi i Caitlyn jako odblokowywane od Etapu 3 (Poziom Bliskości >= 90 rep!)
  IG_COMMENTS.forEach((c) => {
    if ((c.author === 'mommy' || c.author === 'caitlyn') && !c.minStage) {
      c.minStage = 3;
    }
  });

  // -------------------- INTELIGENTNE ODPOWIEDZI POSTACI NA OPIS POSTA NA INSTAGRAMIE! --------------------
  function buildCaptionAwareComment(author, rawCaption, stage = 1) {
    const clean = String(rawCaption || '').trim().replace(/\s+/g, ' ');
    if (!clean) return null;
    const low = clean.toLowerCase();
    const snippet = clean.length > 52 ? clean.slice(0, 49).trim() + '...' : clean;
    const isClose = stage >= 3;

    // Przed Poziomem Bliskości (< 90 rep): Mamusia i Caitlyn reagują elegancko i przyjacielsko, bez mocnego flirtu!
    if (!isClose && (author === 'mommy' || author === 'caitlyn')) {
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
      const arr = author === 'mommy' ? politeMommy : politeCaitlyn;
      const reps = author === 'mommy'
        ? [{ text: 'Dziękuję bardzo, cieszę się że się podoba! ✨', rep: 7 }, { text: 'Uwielbiam dzielić się swoimi stylizacjami! 🌸', rep: 5 }]
        : [{ text: 'Dziękuję za miłe słowo, Caitlyn!', rep: 6, risky: false, safe: true }, { text: 'Bardzo mi miło, pozdrawiam!', rep: 5, risky: false, safe: true }];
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
        ]
      };
      const arr = generic[author] || generic.mommy;
      text = arr[Math.floor(Math.random() * arr.length)];
    }
    if (!text && author === 'violet') {
      text = `„${snippet}” — serio? Zobaczymy, czy będziesz taka pewna siebie, gdy znów skrzyżujemy drogi! 🥊🙄`;
    }

    const repliesMap = { mommy: mommyReplies, caitlyn: caitlynReplies, gertruda: gertrudaReplies, joe: joeReplies, violet: violetReplies };
    return {
      id: 'cap_' + author + '_' + Date.now(),
      author,
      text,
      replies: repliesMap[author] || mommyReplies
    };
  }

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

  return {
    GAME_VERSION,
    CHANGELOG,
    BACKDROPS,
    RELATIONSHIP_STAGES,
    VIP_RELATIONSHIP_TIERS,
    VIP_INTIMATE_GESTURES,
    getRelationshipStage,
    getVipRelationshipTier,
    MOMMY_DIALOGUES,
    MOMMY_TASKS,
    MOMMY_STORY_QUESTS,
    DATE_LOCATIONS,
    BLIND_DATES,
    VIP_SPECIAL_QUESTS,
    CAITLYN_FLIRTS,
    CAITLYN_TASKS,
    JOE_DIALOGUES,
    JOE_SIGHTINGS,
    JOE_100_EVENT,
    VIOLET_TAUNTS,
    VIOLET_TASKS,
    PHONE_MESSAGES,
    GOSSIP_ARTICLES,
    PETS,
    PET_FOODS,
    IG_AVATAR_PRESETS,
    IG_COMMENTS,
    buildCaptionAwareComment,
    WHEEL_SLICES,
    HORSES
  };
})();
