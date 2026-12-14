#!/usr/bin/env python3
"""Vaikunth Moksha local flight backend (Python standard library only).

Binds 127.0.0.1:8787 only. The static site stays on GitHub Pages and calls
this server through FLIGHT_API_BASE in index.html. The Duffel token is read
from flight-backend/.env (gitignored) and is never logged or returned.

Endpoints:
  GET /health -> {"ok": true}
  GET /api/flights?from=YYZ&to=DEL&date=YYYY-MM-DD&class=economy&passengers=1
"""
import json
import os
import re
import threading
import time
from collections import deque
from datetime import date, datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse
from urllib.request import Request, urlopen

HOST = "127.0.0.1"
PORT = 8787
DUFFEL_API_BASE = "https://api.duffel.com"
DUFFEL_VERSION = "v2"
ALLOWED_ORIGINS = {"https://ravish43us-collab.github.io"}
LOCALHOST_ORIGIN_RE = re.compile(r"^http://localhost(:\d+)?$")
CACHE_TTL_SECONDS = 300
RATE_LIMIT = 30
RATE_WINDOW_SECONDS = 3600
CLASSES = {"economy", "premium_economy", "business", "first"}
IATA_RE = re.compile(r"^[A-Z]{3}$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

BASE_DIR = Path(__file__).resolve().parent

_cache = {}
_cache_lock = threading.Lock()
_rate = {}
_rate_lock = threading.Lock()


def load_env_file():
    """Read flight-backend/.env (KEY=VALUE lines). Never prints values."""
    values = {}
    env_path = BASE_DIR / ".env"
    if env_path.is_file():
        for line in env_path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            values[key.strip()] = value.strip().strip('"').strip("'")
    return values


ENV = load_env_file()


def get_token():
    return (os.environ.get("DUFFEL_API_TOKEN") or ENV.get("DUFFEL_API_TOKEN") or "").strip()


def parse_iso(value):
    if not value:
        return None
    try:
        return datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except ValueError:
        return None


def iso_duration(total_seconds):
    total_seconds = max(0, int(total_seconds))
    hours, rem = divmod(total_seconds, 3600)
    minutes = rem // 60
    out = "PT"
    if hours:
        out += "%dH" % hours
    if minutes or not hours:
        out += "%dM" % minutes
    return out


def baggage_summary(segment):
    try:
        passengers = segment.get("passengers") or []
        if not passengers:
            return ""
        # Duffel-Version v2 calls this "baggages"; older versions used "baggage_details".
        details = passengers[0].get("baggages") or passengers[0].get("baggage_details") or []
        checked = None
        carry_on = None
        for item in details:
            qty = item.get("quantity") or 0
            if item.get("type") == "checked":
                checked = qty
            elif item.get("type") == "carry_on":
                carry_on = qty
        if checked:
            return "%d checked bag%s included" % (checked, "s" if checked != 1 else "")
        if carry_on:
            return "Carry-on only — checked bag not included"
    except Exception:
        return ""
    return ""


def map_offer(offer):
    slices = offer.get("slices") or []
    segment_list = (slices[0].get("segments") if slices else []) or []
    if not segment_list:
        return None
    owner = offer.get("owner") or {}
    carrier = segment_list[0].get("marketing_carrier") or {}
    stops = []
    airport_change = False
    for i in range(len(segment_list) - 1):
        arrived = segment_list[i].get("arriving_at")
        next_departs = segment_list[i + 1].get("departing_at")
        layover = ""
        start, end = parse_iso(arrived), parse_iso(next_departs)
        if start and end:
            layover = iso_duration((end - start).total_seconds())
        here = segment_list[i].get("destination") or {}
        nxt = segment_list[i + 1].get("origin") or {}
        if (here.get("iata_code") or "") != (nxt.get("iata_code") or ""):
            airport_change = True
        stops.append({
            "airport": here.get("iata_code") or "",
            "city": here.get("city_name") or here.get("name") or here.get("iata_code") or "",
            "duration": layover,
        })
    return {
        "price": offer.get("total_amount"),
        "currency": offer.get("total_currency") or "",
        "airline": owner.get("name") or carrier.get("name") or carrier.get("iata_code") or "",
        "departure_time": segment_list[0].get("departing_at") or "",
        "arrival_time": segment_list[-1].get("arriving_at") or "",
        "duration": slices[0].get("duration") or "",
        "stops": stops,
        "airport_change": airport_change,
        "baggage": baggage_summary(segment_list[0]),
    }


def duffel_headers(token):
    return {
        "Authorization": "Bearer " + token,
        "Duffel-Version": DUFFEL_VERSION,
        "Accept": "application/json",
    }


def fetch_offers(token, origin, destination, departure_date, cabin_class, passengers):
    """Create a Duffel Offer Request and list its offers (cheapest first later)."""
    body = {"data": {
        "slices": [{"origin": origin, "destination": destination,
                    "departure_date": departure_date}],
        "passengers": [{"type": "adult"} for _ in range(passengers)],
        "cabin_class": cabin_class,
    }}
    headers = duffel_headers(token)
    headers["Content-Type"] = "application/json"
    req = Request(DUFFEL_API_BASE + "/air/offer_requests",
                  data=json.dumps(body).encode("utf-8"), method="POST", headers=headers)
    with urlopen(req, timeout=30) as resp:
        created = json.loads(resp.read().decode("utf-8"))
    data = created.get("data") or {}
    # Duffel-Version v2 returns the offers inline on the created offer request.
    offers = data.get("offers") or []
    if not offers and not data.get("id"):
        raise ValueError("Duffel did not return an offer request")
    return offers


def price_key(flight):
    try:
        return float(flight.get("price"))
    except (TypeError, ValueError):
        return float("inf")


def check_rate_limit(client_ip):
    """True when the caller is within 30 searches/hour."""
    now = time.time()
    with _rate_lock:
        hits = _rate.setdefault(client_ip, deque())
        while hits and hits[0] <= now - RATE_WINDOW_SECONDS:
            hits.popleft()
        if len(hits) >= RATE_LIMIT:
            return False
        hits.append(now)
        return True


def cache_get(key):
    with _cache_lock:
        item = _cache.get(key)
        if item and item[0] > time.time():
            return item[1]
        _cache.pop(key, None)
    return None


def cache_put(key, payload):
    with _cache_lock:
        _cache[key] = (time.time() + CACHE_TTL_SECONDS, payload)


class Handler(BaseHTTPRequestHandler):
    server_version = "VaikunthFlight/1.0"

    def allowed_origin(self):
        origin = self.headers.get("Origin") or ""
        if origin in ALLOWED_ORIGINS or LOCALHOST_ORIGIN_RE.match(origin):
            return origin
        return ""

    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        origin = self.allowed_origin()
        if origin:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, ngrok-skip-browser-warning")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Content-Length", "0")
        origin = self.allowed_origin()
        if origin:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, ngrok-skip-browser-warning")
            self.send_header("Access-Control-Max-Age", "86400")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/health":
            self.send_json(200, {"ok": True})
            return
        if parsed.path == "/api/flights":
            self.handle_flights(parsed)
            return
        self.send_json(404, {"error": "Not found", "flights": []})

    def handle_flights(self, parsed):
        if not check_rate_limit(self.client_address[0]):
            self.send_json(429, {"error": "Too many flight searches. Please try again later.",
                                 "flights": []})
            return
        qs = {k: (v[0] if v else "") for k, v in parse_qs(parsed.query).items()}
        origin = (qs.get("from") or "").strip().upper()
        destination = (qs.get("to") or "").strip().upper()
        departure_date = (qs.get("date") or "").strip()
        cabin_class = (qs.get("class") or "economy").strip().lower()
        raw_passengers = (qs.get("passengers") or "1").strip()

        if not IATA_RE.match(origin):
            self.send_json(400, {"error": "Invalid 'from' airport code.", "flights": []})
            return
        if not IATA_RE.match(destination):
            self.send_json(400, {"error": "Invalid 'to' airport code.", "flights": []})
            return
        if not DATE_RE.match(departure_date):
            self.send_json(400, {"error": "Invalid 'date' — use YYYY-MM-DD.", "flights": []})
            return
        try:
            dep = datetime.strptime(departure_date, "%Y-%m-%d").date()
        except ValueError:
            self.send_json(400, {"error": "Invalid 'date' — use YYYY-MM-DD.", "flights": []})
            return
        if dep < date.today():
            self.send_json(400, {"error": "'date' must not be in the past.", "flights": []})
            return
        if cabin_class not in CLASSES:
            self.send_json(400, {"error": "Invalid 'class'.", "flights": []})
            return
        try:
            passengers = int(raw_passengers)
        except ValueError:
            passengers = 0
        if not 1 <= passengers <= 9:
            self.send_json(400, {"error": "Invalid 'passengers' — use 1 to 9.", "flights": []})
            return

        cache_key = (origin, destination, departure_date, cabin_class, passengers)
        cached = cache_get(cache_key)
        if cached is not None:
            self.send_json(200, cached)
            return

        token = get_token()
        if not token:
            self.send_json(503, {
                "error": "Flight search is not configured yet (missing Duffel API token).",
                "flights": [],
            })
            return

        try:
            offers = fetch_offers(token, origin, destination, departure_date,
                                  cabin_class, passengers)
        except Exception:
            self.send_json(502, {"error": "Could not check flights just now.", "flights": []})
            return

        flights = [f for f in (map_offer(o) for o in offers) if f]
        flights.sort(key=price_key)
        is_test = token.startswith("duffel_test_")
        payload = {
            "checked_at": datetime.now(timezone.utc).isoformat(),
            "test": is_test,
            "mode": "test" if is_test else "live",
            "query": {
                "from": origin, "to": destination, "date": departure_date,
                "class": cabin_class, "passengers": passengers,
            },
            "flights": flights[:5],
        }
        cache_put(cache_key, payload)
        self.send_json(200, payload)


def main():
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print("Flight backend listening on http://%s:%d (local only)" % (HOST, PORT), flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.shutdown()


if __name__ == "__main__":
    main()
