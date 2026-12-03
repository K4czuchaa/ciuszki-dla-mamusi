// ============================================================================
// CIUSZKI DLA MAMUSI — WORLD DATA, QUESTS, PET FOOD, INSTAGRAM & 5-HORSE RACE
// ============================================================================
// Sugar Mommy: 22 lata, fryzura wolf cut (ukryty opis w kodzie)
// Gertruda: Zła matka Roszpunki (ukryty opis w kodzie)
// Caitlyn: Piltover — Arcane (ukryty opis w kodzie)

window.GameWorld = (function () {
  const GAME_VERSION = '1.9.1';

  const CHANGELOG = [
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
    }
  ];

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

  // Caitlyn — 18 unikalnych dialogów! Każdy zawiera BEZPIECZNĄ opcję (safe: true, 🛡️) bez reakcji Mamusi i bez utraty reputacji!
  const CAITLYN_FLIRTS = [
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

  // -------------------- INSTAGRAM: 50 UNIKALNYCH KOMENTARZY (LOSUJE SIĘ TYLKO JEDEN NA POST!) --------------------
  const IG_COMMENTS = [
    // 22 UNIKALNE KOMENTARZE MAMUSI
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

    // 14 UNIKALNYCH KOMENTARZY CAITLYN (OD POZIOMU 3)
    { id: 'ig23', author: 'caitlyn', text: 'Wyglądasz olśniewająco... Trudno oderwać wzrok od Twojego profilu 💙✨', replies: [{ text: 'Na żywo wygląda jeszcze lepiej... napisz prywatnie 🤫💙', rep: 10, risky: true }, { text: 'Dziękuję, Pani Komisarz ✨', rep: 6, risky: false }] },
    { id: 'ig24', author: 'caitlyn', text: 'Klasa, szyk i ten błysk w piwnych oczach. Zjawiskowa stylizacja 💙', replies: [{ text: 'Specjalnie dla Ciebie dodałam ten detal... 🌙💙', rep: 11, risky: true }, { text: 'Miło to słyszeć od kogoś z takim gustem! 💫', rep: 6, risky: false }] },
    { id: 'ig25', author: 'caitlyn', text: 'Nawet w całym Piltover nie widziałam dziś równie eleganckiej kreacji 🏛️💙', replies: [{ text: 'Kiedyś zaprezentuję ją w Twoim gabinecie... 🤫', rep: 10, risky: true }, { text: 'Ogromny komplement, dziękuję! ✨', rep: 6, risky: false }] },
    { id: 'ig26', author: 'caitlyn', text: 'To zdjęcie powinno być objęte ochroną — stanowisz poważne zagrożenie dla mojego skupienia 💙', replies: [{ text: 'W takim razie oddaję się w Twoje ręce 😘💙', rep: 11, risky: true }, { text: 'Haha, dziękuję za miłe słowa! ✨', rep: 5, risky: false }] },
    { id: 'ig27', author: 'caitlyn', text: 'Niesamowite wyczucie proporcji i koloru. Zawsze imponujesz mi stylem 💙✨', replies: [{ text: 'Z Tobą u boku wyglądałabym jeszcze lepiej 🌙', rep: 10, risky: true }, { text: 'Bardzo dziękuję, Caitlyn! 💫', rep: 6, risky: false }] },
    { id: 'ig28', author: 'caitlyn', text: 'Taka gracja i spokój w kadrze — aż chciałoby się zaprosić Cię na wieczorną herbatę 🍵💙', replies: [{ text: 'Tylko we dwie, przy zamkniętych drzwiach? 🤫💙', rep: 11, risky: true }, { text: 'Chętnie, brzmi bardzo elegancko! ✨', rep: 6, risky: false }] },
    { id: 'ig29', author: 'caitlyn', text: 'Złote włosy na tym tle wyglądają jak z królewskiego obrazu olejnego 🖼️💙', replies: [{ text: 'Możesz powiesić moje zdjęcie nad biurkiem 😉💙', rep: 10, risky: true }, { text: 'Dziękuję za tak piękny komplement! ✨', rep: 5, risky: false }] },
    { id: 'ig30', author: 'caitlyn', text: 'Gdyby istniał ranking najbardziej stylowych dam w mieście, właśnie zajęłaś pierwsze miejsce 🏆💙', replies: [{ text: 'A co jest nagrodą od Pani Komisarz? 💋💙', rep: 11, risky: true }, { text: 'To zaszczyt, dziękuję! ✨', rep: 6, risky: false }] },
    { id: 'ig31', author: 'caitlyn', text: 'Nie potrafię przejść obojętnie obok tego ujęcia — absolutnie urzekające 💙🌙', replies: [{ text: 'To nie przechodź — spotkajmy się po zmroku 🤫', rep: 11, risky: true }, { text: 'Bardzo mi miło, dziękuję! 💫', rep: 6, risky: false }] },
    { id: 'ig32', author: 'caitlyn', text: 'Ten uśmiech i idealnie dobrane dodatki... masz w sobie prawdziwą magię ✨💙', replies: [{ text: 'Magię zachowuję na nasze sekretne wieczory 💙', rep: 10, risky: true }, { text: 'Dziękuję pięknie! 🌸', rep: 5, risky: false }] },
    { id: 'ig33', author: 'caitlyn', text: 'Przerwa w pracy od razu stała się przyjemniejsza, kiedy zobaczyłam ten post ☕💙', replies: [{ text: 'Mogę wpadać na Twoje przerwy częściej... 😘', rep: 10, risky: true }, { text: 'Cieszę się, że poprawiłam Ci dzień! ✨', rep: 6, risky: false }] },
    { id: 'ig34', author: 'caitlyn', text: 'Subtelny szyk i niezwykła pewność siebie — właśnie to w Tobie podziwiam 💙', replies: [{ text: 'Ciekawe, co jeszcze we mnie podziwiasz... 🤫💙', rep: 11, risky: true }, { text: 'Bardzo to doceniam, Caitlyn! ✨', rep: 6, risky: false }] },
    { id: 'ig35', author: 'caitlyn', text: 'Każdy Twój kolejny post podnosi poprzeczkę jeszcze wyżej — zachwycająca! 💫💙', replies: [{ text: 'Staram się szczególnie wtedy, gdy wiem, że patrzysz 💙', rep: 10, risky: true }, { text: 'Dziękuję za wsparcie! ✨', rep: 5, risky: false }] },
    { id: 'ig36', author: 'caitlyn', text: 'Prawdziwy klejnot pałacu... aż szkoda, że mogę tylko zostawić komentarz 💙✨', replies: [{ text: 'Nie musisz poprzestawać na komentarzu... 🌙💙', rep: 11, risky: true }, { text: 'Każde dobre słowo bardzo cieszy! 💫', rep: 6, risky: false }] },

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
    { id: 'ig50', author: 'gertruda', text: 'Naciesz się tymi serduszkami, póki możesz — niedługo znowu sprawdzę Twoją formę! ⚔️🖤', replies: [{ text: 'Czekam spokojnie, moja korona ani drgnie 👑', exp: 5 }, { text: 'Dzięki za zapowiedź, będę gotowa! 🛡️', exp: 5 }] }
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

  function hasSlot(equipped, slot) { return Boolean(equipped && equipped[slot]); }
  function itemHasAnyTag(itemId, tags) {
    const item = itemId && window.GameWardrobe.ITEM_MAP[itemId];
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
