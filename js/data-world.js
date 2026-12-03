// ============================================================================
// CIUSZKI DLA MAMUSI — WORLD DATA, QUESTS, PET FOOD, INSTAGRAM & 5-HORSE RACE
// ============================================================================
// Sugar Mommy: 22 lata, fryzura wolf cut (ukryty opis w kodzie)
// Gertruda: Zła matka Roszpunki (ukryty opis w kodzie)
// Caitlyn: Piltover — Arcane (ukryty opis w kodzie)

window.GameWorld = (function () {
  const GAME_VERSION = '1.6.1';

  const CHANGELOG = [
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
        { text: 'Tylko i wyłącznie dla Ciebie, Mamusiu... chcesz zobaczyć bliżej? 💋', rep: 12, tokens: 5, reply: 'Mmm, dokładnie taką odpowiedź chciałam usłyszeć. Masz tu 5 biletów do kasyna, moja grzeczna gwiazdko.' },
        { text: 'Po prostu lubię wyglądać perfekcyjnie każdego dnia.', rep: 4, tokens: 0, reply: 'Pewność siebie jest urocza, ale pamiętaj, kto finansuje ten cały blask.' },
        { text: 'To moja sprawa, nie muszę się tłumaczyć.', rep: -6, tokens: 0, reply: 'Oho, pazurki? Lepiej uważaj z takim tonem, bo szybko zakręcę kurek.' }
      ]
    },
    {
      id: 'md2',
      line: 'Zastanawiam się, co bardziej pobudza moją wyobraźnię — diamenty na Twojej szyi, czy to, co masz pod tą sukienką...',
      options: [
        { text: 'Jeśli będziesz dziś dla mnie hojna, przekonasz się po kolacji... ✨', rep: 14, tokens: 5, reply: 'Oj, igrasz z ogniem, kochanie — i uwielbiam to. Łap 5 biletów, wygraj dla mnie coś pięknego!' },
        { text: 'Diamenty zawsze są najlepszym przyjacielem dziewczyny.', rep: 3, tokens: 0, reply: 'Dyplomatycznie. Ale następnym razem chcę usłyszeć coś odważniejszego.' },
        { text: 'Zajmijmy się lepiej modą, a nie żartami.', rep: -5, tokens: 0, reply: 'Jaka z Ciebie nagle skromnisia... Trochę mnie to rozczarowało.' }
      ]
    },
    {
      id: 'md3',
      line: 'Właśnie przelałam małą fortunę na Twoją kartę. Jak zamierzasz mi się dzisiaj odwdzięczyć, złotko?',
      options: [
        { text: 'Prywatny pokaz w koronkowej bieliźnie tylko dla Twoich oczu? 🔥', rep: 15, tokens: 5, reply: 'Mój Boże, wiesz dokładnie, jak podnieść mi ciśnienie. Bierz 5 biletów do kasyna, zasłużyłaś!' },
        { text: 'Wybiorę najpiękniejszą suknię i będę Twoją dumą na salonach.', rep: 5, tokens: 0, reply: 'Bardzo ładnie, chociaż liczyłam na odrobinę więcej pikanterii.' },
        { text: 'Dziękuję, ale nic nie obiecuję.', rep: -7, tokens: 0, reply: 'Niewdzięczność w ogóle do Ciebie nie pasuje, kochanie.' }
      ]
    },
    {
      id: 'md4',
      line: 'Wszyscy w sali patrzą na Ciebie z zazdrością, ale tylko ja wiem, jak słodko szepczesz, gdy nikt nie słyszy...',
      options: [
        { text: 'Niech patrzą... bo na koniec wieczoru i tak należę tylko do Ciebie. 😘', rep: 13, tokens: 5, reply: 'Ach, rozpuszczasz mnie tymi słowami! Masz 5 biletów, baw się dobrze, śliczna.' },
        { text: 'Lubię być w centrum uwagi.', rep: 4, tokens: 0, reply: 'Wiem o tym, gwiazdo. Dlatego tak dobrze do mnie pasujesz.' },
        { text: 'Przesadzasz, po prostu dobrze wyglądam.', rep: -5, tokens: 0, reply: 'Chłodny prysznic? Nieładnie tak zgrywać niedostępną wobec mnie.' }
      ]
    },
    {
      id: 'md5',
      line: 'Mam ochotę na szampana, ciemny pokój i Ciebie w tych zabójczych szpilkach... Co Ty na to?',
      options: [
        { text: 'Nalej dwa kieliszki, już idę — i nie każ mi długo czekać... 🥂', rep: 14, tokens: 5, reply: 'Uwielbiam tę Twoją iskierkę! Masz 5 biletów na rozgrzewkę przed naszym wieczorem.' },
        { text: 'Brzmi miło, może później po zakupach.', rep: 3, tokens: 0, reply: 'Zawsze praktyczna. No dobrze, poczekam... chwilę.' },
        { text: 'Dziś nie mam nastroju na takie propozycje.', rep: -6, tokens: 0, reply: 'Szkoda. Mam nadzieję, że szybko odzyskasz humor.' }
      ]
    }
  ];

  const MOMMY_TASKS = [
    {
      id: 'mt_boudoir',
      title: 'Prywatny Pokaz w Buduarze',
      desc: 'Mamusia chce zobaczyć Cię dziś w kuszącej, zmysłowej odsłonie. Zadbaj o każdy detal — nie zawiedź mnie!',
      requirements: [
        { label: 'Załóż seksowną bieliznę', check: eq => hasSlot(eq, 'lingerie') && hasTag(eq, 'seksowny') },
        { label: 'Dobierz szpilki lub buty na obcasie', check: eq => hasSlot(eq, 'shoes') },
        { label: 'Załóż naszyjnik oraz kolczyki', check: eq => hasSlot(eq, 'necklace') && hasSlot(eq, 'earrings') },
        { label: 'Wybierz blond fryzurę z przedziałkiem', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'mt_fairy_princess',
      title: 'Królewska Wróżka na Bal',
      desc: 'Dzisiaj marzę o magii! Stwórz stylizację łączącą baśniową księżniczkę i blask wróżek z bajki.',
      requirements: [
        { label: 'Załóż całą sukienkę księżniczki lub górę i dół sukienki', check: eq => hasSlot(eq, 'fullDress') || (hasSlot(eq, 'dressTop') && hasSlot(eq, 'dressBottom')) },
        { label: 'Dodaj Skrzydła Wróżek', check: eq => hasSlot(eq, 'wings') },
        { label: 'Załóż dodatek do włosów', check: eq => hasSlot(eq, 'hairAcc') },
        { label: 'Załóż buty oraz naszyjnik lub kolczyki', check: eq => hasSlot(eq, 'shoes') && (hasSlot(eq, 'necklace') || hasSlot(eq, 'earrings')) }
      ]
    },
    {
      id: 'mt_luxury_chic',
      title: 'Milionerka na Zakupach',
      desc: 'Wychodzimy na luksusowy deptak! Chcę widzieć klasę, elegancką kurtkę, okulary i dopracowane dodatki.',
      requirements: [
        { label: 'Załóż koszulkę oraz spodnie lub spódnicę', check: eq => hasSlot(eq, 'top') && hasSlot(eq, 'bottom') },
        { label: 'Narzuć elegancką kurtkę lub żakiet', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Załóż okulary przeciwsłoneczne', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Dobierz dodatek na rękę oraz buty', check: eq => hasSlot(eq, 'handAcc') && hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_disney_royal',
      title: 'Królewski Blask Pałacu',
      desc: 'Pokaż mi, że zasługujesz na tytuł mojej jedynej księżniczki. Sięgnij po coś z Królewskiej Garderoby!',
      requirements: [
        { label: 'Użyj przynajmniej jednego elementu z Królewskiej Garderoby', check: eq => hasCategory(eq, 'krolewska') },
        { label: 'Załóż fryzurę oraz dodatek do włosów', check: eq => hasSlot(eq, 'hair') && hasSlot(eq, 'hairAcc') },
        { label: 'Dodaj naszyjnik, kolczyki oraz dodatek na rękę', check: eq => hasSlot(eq, 'necklace') && hasSlot(eq, 'earrings') && hasSlot(eq, 'handAcc') },
        { label: 'Dobierz pasujące buty', check: eq => hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'mt_midnight_glam',
      title: 'Wieczorna Pokusa w Czerni lub Szkarłacie',
      desc: 'Dziś wieczorem idziemy na zamknięte przyjęcie VIP. Ma być odważnie, luksusowo i nieprzyzwoicie pięknie.',
      requirements: [
        { label: 'Załóż wieczorowy lub seksowny strój główny', check: eq => (hasSlot(eq, 'fullDress') || (hasSlot(eq, 'top') && hasSlot(eq, 'bottom'))) && (hasTag(eq, 'wieczorowy') || hasTag(eq, 'seksowny')) },
        { label: 'Dodaj bieliznę pod spód', check: eq => hasSlot(eq, 'lingerie') },
        { label: 'Załóż szpilki, naszyjnik i kolczyki', check: eq => hasSlot(eq, 'shoes') && hasSlot(eq, 'necklace') && hasSlot(eq, 'earrings') },
        { label: 'Ułóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'mt_custom_ballgown',
      title: 'Autorska Suknia Księżniczki',
      desc: 'Zamiast gotowej sukni, skomponuj własną kreację z oddzielnej góry sukienki i balowego dołu!',
      requirements: [
        { label: 'Załóż Górę sukienki', check: eq => hasSlot(eq, 'dressTop') },
        { label: 'Dobierz Dół sukienki', check: eq => hasSlot(eq, 'dressBottom') },
        { label: 'Dodaj dodatek do włosów oraz dodatek na rękę', check: eq => hasSlot(eq, 'hairAcc') && hasSlot(eq, 'handAcc') },
        { label: 'Załóż buty i naszyjnik', check: eq => hasSlot(eq, 'shoes') && hasSlot(eq, 'necklace') }
      ]
    }
  ];

  const MOMMY_STORY_QUESTS = [
    {
      id: 'msq_opera',
      title: 'Królewski Bal Maskowy w Operze',
      location: 'Wielka Opera Królewska — Loża VIP',
      intro: '„Kochanie, dziś wieczorem mamy prywatną lożę w Wielkiej Operze. Cała elita będzie patrzeć wyłącznie na nas. Chcę, żebyś wyglądała jak prawdziwa bajkowa księżniczka — w balowej sukni, biżuterii i królewskich dodatkach!”',
      epilogue: 'Gdy przekraczacie próg złotej loży, szmer zachwytu cichnie. Mamusia delikatnie obejmuje Cię w talii i szepcze do ucha: „Wszyscy myślą, że to opera jest dziś główną atrakcją... nie mają pojęcia, że przyszłam tu tylko po to, by podziwiać Ciebie.”',
      requirements: [
        { label: 'Pełna suknia balowa lub królewska', check: eq => hasSlot(eq, 'fullDress') && (hasTag(eq, 'balowy') || hasTag(eq, 'ksiezniczka')) },
        { label: 'Fryzura oraz dodatek do włosów', check: eq => hasSlot(eq, 'hair') && hasSlot(eq, 'hairAcc') },
        { label: 'Komplet biżuterii: naszyjnik i kolczyki', check: eq => hasSlot(eq, 'necklace') && hasSlot(eq, 'earrings') },
        { label: 'Dodatek na rękę oraz eleganckie buty', check: eq => hasSlot(eq, 'handAcc') && hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'msq_yacht',
      title: 'Nocny Rejs Prywatnym Jachtem',
      location: 'Luksusowy Jacht „Złota Róża” na Riwierze',
      intro: '„Zarezerwowałam jacht tylko dla nas dwóch, skarbie. Blask księżyca, szampan i morska bryza... Ubierz się zmysłowo, załóż coś wyjątkowego pod spód, dobierz okulary i biżuterię — tej nocy nie wracamy na ląd!”',
      epilogue: 'Na górnym pokładzie w blasku złotych lampionów Mamusia wznosi kieliszek szampana: „Za najpiękniejszą kobietę na pokładzie. Z Tobą każda noc smakuje jak czysta magia.”',
      requirements: [
        { label: 'Bielizna oraz stylowy strój główny', check: eq => hasSlot(eq, 'lingerie') && (hasSlot(eq, 'fullDress') || (hasSlot(eq, 'top') && hasSlot(eq, 'bottom'))) },
        { label: 'Kurtka, żakiet lub peleryna na morską bryzę', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Okulary, naszyjnik oraz kolczyki', check: eq => hasSlot(eq, 'glasses') && hasSlot(eq, 'necklace') && hasSlot(eq, 'earrings') },
        { label: 'Fryzura oraz szpilki', check: eq => hasSlot(eq, 'hair') && hasSlot(eq, 'shoes') }
      ]
    },
    {
      id: 'msq_fairy_gala',
      title: 'Zaczarowana Gala Sekretu Wróżek',
      location: 'Kryształowy Pawilon w Ogrodach Pałacowych',
      intro: '„Zostałyśmy zaproszone na najbardziej ekskluzywną Galę Wróżek roku! Chcę, abyś założyła olśniewające skrzydła, kreację księżniczki i lśniła jak z bajki. Pokaż im, kto tu rządzi!”',
      epilogue: 'Światła kryształowych żyrandoli odbijają się od Twoich skrzydeł, a flesze aparatów nie przestają błyskać. Mamusia uśmiecha się dumnie: „Perfekcyjna. Zawsze wiedziałam, że jesteś moim najcenniejszym skarbem.”',
      requirements: [
        { label: 'Skrzydła Wróżek', check: eq => hasSlot(eq, 'wings') },
        { label: 'Suknia księżniczki', check: eq => hasSlot(eq, 'fullDress') || (hasSlot(eq, 'dressTop') && hasSlot(eq, 'dressBottom')) },
        { label: 'Fryzura oraz dodatek do włosów', check: eq => hasSlot(eq, 'hair') && hasSlot(eq, 'hairAcc') },
        { label: 'Naszyjnik, kolczyki oraz buty', check: eq => hasSlot(eq, 'necklace') && hasSlot(eq, 'earrings') && hasSlot(eq, 'shoes') }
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

  // Caitlyn — takie same mechaniki jak u Mamusi (+5 biletów za świetną odpowiedź w dialogu!)
  const CAITLYN_FLIRTS = [
    {
      id: 'cf1',
      line: 'Zawsze myślałam, że jestem mistrzynią skupienia... dopóki nie pojawiłaś się Ty w tych swoich złotych lokach. Mam nadzieję, że nikt nas tu nie widzi.',
      options: [
        { text: 'Sekretne spotkania smakują najlepiej, Pani Komisarz... 💙', rep: 14, tokens: 5, reply: 'Caitlyn uśmiecha się delikatnie: „Jesteś niezwykle niebezpieczna dla mojej reputacji... Masz tu 5 biletów do kasyna, śliczna.”' },
        { text: 'Twoja obecność też działa na mnie rozpraszająco, Caitlyn.', rep: 8, tokens: 0, reply: '„Cieszę się, że nie jestem w tym sama. Jesteś dziś zachwycająca.”' },
        { text: 'Lepiej nie ryzykować, zostańmy ostrożne.', rep: -4, tokens: 0, reply: '„Rozsądnie... choć czasem chciałabym zapomnieć o całej ostrożności.”' }
      ]
    },
    {
      id: 'cf2',
      line: 'W całym mieście nie ma nikogo o takim spojrzeniu jak Twoje piwne oczy. Gdyby nie moje obowiązki, porwałabym Cię na dach ratusza już teraz.',
      options: [
        { text: 'Więc rzuć obowiązki na godzinę i porwij mnie... ✨', rep: 15, tokens: 5, reply: 'Caitlyn całuje Cię w wierzch dłoni: „Z Tobą łamanie zasad przychodzi mi zbyt łatwo. Łap 5 biletów na nasze wspólne szaleństwo!”' },
        { text: 'Brzmi jak doskonały plan na nasz następny sekretny wieczór.', rep: 9, tokens: 0, reply: '„Trzymam Cię za słowo. Będę odliczać każdą minutę.”' },
        { text: 'Jesteś urocza, kiedy tak mówisz.', rep: 3, tokens: 0, reply: '„Mówię zupełnie poważnie, kochanie.”' }
      ]
    },
    {
      id: 'cf3',
      line: 'Mamusia myśli, że ma Cię na wyłączność, prawda? Ciekawe, co by powiedziała, gdyby wiedziała, o kim naprawdę myślisz przed snem...',
      options: [
        { text: 'Ciii... to pozostanie naszą słodką tajemnicą, Caitlyn. 🤫💙', rep: 16, tokens: 5, reply: '„Uwielbiam nasze tajemnice. Bierz te 5 biletów i obiecaj, że jeszcze dziś się zobaczymy.”' },
        { text: 'Nie kuś losu, bo jeszcze wykraczesz!', rep: 6, tokens: 0, reply: '„Spokojnie, zadbałam o dyskrecję... przynajmniej w większości.”' },
        { text: 'Nie porównuj się z nią.', rep: -6, tokens: 0, reply: '„Masz rację, przepraszam. Nie powinnam była zaczynać tego tematu.”' }
      ]
    }
  ];

  const CAITLYN_TASKS = [
    {
      id: 'ct_piltover_elegance',
      title: 'Dyskretna Elegancja Piltover',
      desc: 'Spotkamy się w mojej ulubionej herbaciarni w górnym mieście. Ubierz się wytwornie i z klasą!',
      requirements: [
        { label: 'Załóż elegancki żakiet lub kurtkę', check: eq => hasSlot(eq, 'jacket') },
        { label: 'Dobierz koszulkę i dół albo całą sukienkę', check: eq => hasSlot(eq, 'fullDress') || (hasSlot(eq, 'top') && hasSlot(eq, 'bottom')) },
        { label: 'Dodaj naszyjnik i kolczyki', check: eq => hasSlot(eq, 'necklace') && hasSlot(eq, 'earrings') },
        { label: 'Załóż buty oraz ułóż fryzurę', check: eq => hasSlot(eq, 'shoes') && hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'ct_secret_evening',
      title: 'Tajemnicza Schadzka o Zmierzchu',
      desc: 'Czekam na tarasie z widokiem na zatokę. Załóż coś romantycznego lub wieczorowego — chcę zapamiętać ten widok na długo.',
      requirements: [
        { label: 'Załóż całą sukienkę lub górę i dół sukienki', check: eq => hasSlot(eq, 'fullDress') || (hasSlot(eq, 'dressTop') && hasSlot(eq, 'dressBottom')) },
        { label: 'Załóż okulary dla niepoznaki', check: eq => hasSlot(eq, 'glasses') },
        { label: 'Dodaj dodatek na rękę oraz buty', check: eq => hasSlot(eq, 'handAcc') && hasSlot(eq, 'shoes') },
        { label: 'Ułóż fryzurę', check: eq => hasSlot(eq, 'hair') }
      ]
    },
    {
      id: 'ct_midnight_secret',
      title: 'Tylko Między Nami',
      desc: 'Dziś wieczorem nikogo nie ma w rezydencji... Zaskocz mnie czymś zmysłowym i niezwykle kobiecym.',
      requirements: [
        { label: 'Załóż bieliznę lub seksowną stylizację', check: eq => hasSlot(eq, 'lingerie') || hasTag(eq, 'seksowny') },
        { label: 'Dodaj szpilki oraz kolczyki', check: eq => hasSlot(eq, 'shoes') && hasSlot(eq, 'earrings') },
        { label: 'Załóż naszyjnik lub dodatek do włosów', check: eq => hasSlot(eq, 'necklace') || hasSlot(eq, 'hairAcc') },
        { label: 'Wybierz fryzurę', check: eq => hasSlot(eq, 'hair') }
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
