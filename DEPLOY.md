# Deployment — yunus-yasar.de (All-Inkl)

## Build

```bash
npm run build
```

Ergebnis liegt in `dist/` — enthält bereits alles aus `public/`
(kontakt.php, impressum.html, datenschutz.html, leistungen.html, projekte.html,
ueber-mich.html, page.css, robots.txt, sitemap.xml, llms.txt, .htaccess,
favicons, og.jpg, Assets).

### Wichtig: Der Build braucht Python + Playwright

`npm run build` führt nach dem Vite-Build automatisch `python scripts/prerender.py` aus.
Das Script lädt die gebaute Seite einmal in einem echten Browser und friert den
gerenderten DOM in `dist/index.html` ein.

**Warum:** Die Startseite ist eine React-SPA. Ohne diesen Schritt enthält das
ausgelieferte HTML nur `<div id="root"></div>` — Googlebot rendert JavaScript und
sieht den Inhalt trotzdem, aber GPTBot, PerplexityBot, ClaudeBot und CCBot tun das
nicht. Für sie hätte die Seite exakt null Wörter.

Der Snapshot wird bei Scroll-Position 0 genommen, inklusive der GSAP-Startstile.
Optisch ändert sich dadurch **nichts** — der Cold Open bleibt exakt wie er ist.

Voraussetzung: `python` im PATH und `pip install playwright` + `playwright install chromium`.
Schlägt das Prerendering fehl, bricht der Build ab (Absicht — lieber kein Deploy als
ein Deploy ohne Crawler-Inhalt).

## Upload (FTP, z. B. FileZilla)

1. Mit den All-Inkl-FTP-Zugangsdaten (KAS → FTP) verbinden.
2. Den **Inhalt** von `dist/` in das Web-Verzeichnis der Domain hochladen
   (z. B. `/www/yunus-yasar.de/` — je nach KAS-Domain-Zuordnung).
3. Fertig — keine Server-Konfiguration nötig, die Seite ist statisch.

## Nach dem Upload prüfen

- [ ] https://yunus-yasar.de lädt, Szenen scrollen sauber
- [ ] Kontaktformular absenden → Mail kommt an kontakt@yunus-yasar.de an
      (From ist noreply@yunus-yasar.de — ggf. Spam-Ordner prüfen)
- [ ] /impressum.html und /datenschutz.html erreichbar
- [ ] SSL aktiv (KAS → Domain → SSL-Schutz, Let's Encrypt aktivieren)

## Hinweise

- Das Reveal-Video lädt erst, wenn man in die Nähe von Szene 6 scrollt (preload="none").
- E-Mail-Postfach `kontakt@` und `noreply@` müssen im KAS als Postfach bzw.
  mindestens als Absender-Identität existieren, damit mail() sauber zustellt.
