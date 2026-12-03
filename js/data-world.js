// ============================================================================
// CIUSZKI DLA MAMUSI — WORLD DATA, QUESTS, PET FOOD, INSTAGRAM & 5-HORSE RACE
// ============================================================================
// Sugar Mommy: 22 lata, fryzura wolf cut (ukryty opis w kodzie)
// Gertruda: Zła matka Roszpunki (ukryty opis w kodzie)
// Caitlyn: Piltover — Arcane (ukryty opis w kodzie)

window.GameWorld = (function () {
  const GAME_VERSION = '1.7.0';

  const CHANGELOG = [
    {
      version: '1.7.0',
      date: '2026-12-03',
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
      date: '2026-12-03',
      title: 'Eksport i Import Zapisu Gry',
      changes: [
        'Dodano w ⚙️ Ustawieniach Gry pełny Eksport i Import zapisu (pobieranie/wczytywanie pliku .json oraz kopiowanie i wklejanie kodu zapisu), dzięki czemu łatwo przeniesiesz swój postęp na hosting lub inne urządzenie.'
      ]
    },
    {
      version: '1.6.0',
      date: '2026-12-03',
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
      date: '2026-12-03',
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
      date: '2026-12-02',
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
      date: '2026-12-02',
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
      date: '2026-12-02',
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
      date: '2026-12-02',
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

  const MOMMY_DIALOGUES = [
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
    }
  ];

  // WYMAGANIA MAMUSI: 1 rzecz na 1 wymaganie, maksymalnie 4 wymagania na quest!
  // Góry i doły sukienek są w pełni zaliczane do stroju galowego!
  const MOMMY_TASKS = [
    {
      id: 'mt_boudoir',
      title: 'Prywatny Pokaz w Buduarze',
      desc: 'Mamusia chce zobaczyć Cię dziś w kuszącej, zmysłowej odsłonie. Zadbaj o każdy detal!',
      requirements: [
        { label: 'Załóż seksowną bieliznę', check: eq => hasSlot(eq, 'lingerie') && hasTag(eq, 'seksowny') },
        { label: 'Załóż buty na obcasie', check: eq => hasSlot(eq, 'shoes') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Wybierz blond fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'mt_fairy_princess',
      title: 'Królewska Wróżka na Bal',
      desc: 'Dzisiaj marzę o magii! Stwórz bajkową stylizację wróżki i księżniczki.',
      requirements: [
        { label: 'Załóż strój galowy: suknię, górę lub dół sukienki', check: eq => hasGalaOutfit(eq) },
        { label: 'Załóż Skrzydła Wróżek', check: eq => hasSlot(eq, 'wings') },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_luxury_chic',
      title: 'Milionerka na Zakupach',
      desc: 'Wychodzimy na luksusowy deptak! Chcę widzieć klasę, szyk i perfekcyjne dodatki.',
      requirements: [
        { label: 'Załóż koszulkę', check: eq => hasSlot(eq, 'top') },
        { label: 'Załóż elegancką kurtkę lub żakiet', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Załóż okulary', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż dodatek na rękę', check: eq => hasSlot(eq, 'handAcc') }
      ]
    },
    {
      id: 'mt_disney_royal',
      title: 'Królewski Blask Pałacu',
      desc: 'Pokaż mi, że zasługujesz na tytuł mojej jedynej księżniczki. Sięgnij po coś z Królewskiej Garderoby!',
      requirements: [
        { label: 'Załóż kreację z Królewskiej Garderoby', check: eq => hasCategory(eq, 'krolewska') },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_midnight_glam',
      title: 'Wieczorna Pokusa VIP',
      desc: 'Dziś wieczorem idziemy na zamknięte przyjęcie galowe. Ma być elegancko i olśniewająco!',
      requirements: [
        { label: 'Załóż strój galowy lub wieczorowy', check: eq => hasGalaOutfit(eq) || hasTag(eq, 'wieczorowy') },
        { label: 'Załóż bieliznę', check: eq => hasSlot(eq, 'lingerie') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż szpilki', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_custom_ballgown',
      title: 'Autorska Suknia Księżniczki',
      desc: 'Skomponuj własną galową kreację z oddzielnej góry sukienki i balowego dołu!',
      requirements: [
        { label: 'Załóż Górę sukienki', check: eq => hasSlot(eq, 'dressTop') },
        { label: 'Załóż Dół sukienki', check: eq => hasSlot(eq, 'dressBottom') },
        { label: 'Załóż dodatek na rękę', check: eq => hasSlot(eq, 'handAcc') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_cocktail_date',
      title: 'Szampański Koktajl w Penthouse',
      desc: 'Szykujemy się na wieczór przy szampanie i błysku kryształów. Olśnij mnie!',
      requirements: [
        { label: 'Załóż strój galowy: suknię, górę lub dół sukienki', check: eq => hasGalaOutfit(eq) },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż dodatek na rękę', check: eq => hasSlot(eq, 'handAcc') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'mt_city_glam',
      title: 'Paryski Szyk na Deptaku',
      desc: 'Zrób wrażenie w modnej dzielnicy! Spodnie lub spódnica, stylowy okrycie i biżuteria.',
      requirements: [
        { label: 'Załóż spodnie lub spódnicę', check: eq => hasSlot(eq, 'bottom') },
        { label: 'Załóż kurtkę lub żakiet', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    }
  ];

  const MOMMY_STORY_QUESTS = [
    {
      id: 'msq_opera',
      title: 'Królewski Bal Maskowy w Operze',
      location: 'Wielka Opera Królewska — Loża VIP',
      intro: '„Kochanie, dziś wieczorem mamy prywatną lożę w Wielkiej Operze. Cała elita będzie patrzeć wyłącznie na nas. Chcę, żebyś wyglądała jak prawdziwa bajkowa księżniczka!”',
      epilogue: 'Gdy przekraczacie próg złotej loży, szmer zachwytu cichnie. Mamusia delikatnie obejmuje Cię w talii i szepcze do ucha: „Wszyscy myślą, że to opera jest dziś główną atrakcją... nie mają pojęcia, że przyszłam tu tylko po to, by podziwiać Ciebie.”',
      requirements: [
        { label: 'Załóż strój galowy: suknię, górę lub dół sukienki', check: eq => hasGalaOutfit(eq) },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż dodatek na rękę', check: eq => hasSlot(eq, 'handAcc') }
      ]
    },
    {
      id: 'msq_yacht',
      title: 'Nocny Rejs Prywatnym Jachtem',
      location: 'Luksusowy Jacht „Złota Róża” na Riwierze',
      intro: '„Zarezerwowałam jacht tylko dla nas dwóch, skarbie. Blask księżyca, szampan i morska bryza... Ubierz się zmysłowo — tej nocy nie wracamy na ląd!”',
      epilogue: 'Na górnym pokładzie w blasku złotych lampionów Mamusia wznosi kieliszek szampana: „Za najpiękniejszą kobietę na pokładzie. Z Tobą każda noc smakuje jak czysta magia.”',
      requirements: [
        { label: 'Załóż bieliznę', check: eq => hasSlot(eq, 'lingerie') },
        { label: 'Załóż kurtkę, żakiet lub pelerynę', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Załóż okulary', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'msq_fairy_gala',
      title: 'Zaczarowana Gala Sekretu Wróżek',
      location: 'Kryształowy Pawilon w Ogrodach Pałacowych',
      intro: '„Zostałyśmy zaproszone na najbardziej ekskluzywną Galę Wróżek roku! Chcę, abyś założyła olśniewające skrzydła, galową kreację i lśniła jak z bajki!”',
      epilogue: 'Światła kryształowych żyrandoli odbijają się od Twoich skrzydeł, a flesze aparatów nie przestają błyskać. Mamusia uśmiecha się dumnie: „Perfekcyjna. Zawsze wiedziałam, że jesteś moim najcenniejszym skarbem.”',
      requirements: [
        { label: 'Załóż Skrzydła Wróżek', check: eq => hasSlot(eq, 'wings') },
        { label: 'Załóż strój galowy: suknię, górę lub dół sukienki', check: eq => hasGalaOutfit(eq) },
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
        { text: 'Przysuń się bliżej i oprzyj głowę na jej ramieniu 💕', rep: 18 },
        { text: 'Wyszeptaj pikantny komplement w trakcie seansu 🔥', rep: 22 },
        { text: 'Skup się na filmie i uśmiechnij się subtelnie 😊', rep: 10 }
      ]
    },
    {
      id: 'restauracja', name: 'Restauracja', icon: '🥂',
      sceneMommy: 'Blask świec odbija się w kieliszkach z różowym szampanem. Mamusia patrzy na Ciebie z zachwytem: „Przy Tobie nawet najdroższy deser nie jest dość słodki.”',
      sceneCaitlyn: 'Caitlyn zarezerwowała ukryty stolik na tarasie z widokiem na rozświetlone miasto. „Z dala od wszystkich oczu możemy wreszcie pobyć tylko we dwie.”',
      choices: [
        { text: 'Wznieś toast za kolejne niezapomniane noce 🥂', rep: 20 },
        { text: 'Dotknij jej dłoni ponad stołem i spójrz głęboko w oczy ✨', rep: 24 },
        { text: 'Pochwal wykwintne menu i atmosferę 🌹', rep: 12 }
      ]
    },
    {
      id: 'pokaz_mody', name: 'Pokaz mody', icon: '✨',
      sceneMommy: 'Flesze fotografów błyskają, gdy zasiadacie w pierwszym rzędzie. „Żadna modelka na wybiegu nie ma w sobie połowy Twojego uroku, kochanie.”',
      sceneCaitlyn: 'Caitlyn podziwia projekty w eleganckim granacie i złocie, ale co chwilę zerka w Twoją stronę z delikatnym uśmiechem.',
      choices: [
        { text: 'Pozujcie razem przed aparatami w czułym uścisku 📸', rep: 22 },
        { text: 'Szepnij, że najchętniej przymierzysz coś dla niej po pokazie 💋', rep: 25 },
        { text: 'Skomentuj profesjonalnie najnowszą kolekcję 👗', rep: 12 }
      ]
    },
    {
      id: 'spacer', name: 'Spacer', icon: '🌙',
      sceneMommy: 'Ciepły wieczorny wiatr niesie zapach róż. Mamusia zakłada Ci kosmyk blond włosów za ucho i zatrzymuje się pod świetlistą pergolą.',
      sceneCaitlyn: 'Z dala od zgiełku pałacu Caitlyn zdejmuje oficjalną maskę. Jej głos staje się cichy i czuły, gdy idziecie ramię w ramię w blasku latarni.',
      choices: [
        { text: 'Zatrzymaj się i podaruj jej namiętny pocałunek pod księżycem 💋', rep: 25 },
        { text: 'Spleć Wasze palce i opowiedz jej o swoich marzeniach 🌸', rep: 18 },
        { text: 'Podziwiaj cicho gwiazdy i nocny ogród ⭐', rep: 11 }
      ]
    },
    {
      id: 'park_rozrywki', name: 'Park rozrywki', icon: '🎡',
      sceneMommy: 'Na samym szczycie diabelskiego młyna wagonik zatrzymuje się na chwilę, a światła całego miasta lśnią pod Waszymi stopami!',
      sceneCaitlyn: 'Caitlyn na strzelnicy bez wysiłku trafia w sam środek tarczy i z dumnym uśmiechem wręcza Ci wygraną maskotkę.',
      choices: [
        { text: 'Wykorzystaj chwilę sam na sam na szczycie diabelskiego młyna 🎡', rep: 24 },
        { text: 'Śmiej się beztrosko i zróbcie pamiątkowe zdjęcie 💖', rep: 18 },
        { text: 'Kupcie razem słodką watę cukrową 🍭', rep: 12 }
      ]
    },
    {
      id: 'teatr', name: 'Teatr', icon: '🎭',
      sceneMommy: 'Kurtyna opada przy gromkich brawach, a Mamusia przyciąga Cię bliżej w aksamitnej loży: „Najlepszy dramat dopiero przed nami, kochanie.”',
      sceneCaitlyn: 'Caitlyn uwielbia sztukę i wyrafinowane intrygi — w przerwie spektaklu zaprasza Cię na balkon z widokiem na nocną panoramę.',
      choices: [
        { text: 'Zostańcie na balkonie dłużej, zapominając o drugim akcie 🌙', rep: 23 },
        { text: 'Oprzyj dłoń na jej kolanie i poślij jej uwodzicielskie spojrzenie ✨', rep: 21 },
        { text: 'Porozmawiajcie o spektaklu przy lampce wina 🍷', rep: 13 }
      ]
    }
  ];

  // Caitlyn — takie same mechaniki jak u Mamusi (+2 bilety za świetną odpowiedź w dialogu, bogata pula rozmów!)
  const CAITLYN_FLIRTS = [
    {
      id: 'cf1',
      line: 'Zawsze myślałam, że jestem mistrzynią skupienia... dopóki nie pojawiłaś się Ty w tych swoich złotych lokach. Mam nadzieję, że nikt nas tu nie widzi.',
      options: [
        { text: 'Sekretne spotkania smakują najlepiej, Pani Komisarz... 💙', rep: 14, tokens: 2, reply: 'Caitlyn uśmiecha się delikatnie: „Jesteś niezwykle niebezpieczna dla mojej reputacji... Masz tu 2 bilety do kasyna, śliczna.”' },
        { text: 'Twoja obecność też działa na mnie rozpraszająco, Caitlyn.', rep: 8, tokens: 0, reply: '„Cieszę się, że nie jestem w tym sama. Jesteś dziś zachwycająca.”' },
        { text: 'Lepiej nie ryzykować, zostańmy ostrożne.', rep: -4, tokens: 0, reply: '„Rozsądnie... choć czasem chciałabym zapomnieć o całej ostrożności.”' }
      ]
    },
    {
      id: 'cf2',
      line: 'W całym mieście nie ma nikogo o takim spojrzeniu jak Twoje piwne oczy. Gdyby nie moje obowiązki, porwałabym Cię na dach ratusza już teraz.',
      options: [
        { text: 'Więc rzuć obowiązki na godzinę i porwij mnie... ✨', rep: 15, tokens: 2, reply: 'Caitlyn całuje Cię w wierzch dłoni: „Z Tobą łamanie zasad przychodzi mi zbyt łatwo. Łap 2 bilety na nasze wspólne szaleństwo!”' },
        { text: 'Brzmi jak doskonały plan na nasz następny sekretny wieczór.', rep: 9, tokens: 0, reply: '„Trzymam Cię za słowo. Będę odliczać każdą minutę.”' },
        { text: 'Jesteś urocza, kiedy tak mówisz.', rep: 3, tokens: 0, reply: '„Mówię zupełnie poważnie, kochanie.”' }
      ]
    },
    {
      id: 'cf3',
      line: 'Mamusia myśli, że ma Cię na wyłączność, prawda? Ciekawe, co by powiedziała, gdyby wiedziała, o kim naprawdę myślisz przed snem...',
      options: [
        { text: 'Ciii... to pozostanie naszą słodką tajemnicą, Caitlyn. 🤫💙', rep: 16, tokens: 2, reply: '„Uwielbiam nasze tajemnice. Bierz te 2 bilety i obiecaj, że jeszcze dziś się zobaczymy.”' },
        { text: 'Nie kuś losu, bo jeszcze wykraczesz!', rep: 6, tokens: 0, reply: '„Spokojnie, zadbałam o dyskrecję... przynajmniej w większości.”' },
        { text: 'Nie porównuj się z nią.', rep: -6, tokens: 0, reply: '„Masz rację, przepraszam. Nie powinnam była zaczynać tego tematu.”' }
      ]
    },
    {
      id: 'cf4',
      line: 'Zaparzyłam dla nas rzadką herbatę z górnego miasta w moim prywatnym gabinecie. Drzwi już zamknięte na klucz...',
      options: [
        { text: 'Zamknięte drzwi i Ty w granatowym mundurze? Nie odmówię... 💙🔥', rep: 15, tokens: 2, reply: 'Caitlyn rumieni się lekko: „Zawsze wiesz, jak mnie rozbroić. Masz 2 bilety, moja słodka pokuso.”' },
        { text: 'Chętnie napiję się herbaty w spokoju.', rep: 7, tokens: 0, reply: '„Wspaniale. Z dala od zgiełku możemy porozmawiać bez masek.”' },
        { text: 'A co jeśli ktoś zapuka do gabinetu?', rep: -4, tokens: 0, reply: '„Nie martw się, kazałam nie przeszkadzać... choć rozumiem Twoje obawy.”' }
      ]
    },
    {
      id: 'cf5',
      line: 'Znalazłam na biurku Twoją jedwabną wstążkę z wczorajszego wieczoru. Zatrzymałam ją bliżej serca niż jakiekolwiek akta.',
      options: [
        { text: 'Zostawiłam ją celowo — żebyś miała powód znów mnie wezwać. ✨💙', rep: 15, tokens: 2, reply: '„Sprytna jesteś... i skuteczna! Bierz 2 bilety, a wstążkę oddam Ci osobiście.”' },
        { text: 'Dobrze, że trafiła w Twoje ręce, a nie kogoś innego.', rep: 8, tokens: 0, reply: '„Pilnuję Twoich sekretów lepiej niż skarbca Piltover.”' },
        { text: 'Mogłaś ją po prostu odesłać przez posłańca.', rep: -5, tokens: 0, reply: '„Chciałam zobaczyć Cię osobiście... myślałam, że Ty mnie też.”' }
      ]
    },
    {
      id: 'cf6',
      line: 'Cały dzień rozwiązywałam skomplikowane śledztwo, a jedyną zagadką, której nie umiem rozgryźć, jest to, jak skradłaś mi serce.',
      options: [
        { text: 'Aresztuj mnie, Pani Komisarz — poddaję się bez walki... 😘💙', rep: 16, tokens: 2, reply: 'Caitlyn śmieje się cicho i przyciąga Cię za talię: „Dożywocie przy moim boku! Masz 2 bilety, skarbie.”' },
        { text: 'Niektóre zagadki lepiej po prostu przeżywać.', rep: 8, tokens: 0, reply: '„Mądre słowa. Z Tobą każda chwila jest bezcenna.”' },
        { text: 'Może powinnaś wrócić do swoich raportów.', rep: -6, tokens: 0, reply: '„Zimna jak zwykle... no dobrze, nie zatrzymuję Cię.”' }
      ]
    },
    {
      id: 'cf7',
      line: 'Księżyc nad balkonem wygląda dziś niesamowicie, ale wolałabym podziwiać światło odbijające się w Twojej sukni.',
      options: [
        { text: 'Podejdź bliżej, w półmroku zobaczysz jeszcze więcej detali... 🌙💙', rep: 14, tokens: 2, reply: '„Kusisz mnie niemożliwie... Masz tu 2 bilety, nie mogę oderwać od Ciebie wzroku.”' },
        { text: 'Cieszę się, że moja stylizacja Ci się podoba!', rep: 7, tokens: 0, reply: '„Zawsze masz nienaganny gust, bez wyjątku.”' },
        { text: 'Trochę tu chłodno, wracajmy do środka.', rep: -3, tokens: 0, reply: '„Oczywiście, oddam Ci swój płaszcz, żebyś nie zmarzła.”' }
      ]
    },
    {
      id: 'cf8',
      line: 'Podobno w kasynie nikt nie potrafi zachować kamiennej twarzy tak dobrze jak ja... dopóki nie staniesz obok mojego stolika.',
      options: [
        { text: 'Bo przy mnie serce zawsze zdradza Twoje karty, Caitlyn... 🃏💙', rep: 15, tokens: 2, reply: '„Trafiłaś w dziesiątkę, jak zwykle. Masz 2 bilety — zagraj dziś dla mnie!”' },
        { text: 'Następnym razem usiądę po Twojej stronie stołu.', rep: 8, tokens: 0, reply: '„Wtedy wygraną mamy w kieszeni.”' },
        { text: 'Musisz więcej ćwiczyć blefowanie.', rep: -4, tokens: 0, reply: '„Przy Tobie żaden trening nie pomaga...”' }
      ]
    },
    {
      id: 'cf9',
      line: 'Gdybym mogła cofnąć czas do dnia, kiedy pierwszy raz weszłaś do mojej sali, i tak pozwoliłabym Ci zawrócić mi w głowie.',
      options: [
        { text: 'A ja znów przeszłabym obok Ciebie tylko po to, byś mnie zatrzymała. 💖💙', rep: 15, tokens: 2, reply: 'Caitlyn chwyta Twoją dłoń: „Wiesz, jak trafić prosto w serce. Łap 2 bilety, śliczna!”' },
        { text: 'To było naprawdę pamiętne spotkanie.', rep: 7, tokens: 0, reply: '„Pamiętam nawet kolor sukienki, którą miałaś wtedy na sobie.”' },
        { text: 'Nie bądź taka sentymentalna.', rep: -5, tokens: 0, reply: '„Tylko przy Tobie pozwalam sobie na odrobinę czułości...”' }
      ]
    },
    {
      id: 'cf10',
      line: 'W całym Piltover mówią o tajemniczej blond piękności, która podbiła pałac. Nie mają pojęcia, że woli moje towarzystwo po zmroku.',
      options: [
        { text: 'Niech plotkują dalej — nasze noce należą tylko do nas. 🤫✨', rep: 16, tokens: 2, reply: '„Dokładnie tak! Masz 2 bilety do kasyna, moja mała wspólniczko.”' },
        { text: 'Dyskrecja to nasza najmocniejsza strona.', rep: 7, tokens: 0, reply: '„I dlatego tak idealnie do siebie pasujemy.”' },
        { text: 'Uważaj, bo ściany mają uszy.', rep: -4, tokens: 0, reply: '„Sprawdziłam korytarz dwa razy — ale doceniam czujność.”' }
      ]
    },
    {
      id: 'cf11',
      line: 'Zarezerwowałam prywatną lożę w ogrodach zimowych. Tylko szum fontanny, szafir nocnego nieba i my dwie. Przyjdziesz?',
      options: [
        { text: 'Dla Ciebie wymknę się choćby o północy, Caitlyn... 🌌💙', rep: 15, tokens: 2, reply: '„Będę czekać przy szafirowej bramie! Weź te 2 bilety na dobry początek wieczoru.”' },
        { text: 'Brzmi spokojnie i elegancko — chętnie wpadnę.', rep: 8, tokens: 0, reply: '„Cudownie. Dopilnuję, by nikt nam nie przeszkadzał.”' },
        { text: 'Zobaczę, czy znajdę wolną chwilę.', rep: -5, tokens: 0, reply: '„Rozumiem... daj znać, jeśli zmienisz zdanie.”' }
      ]
    }
  ];

  // WYMAGANIA CAITLYN: 1 rzecz na 1 wymaganie, max 4 wymagania!
  const CAITLYN_TASKS = [
    {
      id: 'ct_piltover_elegance',
      title: 'Dyskretna Elegancja Piltover',
      desc: 'Spotkamy się w mojej ulubionej herbaciarni w górnym mieście. Ubierz się wytwornie i z klasą!',
      requirements: [
        { label: 'Załóż elegancki żakiet lub kurtkę', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Załóż strój galowy lub elegancką koszulkę', check: eq => hasGalaOutfit(eq) || hasSlot(eq, 'top') },
        { label: 'Załóż naszyjnik', check: eq => hasSlot(eq, 'necklace') },
        { label: 'Załóż buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'ct_secret_evening',
      title: 'Tajemnicza Schadzka o Zmierzchu',
      desc: 'Czekam na tarasie z widokiem na zatokę. Załóż coś galowego lub wieczorowego — chcę zapamiętać ten widok na długo.',
      requirements: [
        { label: 'Załóż strój galowy: suknię, górę lub dół sukienki', check: eq => hasGalaOutfit(eq) },
        { label: 'Załóż okulary dla niepoznaki', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Załóż dodatek na rękę', check: eq => hasSlot(eq, 'handAcc') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'ct_midnight_secret',
      title: 'Tylko Między Nami',
      desc: 'Dziś wieczorem nikogo nie ma w rezydencji... Zaskocz mnie czymś zmysłowym i niezwykle kobiecym.',
      requirements: [
        { label: 'Załóż bieliznę', check: eq => hasSlot(eq, 'lingerie') },
        { label: 'Załóż szpilki', check: eq => hasSlot(eq, 'shoes') },
        { label: 'Załóż kolczyki', check: eq => hasSlot(eq, 'earrings') },
        { label: 'Załóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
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
    { id: 'berries', name: 'Królewskie Owoce', icon: '🍓', price: 10, hunger: 25, happiness: 5, desc: '+25 najedzenia, +5 zadowolenia' },
    { id: 'gourmet', name: 'Karma Królewska Gourmet', icon: '🥩', price: 18, hunger: 45, happiness: 12, desc: '+45 najedzenia, +12 zadowolenia' }
  ];

  // -------------------- INSTAGRAM CHARACTER COMMENTS & INTERACTIONS --------------------
  const IG_COMMENTS = {
    mommy: [
      {
        text: 'Mój Boże, ten look rozgrzewa lepiej niż szampan... Zostaw ten strój na wieczór tylko dla mnie 💋🔥',
        replies: [
          { text: 'Wszystko dla Ciebie, Mamusiu... już się nie przebieram 😘', rep: 10 },
          { text: 'Cieszę się, że Ci się podoba! ✨', rep: 5 }
        ]
      },
      {
        text: 'Wszyscy mogą tylko patrzeć i zazdrościć — moja najpiękniejsza blond księżniczka 👑💖',
        replies: [
          { text: 'Przy Tobie zawsze lśnię najmocniej 💕', rep: 9 },
          { text: 'Dziękuję kochanie! 🥂', rep: 5 }
        ]
      },
      {
        text: 'Ta figura i te detale... chyba zaraz przeleję Ci premię na kolejne zakupy 💎✨',
        replies: [
          { text: 'Odwdzięczę Ci się po stokroć tej nocy 🔥', rep: 11 },
          { text: 'Zawsze wiesz, jak poprawić mi humor 💖', rep: 6 }
        ]
      }
    ],
    caitlyn: [
      {
        text: 'Wyglądasz olśniewająco... Trudno oderwać wzrok od Twojego profilu 💙✨',
        replies: [
          { text: 'Na żywo wygląda jeszcze lepiej... napisz prywatnie 🤫💙', rep: 10, risky: true },
          { text: 'Dziękuję, Pani Komisarz ✨', rep: 6, risky: false }
        ]
      },
      {
        text: 'Klasa, szyk i ten błysk w piwnych oczach. Zjawiskowa stylizacja 💙',
        replies: [
          { text: 'Specjalnie dla Ciebie dodałam ten detal... 🌙💙', rep: 11, risky: true },
          { text: 'Miło to słyszeć od kogoś z takim gustem! 💫', rep: 6, risky: false }
        ]
      }
    ],
    gertruda: [
      {
        text: 'Pff, znowu te same złote włoski i pozowanie? Zobaczymy, czy w pojedynku będziesz równie pewna siebie 🖤',
        replies: [
          { text: 'Zazdrość źle wpływa na cerę, Gertrudo 💅✨', exp: 5 },
          { text: 'Zawsze jestem gotowa Cię pokonać ⚔️', exp: 5 }
        ]
      },
      {
        text: 'Ładna sukienka, szkoda tylko, że i tak nigdy nie dorównasz prawdziwej klasie 🙄',
        replies: [
          { text: 'Liczba serduszek mówi co innego, kochanie 😘', exp: 5 },
          { text: 'Dzięki za podbicie zasięgów! 📸', exp: 5 }
        ]
      }
    ]
  };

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

  function hasSlot(equipped, slot) { return Boolean(equipped && equipped[slot]); }
  // Góry sukienek (dressTop) i doły sukienek (dressBottom) są w pełni zaliczane do stroju galowego!
  function hasGalaOutfit(equipped) {
    return hasSlot(equipped, 'fullDress') || hasSlot(equipped, 'dressTop') || hasSlot(equipped, 'dressBottom');
  }
  function hasTag(equipped, tag) {
    if (!equipped) return false;
    return Object.values(equipped).some(id => {
      const item = window.GameWardrobe.ITEM_MAP[id];
      return item && item.tags && item.tags.includes(tag);
    });
  }
  function hasCategory(equipped, catId) {
    if (!equipped) return false;
    return Object.values(equipped).some(id => {
      const item = window.GameWardrobe.ITEM_MAP[id];
      return item && item.category === catId;
    });
  }

  return {
    GAME_VERSION,
    CHANGELOG,
    BACKDROPS,
    MOMMY_DIALOGUES,
    MOMMY_TASKS,
    MOMMY_STORY_QUESTS,
    DATE_LOCATIONS,
    CAITLYN_FLIRTS,
    CAITLYN_TASKS,
    PETS,
    PET_FOODS,
    IG_COMMENTS,
    WHEEL_SLICES,
    HORSES
  };
})();
