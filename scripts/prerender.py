"""
Prerendering für den Scroll-Onepager.

PROBLEM: Die Startseite ist eine React-SPA. Das ausgelieferte HTML enthält nur
<div id="root"></div>. Google rendert JavaScript und sieht den Inhalt trotzdem —
GPTBot, PerplexityBot, ClaudeBot und CCBot tun das nicht. Für sie hat die Seite
exakt null Wörter.

LÖSUNG: Nach dem Vite-Build die fertige Seite einmal in einem echten Browser laden
und den DOM-Zustand bei Scroll-Position 0 als HTML in dist/index.html einfrieren.

WARUM BEI SCROLL 0 UND NICHT "ENTFALTET":
GSAP setzt beim Laden Teile des Inhalts auf opacity:0 / visibility:hidden — das ist
der bewusste "Cold Open" der Seite. Wir übernehmen diesen Zustand 1:1, inklusive der
Inline-Styles. Dadurch ist der Snapshot exakt das, was ein Besucher (und Googlebot
nach dem Rendern) im ersten Frame sieht: kein Flackern, keine optische Änderung,
kein verstecktes Cloaking-Delta. Der Text steht aber im HTML und ist damit für jeden
Crawler ohne JS-Ausführung lesbar.

React ersetzt den Snapshot beim Mounten (createRoot leert #root) — für Nutzer mit JS
ändert sich also nichts.

Aufruf: python scripts/prerender.py   (läuft automatisch als Teil von `npm run build`)
"""

import functools
import http.server
import socketserver
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
INDEX = DIST / "index.html"
PORT = 4178
PLACEHOLDER = '<div id="root"></div>'


class Handler(http.server.SimpleHTTPRequestHandler):
    """Statischer Server für dist/.

    Die MIME-Typen kommen unter Windows aus der Registry, wo .js gern als
    text/plain registriert ist. Chromium lehnt Modul-Scripts mit falschem
    MIME-Typ strikt ab ("Failed to load module script") — die Seite bliebe leer
    und wir würden einen leeren Snapshot schreiben. Also fest verdrahten.
    """

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".css": "text/css",
        ".json": "application/json",
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
        ".woff2": "font/woff2",
    }

    def log_message(self, *args):  # Build-Ausgabe nicht zumüllen
        pass


def serve_dist():
    """dist/ über HTTP ausliefern — file:// reicht nicht, weil ES-Module CORS brauchen."""
    handler = functools.partial(Handler, directory=str(DIST))
    httpd = socketserver.TCPServer(("127.0.0.1", PORT), handler)
    httpd.allow_reuse_address = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def main():
    if not INDEX.exists():
        raise SystemExit("dist/index.html fehlt — zuerst `vite build` laufen lassen.")

    html = INDEX.read_text(encoding="utf-8")
    if PLACEHOLDER not in html:
        raise SystemExit(
            "dist/index.html enthält kein leeres <div id=\"root\"></div> — "
            "entweder wurde schon prerendert oder das Markup hat sich geändert."
        )

    httpd = serve_dist()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page(viewport={"width": 1440, "height": 900})
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))

            page.goto(f"http://127.0.0.1:{PORT}/", wait_until="networkidle")
            # "attached", nicht "visible": GSAP setzt den Cold-Open-Inhalt bewusst auf
            # visibility:hidden — sichtbar wird er erst beim Scrollen. Uns interessiert
            # nur, dass React gemountet hat.
            page.wait_for_selector("#root h1", state="attached", timeout=15000)
            # GSAP/ScrollTrigger die Startzustände setzen lassen.
            page.wait_for_timeout(2500)
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(300)

            snapshot = page.inner_html("#root")
            words = page.evaluate(
                "() => (document.querySelector('#root').textContent || '')"
                ".trim().split(/\\s+/).filter(Boolean).length"
            )
            browser.close()
    finally:
        httpd.shutdown()

    if errors:
        raise SystemExit(f"JS-Fehler beim Prerendern, Snapshot verworfen: {errors[:3]}")
    if words < 100:
        raise SystemExit(f"Snapshot enthält nur {words} Wörter — das sieht kaputt aus, abgebrochen.")

    INDEX.write_text(
        html.replace(PLACEHOLDER, f'<div id="root">{snapshot}</div>'),
        encoding="utf-8",
    )

    kb_before = len(html.encode("utf-8")) / 1024
    kb_after = INDEX.stat().st_size / 1024
    print(
        f"  prerender: {words} Woerter in dist/index.html eingebettet "
        f"({kb_before:.1f} KB -> {kb_after:.1f} KB)"
    )


if __name__ == "__main__":
    main()
