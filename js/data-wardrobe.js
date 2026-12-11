// ============================================================================
// CIUSZKI DLA MAMUSI — MEGA EXPANDED WARDROBE CATALOG (v1.6)
// +5 nowych ubrań w KAŻDEJ z 18 kategorii (łącznie ponad 180 kreacji!)
// Usunięto "Wysoki Kucyk Barbie"; wszystkie fryzury są wyłącznie blond z przedziałkiem!
// ============================================================================

window.GameWardrobe = (function () {
  const CATEGORIES = [
    { id: 'koszulki', name: 'Koszulki', icon: '👚', slot: 'top' },
    { id: 'kurtki', name: 'Kurtki', icon: '🧥', slot: 'jacket' },
    { id: 'gory_sukienek', name: 'Góry sukienek', icon: '🎀', slot: 'dressTop' },
    { id: 'spodnie', name: 'Spodnie', icon: '👖', slot: 'bottom' },
    { id: 'spodnice', name: 'Spódnice', icon: '🩰', slot: 'bottom' },
    { id: 'doly_sukienek', name: 'Doły sukienek', icon: '👗', slot: 'dressBottom' },
    { id: 'cale_sukienki', name: 'Całe sukienki', icon: '👸', slot: 'fullDress' },
    { id: 'fryzury', name: 'Fryzury', icon: '👱‍♀️', slot: 'hair' }, // (wyłącznie blond, przedziałek na środku)
    { id: 'okulary', name: 'Okulary', icon: '🕶️', slot: 'glasses' },
    { id: 'dodatki_reka', name: 'Dodatki na rękę', icon: '👜', slot: 'handAcc' },
    { id: 'naszyjniki', name: 'Naszyjniki', icon: '📿', slot: 'necklace' },
    { id: 'kolczyki', name: 'Kolczyki', icon: '💎', slot: 'earrings' },
    { id: 'buty', name: 'Buty', icon: '👠', slot: 'shoes' },
    { id: 'dodatki_wlosy', name: 'Dodatki do włosów', icon: '👑', slot: 'hairAcc' },
    { id: 'skrzydla', name: 'Skrzydła Wróżek', icon: '🦋', slot: 'wings' }, // (Barbie i Sekret Wróżek)
    { id: 'bielizna', name: 'Bielizna', icon: '💋', slot: 'lingerie' }, // (w tym seksowna bielizna)
    { id: 'krolewska', name: 'Królewska Garderoba', icon: '🏰', slot: 'mixed' }, // (stroje księżniczek Disneya)
    { id: 'premium', name: 'Garderoba Premium', icon: '💠', slot: 'mixed', requiresPremium: true, unlockDiamonds: 100 }
  ];

  const ITEMS = [
    // ======================== 1. KOSZULKI (+5 NOWYCH + WARIANTY!) ========================
    { id: 'top_silk_blush', category: 'koszulki', slot: 'top', name: 'Jedwabny top pudrowy róż', price: 17, tags: ['casual', 'elegancki', 'rozowy'], style: { type: 'camisole', c1: '#ffd6e6', c2: '#e38ab0', trim: '#fff4fa' }, variants: [
      { id: 'default', label: 'Pudrowy Róż', swatch: '#f5a6c7' },
      { id: 'noir', label: 'Czarny Jedwab', swatch: '#2b2133', style: { c1: '#3a2d45', c2: '#120d17', trim: '#e6be68' }, tags: ['czarny'] },
      { id: 'emerald', label: 'Szmaragd', swatch: '#2ea873', style: { c1: '#74e6b0', c2: '#1a7a50', trim: '#fff0b8' }, tags: ['zielony'] }
    ] },
    { id: 'top_pearl_crop', category: 'koszulki', slot: 'top', name: 'Perłowy crop-top z bufkami', price: 22, tags: ['elegancki', 'bialy', 'romantyczny'], style: { type: 'puffTop', c1: '#ffffff', c2: '#dfe5f2', trim: '#f5d78c' }, variants: [
      { id: 'default', label: 'Perłowa Biel', swatch: '#f5f7fc' },
      { id: 'rose', label: 'Różana Satyna', swatch: '#ff9ec4', style: { c1: '#ffd0e3', c2: '#d45a8e', trim: '#ffe9a6' }, tags: ['rozowy'] },
      { id: 'sky', label: 'Błękit Nieba', swatch: '#8fd2ff', style: { c1: '#cceeff', c2: '#4d92d9', trim: '#ffffff' }, tags: ['niebieski'] }
    ] },
    { id: 'top_velvet_noir', category: 'koszulki', slot: 'top', name: 'Czarny welurowy top z dekoltem', price: 19, tags: ['wieczorowy', 'czarny', 'seksowny'], style: { type: 'vneckTop', c1: '#33283b', c2: '#140f1a', trim: '#e0b868' }, variants: [
      { id: 'default', label: 'Czarny Welur', swatch: '#281f30' },
      { id: 'ruby', label: 'Rubinowy', swatch: '#c91c45', style: { c1: '#e0315b', c2: '#6e0b22', trim: '#ffe085' }, tags: ['czerwony'] },
      { id: 'plum', label: 'Śliwkowy', swatch: '#7c36b0', style: { c1: '#a85ce0', c2: '#44156b', trim: '#f5d78c' }, tags: ['fioletowy'] }
    ] },
    { id: 'top_champagne_halter', category: 'koszulki', slot: 'top', name: 'Szampański top wiązany na szyi', price: 20, tags: ['elegancki', 'zloty', 'wieczorowy'], style: { type: 'halter', c1: '#ffe9c2', c2: '#d4a359', trim: '#fff6de' }, variants: [
      { id: 'default', label: 'Szampański', swatch: '#f2ca7e' },
      { id: 'crimson', label: 'Szkarłatny', swatch: '#d6204b', style: { c1: '#eb3b64', c2: '#7a0c26', trim: '#ffe28a' }, tags: ['czerwony'] },
      { id: 'noir', label: 'Czarny Atłas', swatch: '#251d2b', style: { c1: '#382c42', c2: '#110c17', trim: '#f0c766' }, tags: ['czarny'] }
    ] },
    { id: 'top_lavender_offshoulder', category: 'koszulki', slot: 'top', name: 'Lawendowa hiszpanka z falbaną', price: 18, tags: ['romantyczny', 'fioletowy', 'casual'], style: { type: 'offShoulder', c1: '#e4ceff', c2: '#9c72d9', trim: '#f7ecff' } },
    { id: 'top_ruby_wrap', category: 'koszulki', slot: 'top', name: 'Rubinowa bluzka kopertowa', price: 22, tags: ['seksowny', 'czerwony', 'wieczorowy'], style: { type: 'vneckTop', c1: '#d9264d', c2: '#7a0c26', trim: '#ffd980' } },
    { id: 'top_emerald_silk', category: 'koszulki', slot: 'top', name: 'Szmaragdowy jedwabny top halter', price: 20, tags: ['elegancki', 'zielony', 'wieczorowy'], style: { type: 'halter', c1: '#6be3a8', c2: '#197a50', trim: '#fff3b8' } },
    { id: 'top_sky_corset', category: 'koszulki', slot: 'top', name: 'Błękitny gorsetowy top z kokardką', price: 23, tags: ['romantyczny', 'niebieski', 'casual'], style: { type: 'puffTop', c1: '#c4ecff', c2: '#559de0', trim: '#ffffff' } },
    // +5 NOWYCH KOSZULEK
    { id: 'top_rose_gold_sequin', category: 'koszulki', slot: 'top', name: 'Cekinowy top różowe złoto', price: 23, tags: ['wieczorowy', 'rozowy', 'zloty', 'seksowny'], style: { type: 'camisole', c1: '#ffd2d9', c2: '#d97894', trim: '#ffe9a8' } },
    { id: 'top_sapphire_halter', category: 'koszulki', slot: 'top', name: 'Szafirowy satynowy halter Piltover', price: 22, tags: ['elegancki', 'niebieski', 'wieczorowy'], style: { type: 'halter', c1: '#8fc5ff', c2: '#1d4d9c', trim: '#ffe28a' } },
    { id: 'top_ivory_bardot', category: 'koszulki', slot: 'top', name: 'Kremowa hiszpanka z koronką', price: 20, tags: ['romantyczny', 'bialy', 'elegancki'], style: { type: 'offShoulder', c1: '#fff9f2', c2: '#e3d0c1', trim: '#f2ca78' } },
    { id: 'top_amethyst_velvet', category: 'koszulki', slot: 'top', name: 'Ametystowy welurowy top V-neck', price: 22, tags: ['wieczorowy', 'fioletowy', 'seksowny'], style: { type: 'vneckTop', c1: '#9e54d6', c2: '#461570', trim: '#ffe2f2' } },
    { id: 'top_peach_organza', category: 'koszulki', slot: 'top', name: 'Brzoskwiniowa bluzka z organzy', price: 19, tags: ['romantyczny', 'casual', 'rozowy'], style: { type: 'puffTop', c1: '#ffd9c2', c2: '#e38868', trim: '#fff6eb' } },
    // +5 NOWYCH KOSZULEK (v2.13.0)
    { id: 'top_teal_lagoon_silk', category: 'koszulki', slot: 'top', name: 'Morski jedwabny top z połyskiem', price: 21, tags: ['elegancki', 'niebieski', 'zielony', 'wieczorowy'], style: { type: 'camisole', c1: '#6be6db', c2: '#0f7378', trim: '#fff2c2' } },
    { id: 'top_coral_sunset_halter', category: 'koszulki', slot: 'top', name: 'Koralowy top halter Zachód Słońca', price: 22, tags: ['romantyczny', 'czerwony', 'casual'], style: { type: 'halter', c1: '#ff967a', c2: '#bf3626', trim: '#fff3d4' } },
    { id: 'top_forest_velvet_vneck', category: 'koszulki', slot: 'top', name: 'Leśny welurowy top z dekoltem V', price: 22, tags: ['elegancki', 'zielony', 'wieczorowy'], style: { type: 'vneckTop', c1: '#2b7a52', c2: '#0b2e1d', trim: '#f2cb6e' } },
    { id: 'top_indigo_bardot', category: 'koszulki', slot: 'top', name: 'Granatowa hiszpanka Nocnego Nieba', price: 21, tags: ['wieczorowy', 'niebieski', 'romantyczny'], style: { type: 'offShoulder', c1: '#4260b8', c2: '#131d4a', trim: '#e8f4ff' } },
    { id: 'top_rosegold_puff', category: 'koszulki', slot: 'top', name: 'Satynowa bluzka z bufkami Różowe Złoto', price: 24, tags: ['elegancki', 'rozowe_zloto', 'rozowy', 'zloty'], style: { type: 'puffTop', c1: '#f5bfb0', c2: '#bd6d60', trim: '#fff2e8' } },

    // ======================== 2. KURTKI (+5 NOWYCH + WARIANTY!) ========================
    { id: 'jkt_ivory_blazer', category: 'kurtki', slot: 'jacket', name: 'Kremowy żakiet ze złotymi guzikami', price: 26, tags: ['elegancki', 'bialy', 'formalny'], style: { type: 'blazer', c1: '#fff8ee', c2: '#decbb3', trim: '#d9a441' }, variants: [
      { id: 'default', label: 'Kremowy', swatch: '#f5e8d5' },
      { id: 'noir', label: 'Czarny VIP', swatch: '#221b29', style: { c1: '#352a3f', c2: '#110c17', trim: '#f0c766' }, tags: ['czarny'] },
      { id: 'blush', label: 'Pudrowy Róż', swatch: '#f7adc9', style: { c1: '#ffd0e2', c2: '#c96890', trim: '#ffe69e' }, tags: ['rozowy'] }
    ] },
    { id: 'jkt_rose_bolero', category: 'kurtki', slot: 'jacket', name: 'Różane bolerko z futerkiem', price: 24, tags: ['romantyczny', 'rozowy', 'ksiezniczka'], style: { type: 'bolero', c1: '#f7b2cd', c2: '#c96b92', trim: '#fff4f8' } },
    { id: 'jkt_noir_leather', category: 'kurtki', slot: 'jacket', name: 'Czarna ramoneska ze złotym zamkiem', price: 29, tags: ['czarny', 'seksowny', 'casual'], style: { type: 'moto', c1: '#352a3d', c2: '#120e16', trim: '#e8c166' }, variants: [
      { id: 'default', label: 'Czarna Skóra', swatch: '#231b29' },
      { id: 'crimson', label: 'Bordowa', swatch: '#b81a40', style: { c1: '#d92852', c2: '#63091f', trim: '#ffe085' }, tags: ['czerwony'] },
      { id: 'pearl', label: 'Biała Perła', swatch: '#f0f3fa', style: { c1: '#ffffff', c2: '#cfd8eb', trim: '#e8c166' }, tags: ['bialy'] }
    ] },
    { id: 'jkt_piltover_cape', category: 'kurtki', slot: 'jacket', name: 'Granatowy płaszczyk ze złotym haftem', price: 31, tags: ['elegancki', 'niebieski', 'formalny'], style: { type: 'blazer', c1: '#24407d', c2: '#0f1a38', trim: '#e6b85c' } },
    { id: 'jkt_champagne_fur', category: 'kurtki', slot: 'jacket', name: 'Luksusowe futerko szampańskie', price: 32, tags: ['elegancki', 'zloty', 'wieczorowy'], style: { type: 'furCoat', c1: '#fff3db', c2: '#d9b589', trim: '#ffe6a3' }, variants: [
      { id: 'default', label: 'Szampańskie', swatch: '#f5dcad' },
      { id: 'snow', label: 'Śnieżnobiałe', swatch: '#f5f8ff', style: { c1: '#ffffff', c2: '#d5dff2', trim: '#ffffff' }, tags: ['bialy'] },
      { id: 'noir', label: 'Czarne Norki', swatch: '#261e2e', style: { c1: '#3a2f45', c2: '#120d17', trim: '#e8c166' }, tags: ['czarny'] }
    ] },
    { id: 'jkt_burgundy_velvet', category: 'kurtki', slot: 'jacket', name: 'Bordowy aksamitny żakiet VIP', price: 30, tags: ['wieczorowy', 'czerwony', 'seksowny'], style: { type: 'blazer', c1: '#a81c40', c2: '#4d081a', trim: '#f0c766' }, variants: [
      { id: 'default', label: 'Bordowy', swatch: '#9c1738' },
      { id: 'emerald', label: 'Szmaragdowy', swatch: '#1e8a58', style: { c1: '#2ca36b', c2: '#0c3d26', trim: '#f5d27a' }, tags: ['zielony'] },
      { id: 'sapphire', label: 'Szafirowy', swatch: '#2458b8', style: { c1: '#3d74db', c2: '#11255c', trim: '#f5d27a' }, tags: ['niebieski'] }
    ] },
    // +5 NOWYCH KURTEK
    { id: 'jkt_blush_tweed', category: 'kurtki', slot: 'jacket', name: 'Paryski różowy żakiet tweedowy', price: 29, tags: ['elegancki', 'rozowy', 'formalny'], style: { type: 'blazer', c1: '#ffbfd8', c2: '#cc6894', trim: '#ffe7a3' } },
    { id: 'jkt_emerald_velvet', category: 'kurtki', slot: 'jacket', name: 'Szmaragdowy żakiet aksamitny', price: 30, tags: ['elegancki', 'zielony', 'wieczorowy'], style: { type: 'blazer', c1: '#238a5a', c2: '#0d422a', trim: '#f5d27a' } },
    { id: 'jkt_pearl_bolero', category: 'kurtki', slot: 'jacket', name: 'Śnieżnobiałe bolerko ślubne z perłami', price: 25, tags: ['ksiezniczka', 'bialy', 'romantyczny'], style: { type: 'bolero', c1: '#ffffff', c2: '#dfe5f2', trim: '#fff4d4' } },
    { id: 'jkt_crimson_moto', category: 'kurtki', slot: 'jacket', name: 'Szkarłatna lakierowana ramoneska', price: 30, tags: ['czerwony', 'seksowny', 'casual'], style: { type: 'moto', c1: '#c4183f', c2: '#5c081c', trim: '#ffe085' } },
    { id: 'jkt_lavender_fur', category: 'kurtki', slot: 'jacket', name: 'Lawendowe miękkie futerko wieczorowe', price: 31, tags: ['fioletowy', 'romantyczny', 'wieczorowy'], style: { type: 'furCoat', c1: '#ebd4ff', c2: '#a072cf', trim: '#ffffff' } },
    // +5 NOWYCH KURTEK (v2.13.0)
    { id: 'jkt_caramel_cashmere', category: 'kurtki', slot: 'jacket', name: 'Karmelowy żakiet kaszmirowy couture', price: 31, tags: ['elegancki', 'zloty', 'formalny'], style: { type: 'blazer', c1: '#d9a472', c2: '#7a4a24', trim: '#fff0c2' } },
    { id: 'jkt_teal_velvet_blazer', category: 'kurtki', slot: 'jacket', name: 'Morski aksamitny żakiet wieczorowy', price: 31, tags: ['elegancki', 'niebieski', 'zielony', 'wieczorowy'], style: { type: 'blazer', c1: '#1d8a8a', c2: '#09383c', trim: '#f5d27a' } },
    { id: 'jkt_plum_fur_couture', category: 'kurtki', slot: 'jacket', name: 'Śliwkowe futerko operowe VIP', price: 33, tags: ['fioletowy', 'wieczorowy', 'seksowny'], style: { type: 'furCoat', c1: '#7a308c', c2: '#2d0b38', trim: '#ffe6b3' } },
    { id: 'jkt_rosegold_moto', category: 'kurtki', slot: 'jacket', name: 'Ramoneska metaliczna Różowe Złoto', price: 32, tags: ['rozowe_zloto', 'seksowny', 'casual'], style: { type: 'moto', c1: '#ebb09e', c2: '#9c5244', trim: '#fff3e6' } },
    { id: 'jkt_sage_silk_bolero', category: 'kurtki', slot: 'jacket', name: 'Szałwiowe jedwabne bolerko balowe', price: 27, tags: ['zielony', 'romantyczny', 'ksiezniczka'], style: { type: 'bolero', c1: '#b5d9bd', c2: '#558764', trim: '#fff8e6' } },
    { id: 'jkt_gift_gertruda_gold', category: 'kurtki', slot: 'jacket', name: '⚔️ Złote Futerko Zwyciężczyni od Gertrudy', price: 0, characterGiftFrom: 'gertruda', giftHint: 'Prezent od Gertrudy (wygrany pojedynek z Gertrudą)', tags: ['zloty', 'elegancki', 'wieczorowy', 'ksiezniczka'], style: { type: 'furCoat', c1: '#ffe89e', c2: '#c48820', trim: '#fff6d6' } },

    // ======================== 3. GÓRY SUKIENEK (+5 NOWYCH + WARIANTY!) ========================
    { id: 'dtop_rose_corset', category: 'gory_sukienek', slot: 'dressTop', name: 'Gorset Różanej Księżniczki', price: 23, tags: ['ksiezniczka', 'rozowy', 'romantyczny', 'galowy', 'balowy', 'wieczorowy', 'elegancki'], style: { type: 'princessBodice', c1: '#ff9ec4', c2: '#d64b84', trim: '#ffe69e', puff: true }, variants: [
      { id: 'default', label: 'Różany', swatch: '#ff9ec4' },
      { id: 'sky', label: 'Błękitny', swatch: '#7cc8ff', style: { c1: '#bce6ff', c2: '#488fd9', trim: '#ffffff' }, tags: ['niebieski'] },
      { id: 'gold', label: 'Złoty', swatch: '#f5cc68', style: { c1: '#ffeb99', c2: '#cc8f24', trim: '#fff7d4' }, tags: ['zloty'] }
    ] },
    { id: 'dtop_ice_crystal', category: 'gory_sukienek', slot: 'dressTop', name: 'Błękitny gorset z kryształkami', price: 25, tags: ['ksiezniczka', 'niebieski', 'elegancki', 'galowy', 'balowy', 'wieczorowy'], style: { type: 'princessBodice', c1: '#b8e4ff', c2: '#559ee0', trim: '#ffffff', puff: false } },
    { id: 'dtop_gold_baroque', category: 'gory_sukienek', slot: 'dressTop', name: 'Złoty gorset balowy z odkrytymi ramionami', price: 26, tags: ['ksiezniczka', 'zloty', 'wieczorowy', 'galowy', 'balowy', 'elegancki'], style: { type: 'princessBodice', c1: '#ffe68c', c2: '#d49a2a', trim: '#fff7d4', offShoulder: true } },
    { id: 'dtop_lavender_lace', category: 'gory_sukienek', slot: 'dressTop', name: 'Lawendowy gorset sznurowany wstążką', price: 24, tags: ['ksiezniczka', 'fioletowy', 'romantyczny', 'galowy', 'balowy', 'wieczorowy', 'elegancki'], style: { type: 'princessBodice', c1: '#d9b5ff', c2: '#8953c7', trim: '#ffd6e9', laced: true } },
    { id: 'dtop_emerald_royal', category: 'gory_sukienek', slot: 'dressTop', name: 'Szmaragdowy gorset z perłami', price: 25, tags: ['ksiezniczka', 'zielony', 'elegancki', 'galowy', 'balowy', 'wieczorowy'], style: { type: 'princessBodice', c1: '#85ebb0', c2: '#1f8a54', trim: '#fff4bd', offShoulder: true } },
    // +5 NOWYCH GÓR SUKIENEK
    { id: 'dtop_ruby_velvet', category: 'gory_sukienek', slot: 'dressTop', name: 'Rubinowy gorset królewski ze sznurowaniem', price: 26, tags: ['ksiezniczka', 'czerwony', 'wieczorowy', 'galowy', 'balowy', 'elegancki'], style: { type: 'princessBodice', c1: '#e02f58', c2: '#7a0d27', trim: '#ffe494', laced: true } },
    { id: 'dtop_pearl_swan', category: 'gory_sukienek', slot: 'dressTop', name: 'Perłowy gorset Łabędziej Księżniczki', price: 26, tags: ['ksiezniczka', 'bialy', 'elegancki', 'galowy', 'balowy', 'wieczorowy'], style: { type: 'princessBodice', c1: '#ffffff', c2: '#d8e0f5', trim: '#ffe599', offShoulder: true } },
    { id: 'dtop_midnight_star', category: 'gory_sukienek', slot: 'dressTop', name: 'Granatowy gorset Gwiezdnej Nocy', price: 28, tags: ['ksiezniczka', 'niebieski', 'wieczorowy', 'galowy', 'balowy', 'elegancki'], style: { type: 'princessBodice', c1: '#3d5db8', c2: '#121d4a', trim: '#ffe699', puff: false } },
    { id: 'dtop_peach_fairy', category: 'gory_sukienek', slot: 'dressTop', name: 'Brzoskwiniowy gorset z bufkami', price: 24, tags: ['ksiezniczka', 'rozowy', 'romantyczny', 'galowy', 'balowy', 'wieczorowy', 'elegancki'], style: { type: 'princessBodice', c1: '#ffd2b8', c2: '#e07a5f', trim: '#fff2d6', puff: true } },
    { id: 'dtop_noir_baroque', category: 'gory_sukienek', slot: 'dressTop', name: 'Czarny barokowy gorset ze złotem', price: 28, tags: ['czarny', 'seksowny', 'wieczorowy', 'galowy', 'balowy', 'elegancki'], style: { type: 'princessBodice', c1: '#35263d', c2: '#100a14', trim: '#f2ca68', laced: true } },
    // +5 NOWYCH GÓR SUKIENEK (v2.13.0)
    { id: 'dtop_teal_lagoon', category: 'gory_sukienek', slot: 'dressTop', name: 'Turkusowy gorset Morskiej Nimfy', price: 27, tags: ['ksiezniczka', 'niebieski', 'zielony', 'balowy', 'galowy', 'elegancki'], style: { type: 'princessBodice', c1: '#59ded8', c2: '#117075', trim: '#ffe8a3', offShoulder: true } },
    { id: 'dtop_rosegold_lace', category: 'gory_sukienek', slot: 'dressTop', name: 'Koronkowy gorset Różowego Złota', price: 28, tags: ['ksiezniczka', 'rozowe_zloto', 'rozowy', 'balowy', 'galowy', 'elegancki'], style: { type: 'princessBodice', c1: '#f5bca8', c2: '#b86858', trim: '#fff2e6', laced: true } },
    { id: 'dtop_wine_velvet', category: 'gory_sukienek', slot: 'dressTop', name: 'Głęboki winny gorset balowy', price: 27, tags: ['czerwony', 'wieczorowy', 'balowy', 'galowy', 'elegancki'], style: { type: 'princessBodice', c1: '#8f173b', c2: '#3d0617', trim: '#f5cf72', puff: false } },
    { id: 'dtop_silver_frost', category: 'gory_sukienek', slot: 'dressTop', name: 'Srebrzysty gorset Zimowego Kryształu', price: 27, tags: ['ksiezniczka', 'bialy', 'niebieski', 'balowy', 'galowy', 'elegancki'], style: { type: 'princessBodice', c1: '#dce8f7', c2: '#7a94bd', trim: '#ffffff', offShoulder: true } },
    { id: 'dtop_coral_blossom', category: 'gory_sukienek', slot: 'dressTop', name: 'Koralowy gorset z jedwabnym haftem', price: 26, tags: ['ksiezniczka', 'czerwony', 'romantyczny', 'balowy', 'galowy', 'elegancki'], style: { type: 'princessBodice', c1: '#ff967d', c2: '#c43e2d', trim: '#fff3d4', puff: true } },

    // ======================== 4. SPODNIE (+5 NOWYCH + WARIANTY!) ========================
    { id: 'pnt_white_palazzo', category: 'spodnie', slot: 'bottom', name: 'Białe spodnie palazzo z wysokim stanem', price: 22, tags: ['elegancki', 'bialy', 'formalny'], style: { type: 'palazzo', c1: '#fffdf9', c2: '#dfd4c9', trim: '#d9a441' }, variants: [
      { id: 'default', label: 'Kremowa Biel', swatch: '#faf6ef' },
      { id: 'noir', label: 'Czarne', swatch: '#231c29', style: { c1: '#352b3d', c2: '#110c17', trim: '#e6bd63' }, tags: ['czarny'] },
      { id: 'champagne', label: 'Szampańskie', swatch: '#f2cc85', style: { c1: '#ffebc2', c2: '#c99848', trim: '#fff5d6' }, tags: ['zloty'] }
    ] },
    { id: 'pnt_noir_skinny', category: 'spodnie', slot: 'bottom', name: 'Czarne dopasowane spodnie ze złotym paskiem', price: 20, tags: ['czarny', 'seksowny', 'casual'], style: { type: 'skinny', c1: '#322838', c2: '#110d14', trim: '#e6bd63' }, variants: [
      { id: 'default', label: 'Czarne', swatch: '#231c29' },
      { id: 'pearl', label: 'Białe', swatch: '#f5f7fc', style: { c1: '#ffffff', c2: '#d4dced', trim: '#e6bd63' }, tags: ['bialy'] },
      { id: 'ruby', label: 'Bordowe', swatch: '#b51a40', style: { c1: '#d92852', c2: '#63091f', trim: '#ffe28a' }, tags: ['czerwony'] }
    ] },
    { id: 'pnt_rose_satin', category: 'spodnie', slot: 'bottom', name: 'Satynowe spodnie w kolorze pudrowego różu', price: 23, tags: ['rozowy', 'elegancki', 'casual'], style: { type: 'palazzo', c1: '#f5b8cf', c2: '#bf6c8e', trim: '#ffe5f0' } },
    { id: 'pnt_navy_tailored', category: 'spodnie', slot: 'bottom', name: 'Granatowe cygaretki Piltover', price: 24, tags: ['niebieski', 'formalny', 'elegancki'], style: { type: 'skinny', c1: '#1c2f59', c2: '#0f1a36', trim: '#e0b458' } },
    { id: 'pnt_crimson_flare', category: 'spodnie', slot: 'bottom', name: 'Bordowe dzwony z aksamitu', price: 25, tags: ['czerwony', 'seksowny', 'wieczorowy'], style: { type: 'flared', c1: '#b81d46', c2: '#5c0920', trim: '#ffd980' } },
    { id: 'pnt_denim_glam', category: 'spodnie', slot: 'bottom', name: 'Błękitne dzwony z kryształkami', price: 22, tags: ['niebieski', 'casual', 'elegancki'], style: { type: 'flared', c1: '#8cc2f5', c2: '#396eb0', trim: '#ffffff' } },
    // +5 NOWYCH SPODNI
    { id: 'pnt_champagne_palazzo', category: 'spodnie', slot: 'bottom', name: 'Szampańskie jedwabne spodnie palazzo', price: 24, tags: ['zloty', 'elegancki', 'wieczorowy'], style: { type: 'palazzo', c1: '#ffebc2', c2: '#cfa052', trim: '#fff7de' } },
    { id: 'pnt_emerald_skinny', category: 'spodnie', slot: 'bottom', name: 'Szmaragdowe dopasowane cygaretki', price: 23, tags: ['zielony', 'elegancki', 'formalny'], style: { type: 'skinny', c1: '#218a5c', c2: '#0d4029', trim: '#f0c869' } },
    { id: 'pnt_pearl_flare', category: 'spodnie', slot: 'bottom', name: 'Perłowe dzwony ze złotą klamrą', price: 24, tags: ['bialy', 'elegancki', 'casual'], style: { type: 'flared', c1: '#ffffff', c2: '#dce2f0', trim: '#e8bf60' } },
    { id: 'pnt_lavender_palazzo', category: 'spodnie', slot: 'bottom', name: 'Lawendowe lejące spodnie satynowe', price: 23, tags: ['fioletowy', 'romantyczny', 'elegancki'], style: { type: 'palazzo', c1: '#e3c7ff', c2: '#925cc7', trim: '#fff0fb' } },
    { id: 'pnt_ruby_skinny', category: 'spodnie', slot: 'bottom', name: 'Rubinowe lakierowane rurki', price: 23, tags: ['czerwony', 'seksowny', 'wieczorowy'], style: { type: 'skinny', c1: '#cc1d46', c2: '#63081e', trim: '#ffe28a' } },
    // +5 NOWYCH SPODNI (v2.13.0)
    { id: 'pnt_teal_palazzo', category: 'spodnie', slot: 'bottom', name: 'Turkusowe spodnie palazzo z jedwabiu', price: 25, tags: ['niebieski', 'zielony', 'elegancki', 'wieczorowy'], style: { type: 'palazzo', c1: '#4ad1cb', c2: '#0f666b', trim: '#ffe8a3' } },
    { id: 'pnt_mocha_tailored', category: 'spodnie', slot: 'bottom', name: 'Karmelowe spodnie z wysokim stanem', price: 24, tags: ['zloty', 'formalny', 'elegancki'], style: { type: 'skinny', c1: '#b8845c', c2: '#5e391e', trim: '#f5d27a' } },
    { id: 'pnt_cobalt_flare', category: 'spodnie', slot: 'bottom', name: 'Kobaltowe dzwony haute-couture', price: 26, tags: ['niebieski', 'wieczorowy', 'seksowny'], style: { type: 'flared', c1: '#285ee0', c2: '#0d2266', trim: '#ffe694' } },
    { id: 'pnt_rosegold_palazzo', category: 'spodnie', slot: 'bottom', name: 'Spodnie palazzo Różowe Złoto', price: 26, tags: ['rozowe_zloto', 'elegancki', 'wieczorowy'], style: { type: 'palazzo', c1: '#f2baa8', c2: '#b36658', trim: '#fff2e6' } },
    { id: 'pnt_plum_flare', category: 'spodnie', slot: 'bottom', name: 'Śliwkowe aksamitne dzwony wieczorowe', price: 25, tags: ['fioletowy', 'seksowny', 'wieczorowy'], style: { type: 'flared', c1: '#80329e', c2: '#2e0a40', trim: '#f5d27a' } },

    // ======================== 5. SPÓDNICE (+5 NOWYCH + WARIANTY!) ========================
    { id: 'skr_blush_tulle', category: 'spodnice', slot: 'bottom', name: 'Tiulowa spódnica midi w kolorze różu', price: 22, tags: ['rozowy', 'romantyczny', 'ksiezniczka'], style: { type: 'midiTulle', c1: '#ffc4db', c2: '#d9719b', trim: '#fff0f6' } },
    { id: 'skr_noir_mini', category: 'spodnice', slot: 'bottom', name: 'Czarna mini spódnica z rozcięciem', price: 19, tags: ['czarny', 'seksowny', 'wieczorowy'], style: { type: 'mini', c1: '#302536', c2: '#0f0b12', trim: '#e0b760' }, variants: [
      { id: 'default', label: 'Czarna', swatch: '#231b29' },
      { id: 'ruby', label: 'Rubinowa', swatch: '#cf1f48', style: { c1: '#e6355e', c2: '#6e0b22', trim: '#ffe085' }, tags: ['czerwony'] },
      { id: 'pearl', label: 'Perłowa', swatch: '#f5f7fc', style: { c1: '#ffffff', c2: '#d5ddf0', trim: '#f0c766' }, tags: ['bialy'] }
    ] },
    { id: 'skr_gold_pleated', category: 'spodnice', slot: 'bottom', name: 'Złota plisowana spódnica jedwabna', price: 24, tags: ['zloty', 'elegancki', 'wieczorowy'], style: { type: 'midiTulle', c1: '#ffe79e', c2: '#c98e2b', trim: '#fff7d6' } },
    { id: 'skr_pearl_pencil', category: 'spodnice', slot: 'bottom', name: 'Ołówkowa spódnica z perłowym paskiem', price: 23, tags: ['bialy', 'formalny', 'elegancki'], style: { type: 'pencil', c1: '#fff9f2', c2: '#dfd0c3', trim: '#ffffff' }, variants: [
      { id: 'default', label: 'Perłowa', swatch: '#f7f1e8' },
      { id: 'noir', label: 'Czarna', swatch: '#241c2b', style: { c1: '#352a3f', c2: '#100c14', trim: '#f0c766' }, tags: ['czarny'] },
      { id: 'emerald', label: 'Szmaragdowa', swatch: '#289e68', style: { c1: '#52cc92', c2: '#115435', trim: '#ffe28a' }, tags: ['zielony'] }
    ] },
    { id: 'skr_ruby_mini', category: 'spodnice', slot: 'bottom', name: 'Szkarłatna mini spódnica ze złotą klamrą', price: 20, tags: ['czerwony', 'seksowny', 'wieczorowy'], style: { type: 'mini', c1: '#cf1f48', c2: '#6e0b22', trim: '#ffe085' } },
    // +5 NOWYCH SPÓDNIC
    { id: 'skr_emerald_pencil', category: 'spodnice', slot: 'bottom', name: 'Szmaragdowa ołówkowa spódnica satynowa', price: 23, tags: ['zielony', 'elegancki', 'formalny'], style: { type: 'pencil', c1: '#35a872', c2: '#115435', trim: '#ffe28a' } },
    { id: 'skr_sapphire_tulle', category: 'spodnice', slot: 'bottom', name: 'Błękitna rozkloszowana spódnica tiulowa', price: 24, tags: ['niebieski', 'ksiezniczka', 'romantyczny'], style: { type: 'midiTulle', c1: '#b5e3ff', c2: '#4688d6', trim: '#ffffff' } },
    { id: 'skr_champagne_mini', category: 'spodnice', slot: 'bottom', name: 'Szampańska mini spódnica z cekinami', price: 22, tags: ['zloty', 'seksowny', 'wieczorowy'], style: { type: 'mini', c1: '#ffeab5', c2: '#c99036', trim: '#ffffff' } },
    { id: 'skr_lavender_midi', category: 'spodnice', slot: 'bottom', name: 'Lawendowa plisowana spódnica księżniczki', price: 23, tags: ['fioletowy', 'romantyczny', 'ksiezniczka'], style: { type: 'midiTulle', c1: '#e0bdff', c2: '#894cc4', trim: '#ffe3f5' } },
    { id: 'skr_rose_pencil', category: 'spodnice', slot: 'bottom', name: 'Różana ołówkowa spódnica z kokardą', price: 22, tags: ['rozowy', 'elegancki', 'formalny'], style: { type: 'pencil', c1: '#ffb3cf', c2: '#c75888', trim: '#ffe9a6' } },
    // +5 NOWYCH SPÓDNIC (v2.13.0)
    { id: 'skr_burgundy_midi', category: 'spodnice', slot: 'bottom', name: 'Bordowa plisowana spódnica midi', price: 24, tags: ['czerwony', 'wieczorowy', 'elegancki'], style: { type: 'midiTulle', c1: '#b51d46', c2: '#4f081c', trim: '#ffe494' } },
    { id: 'skr_teal_mini', category: 'spodnice', slot: 'bottom', name: 'Turkusowa satynowa spódnica mini', price: 22, tags: ['niebieski', 'zielony', 'seksowny', 'casual'], style: { type: 'mini', c1: '#42d4ce', c2: '#0f666b', trim: '#fff0bd' } },
    { id: 'skr_rosegold_pencil', category: 'spodnice', slot: 'bottom', name: 'Ołówkowa spódnica Różowe Złoto', price: 25, tags: ['rozowe_zloto', 'elegancki', 'formalny'], style: { type: 'pencil', c1: '#f2baa8', c2: '#b36658', trim: '#fff4eb' } },
    { id: 'skr_midnight_tulle', category: 'spodnice', slot: 'bottom', name: 'Granatowa spódnica midi Gwiezdnej Nocy', price: 25, tags: ['niebieski', 'ksiezniczka', 'wieczorowy'], style: { type: 'midiTulle', c1: '#3554b0', c2: '#0e1842', trim: '#ffe899' } },
    { id: 'skr_coral_pencil', category: 'spodnice', slot: 'bottom', name: 'Koralowa spódnica ołówkowa couture', price: 23, tags: ['czerwony', 'elegancki', 'seksowny'], style: { type: 'pencil', c1: '#ff8a70', c2: '#bd3624', trim: '#fff3d4' } },

    // ======================== 6. DOŁY SUKIENEK (+5 NOWYCH + WARIANTY!) ========================
    { id: 'dbot_rose_ballgown', category: 'doly_sukienek', slot: 'dressBottom', name: 'Balowy dół z różanego tiulu i falban', price: 29, tags: ['ksiezniczka', 'rozowy', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#ffb3d1', c2: '#d44884', trim: '#ffe699', shimmer: true }, variants: [
      { id: 'default', label: 'Różany', swatch: '#ff9ec4' },
      { id: 'sky', label: 'Błękitny', swatch: '#7cc8ff', style: { c1: '#bce6ff', c2: '#488fd9', trim: '#ffffff' }, tags: ['niebieski'] },
      { id: 'emerald', label: 'Szmaragdowy', swatch: '#2da86e', style: { c1: '#85ebb0', c2: '#1b7a4a', trim: '#fff0b0' }, tags: ['zielony'] }
    ] },
    { id: 'dbot_ice_ballgown', category: 'doly_sukienek', slot: 'dressBottom', name: 'Królewski dół z błękitnej organzy', price: 30, tags: ['ksiezniczka', 'niebieski', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#bde6ff', c2: '#4d92d9', trim: '#ffffff', shimmer: true } },
    { id: 'dbot_gold_drape', category: 'doly_sukienek', slot: 'dressBottom', name: 'Złota spódnica balowa z drapowaniem', price: 31, tags: ['ksiezniczka', 'zloty', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#ffea94', c2: '#cf8f21', trim: '#fff9d9', draped: true } },
    { id: 'dbot_lavender_dream', category: 'doly_sukienek', slot: 'dressBottom', name: 'Lawendowy dół z haftem kwiatowym', price: 29, tags: ['ksiezniczka', 'fioletowy', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#e0c2ff', c2: '#8951c9', trim: '#ffd6eb', shimmer: true } },
    { id: 'dbot_emerald_ball', category: 'doly_sukienek', slot: 'dressBottom', name: 'Szmaragdowy balowy dół z brokatem', price: 30, tags: ['ksiezniczka', 'zielony', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#99f0bd', c2: '#1f8a54', trim: '#fff2b0', draped: true, shimmer: true } },
    // +5 NOWYCH DOŁÓW SUKIENEK
    { id: 'dbot_ruby_royal', category: 'doly_sukienek', slot: 'dressBottom', name: 'Rubinowy aksamitny dół balowy', price: 31, tags: ['ksiezniczka', 'czerwony', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#e6355e', c2: '#7a0a24', trim: '#ffe494', draped: true, shimmer: true } },
    { id: 'dbot_pearl_bridal', category: 'doly_sukienek', slot: 'dressBottom', name: 'Perłowy dół balowy z koronką', price: 31, tags: ['ksiezniczka', 'bialy', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#ffffff', c2: '#d5dff5', trim: '#ffe6a3', shimmer: true } },
    { id: 'dbot_midnight_galaxy', category: 'doly_sukienek', slot: 'dressBottom', name: 'Granatowy dół Gwiezdnej Galaktyki', price: 32, tags: ['ksiezniczka', 'niebieski', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#4268cc', c2: '#111b47', trim: '#ffe694', shimmer: true } },
    { id: 'dbot_peach_blossom', category: 'doly_sukienek', slot: 'dressBottom', name: 'Brzoskwiniowy tiulowy dół wróżki', price: 29, tags: ['ksiezniczka', 'rozowy', 'balowy', 'galowy', 'wieczorowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#ffd4bd', c2: '#de7859', trim: '#fff3d6', draped: true, shimmer: true } },
    { id: 'dbot_noir_gala', category: 'doly_sukienek', slot: 'dressBottom', name: 'Czarny balowy dół ze złotym filigranem', price: 31, tags: ['czarny', 'balowy', 'wieczorowy', 'galowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#352740', c2: '#0e0814', trim: '#f5cc6b', draped: true, shimmer: true } },
    // +5 NOWYCH DOŁÓW SUKIENEK (v2.13.0)
    { id: 'dbot_teal_ocean', category: 'doly_sukienek', slot: 'dressBottom', name: 'Turkusowy balowy dół Morskiej Fali', price: 32, tags: ['ksiezniczka', 'niebieski', 'zielony', 'balowy', 'galowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#59e0d8', c2: '#0f6c73', trim: '#fff0bd', shimmer: true } },
    { id: 'dbot_rosegold_shimmer', category: 'doly_sukienek', slot: 'dressBottom', name: 'Balowy dół z jedwabiu Różowego Złota', price: 33, tags: ['ksiezniczka', 'rozowe_zloto', 'rozowy', 'balowy', 'galowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#f5bfa8', c2: '#b86858', trim: '#fff4eb', draped: true, shimmer: true } },
    { id: 'dbot_plum_velvet', category: 'doly_sukienek', slot: 'dressBottom', name: 'Śliwkowy aksamitny dół królewski', price: 32, tags: ['fioletowy', 'wieczorowy', 'balowy', 'galowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#8434a6', c2: '#2f0a42', trim: '#ffe699', draped: true, shimmer: true } },
    { id: 'dbot_mint_fairy', category: 'doly_sukienek', slot: 'dressBottom', name: 'Miętowy dół balowy Leśnej Wróżki', price: 30, tags: ['ksiezniczka', 'zielony', 'romantyczny', 'balowy', 'galowy'], style: { type: 'ballSkirt', c1: '#baf5d8', c2: '#399e74', trim: '#ffffff', shimmer: true } },
    { id: 'dbot_coral_gala', category: 'doly_sukienek', slot: 'dressBottom', name: 'Koralowy jedwabny dół z drapowaniem', price: 31, tags: ['ksiezniczka', 'czerwony', 'balowy', 'galowy', 'elegancki'], style: { type: 'ballSkirt', c1: '#ff967a', c2: '#c23826', trim: '#fff2cc', draped: true, shimmer: true } },

    // ======================== 7. CAŁE SUKIENKI (+5 NOWYCH + WARIANTY!) ========================
    { id: 'drs_aurora_pink', category: 'cale_sukienki', slot: 'fullDress', name: 'Suknia Śpiącej Róży', price: 38, tags: ['ksiezniczka', 'rozowy', 'balowy', 'romantyczny'], style: { type: 'princessGown', c1: '#ffa8cc', c2: '#cf3e7b', trim: '#ffe9a6', neckline: 'offShoulder', sparkle: true }, variants: [
      { id: 'default', label: 'Różana', swatch: '#ff94be' },
      { id: 'blue', label: 'Błękitna Magia', swatch: '#73c6ff', style: { c1: '#bce6ff', c2: '#3f87d9', trim: '#ffffff' }, tags: ['niebieski'] },
      { id: 'gold', label: 'Złoty Blask', swatch: '#f5cb69', style: { c1: '#ffec99', c2: '#cf8e21', trim: '#fff7d4' }, tags: ['zloty'] }
    ] },
    { id: 'drs_cinder_sky', category: 'cale_sukienki', slot: 'fullDress', name: 'Suknia Błękitnego Blasku', price: 41, tags: ['ksiezniczka', 'niebieski', 'balowy', 'elegancki'], style: { type: 'princessGown', c1: '#b8e8ff', c2: '#478fd6', trim: '#ffffff', neckline: 'sweetheart', sparkle: true } },
    { id: 'drs_emerald_lily', category: 'cale_sukienki', slot: 'fullDress', name: 'Suknia Szmaragdowej Lilii', price: 40, tags: ['ksiezniczka', 'zielony', 'balowy'], style: { type: 'princessGown', c1: '#b5f0ba', c2: '#2d9957', trim: '#fff0a8', neckline: 'petal', sparkle: true } },
    { id: 'drs_crimson_velvet', category: 'cale_sukienki', slot: 'fullDress', name: 'Szkarłatna Suknia Wieczorowa', price: 42, tags: ['wieczorowy', 'czerwony', 'seksowny', 'elegancki'], style: { type: 'mermaidGown', c1: '#e02d56', c2: '#6e0b22', trim: '#ffd980', slit: true }, variants: [
      { id: 'default', label: 'Szkarłatna', swatch: '#d9264d' },
      { id: 'emerald', label: 'Szmaragdowa', swatch: '#229c64', style: { c1: '#42bf84', c2: '#0d4a2d', trim: '#ffe699' }, tags: ['zielony'] },
      { id: 'obsidian', label: 'Obsydian & Złoto', swatch: '#261d2e', style: { c1: '#3a2e45', c2: '#110b17', trim: '#f5cc6b', sparkle: true }, tags: ['czarny'] }
    ] },
    { id: 'drs_noir_gala', category: 'cale_sukienki', slot: 'fullDress', name: 'Czarna Suknia Galowa z Rozcięciem', price: 41, tags: ['wieczorowy', 'czarny', 'seksowny', 'elegancki'], style: { type: 'mermaidGown', c1: '#35293e', c2: '#0f0b14', trim: '#f0c766', slit: true }, variants: [
      { id: 'default', label: 'Czarna', swatch: '#241c2b' },
      { id: 'ruby', label: 'Rubinowa Noc', swatch: '#c91c45', style: { c1: '#e6325c', c2: '#6b0a20', trim: '#ffe085' }, tags: ['czerwony'] },
      { id: 'pearl', label: 'Biała Perła', swatch: '#f5f8ff', style: { c1: '#ffffff', c2: '#cfd9f0', trim: '#f0c766', sparkle: true }, tags: ['bialy'] }
    ] },
    { id: 'drs_champagne_cocktail', category: 'cale_sukienki', slot: 'fullDress', name: 'Szampańska Sukienka Koktajlowa Mini', price: 35, tags: ['elegancki', 'zloty', 'seksowny', 'wieczorowy'], style: { type: 'cocktailMini', c1: '#fff0bf', c2: '#d49a38', trim: '#ffffff', sparkle: true }, variants: [
      { id: 'default', label: 'Szampańska', swatch: '#f5d27a' },
      { id: 'rosegold', label: 'Różane Złoto', swatch: '#f5a2ba', style: { c1: '#ffd4de', c2: '#d1688a', trim: '#ffe9a6', sparkle: true }, tags: ['rozowy'] },
      { id: 'noir', label: 'Mała Czarna', swatch: '#241c2b', style: { c1: '#3a2d45', c2: '#110c17', trim: '#f0c766', sparkle: true }, tags: ['czarny'] }
    ] },
    { id: 'drs_violet_princess', category: 'cale_sukienki', slot: 'fullDress', name: 'Ametystowa Suknia Zmierzchu', price: 41, tags: ['ksiezniczka', 'fioletowy', 'balowy', 'romantyczny'], style: { type: 'princessGown', c1: '#e5b8ff', c2: '#6e2ea8', trim: '#ffe69e', neckline: 'sweetheart', draped: true, sparkle: true } },
    { id: 'drs_grand_prize', category: 'cale_sukienki', slot: 'fullDress', name: '🏆 Suknia Gwiezdnej Cesarzowej', price: 0, grandPrize: true, tags: ['ksiezniczka', 'balowy', 'elegancki', 'wieczorowy', 'zloty', 'rozowy', 'premium', 'grandprize'], style: { type: 'grandPrizeGown', c1: '#ffe8b3', c2: '#d678b8', c3: '#5a32a3', trim: '#ffffff' } },
    // +5 NOWYCH CAŁYCH SUKIENEK
    { id: 'drs_rosegold_princess', category: 'cale_sukienki', slot: 'fullDress', name: 'Suknia Różowego Złota z Drapowaniem', price: 42, tags: ['ksiezniczka', 'rozowy', 'zloty', 'balowy'], style: { type: 'princessGown', c1: '#ffd1d9', c2: '#d16b89', trim: '#ffe89e', neckline: 'offShoulder', draped: true, sparkle: true } },
    { id: 'drs_sapphire_mermaid', category: 'cale_sukienki', slot: 'fullDress', name: 'Szafirowa Suknia Syrenka Piltover', price: 42, tags: ['niebieski', 'wieczorowy', 'seksowny', 'elegancki'], style: { type: 'mermaidGown', c1: '#3574db', c2: '#112566', trim: '#ffe085', slit: true, sparkle: true } },
    { id: 'drs_pearl_cocktail', category: 'cale_sukienki', slot: 'fullDress', name: 'Perłowa Sukienka Koktajlowa Mini', price: 35, tags: ['bialy', 'elegancki', 'seksowny', 'romantyczny'], style: { type: 'cocktailMini', c1: '#ffffff', c2: '#d6def2', trim: '#f2ca70', sparkle: true } },
    { id: 'drs_peach_fairy_gown', category: 'cale_sukienki', slot: 'fullDress', name: 'Brzoskwiniowa Suknia Kwiatowej Wróżki', price: 40, tags: ['ksiezniczka', 'rozowy', 'balowy', 'romantyczny'], style: { type: 'princessGown', c1: '#ffd9c2', c2: '#e07b5c', trim: '#fff4d4', neckline: 'puff', draped: true, sparkle: true } },
    { id: 'drs_emerald_mermaid', category: 'cale_sukienki', slot: 'fullDress', name: 'Szmaragdowa Suknia Aksamitna z Rozcięciem', price: 42, tags: ['zielony', 'wieczorowy', 'seksowny', 'elegancki'], style: { type: 'mermaidGown', c1: '#28a369', c2: '#0c4529', trim: '#ffe48f', slit: true, sparkle: true } },
    // +5 NOWYCH CAŁYCH SUKIENEK (v2.13.0)
    { id: 'drs_ivory_bridal_cathedral', category: 'cale_sukienki', slot: 'fullDress', name: 'Ślubna Suknia Katedralna z Perłową Koronką', price: 46, tags: ['ksiezniczka', 'bialy', 'balowy', 'romantyczny', 'elegancki'], style: { type: 'princessGown', c1: '#fffdf9', c2: '#d9d2c7', trim: '#fff4d4', neckline: 'sweetheart', draped: true, sparkle: true } },
    { id: 'drs_teal_mermaid_couture', category: 'cale_sukienki', slot: 'fullDress', name: 'Turkusowa Suknia Syrenka Lazurowa Fala', price: 44, tags: ['niebieski', 'zielony', 'wieczorowy', 'seksowny', 'elegancki'], style: { type: 'mermaidGown', c1: '#3ad4cd', c2: '#0d5e66', trim: '#ffe899', slit: true, sparkle: true } },
    { id: 'drs_burgundy_cocktail', category: 'cale_sukienki', slot: 'fullDress', name: 'Bordowa Sukienka Koktajlowa z Aksamitu', price: 38, tags: ['czerwony', 'seksowny', 'wieczorowy', 'elegancki'], style: { type: 'cocktailMini', c1: '#ad1b40', c2: '#4a0719', trim: '#ffe28a', sparkle: true } },
    { id: 'drs_midnight_star_gown', category: 'cale_sukienki', slot: 'fullDress', name: 'Granatowa Suknia Balowa Gwiazd Północy', price: 45, tags: ['ksiezniczka', 'niebieski', 'balowy', 'wieczorowy'], style: { type: 'princessGown', c1: '#3556b5', c2: '#0c1640', trim: '#ffe899', neckline: 'offShoulder', draped: true, sparkle: true } },
    { id: 'drs_coral_sunset_cocktail', category: 'cale_sukienki', slot: 'fullDress', name: 'Koralowa Sukienka Koktajlowa Riwiera', price: 37, tags: ['czerwony', 'romantyczny', 'seksowny', 'casual'], style: { type: 'cocktailMini', c1: '#ff8e75', c2: '#c23a28', trim: '#fff4d6', sparkle: true } },

    // ======================== 8. FRYZURY (NATURALNY, SZLACHETNY BLOND — BEZ ŻÓŁCI I BEZ SIWIZNY!) ========================
    { id: 'hair_hollywood_waves', category: 'fryzury', slot: 'hair', name: 'Szampańskie Fale Hollywood', price: 18, tags: ['blond', 'elegancki', 'wieczorowy'], style: { type: 'waves', c1: '#f8e3c0', c2: '#e0bb8b', c3: '#b18454' } },
    { id: 'hair_princess_curls', category: 'fryzury', slot: 'hair', name: 'Długie Szampańskie Loki Księżniczki', price: 22, tags: ['blond', 'ksiezniczka', 'romantyczny'], style: { type: 'longCurls', c1: '#f7ddb0', c2: '#dcb076', c3: '#a87842' } },
    { id: 'hair_silky_straight', category: 'fryzury', slot: 'hair', name: 'Jedwabisty Długi Blond Prosty', price: 17, tags: ['blond', 'casual', 'seksowny'], style: { type: 'longStraight', c1: '#f8e2bd', c2: '#dfb887', c3: '#ae8050' } },
    { id: 'hair_rapunzel_braid', category: 'fryzury', slot: 'hair', name: 'Królewski Warkocz z Kwiatami', price: 23, tags: ['blond', 'ksiezniczka', 'romantyczny'], style: { type: 'royalBraid', c1: '#f6ddb4', c2: '#dab27d', c3: '#a67947' } },
    { id: 'hair_space_buns', category: 'fryzury', slot: 'hair', name: 'Podwójne Koczki Wróżki', price: 19, tags: ['blond', 'romantyczny', 'casual'], style: { type: 'spaceBuns', c1: '#f9e5c2', c2: '#e1bc8c', c3: '#b08454' } },
    { id: 'hair_royal_updo', category: 'fryzury', slot: 'hair', name: 'Królewski Kok Balowy', price: 22, tags: ['blond', 'ksiezniczka', 'balowy', 'formalny'], style: { type: 'royalUpdo', c1: '#f8e4c1', c2: '#e0bc8d', c3: '#af8354' } },
    // +5 FRYZUR BLOND Z PRZEDZIAŁKIEM NA ŚRODKU
    { id: 'hair_half_up_ribbon', category: 'fryzury', slot: 'hair', name: 'Półupięcie z Różową Wstążką', price: 20, tags: ['blond', 'ksiezniczka', 'romantyczny'], style: { type: 'halfUpRibbon', c1: '#f7e1bd', c2: '#deb888', c3: '#ac7f4f', ribbon: '#ff96c0' } },
    { id: 'hair_waterfall_waves', category: 'fryzury', slot: 'hair', name: 'Miodowe Fale Kaskadowe', price: 22, tags: ['blond', 'elegancki', 'romantyczny'], style: { type: 'waterfallWaves', c1: '#f5d8a8', c2: '#d7a86b', c3: '#a2713b' } },
    { id: 'hair_pearl_chignon', category: 'fryzury', slot: 'hair', name: 'Niski Kok Paryski z Perłami', price: 20, tags: ['blond', 'formalny', 'elegancki'], style: { type: 'lowChignon', c1: '#fae8c8', c2: '#e4c395', c3: '#b58c5b' } },
    { id: 'hair_twin_braids', category: 'fryzury', slot: 'hair', name: 'Dwa Delikatne Warkoczyki Wróżki', price: 20, tags: ['blond', 'romantyczny', 'casual'], style: { type: 'twinBraids', c1: '#f7dfba', c2: '#dcb584', c3: '#aa7d4c' } },
    { id: 'hair_platinum_layered', category: 'fryzury', slot: 'hair', name: 'Cieniowany Jasny Blond do Ramion', price: 18, tags: ['blond', 'casual', 'seksowny'], style: { type: 'layeredLob', c1: '#fbead0', c2: '#e6c89d', c3: '#b89162' } },
    // +5 NOWYCH FRYZUR BLOND (v2.13.1 — ciepły, naturalny, wyrazisty blond!)
    { id: 'hair_nordic_ice_waves', category: 'fryzury', slot: 'hair', name: 'Słoneczne Fale Miodowy Blond', price: 23, tags: ['blond', 'elegancki', 'wieczorowy'], style: { type: 'waves', c1: '#f7dcac', c2: '#dcaf70', c3: '#a7763d' } },
    { id: 'hair_rose_pearl_curls', category: 'fryzury', slot: 'hair', name: 'Loki Truskawkowy Blond', price: 24, tags: ['blond', 'romantyczny', 'ksiezniczka'], style: { type: 'longCurls', c1: '#f9dcd0', c2: '#dda890', c3: '#aa725a' } },
    { id: 'hair_ash_beige_waterfall', category: 'fryzury', slot: 'hair', name: 'Beżowy Blond Kaskadowe Fale', price: 23, tags: ['blond', 'elegancki', 'casual'], style: { type: 'waterfallWaves', c1: '#f2dcba', c2: '#d3af82', c3: '#9e774c' } },
    { id: 'hair_silver_chignon', category: 'fryzury', slot: 'hair', name: 'Karmelowy Kok Księżniczki', price: 22, tags: ['blond', 'formalny', 'balowy'], style: { type: 'royalUpdo', c1: '#f0cfa0', c2: '#ce9c63', c3: '#966634' } },
    { id: 'hair_sand_silk_straight', category: 'fryzury', slot: 'hair', name: 'Pszeniczny Jedwabny Blond Prosty', price: 21, tags: ['blond', 'casual', 'elegancki'], style: { type: 'longStraight', c1: '#f6e1bc', c2: '#dbb684', c3: '#a97e4c' } },

    // ======================== 9. OKULARY (+5 NOWYCH) ========================
    { id: 'gls_cateye_gold', category: 'okulary', slot: 'glasses', name: 'Kocie okulary w złotej oprawie', price: 12, tags: ['elegancki', 'zloty', 'casual'], style: { type: 'catEye', frame: '#e6b850', lens: 'rgba(35,18,40,0.62)' } },
    { id: 'gls_rose_heart', category: 'okulary', slot: 'glasses', name: 'Różowe okulary serduszka Barbie', price: 13, tags: ['rozowy', 'romantyczny', 'casual'], style: { type: 'heart', frame: '#ff8fb8', lens: 'rgba(255,120,175,0.48)' } },
    { id: 'gls_noir_diva', category: 'okulary', slot: 'glasses', name: 'Czarne okulary diwy z kryształkami', price: 14, tags: ['czarny', 'wieczorowy', 'elegancki'], style: { type: 'oversized', frame: '#1d1721', lens: 'rgba(15,10,22,0.72)' } },
    { id: 'gls_pearl_round', category: 'okulary', slot: 'glasses', name: 'Złote okulary z perłowymi szkłami', price: 13, tags: ['bialy', 'elegancki', 'formalny'], style: { type: 'oversized', frame: '#f2c968', lens: 'rgba(215,185,255,0.36)' } },
    // +5 NOWYCH OKULARÓW
    { id: 'gls_ruby_heart', category: 'okulary', slot: 'glasses', name: 'Rubinowe serduszka ze złotą obwódką', price: 14, tags: ['czerwony', 'seksowny', 'romantyczny'], style: { type: 'heart', frame: '#f2c258', lens: 'rgba(215,28,72,0.52)' } },
    { id: 'gls_pearl_cateye', category: 'okulary', slot: 'glasses', name: 'Białe kocie okulary retro glamour', price: 13, tags: ['bialy', 'elegancki', 'casual'], style: { type: 'catEye', frame: '#fffaf5', lens: 'rgba(42,26,56,0.58)' } },
    { id: 'gls_sapphire_diva', category: 'okulary', slot: 'glasses', name: 'Szafirowe okulary Piltover VIP', price: 14, tags: ['niebieski', 'elegancki', 'formalny'], style: { type: 'oversized', frame: '#e6be60', lens: 'rgba(32,96,195,0.48)' } },
    { id: 'gls_amethyst_cateye', category: 'okulary', slot: 'glasses', name: 'Ametystowe kocie okulary z połyskiem', price: 13, tags: ['fioletowy', 'romantyczny', 'wieczorowy'], style: { type: 'catEye', frame: '#d9a6ff', lens: 'rgba(118,46,178,0.48)' } },
    { id: 'gls_emerald_glam', category: 'okulary', slot: 'glasses', name: 'Szmaragdowe okulary w złotej oprawie', price: 14, tags: ['zielony', 'zloty', 'elegancki'], style: { type: 'oversized', frame: '#f0c65e', lens: 'rgba(22,135,88,0.48)' } },
    // +5 NOWYCH MODELI OKULARÓW HAUTE COUTURE (AWIATORKI, RETRO OKRĄGŁE, MOTYLKOWE!)
    { id: 'gls_aviator_gold', category: 'okulary', slot: 'glasses', name: 'Luksusowe złote awiatorki couture', price: 16, diamondPrice: 2, tags: ['zloty', 'elegancki', 'casual', 'seksowny'], style: { type: 'aviator', frame: '#f5cc66', lens: 'rgba(42,22,48,0.62)' }, variants: [
      { id: 'default', label: 'Złoto & Noc', swatch: '#d9a441' },
      { id: 'rose', label: 'Różane Szkła', swatch: '#ff8fb8', style: { frame: '#ffc2d6', lens: 'rgba(214,68,128,0.48)' }, tags: ['rozowy'] },
      { id: 'sapphire', label: 'Szafirowy Blask', swatch: '#3574db', style: { frame: '#f0c862', lens: 'rgba(32,96,205,0.52)' }, tags: ['niebieski'] }
    ] },
    { id: 'gls_aviator_noir', category: 'okulary', slot: 'glasses', name: 'Czarne awiatorki agentki VIP', price: 16, tags: ['czarny', 'wieczorowy', 'seksowny'], style: { type: 'aviator', frame: '#241c2b', lens: 'rgba(14,10,20,0.74)' } },
    { id: 'gls_round_retro', category: 'okulary', slot: 'glasses', name: 'Okrągłe okulary retro glamour', price: 14, tags: ['fioletowy', 'romantyczny', 'casual'], style: { type: 'roundGlam', frame: '#ffa6c4', lens: 'rgba(148,66,214,0.46)' }, variants: [
      { id: 'default', label: 'Ametystowe', swatch: '#b064f0' },
      { id: 'amber', label: 'Bursztynowe Złoto', swatch: '#e6a838', style: { frame: '#f2c860', lens: 'rgba(186,112,24,0.48)' }, tags: ['zloty'] },
      { id: 'blush', label: 'Różowy Kwarc', swatch: '#ff9ec4', style: { frame: '#ffd1e3', lens: 'rgba(235,104,158,0.44)' }, tags: ['rozowy'] }
    ] },
    { id: 'gls_butterfly_dior', category: 'okulary', slot: 'glasses', name: 'Okulary motylkowe Haute Couture', price: 17, diamondPrice: 2, tags: ['niebieski', 'bialy', 'elegancki', 'wieczorowy'], style: { type: 'butterflyFrame', frame: '#eef7ff', lens: 'rgba(34,98,205,0.54)' }, variants: [
      { id: 'default', label: 'Perłowy Błękit', swatch: '#6eb5ff' },
      { id: 'noir', label: 'Czarny Diament', swatch: '#22182b', style: { frame: '#2a1f36', lens: 'rgba(16,10,24,0.72)' }, tags: ['czarny'] },
      { id: 'ruby', label: 'Rubinowy Glamour', swatch: '#d9224e', style: { frame: '#f2c45a', lens: 'rgba(210,26,72,0.54)' }, tags: ['czerwony'] }
    ] },
    { id: 'gls_butterfly_rose', category: 'okulary', slot: 'glasses', name: 'Różane okulary motylkowe ze złotem', price: 16, tags: ['rozowy', 'zloty', 'romantyczny', 'elegancki'], style: { type: 'butterflyFrame', frame: '#f2c862', lens: 'rgba(235,96,154,0.48)' } },
    // +5 NOWYCH OKULARÓW (v2.13.0)
    { id: 'gls_rosegold_aviator', category: 'okulary', slot: 'glasses', name: 'Awiatorki w oprawie z Różowego Złota', price: 17, tags: ['rozowe_zloto', 'elegancki', 'casual'], style: { type: 'aviator', frame: '#f2b8a2', lens: 'rgba(184,96,92,0.48)' } },
    { id: 'gls_teal_cateye', category: 'okulary', slot: 'glasses', name: 'Turkusowe kocie okulary Riwiera', price: 15, tags: ['niebieski', 'zielony', 'casual', 'elegancki'], style: { type: 'catEye', frame: '#4ad4cc', lens: 'rgba(18,118,128,0.52)' } },
    { id: 'gls_pearl_butterfly', category: 'okulary', slot: 'glasses', name: 'Perłowe okulary motylkowe ze srebrem', price: 17, tags: ['bialy', 'elegancki', 'wieczorowy'], style: { type: 'butterflyFrame', frame: '#f7f9fc', lens: 'rgba(72,96,138,0.46)' } },
    { id: 'gls_burgundy_round', category: 'okulary', slot: 'glasses', name: 'Bordowe okrągłe okulary paryskie', price: 15, tags: ['czerwony', 'formalny', 'seksowny'], style: { type: 'roundGlam', frame: '#a81b3e', lens: 'rgba(148,22,58,0.50)' } },
    { id: 'gls_champagne_diva', category: 'okulary', slot: 'glasses', name: 'Szampańskie okulary diwy couture', price: 16, tags: ['zloty', 'elegancki', 'wieczorowy'], style: { type: 'oversized', frame: '#f2d08f', lens: 'rgba(138,94,38,0.48)' } },

    // ======================== 10. DODATKI NA RĘKĘ (OSOBNE SLOTY: gloves + bag + handAcc -> MOŻNA NOSIĆ RAZEM!) ========================
    { id: 'hnd_opera_gloves', category: 'dodatki_reka', slot: 'gloves', name: 'Satynowe rękawiczki operowe', price: 16, tags: ['ksiezniczka', 'elegancki', 'bialy', 'balowy'], style: { type: 'operaGloves', c1: '#ffffff', c2: '#e0d6eb', trim: '#ffe6a3' } },
    { id: 'hnd_gold_bangles', category: 'dodatki_reka', slot: 'handAcc', name: 'Złote bransoletki i pierścionki', price: 13, tags: ['zloty', 'elegancki', 'casual'], style: { type: 'bracelets', c1: '#ffe694', c2: '#c98e26' } },
    { id: 'hnd_pearl_clutch', category: 'dodatki_reka', slot: 'bag', name: 'Perłowa torebka z rączką', price: 18, tags: ['elegancki', 'wieczorowy', 'bialy'], style: { type: 'clutch', c1: '#fff5f8', c2: '#e3b5c8', trim: '#e6b850' } },
    { id: 'hnd_lace_gloves', category: 'dodatki_reka', slot: 'gloves', name: 'Czarne koronkowe rękawiczki', price: 17, tags: ['seksowny', 'czarny', 'wieczorowy'], style: { type: 'operaGloves', c1: '#2a1d33', c2: '#0f0914', trim: '#e6be68', lace: true } },
    { id: 'hnd_ruby_bag', category: 'dodatki_reka', slot: 'bag', name: 'Szkarłatna torebka ze złotą rączką', price: 19, diamondPrice: 2, tags: ['czerwony', 'wieczorowy', 'seksowny'], style: { type: 'clutch', c1: '#c41640', c2: '#6b081f', trim: '#ffe082' } },
    // +5 NOWYCH DODATKÓW NA RĘKĘ
    { id: 'hnd_pink_opera_gloves', category: 'dodatki_reka', slot: 'gloves', name: 'Różowe satynowe rękawiczki operowe', price: 17, tags: ['ksiezniczka', 'rozowy', 'balowy'], style: { type: 'operaGloves', c1: '#ffc2dc', c2: '#d66898', trim: '#ffe8a8' } },
    { id: 'hnd_champagne_lace_gloves', category: 'dodatki_reka', slot: 'gloves', name: 'Szampańskie koronkowe rękawiczki', price: 18, tags: ['elegancki', 'zloty', 'romantyczny'], style: { type: 'operaGloves', c1: '#ffebc7', c2: '#c99752', trim: '#fff6de', lace: true } },
    { id: 'hnd_noir_quilted_bag', category: 'dodatki_reka', slot: 'bag', name: 'Czarna pikowana torebka ze złotym uchwytem', price: 19, tags: ['czarny', 'elegancki', 'formalny'], style: { type: 'clutch', c1: '#2e2436', c2: '#110c17', trim: '#f2c866' } },
    { id: 'hnd_sapphire_bag', category: 'dodatki_reka', slot: 'bag', name: 'Szafirowa torebka wieczorowa Piltover', price: 19, tags: ['niebieski', 'elegancki', 'wieczorowy'], style: { type: 'clutch', c1: '#3574db', c2: '#122866', trim: '#ffe38c' } },
    { id: 'hnd_diamond_bracelets', category: 'dodatki_reka', slot: 'handAcc', name: 'Diamentowe bransoletki tenisowe', price: 16, diamondPrice: 3, tags: ['bialy', 'elegancki', 'wieczorowy'], style: { type: 'bracelets', c1: '#e6f6ff', c2: '#89c4eb' } },
    // +5 NOWYCH DODATKÓW NA RĘKĘ (w tym Złoty Prezent od Mamusi!)
    { id: 'hnd_gift_mommy_gold', category: 'dodatki_reka', slot: 'handAcc', name: '💍 Złote Sygnety i Bransoleta od Mamusi', price: 0, characterGiftFrom: 'mommy', giftHint: 'Prezent od Mamusi (250+ rep lub Oficjalny Związek)', tags: ['zloty', 'elegancki', 'wieczorowy', 'romantyczny', 'ksiezniczka'], style: { type: 'bracelets', c1: '#ffe694', c2: '#c4881e' } },
    { id: 'hnd_rosegold_bangles', category: 'dodatki_reka', slot: 'handAcc', name: 'Bransoletki i pierścionki z Różowego Złota', price: 18, diamondPrice: 2, tags: ['rozowe_zloto', 'elegancki', 'romantyczny'], style: { type: 'bracelets', c1: '#f2b8a4', c2: '#c27462' } },
    { id: 'hnd_emerald_opera_gloves', category: 'dodatki_reka', slot: 'gloves', name: 'Szmaragdowe satynowe rękawiczki operowe', price: 19, tags: ['zielony', 'balowy', 'wieczorowy', 'elegancki'], style: { type: 'operaGloves', c1: '#239e66', c2: '#0b4228', trim: '#ffe699' } },
    { id: 'hnd_burgundy_clutch', category: 'dodatki_reka', slot: 'bag', name: 'Bordowa aksamitna torebka z różowym złotem', price: 20, tags: ['czerwony', 'rozowe_zloto', 'wieczorowy', 'elegancki'], style: { type: 'clutch', c1: '#9e193d', c2: '#420718', trim: '#f3b8a2' } },
    { id: 'hnd_pearl_lace_gloves', category: 'dodatki_reka', slot: 'gloves', name: 'Perłowe koronkowe rękawiczki ślubne', price: 19, tags: ['bialy', 'ksiezniczka', 'romantyczny', 'balowy'], style: { type: 'operaGloves', c1: '#fffdf9', c2: '#d9d4cc', trim: '#fff4d4', lace: true } },

    // ======================== 11. NASZYJNIKI (+5 NOWYCH) ========================
    { id: 'nck_diamond_choker', category: 'naszyjniki', slot: 'necklace', name: 'Diamentowy choker księżniczki', price: 17, diamondPrice: 3, tags: ['elegancki', 'ksiezniczka', 'wieczorowy'], style: { type: 'choker', c1: '#ffffff', gem: '#99e6ff' } },
    { id: 'nck_pearl_strand', category: 'naszyjniki', slot: 'necklace', name: 'Sznur królewskich pereł', price: 14, tags: ['elegancki', 'bialy', 'formalny'], style: { type: 'pearls', c1: '#fffaf5' } },
    { id: 'nck_ruby_heart', category: 'naszyjniki', slot: 'necklace', name: 'Złoty naszyjnik z rubinowym sercem', price: 18, tags: ['romantyczny', 'czerwony', 'zloty', 'seksowny'], style: { type: 'pendant', c1: '#f0c259', gem: '#e6224c' } },
    { id: 'nck_sapphire_royal', category: 'naszyjniki', slot: 'necklace', name: 'Szafirowa kolia Piltover', price: 19, tags: ['niebieski', 'elegancki', 'ksiezniczka'], style: { type: 'pendant', c1: '#f0c259', gem: '#2e74e8' } },
    // +5 NOWYCH NASZYJNIKÓW
    { id: 'nck_emerald_drop', category: 'naszyjniki', slot: 'necklace', name: 'Złoty naszyjnik ze szmaragdem', price: 18, tags: ['zielony', 'zloty', 'elegancki'], style: { type: 'pendant', c1: '#f2c860', gem: '#1db86a' } },
    { id: 'nck_rose_velvet_choker', category: 'naszyjniki', slot: 'necklace', name: 'Różowy aksamitny choker z kryształem', price: 17, tags: ['rozowy', 'romantyczny', 'seksowny'], style: { type: 'choker', c1: '#f078aa', gem: '#ffe6f2', royalDrop: true } },
    { id: 'nck_noir_choker', category: 'naszyjniki', slot: 'necklace', name: 'Czarny gotycki choker z rubinem', price: 18, tags: ['czarny', 'seksowny', 'wieczorowy'], style: { type: 'choker', c1: '#261b2e', gem: '#e61c4b', royalDrop: true } },
    { id: 'nck_champagne_pearls', category: 'naszyjniki', slot: 'necklace', name: 'Naszyjnik z szampańskich pereł', price: 16, tags: ['zloty', 'elegancki', 'formalny'], style: { type: 'pearls', c1: '#ffecc7' } },
    { id: 'nck_amethyst_fairy', category: 'naszyjniki', slot: 'necklace', name: 'Ametystowy wisiorek wróżki', price: 18, tags: ['fioletowy', 'ksiezniczka', 'romantyczny'], style: { type: 'pendant', c1: '#e6c2ff', gem: '#a84dff' } },
    // +5 NOWYCH NASZYJNIKÓW HAUTE JOAILLERIE (KOLIA CESARSKA, KASKADOWY 3-WARSTWOWY, MOTYL WRÓŻKI!)
    { id: 'nck_royal_collar_ruby', category: 'naszyjniki', slot: 'necklace', name: 'Cesarska kolia galowa z klejnotami', price: 22, diamondPrice: 4, tags: ['czerwony', 'zloty', 'balowy', 'ksiezniczka', 'wieczorowy'], style: { type: 'royalCollar', c1: '#ffe694', gem: '#e61c54' }, variants: [
      { id: 'default', label: 'Rubinowa', swatch: '#e62253' },
      { id: 'emerald', label: 'Szmaragdowa', swatch: '#22a86b', style: { c1: '#ffe694', gem: '#1ec478' }, tags: ['zielony'] },
      { id: 'diamond', label: 'Diamentowa', swatch: '#e6f5ff', style: { c1: '#f2f8ff', gem: '#a8ecff' }, tags: ['bialy'] }
    ] },
    { id: 'nck_royal_collar_sapphire', category: 'naszyjniki', slot: 'necklace', name: 'Szafirowa kolia arystokratki', price: 22, diamondPrice: 4, tags: ['niebieski', 'balowy', 'elegancki', 'ksiezniczka'], style: { type: 'royalCollar', c1: '#f2f8ff', gem: '#2e74e8' } },
    { id: 'nck_layered_celestial', category: 'naszyjniki', slot: 'necklace', name: 'Trzywarstwowy naszyjnik kaskadowy', price: 19, tags: ['zloty', 'elegancki', 'casual', 'wieczorowy'], style: { type: 'layeredChain', c1: '#ffe694', gem: '#7cd8ff' }, variants: [
      { id: 'default', label: 'Złoto & Błękit', swatch: '#f2c860' },
      { id: 'rosegold', label: 'Różane Złoto', swatch: '#ff9ec4', style: { c1: '#ffc4d8', gem: '#ff6ea8' }, tags: ['rozowy'] },
      { id: 'platinum', label: 'Platynowy', swatch: '#eaf4ff', style: { c1: '#f0f7ff', gem: '#c9efff' }, tags: ['bialy'] }
    ] },
    { id: 'nck_butterfly_amethyst', category: 'naszyjniki', slot: 'necklace', name: 'Kryształowy naszyjnik motyl wróżki', price: 19, tags: ['fioletowy', 'ksiezniczka', 'romantyczny'], style: { type: 'butterfly', c1: '#ffec99', gem: '#b566ff' }, variants: [
      { id: 'default', label: 'Ametystowy', swatch: '#b566ff' },
      { id: 'rose', label: 'Różany Motyl', swatch: '#ff8fb8', style: { c1: '#ffe694', gem: '#ff6ba8' }, tags: ['rozowy'] },
      { id: 'sky', label: 'Błękitny Motyl', swatch: '#7cc8ff', style: { c1: '#f0f7ff', gem: '#5cb8ff' }, tags: ['niebieski'] }
    ] },
    { id: 'nck_butterfly_gold', category: 'naszyjniki', slot: 'necklace', name: 'Złoty naszyjnik z diamentowym motylem', price: 20, diamondPrice: 3, tags: ['zloty', 'bialy', 'ksiezniczka', 'elegancki'], style: { type: 'butterfly', c1: '#ffe694', gem: '#fff6d4' } },
    // +5 NOWYCH NASZYJNIKÓW (w tym Złoty Prezent od tajemniczego obrońcy!)
    { id: 'nck_gift_leon_gold', category: 'naszyjniki', slot: 'necklace', name: '✨ Złota Kolia Ochrony', price: 0, characterGiftFrom: 'leon', giftHint: 'Specjalny złoty prezent za 250+ rep lub Oficjalny Związek', giftHintUnlocked: 'Prezent od Leona (250+ rep lub Oficjalny Związek)', tags: ['zloty', 'romantyczny', 'wieczorowy', 'elegancki', 'ksiezniczka'], style: { type: 'royalCollar', c1: '#ffe694', gem: '#d9f4ff' } },
    { id: 'nck_rosegold_choker', category: 'naszyjniki', slot: 'necklace', name: 'Diamentowy choker z Różowego Złota', price: 21, diamondPrice: 3, tags: ['rozowe_zloto', 'elegancki', 'wieczorowy', 'romantyczny'], style: { type: 'choker', c1: '#f2b8a4', gem: '#ffdce8', royalDrop: true } },
    { id: 'nck_rosegold_pendant', category: 'naszyjniki', slot: 'necklace', name: 'Wisiorek z Różowego Złota i morganitem', price: 19, tags: ['rozowe_zloto', 'romantyczny', 'elegancki'], style: { type: 'pendant', c1: '#f2b8a4', gem: '#ffb8cc' } },
    { id: 'nck_teal_collar', category: 'naszyjniki', slot: 'necklace', name: 'Turkusowa kolia Morskiej Cesarzowej', price: 23, diamondPrice: 4, tags: ['niebieski', 'zielony', 'balowy', 'ksiezniczka'], style: { type: 'royalCollar', c1: '#f2f7ff', gem: '#2fd4cc' } },
    { id: 'nck_pearl_layered', category: 'naszyjniki', slot: 'necklace', name: 'Kaskadowy naszyjnik z Różowego Złota', price: 20, tags: ['rozowe_zloto', 'elegancki', 'casual', 'wieczorowy'], style: { type: 'layeredChain', c1: '#f2b6a0', gem: '#fff2e6' } },

    // ======================== 12. KOLCZYKI (+5 NOWYCH) ========================
    { id: 'ear_crystal_drop', category: 'kolczyki', slot: 'earrings', name: 'Kryształowe kolczyki łezki', price: 11, tags: ['elegancki', 'ksiezniczka', 'wieczorowy'], style: { type: 'drop', c1: '#ffffff', gem: '#b5eeff' } },
    { id: 'ear_gold_hoops', category: 'kolczyki', slot: 'earrings', name: 'Złote koła Glam', price: 10, tags: ['zloty', 'casual', 'seksowny'], style: { type: 'hoops', c1: '#f2c45a' } },
    { id: 'ear_pearl_studs', category: 'kolczyki', slot: 'earrings', name: 'Królewskie kolczyki z perłami', price: 11, tags: ['bialy', 'formalny', 'romantyczny'], style: { type: 'pearls', c1: '#fff9f5' } },
    { id: 'ear_ruby_drops', category: 'kolczyki', slot: 'earrings', name: 'Rubinowe kolczyki wieczorowe', price: 12, tags: ['czerwony', 'wieczorowy', 'seksowny'], style: { type: 'drop', c1: '#ffe082', gem: '#e01944' } },
    // +5 NOWYCH KOLCZYKÓW
    { id: 'ear_emerald_drops', category: 'kolczyki', slot: 'earrings', name: 'Szmaragdowe kolczyki królewskie', price: 12, tags: ['zielony', 'elegancki', 'wieczorowy'], style: { type: 'drop', c1: '#ffe085', gem: '#24bd71' } },
    { id: 'ear_rosegold_hoops', category: 'kolczyki', slot: 'earrings', name: 'Koła w kolorze różowego złota', price: 11, tags: ['rozowy', 'casual', 'romantyczny'], style: { type: 'hoops', c1: '#ffa6c4' } },
    { id: 'ear_sapphire_drops', category: 'kolczyki', slot: 'earrings', name: 'Szafirowe kolczyki Piltover', price: 12, tags: ['niebieski', 'elegancki', 'formalny'], style: { type: 'drop', c1: '#ffe28a', gem: '#2e74e8' } },
    { id: 'ear_amethyst_drops', category: 'kolczyki', slot: 'earrings', name: 'Ametystowe kryształki wieczorowe', price: 12, tags: ['fioletowy', 'romantyczny', 'wieczorowy'], style: { type: 'drop', c1: '#f2e0ff', gem: '#a84dff' } },
    { id: 'ear_silver_hoops', category: 'kolczyki', slot: 'earrings', name: 'Platynowe koła z blaskiem', price: 11, tags: ['bialy', 'casual', 'elegancki'], style: { type: 'hoops', c1: '#e8f4ff' } },
    // +5 NOWYCH KOLCZYKÓW HAUTE JOAILLERIE (ŻYRANDOLE BALOWE, SERCA, KSIĘŻYC I GWIAZDA!)
    { id: 'ear_chandelier_diamond', category: 'kolczyki', slot: 'earrings', name: 'Kryształowe żyrandole balowe', price: 14, diamondPrice: 3, tags: ['bialy', 'balowy', 'ksiezniczka', 'wieczorowy', 'elegancki'], style: { type: 'chandelier', c1: '#f2f8ff', gem: '#b8f0ff' }, variants: [
      { id: 'default', label: 'Diamentowe', swatch: '#e6f7ff' },
      { id: 'rose', label: 'Różowe Kryształy', swatch: '#ff8fb8', style: { c1: '#ffe694', gem: '#ff6ba8' }, tags: ['rozowy'] },
      { id: 'emerald', label: 'Szmaragdowe', swatch: '#22a86b', style: { c1: '#ffe694', gem: '#1ec478' }, tags: ['zielony'] }
    ] },
    { id: 'ear_chandelier_ruby', category: 'kolczyki', slot: 'earrings', name: 'Rubinowe żyrandole królewskie', price: 14, diamondPrice: 3, tags: ['czerwony', 'zloty', 'balowy', 'wieczorowy'], style: { type: 'chandelier', c1: '#ffe694', gem: '#e61c54' } },
    { id: 'ear_hearts_ruby', category: 'kolczyki', slot: 'earrings', name: 'Złote kolczyki serca z rubinem', price: 13, tags: ['czerwony', 'romantyczny', 'seksowny', 'zloty'], style: { type: 'hearts', c1: '#ffe28a', gem: '#eb2458' }, variants: [
      { id: 'default', label: 'Rubinowe Serce', swatch: '#e62253' },
      { id: 'pink', label: 'Różowy Kwarc', swatch: '#ff9ec4', style: { c1: '#ffd4e3', gem: '#ff70ae' }, tags: ['rozowy'] },
      { id: 'sapphire', label: 'Szafirowe Serce', swatch: '#3574db', style: { c1: '#eef7ff', gem: '#2e74e8' }, tags: ['niebieski'] }
    ] },
    { id: 'ear_celestial_gold', category: 'kolczyki', slot: 'earrings', name: 'Gwiezdno-księżycowe kolczyki nocne', price: 13, tags: ['zloty', 'niebieski', 'romantyczny', 'wieczorowy'], style: { type: 'celestial', c1: '#ffec99', gem: '#8fe6ff' }, variants: [
      { id: 'default', label: 'Złoty Księżyc', swatch: '#f5cc66' },
      { id: 'silver', label: 'Srebrna Noc', swatch: '#dfefff', style: { c1: '#edf6ff', gem: '#70b8ff' }, tags: ['bialy'] }
    ] },
    { id: 'ear_celestial_amethyst', category: 'kolczyki', slot: 'earrings', name: 'Ametystowe kolczyki księżycowej wróżki', price: 13, tags: ['fioletowy', 'ksiezniczka', 'romantyczny'], style: { type: 'celestial', c1: '#ffe694', gem: '#b566ff' } },
    // +5 NOWYCH KOLCZYKÓW (w tym Złoty Prezent od Caitlyn!)
    { id: 'ear_gift_caitlyn_gold', category: 'kolczyki', slot: 'earrings', name: '💙 Złote Żyrandole Piltover od Caitlyn', price: 0, characterGiftFrom: 'caitlyn', giftHint: 'Prezent od Caitlyn (250+ rep lub Oficjalny Związek)', tags: ['zloty', 'niebieski', 'elegancki', 'balowy', 'wieczorowy'], style: { type: 'chandelier', c1: '#ffe694', gem: '#5aa8ff' } },
    { id: 'ear_rosegold_hearts', category: 'kolczyki', slot: 'earrings', name: 'Serduszka z Różowego Złota z kryształem', price: 14, tags: ['rozowe_zloto', 'romantyczny', 'elegancki'], style: { type: 'hearts', c1: '#f2b8a4', gem: '#ffd6e6' } },
    { id: 'ear_rosegold_celestial', category: 'kolczyki', slot: 'earrings', name: 'Księżyc i Gwiazda z Różowego Złota', price: 15, diamondPrice: 2, tags: ['rozowe_zloto', 'wieczorowy', 'romantyczny'], style: { type: 'celestial', c1: '#f2b6a0', gem: '#ffe8d6' } },
    { id: 'ear_teal_chandelier', category: 'kolczyki', slot: 'earrings', name: 'Turkusowe żyrandole balowe', price: 15, diamondPrice: 2, tags: ['niebieski', 'zielony', 'balowy', 'elegancki'], style: { type: 'chandelier', c1: '#f0f7ff', gem: '#2fd4cc' } },
    { id: 'ear_rosegold_pearls', category: 'kolczyki', slot: 'earrings', name: 'Perłowe kolczyki w oprawie z Różowego Złota', price: 13, tags: ['rozowe_zloto', 'bialy', 'formalny', 'elegancki'], style: { type: 'drop', c1: '#f2b8a4', gem: '#fff8f2' } },

    // ======================== 13. BUTY (+5 NOWYCH) ========================
    { id: 'sho_glass_slippers', category: 'buty', slot: 'shoes', name: 'Szklane pantofelki Kopciuszka', price: 19, tags: ['ksiezniczka', 'niebieski', 'balowy', 'elegancki'], style: { type: 'heels', c1: '#d9f4ff', c2: '#89ccf0', sparkle: true } },
    { id: 'sho_rose_stilettos', category: 'buty', slot: 'shoes', name: 'Szpilki w kolorze różanego złota', price: 17, tags: ['rozowy', 'elegancki', 'wieczorowy'], style: { type: 'heels', c1: '#ffb8d0', c2: '#c96b8f', sparkle: false } },
    { id: 'sho_noir_strappy', category: 'buty', slot: 'shoes', name: 'Czarne sandałki na szpilce z paskami', price: 18, tags: ['czarny', 'seksowny', 'wieczorowy'], style: { type: 'strappy', c1: '#29202e', c2: '#0f0a14', trim: '#e6b850' } },
    { id: 'sho_gold_royal', category: 'buty', slot: 'shoes', name: 'Złote czółenka z kryształkami', price: 18, tags: ['zloty', 'ksiezniczka', 'balowy'], style: { type: 'heels', c1: '#ffe694', c2: '#bf851f', sparkle: true } },
    { id: 'sho_crimson_heels', category: 'buty', slot: 'shoes', name: 'Szkarłatne lakierowane szpilki', price: 18, tags: ['czerwony', 'seksowny', 'wieczorowy'], style: { type: 'heels', c1: '#e0244c', c2: '#7a0a24', sparkle: true } },
    // +5 NOWYCH BUTÓW
    { id: 'sho_pearl_bridal', category: 'buty', slot: 'shoes', name: 'Perłowe białe szpilki ślubne', price: 19, tags: ['bialy', 'ksiezniczka', 'elegancki'], style: { type: 'heels', c1: '#ffffff', c2: '#d4dcf0', sparkle: true } },
    { id: 'sho_sapphire_strappy', category: 'buty', slot: 'shoes', name: 'Szafirowe sandałki z kryształkami', price: 19, tags: ['niebieski', 'wieczorowy', 'elegancki'], style: { type: 'strappy', c1: '#3574db', c2: '#122866', trim: '#ffe494', sparkle: true } },
    { id: 'sho_lavender_pumps', category: 'buty', slot: 'shoes', name: 'Lawendowe satynowe szpilki wróżki', price: 18, tags: ['fioletowy', 'romantyczny', 'ksiezniczka'], style: { type: 'heels', c1: '#e0bdff', c2: '#894ac4', sparkle: true } },
    { id: 'sho_emerald_strappy', category: 'buty', slot: 'shoes', name: 'Szmaragdowe sandałki na szpilce', price: 18, tags: ['zielony', 'elegancki', 'wieczorowy'], style: { type: 'strappy', c1: '#269e66', c2: '#0c4228', trim: '#ffe28a', sparkle: false } },
    { id: 'sho_rose_strappy', category: 'buty', slot: 'shoes', name: 'Różowe sandałki z brokatowymi paskami', price: 18, tags: ['rozowy', 'seksowny', 'romantyczny'], style: { type: 'strappy', c1: '#ff9ec4', c2: '#c94c82', trim: '#fff4d4', sparkle: true } },
    // +3 NOWE SZPILKI HAUTE COUTURE Z JEDWABNĄ KOKARDĄ!
    { id: 'sho_paris_bow_pink', category: 'buty', slot: 'shoes', name: 'Satynowe szpilki z kokardą Haute Couture', price: 20, tags: ['rozowy', 'ksiezniczka', 'elegancki', 'romantyczny'], style: { type: 'bowHeels', c1: '#ffb8d4', c2: '#cc5286', trim: '#fff0bf', sparkle: true }, variants: [
      { id: 'default', label: 'Różany Jedwab', swatch: '#ff9ec4' },
      { id: 'champagne', label: 'Szampańskie', swatch: '#f5d27a', style: { c1: '#fff0bf', c2: '#cc9436', trim: '#ffffff' }, tags: ['zloty'] },
      { id: 'noir', label: 'Czarny Aksamit', swatch: '#261c2e', style: { c1: '#352740', c2: '#0f0a14', trim: '#ffe494' }, tags: ['czarny'] }
    ] },
    { id: 'sho_ruby_bow', category: 'buty', slot: 'shoes', name: 'Rubinowe szpilki z jedwabną kokardą', price: 20, tags: ['czerwony', 'seksowny', 'wieczorowy', 'elegancki'], style: { type: 'bowHeels', c1: '#e62452', c2: '#7a0a24', trim: '#ffe694', sparkle: true } },
    { id: 'sho_pearl_bow', category: 'buty', slot: 'shoes', name: 'Ślubne perłowe czółenka z kokardą', price: 20, tags: ['bialy', 'ksiezniczka', 'balowy', 'elegancki'], style: { type: 'bowHeels', c1: '#ffffff', c2: '#d5def2', trim: '#ffe8a8', sparkle: true } },
    // +5 NOWYCH KOZAKÓW HAUTE COUTURE (v2.13.0 — KOZAKI ZA KOLANO & SZNUROWANE BOTKI NA SZPILCE!)
    { id: 'sho_boots_tall_noir', category: 'buty', slot: 'shoes', name: 'Czarne lakierowane kozaki za kolano', price: 24, tags: ['czarny', 'seksowny', 'wieczorowy', 'elegancki'], style: { type: 'tallBoots', c1: '#2e2436', c2: '#0d0812', trim: '#f2ca68', sparkle: true } },
    { id: 'sho_boots_tall_burgundy', category: 'buty', slot: 'shoes', name: 'Bordowe kozaki couture za kolano', price: 25, tags: ['czerwony', 'seksowny', 'wieczorowy', 'elegancki'], style: { type: 'tallBoots', c1: '#ad1b40', c2: '#4a0719', trim: '#f3b8a2', sparkle: true } },
    { id: 'sho_boots_tall_pearl', category: 'buty', slot: 'shoes', name: 'Perłowe kozaki ślubne z kryształkami', price: 26, diamondPrice: 2, tags: ['bialy', 'ksiezniczka', 'elegancki', 'wieczorowy'], style: { type: 'tallBoots', c1: '#fffdf9', c2: '#d4dae8', trim: '#ffe8a8', sparkle: true } },
    { id: 'sho_boots_ankle_champagne', category: 'buty', slot: 'shoes', name: 'Szampańskie sznurowane botki na szpilce', price: 23, tags: ['zloty', 'elegancki', 'casual', 'wieczorowy'], style: { type: 'ankleBoots', c1: '#f5dec2', c2: '#b88f5c', trim: '#ffe48f', sparkle: false } },
    { id: 'sho_boots_ankle_sapphire', category: 'buty', slot: 'shoes', name: 'Szafirowe botki Piltover ze złotymi sznurowadłami', price: 24, tags: ['niebieski', 'elegancki', 'formalny', 'seksowny'], style: { type: 'ankleBoots', c1: '#2e62c4', c2: '#102254', trim: '#f2ca68', sparkle: true } },
    { id: 'sho_gift_violet_gold', category: 'buty', slot: 'shoes', name: '🥊 Złote Kozaki Rywalki', price: 0, characterGiftFrom: 'violet', giftHint: 'Specjalny złoty prezent od tajemniczej rywalki (wygrany pojedynek lub zlecenie)', giftHintUnlocked: 'Prezent od Violet (wygrany pojedynek lub zlecenie Violet)', tags: ['zloty', 'seksowny', 'wieczorowy', 'elegancki'], style: { type: 'tallBoots', c1: '#ffe28a', c2: '#b87a1c', trim: '#e62458', sparkle: true } },

    // ======================== 14. DODATKI DO WŁOSÓW (+5 NOWYCH) ========================
    { id: 'hacc_diamond_tiara', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Diamentowa tiara księżniczki', price: 19, diamondPrice: 4, tags: ['ksiezniczka', 'elegancki', 'balowy'], style: { type: 'tiara', c1: '#fff4c2', c2: '#d9a441', gem: '#8fe6ff' } },
    { id: 'hacc_satin_bow', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Satynowa różowa kokarda z perłą', price: 13, tags: ['rozowy', 'romantyczny', 'casual'], style: { type: 'bow', c1: '#ff9ec4', c2: '#d44880' } },
    { id: 'hacc_flower_crown', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Wianek z zaczarowanych róż', price: 16, tags: ['romantyczny', 'rozowy', 'ksiezniczka'], style: { type: 'flowers', c1: '#ff94bc', c2: '#ffe680' } },
    { id: 'hacc_star_pins', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Złote spinki z gwiazdkami', price: 12, tags: ['zloty', 'wieczorowy', 'elegancki'], style: { type: 'stars', c1: '#ffe98a' } },
    // +5 NOWYCH DODATKÓW DO WŁOSÓW
    { id: 'hacc_ruby_tiara', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Rubinowa tiara różanego złota', price: 20, diamondPrice: 4, tags: ['ksiezniczka', 'czerwony', 'balowy'], style: { type: 'tiara', c1: '#ffd9e3', c2: '#c96f8c', gem: '#e61c4b' } },
    { id: 'hacc_emerald_bow', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Szmaragdowa aksamitna kokarda', price: 14, tags: ['zielony', 'elegancki', 'romantyczny'], style: { type: 'bow', c1: '#2ea86f', c2: '#0f4f31' } },
    { id: 'hacc_lilac_flowers', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Wianek z lawendowych kwiatów', price: 16, tags: ['fioletowy', 'romantyczny', 'ksiezniczka'], style: { type: 'flowers', c1: '#d9adff', c2: '#fff099' } },
    { id: 'hacc_crystal_pins', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Diamentowe spinki gwiazdki', price: 13, tags: ['bialy', 'wieczorowy', 'elegancki'], style: { type: 'stars', c1: '#d9f4ff' } },
    { id: 'hacc_noir_bow', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Czarna jedwabna kokarda paryska', price: 14, tags: ['czarny', 'formalny', 'elegancki'], style: { type: 'bow', c1: '#35293d', c2: '#120c17' } },
    // +5 NOWYCH DODATKÓW NA GŁOWĘ HAUTE COUTURE (OPASKA Z PERŁAMI, PARYSKI BERET, AUREOLA BOGINI GWIAZD!)
    { id: 'hacc_velvet_headband', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Królewska opaska aksamitna z perłami', price: 17, tags: ['czerwony', 'elegancki', 'formalny', 'ksiezniczka'], style: { type: 'pearlHeadband', c1: '#d9264d', c2: '#6e0a22', trim: '#fffaf5' }, variants: [
      { id: 'default', label: 'Rubinowy Aksamit', swatch: '#d9264d' },
      { id: 'noir', label: 'Czarny Aksamit', swatch: '#241c2b', style: { c1: '#32263d', c2: '#0e0914', trim: '#fffaf5' }, tags: ['czarny'] },
      { id: 'blush', label: 'Pudrowy Róż', swatch: '#ffa6cc', style: { c1: '#ffbad6', c2: '#c95c8a', trim: '#fffdf8' }, tags: ['rozowy'] }
    ] },
    { id: 'hacc_emerald_headband', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Szmaragdowa opaska z perłami', price: 17, tags: ['zielony', 'elegancki', 'formalny'], style: { type: 'pearlHeadband', c1: '#22a366', c2: '#0c4529', trim: '#fffaf5' } },
    { id: 'hacc_paris_beret', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Paryski beret Haute Couture z broszką', price: 18, tags: ['czarny', 'casual', 'formalny', 'elegancki'], style: { type: 'beret', c1: '#352740', c2: '#100818', trim: '#fff2c2' }, variants: [
      { id: 'default', label: 'Paryska Czerń', swatch: '#261c2e' },
      { id: 'crimson', label: 'Szkarłatny Szyk', swatch: '#d6224b', style: { c1: '#d9264d', c2: '#6b0a20', trim: '#fff2c2' }, tags: ['czerwony'] },
      { id: 'cream', label: 'Kremowa Perła', swatch: '#fff6e8', style: { c1: '#fff9f0', c2: '#d9ccb8', trim: '#ffe085' }, tags: ['bialy'] }
    ] },
    { id: 'hacc_rose_beret', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Różowy beret z perłową broszką', price: 18, tags: ['rozowy', 'romantyczny', 'casual'], style: { type: 'beret', c1: '#ffa8cc', c2: '#c95084', trim: '#fff9e6' } },
    { id: 'hacc_halo_goddess', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Aureola Bogini Gwiazd', price: 23, diamondPrice: 5, tags: ['zloty', 'ksiezniczka', 'balowy', 'wieczorowy'], style: { type: 'haloCrown', c1: '#ffec99', c2: '#c4881e', gem: '#b5f0ff' }, variants: [
      { id: 'default', label: 'Słoneczne Złoto', swatch: '#f5cc66' },
      { id: 'platinum', label: 'Platynowy Blask', swatch: '#e6f4ff', style: { c1: '#f2f8ff', c2: '#98b8db', gem: '#a8f0ff' }, tags: ['bialy'] },
      { id: 'rosegold', label: 'Różane Złoto', swatch: '#f3b8a2', style: { c1: '#f3b8a2', c2: '#b86858', gem: '#ff80b8' }, tags: ['rozowe_zloto'] }
    ] },
    // +5 NOWYCH WELONÓW KORONKOWYCH HAUTE COUTURE (v2.13.0!)
    { id: 'hacc_veil_bridal_ivory', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Ślubny welon katedralny z koronką Chantilly', price: 24, tags: ['bialy', 'ksiezniczka', 'romantyczny', 'balowy', 'elegancki'], style: { type: 'veil', c1: '#fffdf9', c2: '#dcd7d0', trim: '#fffaf2', sparkle: true } },
    { id: 'hacc_veil_champagne_royal', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Królewski welon szampański ze złotym grzebieniem', price: 25, tags: ['zloty', 'ksiezniczka', 'balowy', 'elegancki'], style: { type: 'veil', c1: '#f7e5c6', c2: '#c7a470', trim: '#ffe8a3', sparkle: true } },
    { id: 'hacc_veil_blush_princess', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Różany welon księżniczki z perłami', price: 24, tags: ['rozowy', 'ksiezniczka', 'romantyczny', 'balowy'], style: { type: 'veil', c1: '#ffd4e6', c2: '#cc7098', trim: '#f3b8a2', sparkle: true } },
    { id: 'hacc_veil_gothic_noir', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Czarny koronkowy welon gotycki', price: 25, tags: ['czarny', 'wieczorowy', 'seksowny', 'elegancki'], style: { type: 'veil', c1: '#352740', c2: '#110a17', trim: '#d9c8e8', sparkle: false } },
    { id: 'hacc_veil_stardust_pearl', category: 'dodatki_wlosy', slot: 'hairAcc', name: 'Gwiezdny welon wróżki z błękitnym blaskiem', price: 26, diamondPrice: 3, tags: ['niebieski', 'ksiezniczka', 'balowy', 'wrozka'], style: { type: 'veil', c1: '#d4ecff', c2: '#689cd9', trim: '#eef7ff', sparkle: true } },
    { id: 'hacc_gift_joe_gold', category: 'dodatki_wlosy', slot: 'hairAcc', name: '📖 Złota Aureola z Antykwariatu od Joe', price: 0, characterGiftFrom: 'joe', giftHint: 'Prezent od Joe (75%+ Obsesji lub ukończony Event 100%)', tags: ['zloty', 'wieczorowy', 'balowy', 'ksiezniczka'], style: { type: 'haloCrown', c1: '#ffe694', c2: '#c4881e', gem: '#52e0a8' } },

    // ======================== 15. SKRZYDŁA WRÓŻEK (+5 NOWYCH W JAKOŚCI AI!) ========================
    { id: 'wng_barbie_rose', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Różowej Wróżki', price: 29, tags: ['skrzydla', 'rozowy', 'wrozka', 'ksiezniczka'], style: { type: 'fairySecret', img: 'assets/wings-rose.png', c1: '#ffb3df', c2: '#ff5eb8', c3: '#ffe8a8', vein: '#fff5fb' } },
    { id: 'wng_barbie_sapphire', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Błękitnej Tajemnicy', price: 30, tags: ['skrzydla', 'niebieski', 'wrozka', 'ksiezniczka'], style: { type: 'fairySecret', img: 'assets/wings-sapphire.png', c1: '#a8f0ff', c2: '#5a94ff', c3: '#e8b8ff', vein: '#ffffff' } },
    { id: 'wng_barbie_lavender', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Fioletowej Magii', price: 30, tags: ['skrzydla', 'fioletowy', 'wrozka', 'romantyczny'], style: { type: 'fairySecret', img: 'assets/wings-lavender.png', c1: '#ecc2ff', c2: '#9a4dff', c3: '#ffaad8', vein: '#fff2ff' } },
    { id: 'wng_barbie_gold', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Złotego Pyłu', price: 31, tags: ['skrzydla', 'zloty', 'wrozka', 'elegancki'], style: { type: 'fairySecret', img: 'assets/wings-gold.png', c1: '#fff4b8', c2: '#f0a835', c3: '#ffbdd9', vein: '#fffdf0' } },
    // +5 NOWYCH SKRZYDEŁ WRÓŻEK
    { id: 'wng_barbie_emerald', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Szmaragdowego Ogrodu', price: 30, tags: ['skrzydla', 'zielony', 'wrozka', 'ksiezniczka'], style: { type: 'fairySecret', img: 'assets/wings-emerald.png', c1: '#8ff5c4', c2: '#22b876' } },
    { id: 'wng_barbie_ruby', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Rubinowego Płomienia', price: 31, tags: ['skrzydla', 'czerwony', 'wrozka', 'wieczorowy'], style: { type: 'fairySecret', img: 'assets/wings-ruby.png', c1: '#ff8da6', c2: '#d91c48' } },
    { id: 'wng_barbie_pearl', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Perłowego Anioła', price: 31, tags: ['skrzydla', 'bialy', 'wrozka', 'elegancki'], style: { type: 'fairySecret', img: 'assets/wings-pearl.png', c1: '#ffffff', c2: '#cfe3ff' } },
    { id: 'wng_barbie_peach', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Brzoskwiniowego Świtu', price: 30, tags: ['skrzydla', 'rozowy', 'wrozka', 'romantyczny'], style: { type: 'fairySecret', img: 'assets/wings-peach.png', c1: '#ffd4b8', c2: '#f08762' } },
    { id: 'wng_barbie_midnight', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Gwiezdnej Północy', price: 32, tags: ['skrzydla', 'niebieski', 'fioletowy', 'wrozka'], style: { type: 'fairySecret', img: 'assets/wings-midnight.png', c1: '#9aa8ff', c2: '#3f3bc4' } },
    // +5 NOWYCH SKRZYDEŁ WRÓŻEK (v2.13.0 — AI-tinted!)
    { id: 'wng_rosegold_fairy', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Wróżki Różowego Złota', price: 33, tags: ['skrzydla', 'rozowe_zloto', 'wrozka', 'ksiezniczka'], style: { type: 'fairySecret', img: 'assets/wings-pearl.png', tintedWing: true, c1: '#f7c8b6', c2: '#c47260' } },
    { id: 'wng_frost_teal', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Morskiego Kryształu', price: 32, tags: ['skrzydla', 'niebieski', 'zielony', 'wrozka'], style: { type: 'fairySecret', img: 'assets/wings-pearl.png', tintedWing: true, c1: '#8ef5ee', c2: '#148a8f' } },
    { id: 'wng_obsidian_night', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Nocnego Obsydianu', price: 34, tags: ['skrzydla', 'czarny', 'wieczorowy', 'wrozka'], style: { type: 'fairySecret', img: 'assets/wings-pearl.png', tintedWing: true, c1: '#4d3a61', c2: '#150d1f' } },
    { id: 'wng_coral_sunset', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Koralowego Zachodu', price: 32, tags: ['skrzydla', 'czerwony', 'romantyczny', 'wrozka'], style: { type: 'fairySecret', img: 'assets/wings-pearl.png', tintedWing: true, c1: '#ffab91', c2: '#cf4836' } },
    { id: 'wng_orchid_mist', category: 'skrzydla', slot: 'wings', name: 'Skrzydła Orchideowej Mgły', price: 33, tags: ['skrzydla', 'fioletowy', 'rozowy', 'wrozka'], style: { type: 'fairySecret', img: 'assets/wings-pearl.png', tintedWing: true, c1: '#f2b8ff', c2: '#9c36c2' } },

    // ======================== 16. BIELIZNA (+5 NOWYCH + WARIANTY!) ========================
    { id: 'lng_scarlet_lace', category: 'bielizna', slot: 'lingerie', name: 'Seksowny koronkowy komplet szkarłatny', price: 22, tags: ['bielizna', 'seksowny', 'czerwony', 'wieczorowy'], style: { type: 'laceSet', c1: '#d91c45', c2: '#7a0922', garter: false } },
    { id: 'lng_noir_corset', category: 'bielizna', slot: 'lingerie', name: 'Seksowny czarny gorset z koronką', price: 26, tags: ['bielizna', 'seksowny', 'czarny', 'wieczorowy'], style: { type: 'sexyCorset', c1: '#2d2036', c2: '#0d0712', trim: '#e6b85c', stockings: false }, variants: [
      { id: 'default', label: 'Czarny', swatch: '#221729' },
      { id: 'scarlet', label: 'Szkarłatny', swatch: '#cc143e', style: { c1: '#e0244f', c2: '#66081d', trim: '#ffe085' }, tags: ['czerwony'] },
      { id: 'pearl', label: 'Perłowy', swatch: '#f5f7fc', style: { c1: '#ffffff', c2: '#d6def2', trim: '#f5d27a' }, tags: ['bialy'] }
    ] },
    { id: 'lng_blush_satin', category: 'bielizna', slot: 'lingerie', name: 'Różana bielizna z tiulem i wstążkami', price: 19, tags: ['bielizna', 'rozowy', 'romantyczny'], style: { type: 'laceSet', c1: '#ffa3c8', c2: '#d45088', garter: false } },
    { id: 'lng_champagne_pearl', category: 'bielizna', slot: 'lingerie', name: 'Seksowna bielizna szampańska z perłami', price: 24, tags: ['bielizna', 'seksowny', 'zloty', 'elegancki'], style: { type: 'laceSet', c1: '#ffe9c4', c2: '#cfa05b', garter: false, pearls: true } },
    { id: 'lng_violet_silk', category: 'bielizna', slot: 'lingerie', name: 'Seksowny fioletowy gorset jedwabny', price: 25, tags: ['bielizna', 'seksowny', 'fioletowy', 'wieczorowy'], style: { type: 'sexyCorset', c1: '#6e289c', c2: '#290c42', trim: '#ffd9eb', stockings: false } },
    // +5 NOWYCH BIELIZN
    { id: 'lng_emerald_corset', category: 'bielizna', slot: 'lingerie', name: 'Szmaragdowy gorset koronkowy', price: 26, tags: ['bielizna', 'seksowny', 'zielony', 'wieczorowy'], style: { type: 'sexyCorset', c1: '#1d8a59', c2: '#093823', trim: '#ffe494', stockings: false } },
    { id: 'lng_bridal_pearl', category: 'bielizna', slot: 'lingerie', name: 'Śnieżnobiały komplet z perłami', price: 24, tags: ['bielizna', 'bialy', 'romantyczny', 'seksowny'], style: { type: 'laceSet', c1: '#ffffff', c2: '#d9dff0', garter: false, pearls: true } },
    { id: 'lng_sapphire_corset', category: 'bielizna', slot: 'lingerie', name: 'Szafirowy aksamitny gorset', price: 26, tags: ['bielizna', 'seksowny', 'niebieski', 'wieczorowy'], style: { type: 'sexyCorset', c1: '#2658b8', c2: '#0d204d', trim: '#ffe28a', stockings: false } },
    { id: 'lng_ruby_corset', category: 'bielizna', slot: 'lingerie', name: 'Seksowny rubinowy gorset z czarną koronką', price: 28, tags: ['bielizna', 'seksowny', 'czerwony', 'wieczorowy'], style: { type: 'sexyCorset', c1: '#cc143e', c2: '#59061a', trim: '#ffe085', stockings: false, sparkle: true } },
    { id: 'lng_peach_lace', category: 'bielizna', slot: 'lingerie', name: 'Brzoskwiniowy koronkowy komplet', price: 22, tags: ['bielizna', 'romantyczny', 'rozowy', 'seksowny'], style: { type: 'laceSet', c1: '#ffc9b0', c2: '#d97659', garter: false, pearls: true } },
    // +5 NOWYCH BIELIZN (v2.13.0)
    { id: 'lng_rosegold_silk', category: 'bielizna', slot: 'lingerie', name: 'Jedwabna bielizna Różowe Złoto z perłami', price: 26, tags: ['bielizna', 'rozowe_zloto', 'seksowny', 'romantyczny'], style: { type: 'laceSet', c1: '#f5c0ae', c2: '#bd6c5c', garter: false, pearls: true, sparkle: true } },
    { id: 'lng_teal_corset', category: 'bielizna', slot: 'lingerie', name: 'Morski aksamitny gorset koronkowy', price: 27, tags: ['bielizna', 'niebieski', 'zielony', 'seksowny', 'wieczorowy'], style: { type: 'sexyCorset', c1: '#239494', c2: '#09383c', trim: '#ffe699', stockings: false } },
    { id: 'lng_ivory_bridal_corset', category: 'bielizna', slot: 'lingerie', name: 'Ślubny gorset perłowy z haftem', price: 28, tags: ['bielizna', 'bialy', 'romantyczny', 'seksowny'], style: { type: 'sexyCorset', c1: '#fffdf9', c2: '#d9d3c7', trim: '#fff4d4', stockings: false, sparkle: true } },
    { id: 'lng_burgundy_lace', category: 'bielizna', slot: 'lingerie', name: 'Bordowy koronkowy komplet wieczorowy', price: 25, tags: ['bielizna', 'czerwony', 'seksowny', 'wieczorowy'], style: { type: 'laceSet', c1: '#9c1638', c2: '#420516', garter: false, sparkle: true } },
    { id: 'lng_lavender_pearl_lace', category: 'bielizna', slot: 'lingerie', name: 'Lawendowa bielizna z perłowym łańcuszkiem', price: 24, tags: ['bielizna', 'fioletowy', 'romantyczny', 'seksowny'], style: { type: 'laceSet', c1: '#e0bdff', c2: '#894cc4', garter: false, pearls: true } },

    // ======================== 17. KRÓLEWSKA GARDEROBA (+5 NOWYCH + WARIANTY!) ========================
    { id: 'roy_belle_gold', category: 'krolewska', slot: 'fullDress', name: 'Złota Suknia Belli', price: 43, tags: ['krolewska', 'ksiezniczka', 'zloty', 'balowy'], style: { type: 'princessGown', c1: '#ffec85', c2: '#d99816', trim: '#fff7c2', neckline: 'offShoulder', draped: true, sparkle: true }, variants: [
      { id: 'default', label: 'Złota Balowa', swatch: '#f5cc58' },
      { id: 'winter_red', label: 'Zimowa Czerwień', swatch: '#cf1f48', style: { c1: '#eb3862', c2: '#7a0a24', trim: '#ffe694' }, tags: ['czerwony'] },
      { id: 'rose', label: 'Różana', swatch: '#ff9cc4', style: { c1: '#ffc2dc', c2: '#cc4b82', trim: '#ffe9a6' }, tags: ['rozowy'] }
    ] },
    { id: 'roy_cinderella_ball', category: 'krolewska', slot: 'fullDress', name: 'Kryształowa Suknia Kopciuszka', price: 46, tags: ['krolewska', 'ksiezniczka', 'niebieski', 'balowy'], style: { type: 'princessGown', c1: '#c4ecff', c2: '#4893e3', trim: '#ffffff', neckline: 'puff', draped: true, sparkle: true }, variants: [
      { id: 'default', label: 'Błękitna', swatch: '#7cc8ff' },
      { id: 'silver', label: 'Srebrna Perła', swatch: '#eaf2ff', style: { c1: '#ffffff', c2: '#c5d4ed', trim: '#ffffff' }, tags: ['bialy'] },
      { id: 'pink', label: 'Różowa', swatch: '#ffa6cc', style: { c1: '#ffd0e6', c2: '#d45c90', trim: '#fff4d4' }, tags: ['rozowy'] }
    ] },
    { id: 'roy_rapunzel_lavender', category: 'krolewska', slot: 'fullDress', name: 'Lawendowa Suknia Roszpunki', price: 43, tags: ['krolewska', 'ksiezniczka', 'fioletowy', 'balowy'], style: { type: 'princessGown', c1: '#e2bdff', c2: '#8944c4', trim: '#ffd6eb', neckline: 'puff', laced: true, sparkle: true }, variants: [
      { id: 'default', label: 'Lawendowa', swatch: '#c48aff' },
      { id: 'sun', label: 'Słoneczne Złoto', swatch: '#f5cc68', style: { c1: '#ffec99', c2: '#cf8e21', trim: '#fff5d6' }, tags: ['zloty'] },
      { id: 'blossom', label: 'Kwiatowy Róż', swatch: '#ff9ec4', style: { c1: '#ffc9e0', c2: '#cc4e86', trim: '#ffe69e' }, tags: ['rozowy'] }
    ] },
    { id: 'roy_jasmine_teal', category: 'krolewska', slot: 'fullDress', name: 'Turkusowa Kreacja Księżniczki Agrabahu', price: 42, tags: ['krolewska', 'ksiezniczka', 'niebieski', 'seksowny'], style: { type: 'jasmineSet', c1: '#57e3db', c2: '#138a8c', trim: '#ffe078' }, variants: [
      { id: 'default', label: 'Turkusowa', swatch: '#35ccc6' },
      { id: 'ruby', label: 'Rubinowa', swatch: '#d6224b', style: { c1: '#eb3d66', c2: '#7a0a24', trim: '#ffe28a' }, tags: ['czerwony'] },
      { id: 'purple', label: 'Ametystowa', swatch: '#a855e8', style: { c1: '#d299ff', c2: '#63229e', trim: '#ffe694' }, tags: ['fioletowy'] }
    ] },
    { id: 'roy_snow_classic', category: 'krolewska', slot: 'fullDress', name: 'Królewska Suknia Śnieżki', price: 41, tags: ['krolewska', 'ksiezniczka', 'zloty', 'balowy'], style: { type: 'snowGown', c1: '#1d377a', c2: '#ffe478', trim: '#d62848' } },
    { id: 'roy_velvet_cape', category: 'krolewska', slot: 'jacket', name: 'Królewska Peleryna z Gronostajem', price: 31, tags: ['krolewska', 'ksiezniczka', 'czerwony', 'balowy'], style: { type: 'royalCape', c1: '#a81439', c2: '#59081d', trim: '#fff7e8' } },
    { id: 'roy_queen_crown', category: 'krolewska', slot: 'hairAcc', name: 'Złota Korona Królewskiego Dworu', price: 26, diamondPrice: 5, tags: ['krolewska', 'ksiezniczka', 'zloty'], style: { type: 'royalCrown', c1: '#ffec99', c2: '#c9881c', gem: '#e62253' } },
    // +5 NOWYCH KRÓLEWSKICH KREACJI
    { id: 'roy_ariel_aqua', category: 'krolewska', slot: 'fullDress', name: 'Morska Suknia Syrenki Arielki', price: 44, tags: ['krolewska', 'ksiezniczka', 'niebieski', 'zielony', 'balowy'], style: { type: 'mermaidGown', c1: '#6ef2de', c2: '#148787', trim: '#ffe8a8', slit: true, sparkle: true } },
    { id: 'roy_tiana_lily', category: 'krolewska', slot: 'fullDress', name: 'Suknia Zielonej Lilii Tiany', price: 44, tags: ['krolewska', 'ksiezniczka', 'zielony', 'balowy'], style: { type: 'princessGown', c1: '#c8f7b2', c2: '#379c52', trim: '#fff5b8', neckline: 'offShoulder', draped: true, sparkle: true } },
    { id: 'roy_elsa_ice', category: 'krolewska', slot: 'fullDress', name: 'Lodowa Suknia Królowej Śniegu', price: 46, tags: ['krolewska', 'ksiezniczka', 'niebieski', 'balowy', 'galowy'], style: { type: 'princessGown', c1: '#dcf7ff', c2: '#56b4eb', trim: '#ffffff', neckline: 'sweetheart', draped: true, sparkle: true }, variants: [
      { id: 'default', label: 'Lodowy Błękit', swatch: '#94e2ff' },
      { id: 'aurora', label: 'Zorza Fioletowa', swatch: '#c994ff', style: { c1: '#ecd4ff', c2: '#7a3ec4', trim: '#ffffff' }, tags: ['fioletowy'] },
      { id: 'frost', label: 'Królewska Biel', swatch: '#f5faff', style: { c1: '#ffffff', c2: '#c9dcf5', trim: '#e6f5ff' }, tags: ['bialy'] }
    ] },
    { id: 'roy_sapphire_cape', category: 'krolewska', slot: 'jacket', name: 'Szafirowa Peleryna Królowej Zimy', price: 31, tags: ['krolewska', 'ksiezniczka', 'niebieski', 'balowy'], style: { type: 'royalCape', c1: '#2359bd', c2: '#0f2559', trim: '#f2f9ff' } },
    { id: 'roy_sapphire_crown', category: 'krolewska', slot: 'hairAcc', name: 'Szafirowa Korona Północy', price: 28, diamondPrice: 5, tags: ['krolewska', 'ksiezniczka', 'niebieski', 'bialy'], style: { type: 'royalCrown', c1: '#eef7ff', c2: '#89b4db', gem: '#2e74e8' } },
    // +5 NOWYCH KRÓLEWSKICH KREACJI (v2.13.0)
    { id: 'roy_rosegold_princess', category: 'krolewska', slot: 'fullDress', name: 'Królewska Suknia Księżniczki Różowego Złota', price: 47, tags: ['krolewska', 'ksiezniczka', 'rozowe_zloto', 'balowy'], style: { type: 'princessGown', c1: '#f5bfa8', c2: '#b86858', trim: '#fff4d4', neckline: 'offShoulder', draped: true, sparkle: true } },
    { id: 'roy_emerald_cape', category: 'krolewska', slot: 'jacket', name: 'Szmaragdowa Peleryna Królewskiego Dworu', price: 33, tags: ['krolewska', 'ksiezniczka', 'zielony', 'balowy'], style: { type: 'royalCape', c1: '#1d8a58', c2: '#0a3d25', trim: '#fff6e3' } },
    { id: 'roy_bridal_queen_veil', category: 'krolewska', slot: 'hairAcc', name: 'Królewski Welon Koronacyjny z Perłami', price: 30, diamondPrice: 4, tags: ['krolewska', 'ksiezniczka', 'bialy', 'balowy'], style: { type: 'veil', c1: '#fffdf9', c2: '#d9d4cc', trim: '#ffe699', sparkle: true } },
    { id: 'roy_midnight_swan_gown', category: 'krolewska', slot: 'fullDress', name: 'Suknia Czarnego Łabędzia ze Złotem', price: 47, tags: ['krolewska', 'ksiezniczka', 'czarny', 'zloty', 'balowy'], style: { type: 'princessGown', c1: '#2d2138', c2: '#0c0712', trim: '#f5cc68', neckline: 'sweetheart', draped: true, sparkle: true } },
    { id: 'roy_coral_agrabah', category: 'krolewska', slot: 'fullDress', name: 'Koralowa Kreacja Pustynnej Księżniczki', price: 44, tags: ['krolewska', 'ksiezniczka', 'czerwony', 'seksowny'], style: { type: 'jasmineSet', c1: '#ff9478', c2: '#bd3826', trim: '#ffe894' } },

    // ======================== 18. GARDEROBA PREMIUM (+5 NOWYCH + WARIANTY, ODBLOKOWANIE 100 DIAMENTÓW) ========================
    { id: 'prm_diamond_empress', category: 'premium', slot: 'fullDress', name: 'Platynowa Suknia Diamentowej Królowej', price: 50, tags: ['premium', 'ksiezniczka', 'balowy', 'elegancki', 'bialy'], style: { type: 'princessGown', c1: '#ffffff', c2: '#c7d9f7', trim: '#ffd980', neckline: 'sweetheart', draped: true, sparkle: true, halo: true }, variants: [
      { id: 'default', label: 'Platynowa', swatch: '#f2f6ff' },
      { id: 'pink_dia', label: 'Różowy Diament', swatch: '#ffa8d0', style: { c1: '#ffd4e8', c2: '#d95898', trim: '#ffe9a6' }, tags: ['rozowy'] },
      { id: 'noir_dia', label: 'Czarny Diament', swatch: '#281f33', style: { c1: '#3c2e4a', c2: '#100a17', trim: '#ffe28a' }, tags: ['czarny'] }
    ] },
    { id: 'prm_obsidian_couture', category: 'premium', slot: 'fullDress', name: 'Haute Couture Suknia z Czarnego Aksamitu i Złota', price: 53, tags: ['premium', 'wieczorowy', 'czarny', 'seksowny', 'zloty'], style: { type: 'mermaidGown', c1: '#1d1424', c2: '#08040d', trim: '#ffd86b', slit: true, sparkle: true } },
    { id: 'prm_rose_gold_angel', category: 'premium', slot: 'wings', name: 'Imperialne Skrzydła Kryształowej Wróżki', price: 41, tags: ['premium', 'skrzydla', 'wrozka', 'zloty', 'rozowy'], style: { type: 'fairySecret', img: 'assets/wings-imperial.png', c1: '#fff0c4', c2: '#ff70c4', c3: '#94ecff', vein: '#ffffff', imperial: true } },
    { id: 'prm_couture_lingerie', category: 'premium', slot: 'lingerie', name: 'Luksusowa Bielizna Haute Couture z Diamentami', price: 36, tags: ['premium', 'bielizna', 'seksowny', 'czarny', 'zloty'], style: { type: 'sexyCorset', c1: '#3b0920', c2: '#14030b', trim: '#ffe494', stockings: false, sparkle: true } },
    { id: 'prm_imperial_tiara', category: 'premium', slot: 'hairAcc', name: 'Korona Cesarzowej z Różowych Diamentów', price: 34, diamondPrice: 6, tags: ['premium', 'ksiezniczka', 'rozowy', 'elegancki'], style: { type: 'royalCrown', c1: '#ffe6f2', c2: '#e6a85c', gem: '#ff4da6', sparkle: true } },
    { id: 'prm_diamond_heels', category: 'premium', slot: 'shoes', name: 'Szpilki wysadzane Diamentami', price: 29, tags: ['premium', 'elegancki', 'wieczorowy', 'zloty'], style: { type: 'strappy', c1: '#fff4cf', c2: '#d99e36', trim: '#ffffff', sparkle: true } },
    { id: 'prm_diamond_collier', category: 'premium', slot: 'necklace', name: 'Kolia Królewska ze 100-Karatowym Diamentem', price: 31, diamondPrice: 6, tags: ['premium', 'elegancki', 'wieczorowy', 'ksiezniczka'], style: { type: 'choker', c1: '#ffffff', gem: '#ff80c4', royalDrop: true } },
    // +5 NOWYCH KREACJI PREMIUM
    { id: 'prm_celestial_sapphire', category: 'premium', slot: 'fullDress', name: 'Gwiezdna Suknia Szafirowej Cesarzowej', price: 54, tags: ['premium', 'ksiezniczka', 'niebieski', 'balowy', 'wieczorowy'], style: { type: 'princessGown', c1: '#a8d5ff', c2: '#234eb5', trim: '#ffe899', neckline: 'offShoulder', draped: true, sparkle: true, halo: true } },
    { id: 'prm_rosegold_gala', category: 'premium', slot: 'fullDress', name: 'Diamentowa Suknia Syrenka Różowego Złota', price: 53, tags: ['premium', 'rozowy', 'zloty', 'seksowny', 'wieczorowy'], style: { type: 'mermaidGown', c1: '#ffcad4', c2: '#c95d82', trim: '#fff2bd', slit: true, sparkle: true } },
    { id: 'prm_diamond_gloves', category: 'premium', slot: 'gloves', name: 'Diamentowe Rękawiczki Operowe Haute Couture', price: 30, tags: ['premium', 'bialy', 'elegancki', 'balowy'], style: { type: 'operaGloves', c1: '#ffffff', c2: '#d9e8ff', trim: '#ffe899', lace: true } },
    { id: 'prm_gold_fur_coat', category: 'premium', slot: 'jacket', name: 'Cesarskie Futerko ze Złotego Kaszmiru', price: 38, tags: ['premium', 'zloty', 'elegancki', 'wieczorowy'], style: { type: 'furCoat', c1: '#fff6d9', c2: '#d6a456', trim: '#ffffff' } },
    { id: 'prm_crystal_bag', category: 'premium', slot: 'bag', name: 'Kryształowa Torebka Diamentowej Królowej', price: 31, diamondPrice: 5, tags: ['premium', 'bialy', 'zloty', 'wieczorowy'], style: { type: 'clutch', c1: '#eef7ff', c2: '#a8d0f5', trim: '#ffe48f' } },
    // +5 NOWYCH KREACJI PREMIUM (v2.13.0)
    { id: 'prm_rosegold_imperial_tiara', category: 'premium', slot: 'hairAcc', name: 'Cesarska Tiara z Różowego Złota i Diamentów', price: 36, diamondPrice: 6, tags: ['premium', 'rozowe_zloto', 'ksiezniczka', 'balowy'], style: { type: 'royalCrown', c1: '#f5bfa8', c2: '#b86858', gem: '#ffdce8', sparkle: true } },
    { id: 'prm_diamond_tall_boots', category: 'premium', slot: 'shoes', name: 'Diamentowe Kozaki za Kolano Haute Couture', price: 34, diamondPrice: 4, tags: ['premium', 'bialy', 'elegancki', 'seksowny', 'wieczorowy'], style: { type: 'tallBoots', c1: '#eef7ff', c2: '#9cbce0', trim: '#ffe899', sparkle: true } },
    { id: 'prm_imperial_cathedral_veil', category: 'premium', slot: 'hairAcc', name: 'Imperialny Welon Katedralny z Różowego Złota', price: 35, diamondPrice: 5, tags: ['premium', 'rozowe_zloto', 'ksiezniczka', 'balowy'], style: { type: 'veil', c1: '#fae0d6', c2: '#c98878', trim: '#ffe8a8', sparkle: true } },
    { id: 'prm_emerald_imperial_gown', category: 'premium', slot: 'fullDress', name: 'Cesarska Suknia Szmaragdowej Królowej', price: 56, tags: ['premium', 'zielony', 'ksiezniczka', 'balowy', 'wieczorowy'], style: { type: 'princessGown', c1: '#70ebb0', c2: '#10663d', trim: '#ffe899', neckline: 'sweetheart', draped: true, sparkle: true, halo: true } },
    { id: 'prm_rosegold_opera_gloves', category: 'premium', slot: 'gloves', name: 'Królewskie Rękawiczki Operowe Różowe Złoto', price: 32, tags: ['premium', 'rozowe_zloto', 'elegancki', 'balowy'], style: { type: 'operaGloves', c1: '#f5bfa8', c2: '#b86858', trim: '#fff4d4', lace: true } }
  ];

  const COLOR_TAGS = new Set(['rozowy', 'niebieski', 'czerwony', 'czarny', 'bialy', 'zloty', 'zielony', 'fioletowy', 'rozowe_zloto']);

  // ==================== STRICTLY NON-OVERLAPPING COUTURE VARIANT ENGINE (v2.13.0) ====================
  // Gwarantuje brak pokrywających się kolorów ani odcieni na żadnym przedmiocie (min. dystans RGB + kąt barwy Hue)!
  function parseHexRgb(hex) {
    if (!hex || typeof hex !== 'string' || !hex.startsWith('#')) return { r: 200, g: 160, b: 180 };
    let h = hex.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const n = parseInt(h, 16);
    if (isNaN(n)) return { r: 200, g: 160, b: 180 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let h = 0, s = 0, l = (mx + mn) / 2;
    if (d > 1e-5) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      if (mx === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (mx === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    return { h, s, l };
  }
  function colorsTooClose(hexA, hexB, minDist = 92, minHueDeg = 38) {
    const a = parseHexRgb(hexA), b = parseHexRgb(hexB);
    const dr = a.r - b.r, dg = a.g - b.g, db = a.b - b.b;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    if (dist < minDist) return true;
    const ha = rgbToHsl(a.r, a.g, a.b), hb = rgbToHsl(b.r, b.g, b.b);
    // Jeśli oba kolory są nasycone, nie pozwól na dwa odcienie tej samej barwy (np. dwa różne róże lub dwa różne błękity)!
    if (ha.s > 0.24 && hb.s > 0.24) {
      let dh = Math.abs(ha.h - hb.h);
      if (dh > 180) dh = 360 - dh;
      if (dh < minHueDeg) return true;
    }
    // Jeśli oba są bardzo ciemne (noir) lub bardzo jasne (biel/krem), traktuj jako ten sam odcień!
    if (ha.l < 0.22 && hb.l < 0.22) return true;
    if (ha.l > 0.84 && hb.l > 0.84 && ha.s < 0.35 && hb.s < 0.35) return true;
    return false;
  }

  // Kuratorowana paleta kontrastowych, wyraźnie rozdzielonych wariantów couture
  const GARMENT_PALETTE = [
    { id: 'v_noir', label: 'Obsydian', swatch: '#221a29', c1: '#352940', c2: '#0f0a14', trim: '#f2ca68', tag: 'czarny' },
    { id: 'v_crimson', label: 'Karmazyn', swatch: '#c91b44', c1: '#e02f59', c2: '#63081e', trim: '#ffe28a', tag: 'czerwony' },
    { id: 'v_sapphire', label: 'Szafir', swatch: '#285ec4', c1: '#427be0', c2: '#10245e', trim: '#ffe694', tag: 'niebieski' },
    { id: 'v_emerald', label: 'Szmaragd', swatch: '#1e9460', c1: '#42bd82', c2: '#0b4228', trim: '#ffe494', tag: 'zielony' },
    { id: 'v_pearl', label: 'Perłowa Biel', swatch: '#f5f7fc', c1: '#ffffff', c2: '#d2dbe8', trim: '#f2ca68', tag: 'bialy' },
    { id: 'v_rosegold', label: 'Różowe Złoto', swatch: '#eda996', c1: '#f5bfa8', c2: '#b86858', trim: '#fff4eb', tag: 'rozowe_zloto' },
    { id: 'v_amethyst', label: 'Ametyst', swatch: '#8a3ec9', c1: '#ba78f0', c2: '#3f1169', trim: '#ffe6b3', tag: 'fioletowy' },
    { id: 'v_teal', label: 'Morski Turkus', swatch: '#20b5b0', c1: '#59e0d8', c2: '#0e6166', trim: '#fff0bd', tag: 'niebieski' },
    { id: 'v_gold', label: 'Złoto', swatch: '#e6b445', c1: '#ffea94', c2: '#bd831c', trim: '#fff7d6', tag: 'zloty' },
    { id: 'v_rose', label: 'Malinowy Róż', swatch: '#f06ba6', c1: '#ffa3cc', c2: '#c23876', trim: '#fff0f6', tag: 'rozowy' }
  ];

  const JEWEL_PALETTE = [
    { id: 'v_rosegold', label: 'Różowe Złoto', swatch: '#eda996', c1: '#f3b8a2', c2: '#b86858', gem: '#ffd6e6', tag: 'rozowe_zloto' },
    { id: 'v_platinum', label: 'Platyna & Diament', swatch: '#eaf4ff', c1: '#f2f8ff', c2: '#98b4d4', gem: '#b0ecff', tag: 'bialy' },
    { id: 'v_gold_ruby', label: 'Złoto & Rubin', swatch: '#d9224e', c1: '#f5cc66', c2: '#bd831c', gem: '#e61c50', tag: 'czerwony' },
    { id: 'v_emerald', label: 'Szmaragd', swatch: '#1e9e64', c1: '#f5cc66', c2: '#bd831c', gem: '#1ec478', tag: 'zielony' },
    { id: 'v_sapphire', label: 'Szafir', swatch: '#2864d4', c1: '#eef6ff', c2: '#8ab0d9', gem: '#2e74e8', tag: 'niebieski' },
    { id: 'v_amethyst', label: 'Ametyst', swatch: '#9642d9', c1: '#f2d9ff', c2: '#9c68c2', gem: '#a84dff', tag: 'fioletowy' }
  ];

  const GLASSES_PALETTE = [
    { id: 'v_noir', label: 'Czarna Diwa', swatch: '#201829', frame: '#241c2b', lens: 'rgba(15,10,22,0.72)', tag: 'czarny' },
    { id: 'v_rosegold', label: 'Różowe Złoto', swatch: '#eda996', frame: '#f2b8a2', lens: 'rgba(196,98,96,0.46)', tag: 'rozowe_zloto' },
    { id: 'v_sapphire', label: 'Szafir & Złoto', swatch: '#2e6ad6', frame: '#f2c860', lens: 'rgba(32,96,205,0.50)', tag: 'niebieski' },
    { id: 'v_ruby', label: 'Rubinowe Szkła', swatch: '#d6204b', frame: '#f2c860', lens: 'rgba(210,26,72,0.52)', tag: 'czerwony' },
    { id: 'v_emerald', label: 'Szmaragdowe', swatch: '#1f9c64', frame: '#f2c860', lens: 'rgba(20,138,88,0.50)', tag: 'zielony' },
    { id: 'v_pearl', label: 'Perłowa Biel', swatch: '#f5f7fc', frame: '#fffaf5', lens: 'rgba(48,36,68,0.54)', tag: 'bialy' }
  ];

  // Naturalne, wyraźnie blond (zero siwizny/bieli i zero jaskrawej żółci!)
  const HAIR_BLONDE_PALETTE = [
    { id: 'v_vanilla_blond', label: 'Waniliowy Blond', swatch: '#efd5a8', c1: '#fae8c8', c2: '#e4c494', c3: '#b58d5a' },
    { id: 'v_honey_blond', label: 'Miodowy Blond', swatch: '#dfb06e', c1: '#f7dba8', c2: '#daa864', c3: '#a37035' },
    { id: 'v_caramel_blond', label: 'Karmelowy Blond', swatch: '#c78f56', c1: '#edd0a2', c2: '#c99359', c3: '#8f5d2f' },
    { id: 'v_strawberry_blond', label: 'Truskawkowy Blond', swatch: '#e5b299', c1: '#f9ddd0', c2: '#dda890', c3: '#aa725a' },
    { id: 'v_beige_blond', label: 'Piaskowy Blond', swatch: '#d4b386', c1: '#f2dcba', c2: '#d2af82', c3: '#9d774c' }
  ];

  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function enrichNonOverlappingVariants() {
    ITEMS.forEach(item => {
      if (!item || !item.style) return;
      // Nie mieszamy kolorów unikalnych skrzydeł z dedykowanymi gotowymi obrazkami ani jednorazowej nagrody głównej ani prezentów od postaci
      if (item.grandPrize || item.characterGiftFrom) return;
      if (item.slot === 'wings' && !item.style.tintedWing) return;

      const baseSwatch = item.slot === 'glasses'
        ? (item.style.frame || '#e6b850')
        : (item.slot === 'hair' ? (item.style.c2 || '#d2c6b3') : (item.style.gem && (item.slot === 'necklace' || item.slot === 'earrings') ? item.style.gem : (item.style.c1 || '#ffd6e6')));

      // Wyczyść ewentualne pokrywające się odcienie w już istniejących wariantach i dopełnij do 4 kontrastowych opcji!
      const rawExisting = Array.isArray(item.variants) && item.variants.length
        ? item.variants
        : [{ id: 'default', label: 'Oryginał', swatch: baseSwatch }];

      const kept = [rawExisting[0]];
      const usedSwatches = [rawExisting[0].swatch || baseSwatch];
      const usedLabels = new Set([String(rawExisting[0].label || '').toLowerCase()]);

      const isHair = item.slot === 'hair';
      const minD = isHair ? 26 : 94;
      const minHue = isHair ? 14 : 40;

      for (let i = 1; i < rawExisting.length; i++) {
        const v = rawExisting[i];
        const sw = v.swatch || (v.style && (v.style.c1 || v.style.gem || v.style.frame)) || '#888888';
        const lbl = String(v.label || '').toLowerCase();
        if (usedLabels.has(lbl)) continue;
        if (usedSwatches.some(ex => colorsTooClose(ex, sw, minD, minHue))) continue;
        kept.push(v);
        usedSwatches.push(sw);
        usedLabels.add(lbl);
      }

      // Wybierz odpowiednią pulę kontrastową
      let pool = GARMENT_PALETTE;
      if (isHair) pool = HAIR_BLONDE_PALETTE;
      else if (item.slot === 'glasses') pool = GLASSES_PALETTE;
      else if (item.slot === 'necklace' || item.slot === 'earrings' || (item.slot === 'handAcc' && item.style.type === 'bracelets')) pool = JEWEL_PALETTE;

      const targetCount = 4;
      const seed = hashSeed(item.id);
      for (let step = 0; step < pool.length && kept.length < targetCount; step++) {
        const cand = pool[(seed + step) % pool.length];
        if (usedLabels.has(cand.label.toLowerCase())) continue;
        if (usedSwatches.some(ex => colorsTooClose(ex, cand.swatch, minD, minHue))) continue;

        let vStyle;
        if (isHair) {
          vStyle = { c1: cand.c1, c2: cand.c2, c3: cand.c3 };
        } else if (item.slot === 'glasses') {
          vStyle = { frame: cand.frame, lens: cand.lens };
        } else if (pool === JEWEL_PALETTE) {
          vStyle = { c1: cand.c1 };
          if (item.style.c2 !== undefined) vStyle.c2 = cand.c2;
          if (item.style.gem !== undefined) vStyle.gem = cand.gem;
        } else if (item.style.type === 'snowGown') {
          vStyle = { c1: cand.c2, c2: cand.c1, trim: cand.trim };
        } else {
          vStyle = { c1: cand.c1, c2: cand.c2 };
          if (item.style.trim !== undefined) vStyle.trim = cand.trim;
          if (item.style.gem !== undefined) vStyle.gem = cand.c1;
        }

        kept.push({
          id: cand.id,
          label: cand.label,
          swatch: cand.swatch,
          style: vStyle,
          tags: cand.tag ? [cand.tag] : undefined
        });
        usedSwatches.push(cand.swatch);
        usedLabels.add(cand.label.toLowerCase());
      }

      if (kept.length > 1) {
        item.variants = kept;
      }
    });
  }

  enrichNonOverlappingVariants();

  const ITEM_MAP = {};
  const CHARACTER_GIFT_ITEMS = {};
  ITEMS.forEach(item => {
    ITEM_MAP[item.id] = item;
    if (item.characterGiftFrom) {
      CHARACTER_GIFT_ITEMS[item.characterGiftFrom] = item.id;
    }
  });

  function getResolvedItem(itemId, itemVariants) {
    const base = ITEM_MAP[itemId];
    if (!base) return null;
    if (!base.variants || !base.variants.length || !itemVariants) return base;
    const vId = itemVariants[itemId];
    if (!vId || vId === 'default') return base;
    const v = base.variants.find(x => x.id === vId);
    if (!v) return base;
    const mergedTags = v.tags && v.tags.length
      ? Array.from(new Set([...base.tags.filter(t => !COLOR_TAGS.has(t)), ...v.tags]))
      : base.tags;
    return {
      ...base,
      activeVariant: v,
      tags: mergedTags,
      style: { ...base.style, ...(v.style || {}) }
    };
  }

  return { CATEGORIES, ITEMS, ITEM_MAP, CHARACTER_GIFT_ITEMS, getResolvedItem };
})();
