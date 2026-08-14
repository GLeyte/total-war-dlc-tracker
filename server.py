#!/usr/bin/env python3
"""Servidor local do Total War Tracker.

Serve os arquivos estáticos do site (index.html, styles.css, app.js, data.js)
e expõe /api/prices, que busca preços atuais na Steam Store API do lado do
servidor. Isso existe porque a Steam não manda cabeçalhos CORS nas respostas,
então o navegador bloquearia um fetch() feito direto da página estática.

Uso: python3 server.py [porta]
Depois abra http://127.0.0.1:8765 no navegador (em vez de abrir index.html
direto com file://, senão os preços não aparecem).
"""

import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from http.server import SimpleHTTPRequestHandler
from socketserver import ThreadingMixIn
from http.server import HTTPServer

DEFAULT_PORT = 8765
CACHE_TTL_SECONDS = 3600  # preço fica em cache por 1h antes de buscar de novo na Steam
STEAM_APPDETAILS_URL = "https://store.steampowered.com/api/appdetails"

_cache = {}  # (appid, cc) -> (timestamp, resultado)


def fetch_price(appid, cc):
    key = (appid, cc)
    now = time.time()
    cached = _cache.get(key)
    if cached and now - cached[0] < CACHE_TTL_SECONDS:
        return cached[1]

    query = urllib.parse.urlencode(
        {"appids": appid, "cc": cc, "filters": "price_overview,basic"}
    )
    url = f"{STEAM_APPDETAILS_URL}?{query}"

    try:
        req = urllib.request.Request(url, headers={"User-Agent": "total-war-tracker/1.0"})
        with urllib.request.urlopen(req, timeout=8) as resp:
            payload = json.load(resp)
        entry = payload.get(str(appid)) or {}
        if not entry.get("success"):
            result = {"error": "not_found"}
        else:
            info = entry.get("data", {})
            result = {
                "name": info.get("name"),
                "is_free": bool(info.get("is_free")),
                "price": info.get("price_overview"),  # None = grátis ou sem preço na região
            }
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        result = {"error": str(exc)}

    _cache[key] = (now, result)
    return result


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass  # evita poluir o terminal com log de toda requisição estática

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/prices":
            self._handle_prices(parsed)
            return
        super().do_GET()

    def _handle_prices(self, parsed):
        qs = urllib.parse.parse_qs(parsed.query)
        raw_appids = qs.get("appids", [""])[0]
        appids = [a for a in raw_appids.split(",") if a.strip()]
        cc = qs.get("cc", ["br"])[0]

        with ThreadPoolExecutor(max_workers=8) as pool:
            results = list(pool.map(lambda a: (a, fetch_price(a, cc)), appids))

        body = json.dumps(dict(results)).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)


class ThreadingHTTPServer(ThreadingMixIn, HTTPServer):
    daemon_threads = True


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"Total War Tracker rodando em http://127.0.0.1:{port} (Ctrl+C para parar)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrado.")


if __name__ == "__main__":
    main()
