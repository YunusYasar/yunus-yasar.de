# Deployment — yunus-yasar.de (All-Inkl)

## Build

```bash
npm run build
```

Ergebnis liegt in `dist/` — enthält bereits alles aus `public/`
(kontakt.php, impressum.html, datenschutz.html, favicons, og.jpg, Assets).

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
