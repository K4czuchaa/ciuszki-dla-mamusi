/**
 * ============================================================================
 * CIUSZKI DLA MAMUSI — GOOGLE APPS SCRIPT PROXY -> DISCORD WEBHOOK
 * ============================================================================
 * 100% DARMOWE • ZERO DODATKOWYCH KONT • ZERO KARTY PŁATNICZEJ
 * Link Discord Webhook jest ukryty na Twoim prywatnym koncie Google!
 *
 * JAK URUCHOMIĆ (5 KROKÓW):
 * 1. Na Discordzie: Ustawienia kanału -> Integracje -> Webhooki -> Nowy webhook
 *    -> Skopiuj adres URL webhooka.
 * 2. Wejdź na https://script.google.com -> kliknij „Nowy projekt”.
 * 3. Usuń domyślny kod i wklej CAŁĄ zawartość tego pliku.
 * 4. W linijce 19 poniżej zamień 'WKLEJ_TUTAJ_SWOJ_LINK_DISCORD_WEBHOOK'
 *    na swój skopiowany link z Discorda i kliknij Zapisz (Ctrl+S / Cmd+S).
 * 5. Kliknij niebieski przycisk „Wdróż” (prawy górny róg) -> „Nowe wdrożenie”:
 *      - Typ (ikona koła zębatego): Aplikacja internetowa
 *      - Wykonaj jako: Ja
 *      - Kto ma dostęp: Każdy (Anyone)
 *    Kliknij „Wdróż”, zatwierdź uprawnienia Google i skopiuj adres
 *    „Aplikacja internetowa” (kończy się na /exec).
 */

const DISCORD_WEBHOOK_URL = 'WKLEJ_TUTAJ_SWOJ_LINK_DISCORD_WEBHOOK';

const CATEGORY_COLORS = {
  idea: 0xe6b85c,     // Złoto
  wardrobe: 0xff6b9d, // Róż couture
  story: 0x9b72ff,    // Fiolet fabularny
  change: 0x4ea8de,   // Błękit balansu
  bug: 0xff4d6d       // Karmazyn błędu
};

function sanitizeMentions(str) {
  return String(str || '')
    .replace(/@(everyone|here)/gi, '@\u200b$1')
    .replace(/<@&\d+>/g, '[rola]')
    .trim();
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Szybki test w przeglądarce — po otwarciu linku /exec zobaczysz {"ok":true,...}
function doGet() {
  const configured = Boolean(
    DISCORD_WEBHOOK_URL &&
    DISCORD_WEBHOOK_URL.indexOf('https://discord.com/api/webhooks/') === 0
  );
  return jsonOut({
    ok: true,
    service: 'Ciuszki dla mamusi — Google Apps Script Discord Proxy',
    webhookConfigured: configured
  });
}

function doPost(e) {
  try {
    if (!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL.indexOf('https://discord.com/api/webhooks/') !== 0) {
      return jsonOut({ ok: false, error: 'Nie wklejono jeszcze poprawnego linku DISCORD_WEBHOOK_URL w Google Apps Script.' });
    }

    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '';
    if (!raw) {
      return jsonOut({ ok: false, error: 'Puste zgłoszenie.' });
    }

    const body = JSON.parse(raw);
    const message = sanitizeMentions(body.message).slice(0, 1200);
    if (message.length < 3) {
      return jsonOut({ ok: false, error: 'Wiadomość jest za krótka (min. 3 znaki).' });
    }

    const category = String(body.category || 'idea').toLowerCase();
    const categoryLabel = sanitizeMentions(body.categoryLabel || '✨ Pomysł').slice(0, 64);
    const author = sanitizeMentions(body.author || 'Anonimowy gracz').slice(0, 48);
    const version = body.version ? sanitizeMentions(body.version).slice(0, 24) : null;
    const level = (typeof body.level === 'number' && isFinite(body.level))
      ? Math.max(1, Math.min(999, Math.floor(body.level)))
      : null;
    const device = body.device ? sanitizeMentions(body.device).slice(0, 60) : null;

    const fields = [
      { name: '👤 Autor', value: author, inline: true },
      { name: '🏷️ Kategoria', value: categoryLabel, inline: true }
    ];

    if (version || level || device) {
      const metaParts = [];
      if (version) metaParts.push('Wersja: **' + version + '**');
      if (level) metaParts.push('Poziom: **' + level + '**');
      if (device) metaParts.push(device);
      fields.push({ name: '📱 Kontekst gry', value: metaParts.join(' • '), inline: false });
    }

    const discordPayload = {
      username: 'Ciuszki dla mamusi • Pomysły',
      allowed_mentions: { parse: [] },
      embeds: [
        {
          title: '💡 Nowe zgłoszenie: ' + categoryLabel,
          description: message,
          color: CATEGORY_COLORS[category] || 0xe6b85c,
          fields: fields,
          footer: { text: 'Ciuszki dla mamusi — formularz w grze' },
          timestamp: new Date().toISOString()
        }
      ]
    };

    const resp = UrlFetchApp.fetch(DISCORD_WEBHOOK_URL, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(discordPayload),
      muteHttpExceptions: true
    });

    const code = resp.getResponseCode();
    if (code < 200 || code >= 300) {
      return jsonOut({ ok: false, error: 'Discord zwrócił kod błędu ' + code + '.' });
    }

    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: 'Błąd skryptu: ' + String(err) });
  }
}
