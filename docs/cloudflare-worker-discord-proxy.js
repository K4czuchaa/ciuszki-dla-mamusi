/**
 * ============================================================================
 * CIUSZKI DLA MAMUSI — BEZPIECZNE PROXY CLOUDFLARE WORKER -> DISCORD WEBHOOK
 * ============================================================================
 *
 * JAK URUCHOMIĆ (100% DARMOWE, ~2 MINUTY):
 * 1. Na Discordzie wejdź w Ustawienia wybranego kanału -> Integracje -> Webhooki
 *    -> Nowy webhook -> skopiuj adres URL webhooka.
 * 2. Zaloguj się na https://dash.cloudflare.com (darmowe konto)
 *    -> Workers & Pages -> Create -> Create Worker (np. nazwa: ciuszki-pomysly).
 * 3. Wklej cały ten plik w edytorze Workera i kliknij „Deploy”.
 * 4. Wejdź w Settings -> Variables and Secrets -> Add:
 *      - Type: Secret
 *      - Variable name: DISCORD_WEBHOOK_URL
 *      - Value: (wklej skopiowany URL Discord Webhooka)
 *    Zapisz (Save and deploy).
 * 5. Skopiuj publiczny adres swojego Workera (np. https://ciuszki-pomysly.<konto>.workers.dev)
 *    i wpisz go w grze w js/data-world.js (FEEDBACK_CONFIG.endpoint)
 *    lub tymczasowo w oknie „💡 Pomysły” -> „🔧 Konfiguracja proxy Discorda”.
 */

const ALLOWED_ORIGINS = [
  'https://k4czuchaa.github.io',
  'http://localhost:8899',
  'http://127.0.0.1:8899'
];

const CATEGORY_COLORS = {
  idea: 0xe6b85c,     // Złoto
  wardrobe: 0xff6b9d, // Róż couture
  story: 0x9b72ff,    // Fiolet fabularny
  change: 0x4ea8de,   // Błękit balansu
  bug: 0xff4d6d       // Karmazyn błędu
};

function getCorsHeaders(origin) {
  const allowOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function sanitizeMentions(str) {
  return String(str || '')
    .replace(/@(everyone|here)/gi, '@\u200b$1')
    .replace(/<@&\d+>/g, '[rola]')
    .trim();
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = getCorsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ ok: false, error: 'Użyj metody POST.' }), {
        status: 405,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }

    if (!env.DISCORD_WEBHOOK_URL) {
      return new Response(JSON.stringify({ ok: false, error: 'Brak sekretu DISCORD_WEBHOOK_URL w konfiguracji Workera.' }), {
        status: 500,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }

    let body;
    try {
      body = await request.json();
    } catch (_) {
      return new Response(JSON.stringify({ ok: false, error: 'Nieprawidłowy format JSON.' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }

    const message = sanitizeMentions(body.message).slice(0, 1200);
    if (message.length < 3) {
      return new Response(JSON.stringify({ ok: false, error: 'Wiadomość jest za krótka (min. 3 znaki).' }), {
        status: 400,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }

    const category = String(body.category || 'idea').toLowerCase();
    const categoryLabel = sanitizeMentions(body.categoryLabel || '✨ Pomysł').slice(0, 64);
    const author = sanitizeMentions(body.author || 'Anonimowy gracz').slice(0, 48);
    const version = body.version ? sanitizeMentions(body.version).slice(0, 24) : null;
    const level = (typeof body.level === 'number' && Number.isFinite(body.level)) ? Math.max(1, Math.min(999, Math.floor(body.level))) : null;
    const device = body.device ? sanitizeMentions(body.device).slice(0, 60) : null;

    const fields = [
      { name: '👤 Autor', value: author, inline: true },
      { name: '🏷️ Kategoria', value: categoryLabel, inline: true }
    ];
    if (version || level || device) {
      const metaParts = [];
      if (version) metaParts.push(`Wersja: **${version}**`);
      if (level) metaParts.push(`Poziom: **${level}**`);
      if (device) metaParts.push(device);
      fields.push({ name: '📱 Kontekst gry', value: metaParts.join(' • '), inline: false });
    }

    const discordPayload = {
      username: 'Ciuszki dla mamusi • Pomysły',
      allowed_mentions: { parse: [] },
      embeds: [
        {
          title: `💡 Nowe zgłoszenie: ${categoryLabel}`,
          description: message,
          color: CATEGORY_COLORS[category] || 0xe6b85c,
          fields,
          footer: { text: 'Ciuszki dla mamusi — formularz w grze' },
          timestamp: new Date().toISOString()
        }
      ]
    };

    const discordResp = await fetch(env.DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(discordPayload)
    });

    if (!discordResp.ok) {
      return new Response(JSON.stringify({ ok: false, error: `Discord zwrócił błąd ${discordResp.status}.` }), {
        status: 502,
        headers: { ...cors, 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...cors, 'Content-Type': 'application/json' }
    });
  }
};
