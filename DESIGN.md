# DESIGN.md — yunus-yasar.de

**Scrollytelling-Portfolio: Die Entstehungsgeschichte von Yunus Yasar**
Vibe-Coder · Webentwickler · Frontend-Entwickler · Startup-Gründer

---

## 1. Markenkern

**Idee:** Eine filmische, scroll-gesteuerte Dokumentation. Der Besucher scrollt durch die
Entstehungsgeschichte — vom ersten Workflow-Knoten bis zum Menschen dahinter. Die visuelle
Sprache ist die Welt der KI-Automatisierung: leuchtende Knoten, Verbindungslinien,
Workflow-Graphen, Terminal-Einblicke, Datenströme.

**Dramaturgie:** Yunus bleibt bis Szene 6 gesichtslos (leuchtender Orb-Avatar).
Der emotionale Wendepunkt ist die Enthüllung des echten Fotos — „der Mensch hinter
der Automatisierung". Das Foto ist das EINZIGE nicht-generierte Asset und wird
niemals durch generative Modelle verändert.

**Ton:** Präzise, ruhig, selbstbewusst. Deutsch. Kurze Sätze. Keine Buzzword-Dichte —
die Bewegung erzählt, der Text pointiert.

---

## 2. Farbwelt

| Token | Wert | Verwendung |
|---|---|---|
| `--ink` | `#050508` | Basis-Hintergrund (fast schwarz, leicht blau) |
| `--ink-2` | `#0A0A12` | Angehobene Flächen, Karten |
| `--mint` | `#00E5A0` | **Signaturfarbe.** Knoten, Energielinien, CTAs, Terminal |
| `--violet` | `#7C5CFF` | Sekundär-Glow, Verläufe, Tiefe |
| `--white` | `#F4F4F0` | Headlines, Fließtext (warmes Weiß) |
| `--muted` | `#8A8A96` | Nebentext, Labels |
| `--glow-mint` | `rgba(0,229,160,.35)` | Box-/Text-Glow |
| `--glow-violet` | `rgba(124,92,255,.25)` | Hintergrund-Nebel |

Regel: Mint ist Energie/Aktion, Violet ist Atmosphäre/Tiefe. Nie beide als Vollfläche —
immer als Licht auf Dunkelheit. Kontrast AA+ für allen Text.

## 3. Typografie

| Rolle | Font | Einsatz |
|---|---|---|
| Display | **Space Grotesk** (700) | Szenen-Headlines, groß (clamp 2.5–7rem), tight tracking |
| Body | **Inter** (400/500) | Fließtext, UI |
| Terminal | **JetBrains Mono** (400) | Typing-Effekte, Labels, Zahlen, Code |

Headlines dürfen Zeilenumbrüche als Gestaltungsmittel nutzen. Mono-Labels in
UPPERCASE mit `letter-spacing: .2em` als Szenen-Marker („SZENE 01 — DER ANFANG").

## 4. Motion-Sprache

- **Scroll = Timeline.** Jede Szene ist gepinnt (ScrollTrigger `pin` + `scrub`),
  der Scroll-Fortschritt steuert die interne Choreografie. Alles ist umkehrbar.
- **Lenis** für sanftes Scrollen (lerp ~0.1). **Framer Motion** nur für
  Mikro-Interaktionen (Hover, Magnetic Buttons, Cursor).
- **Easing:** `power2.out` für Enthüllungen, `none` für gescrubbte Tweens.
- **Custom Cursor:** kleiner Mint-Punkt + nachlaufender Ring; wächst über
  Interaktiven, wird zum „Node" über Links.
- **Partikel-/Knoten-Hintergrund:** Canvas, durchgehend, reagiert subtil auf Maus.
- Zurückhaltung: max. 2 konkurrierende Bewegungen pro Moment. Immersiv, nie überladen.
- `prefers-reduced-motion`: Pinning aus, Inhalte statisch gestapelt, Fades only.

## 5. Szenen-Storyboard

| # | Szene | Inhalt / Choreografie |
|---|---|---|
| 1 | **Cold Open** | Schwarz. Ein einzelner Mint-Knoten pulsiert, folgt subtil dem Cursor. Terminal-Typing: „Es begann mit einem einzigen Workflow." |
| 2 | **Der Funke** | Beim Scrollen sprießen Verbindungslinien aus dem Knoten, verzweigen sich zu einem Automatisierungs-Graphen (SVG, Linien zeichnen sich). Text: „Was wäre, wenn eine Maschine den langweiligen Teil erledigt?" |
| 3 | **Der Stack** | Horizontales Förderband leuchtender Karten: Claude Code · KI-Agenten · Websites · Apps · Automatisierungs-Pipelines. Karten leuchten sequenziell auf. |
| 4 | **Das Werk** (Portfolio) | 7 echte Projekte als Browser-Mockups mit Live-Screenshots, gescrubbte Galerie: social-media-assistant.de, my-sanierung.de, luxury-taxi-munich.com, lundh-reinigung.de, friseurbedarf-ince.de, taximeandyou.eu, avahotels.de |
| 5 | **Das Startup** | Eigener Bereich für Social Media Assistant (www.social-media-assistant.de): KI-Agenten posten für lokale Betriebe. Produkt-Panel + Link. |
| 6 | **Die Enthüllung** | Wendepunkt. Orb löst sich in Partikel auf, Knoten/Energielinien laufen auf das echte Foto zu, formieren sich zum Lichtkranz. Higgsfield-Video als vollflächiger Hintergrund. Foto: nur CSS/GSAP (Fade, Scale, Parallax, Glow) — NIE generativ. Mission: „KI zugänglich machen. Jeder kann bauen." |
| 7 | **Kontakt / CTA** | Ruhiger Abschluss. Kontaktformular → PHP mail() an kontakt@yunus-yasar.de (From: noreply@yunus-yasar.de, All-Inkl-Regel). Logo-Monogramm „YY" formiert sich aus Partikeln. |

## 6. Assets

**Echt (unverändert):** `public/portrait-anzug-studio.jpeg` (Reveal), `public/portrait-anzug-fenster.jpeg` (optional sekundär). Gesicht läuft durch KEIN generatives Modell.

**Higgsfield (generiert):** Orb-Avatar (leuchtende Kugel, dunkel), atmosphärische
Hintergrund-Texturen (Nebel/Konstellationen/Datenfluss), Glow-Textur für Stack-Karten,
cineastisches Loop-Video „Automatisierung erwacht" für Szene 6.

**Code-generiert (bewusst):** Workflow-Graphen, Knoten, Verbindungslinien, Partikel —
als SVG/Canvas, weil sie scroll-gescrubbt gezeichnet werden müssen (schärfer + animierbar).

**Screenshots:** 7 Portfolio-Sites, Desktop-Viewport, in Browser-Chrome-Mockups.

## 7. Technik

React 18 + Vite · Tailwind · GSAP + ScrollTrigger · Lenis · Framer Motion.
Statischer Build für All-Inkl-Hosting + `kontakt.php` als Mail-Endpoint.
Eine Szene = eine Komponente in `src/scenes/`. Gemeinsame Hooks: `useScrollScene`
(Pin + Timeline), `useReducedMotion`. Ziel: 60fps, LCP < 2.5s, Assets lazy ab Szene 4.
