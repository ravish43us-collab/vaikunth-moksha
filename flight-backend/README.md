# Vaikunth Moksha — local flight backend

Small local server that checks one-way flights to Delhi (DEL) through the
Duffel API and returns the cheapest 5 as JSON. The website stays on GitHub
Pages; this server runs only on your machine and is reached through the
`FLIGHT_API_BASE` setting at the top of the script in `../index.html`.

- Binds `127.0.0.1:8787` only (localhost). Nothing is exposed to your network.
- Python 3 standard library only — no framework, no `pip install`.
- `GET /health` returns `{"ok": true}`.
- `GET /api/flights?from=YYZ&to=DEL&date=YYYY-MM-DD&class=economy&passengers=1`
  returns cheapest 5 with price + currency, airline, times, duration,
  stops/layovers, airport-change flag, baggage, and `checked_at`.
- 5-minute in-memory cache. Rate limit 30 searches/hour/IP.
- Validates IATA codes, date not in the past, passengers 1–9, class whitelist
  (`economy`, `premium_economy`, `business`, `first`).
- CORS only for `https://ravish43us-collab.github.io` and `http://localhost`
  (any port). No wildcard. The Duffel token is never logged or returned.
- Missing token = setup error with zero prices (HTTP 503), never fake results.

## 1. Get a free Duffel test token (no card)

1. Go to [duffel.com](https://duffel.com) and sign up / log in.
2. Open **Developers** in the Duffel dashboard.
3. Go to **Access tokens** and create a token (the pre-made “Test mode read/write”
   token also works). It starts with `duffel_test_`. Copy the full token when
   Duffel shows it — the list view only shows the last 4 characters.
   Test mode needs no card and returns sandbox (Duffel Airways) offers.

## 2. Configure `.env`

```bash
cd flight-backend
cp .env.example .env
```

Open `.env` and replace the placeholder with your test token:

```text
DUFFEL_API_TOKEN=duffel_test_your_token_here
```

`.env` is covered by the repo `.gitignore` (`.env*` except `.env.example`).
Never commit it, never paste the token into `index.html`, never print it.

## 3. Run the server

```bash
cd flight-backend
python3 server.py
```

You should see `Flight backend listening on http://127.0.0.1:8787 (local only)`.
Check it in another terminal:

```bash
curl http://localhost:8787/health
# {"ok": true}
```

Example search (~3 weeks out — adjust the date):

```bash
curl "http://localhost:8787/api/flights?from=YYZ&to=DEL&date=2027-01-04&class=economy&passengers=1"
```

## 4. Reach it from the deployed site (tunnel)

GitHub Pages is HTTPS, so the browser cannot call `http://localhost:8787`
from the deployed page. Expose the local server through a tunnel — do not
open ports on your router:

```bash
# Preferred:
cloudflared tunnel --url http://localhost:8787

# Or, if cloudflared is not installed:
ngrok http 8787
```

Copy the tunnel URL it prints (for example `https://xxxx.trycloudflare.com`)
into `FLIGHT_API_BASE` at the top of the script in `../index.html`:

```js
var FLIGHT_API_BASE = 'https://xxxx.trycloudflare.com';
```

Notes:

- The tunnel URL is **public while it runs** — anyone with the link can call
  the search endpoint. Stop the tunnel as soon as you finish demoing.
- The URL **rotates on every restart**, so update `FLIGHT_API_BASE` each time
  you restart the tunnel, then reload the site.
- While `FLIGHT_API_BASE` still points at `http://localhost:8787`, flight
  search works only when the page is opened from your own machine and shows
  the WhatsApp-coordinator fallback otherwise. It never shows fake prices.

## 5. Stop everything

- Server: `Ctrl+C` in the `python3 server.py` terminal.
- Tunnel: `Ctrl+C` in the `cloudflared`/`ngrok` terminal. Always stop the
  tunnel after demoing.

## Limits

- Test tokens return **sandbox Duffel Airways prices — not real bookable
  fares**. The site labels these `Test data — sandbox prices`.
- There is **no Book link**: Duffel has no airline deep links, so the site
  shows prices only. Families book with the airline/booking site or through
  their coordinator, and availability is confirmed only there.
- Production later = move this server to a serverless host, use a live token,
  and get owner approval on Duffel costs first. Do not put a live token in
  page JavaScript.
