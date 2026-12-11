# LIVING GALLERY MORSBACH

### Konzept für eine preisgekrönte One-Pager-Website · Ferienwohnung trifft Galerie

---

## 1. Das Konzept in einem Satz

**„Übernachte in einem Kunstwerk."**

Die Website inszeniert die Ferienwohnung *Living Gallery Morsbach* nicht als gewöhnliche Fewo, sondern als **lebendige Galerie mit Schlafmöglichkeit**: Jede Sektion der Seite verbindet Aufenthaltserlebnis (Sauna, Terrasse, Fernsicht, Basilika St. Gertrud, Naturpark Bergisches Land) mit der Kunst von **micinterart (Micaella Cervinscaia)**, deren Mixed-Media-Werke aus Holz, Acryl, Blattgold und 3D-Elementen die Wände der Wohnung füllen.

Der Clou, der die Seite von jeder anderen Fewo-Website abhebt: **Die Kunst im Raum ist käuflich.** Jedes Werk trägt einen QR-Code, der zu einer eigenen Werksseite führt – mit Geschichte, Material, Format und Direktkauf. Die Website verkauft damit zwei Produkte gleichzeitig: **Nächte** und **Originalkunst**.

**Claim-Ideen:**

- „Where Art Sleeps." / „Kunst, in der man schläft."
- „Eine Auszeit. Mit Kunst, die bleibt."
- „Your stay is the vernissage."

---

## 2. Ziele &amp; Zielgruppen


| Ziel                                               | Umsetzung auf der Seite                                             |
| -------------------------------------------------- | ------------------------------------------------------------------- |
| Direktbuchungen maximieren                         | Sticky „Buchen"-CTA, Preisanzeige, Verfügbarkeit im Hero            |
| Kunst verkaufen                                    | QR-Journey, Werkschau, „Werk entdecken"-Triggers                    |
| Markenaufbau „Living Gallery" als eigene Kategorie | Einzigartige Inszenierung, Shareability („sieh dir diese Seite an") |
| Besucher-Konversion: Online → realer Besuch        | „Wer hängt gerade an der Wand?"-Ticker = Wiederkehr-Anreiz          |
| Cross-Promotion micinterart                        | Workshops &amp; Künstlerin als Sektion, Link zur Hauptseite         |


**Zielgruppen:**

1. **Design-affine Städtler** (Köln, Bonn, Siegen): Auszeit + Ästhetik als Motiv.
2. **Kunst- &amp; Kulturinteressierte**: kaufen unterwegs, sammeln, folgen Künstlern.
3. **Workshop-Gäste &amp; lokale Szene**: erschließen über die Künstlerin-Sektion.
4. **Presse/Awards/Instagram**: die Seite selbst ist Teil des Produkts.

---

## 3. Design-System

### 3.1 Mood: „Gallery Night meets Bergisches Licht"

Zwei Welten, die den Wechsel zwischen Abend (Wohnen) und Tag (Landschaft) abbilden:

- **Grundton:** warmes Off-Black / Anthrazit (#0E0E10) wie ein dunkler Galerieraum – die Kunstwerke leuchten darin wie im Spotlicht.
- **Akzent:** Gold/Champagner (#C9A96A) – greift das Blattgold in Micaellas Mixed-Media-Arbeiten auf. Gold wird sparsam als „Spotlicht"-Farbe für Cursor, Underlines und aktive QR-Zustände eingesetzt.
- **Kontrast-Welt:** warmweißes Papier (#F5F1E8) für die „hellen" Sektionen (Landschaft, Aufenthalt), damit die Seite atmet und nicht zur reinen Dark-Site wird.

### 3.2 Typografie

- **Display:** eine expressive Serifenschrift mit Charakter (z. B. „Editorial New"-Klasse oder Variable Font mit optischer Größe) für Headlines – Museumstafel trifft Editorial.
- **Text/UI:** schlichte Grotesk (z. B. „Suisse"- / „Neue Haas"-Klasse) für Leserlichkeit.
- **Signature-Detail:** Headlines mit *split-letter Animation* – Buchstaben steigen beim Scroll einzeln wie hängende Bilder an ihre Position.

### 3.3 Bildsprache

- Foto-Grundlage: professionelle Fotos, in denen **Kunstwerk + Wohnraum zusammen** zu sehen sind (nie „Bild an weißer Wand isoliert" – die Wohnung ist der Rahmen).
- Detail-Makros der Materialien (Gold, Spachtel, Holzstruktur) als Textur-Übergänge zwischen Sektionen.
- Ein ruhiger „Rooms"-Teil mit großformatigen, fast filmischen Aufnahmen von Terrasse, Sauna, Fernsicht.

---

## 4. Seitenstruktur: Der One-Pager in 8 Sektionen

Die Seite scrollt wie ein **Rundgang durch die Wohnung** – der Scrollverlauf = der Weg durch den Raum. Jede Sektion hat ein eigenes Animationsszenario.

### Sektion 0 · Preloader (2–3 s, nur beim ersten Besuch)

- Schwarzer Raum, ein goldener Pinselstrich zeichnet sich als Linie über den Screen und wird zur Wortmarke **LIVING GALLERY**.
- Darunter ein Zähler „Kunstwerke im Raum: 7 / Nächte verfügbar: 2" – der Preloader verkauft schon Inhalt, nicht nur Logo.
- Curtain-Wipe: Der Screen öffnet sich wie eine Galerie-Schiebetür nach oben.

### Sektion 1 · Hero – „Der Ort"

- Fullscreen-Videoloop oder Foto-Sequenz: Blick von der Terrasse ins Morsbacher Hügelland, Kamera-Parallax beim Scrollen (das Bild „wandert" tiefer als der Scroll).
- Headline im Split-Text-Stil: **„Übernachte in einem Kunstwerk."**
- Live-Elemente: kleines Widget „Gerade an der Wand: „Pure Expression 2" – mit Thumbnail, das zur Werkseite verlinkt. Der Titel wechselt pro Woche (dynamisch, siehe QR-System).
- CTA: „Nacht anfragen" (magnetic button – der Button folgt der Maus minimal) + „Kunst entdecken".
- Custom-Cursor: ein goldener Punkt, der über Werken zu „◇ Wer ansehen" wird.

### Sektion 2 · Das Prinzip – „Wohnen in der Galerie"

- Kurzes Statement (3 Zeilen) + Line-Draw der Wohnungs-Grundrissskizze (SVG, zeichnet sich beim Scroll selbst).
- **Interaktives 3D-Wand-Panorama (Highlight):** Ein breites Panoramafoto einer Wohnungs-Wand mit 5–7 hängenden Werken. Beim Horizontal-Scroll (oder Mausbewegung) gleitet die Wand vorbei; jedes Werk reagiert mit Tilt-Effekt, ein „Zur Werkseite"-Tag erscheint. So erlebt der Besucher online genau das, was vor Ort der QR-Code macht.
- **Ausblick (Phase 2):** Sobald Fotos und Videos vorliegen, wird diese Sektion zur echten **360°-Panorama-Tour** der ganzen Wohnung erweitert – siehe Kapitel 6.4.

### Sektion 3 · Die Werke – Horizontale Galerie (Herzstück)

- Sektion schaltet in den „Gallery Night"-Modus: dunkler Hintergrund, Werke in goldenen Rahmen-Spots.
- **Scroll becomes horizontal:** vertikales Scrollen wird in eine horizontale Fahrt durch die „Wand" übersetzt (GSAP ScrollTrigger-Pin) – der typische Effekt hochwertiger Agentur-Sites, aber hier mit inhaltlicher Logik: man „geht an der Wand entlang".
- Jede Karte: Werk, Titel, Technik, Preis, Status („Verfügbar" / „Im Raum" / „Verkauft"), QR-Icon. Klick öffnet die **Werksseite als Overlay** (kein Page-Reload – wichtig für das One-Pager-Gefühl).
- „Verkauft"-Werke werden nicht versteckt, sondern grau + „Verkauft an Sammler aus Köln" – Verkaufsenergie erzeugt Vertrauen und Dringlichkeit.

### Sektion 4 · Der Aufenthalt

- Wechsel in die „Licht-Welt" (heller Hintergrund). Layout: asymmetrisches Bildermosaik (Sauna, Terrasse, Schlafraum, Küche, Fernsicht) mit **Image-Reveal beim Scroll** (Bild hellt sich hinter einer Clip-Path-Maske auf, als würde ein Vorhang hochgehen).
- Feature-Liste mit nummerierten Zeilen (01 Infrarot-Sauna, 02 Private Terrasse mit Sonnenuntergang, 03 Fernsicht, 04 Basilika St. Gertrud in Sichtweite, 05 Naturpark Bergisches Land ab der Haustür) – Zeilen highlighten beim Scrollen wie ein Preisverzeichnis im Katalog.
- Preis-/Kalendermodul: kompakte Verfügbarkeitsanzeige + Direktbuchung-Link (externe Buchungsplattform per Embed oder Deep-Link).

### Sektion 5 · Die Künstlerin – Micaella Cervinscaia / micinterart

- Portrait + Atelierfoto im Dual-Scroll (Bild und Text scrollen gegenläufig – subtiler Parallax).
- Kurzbiografie: Mixed-Media, Holz, Acryl, Blattgold, 3D; regional und international ausgestellt (u. a. „Art Without Borders", China). Klarer Verweis auf micinterart.de und die Workshops in Morsbach (Cross-Selling: „Im Aufenthalt eine Leinwand gestalten?" → Workshop-Buchung).
- Signature-Element: Zitat der Künstlerin in großer Serifenschrift, das beim Scroll wortweise „eingeblendet" wird (Word-by-Word Reveal).

### Sektion 6 · Das QR-Erlebnis – „Nimm ein Werk mit"

-Diese Sektion erklärt den QR-Mechanismus – aber so, dass sie selbst schon interaktiv wirkt:

- Mock-Foto einer Wand mit goldenem QR-Plättchen neben einem Werk. Animation: Ein simulierter Smartphone-Rahmen scannt den Code, der Inhalt „fliegt" auf die Werksseite.
- Text: „Jedes Werk im Raum trägt seinen eigenen Code. Scanne, erfahre, erwerbe."
- Hinweis-Box für Gäste: „Auch von zu Hause: Alle aktuell hängenden Werke findest du hier" → Galerie.

### Sektion 7 · Lage &amp; Anreise

- Reduzierte, stilisierte Karte (SVG, kein Standard-Google-Embed im Look): Morsbach zwischen Bergischem Land, Siegen, Köln. Ping-Animation auf dem Standort.
- Anfahrt als typografische Zeilen (Auto, Bahn, Entfernungen).

### Sektion 8 · Footer / Kontakt

- Große Wortmarke „LIVING GALLERY" über die volle Breite, Hover-Werke: beim Überfahren der Buchstaben erscheinen Mini-Thumbnails der Werke (spielereisches Signature-Detail, gerne bei Awards gefeiert).
- Kontakt, Instagram micinterart, Impressum/Datenschutz, Newsletter „Neue Werke im Raum" (legt die Grundlage für Werkverkäufe).

---

## 5. Animationssystem (das „Preisgekrönt"-Gefühl)


| Effekt                                         | Technik                                                        | Einsatz                                                 |
| ---------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------- |
| Smooth/Lenis-Scroll mit Trägheit               | Lenis                                                          | global                                                  |
| Scroll-gesteuerte Szenen &amp; Pinned Sections | GSAP ScrollTrigger                                             | Hero-Parallax, horizontale Galerie, Grundriss-Line-Draw |
| Split-Text Reveal                              | GSAP + SplitType                                               | alle Headlines                                          |
| Image Clip-Path Reveal                         | GSAP                                                           | Aufenthalts-Sektion                                     |
| Custom Cursor mit Zustandswechsel              | eigenes JS + GSAP QuickTo                                      | global, „Wer ansehen" über Werken                       |
| Magnetic Buttons                               | GSAP QuickTo                                                   | CTAs                                                    |
| Tilt auf Werken                                | Vanilla JS (3D-Transform)                                      | Wand-Panorama, Galerie                                  |
| Marquee (Laufband)                             | CSS Animation                                                  | Ticker „Gerade an der Wand", Trennbänder                |
| Page-Transition-Wipe                           | GSAP Overlay                                                   | Öffnen der Werks-Overlays                               |
| Atmen der Materialtextur                       | WebGL nur wenn nötig (z. B. OGL) – alternativ 2 Layer Parallax | Sektionsübergänge mit Makrofotos                        |


**Prinzipien:**

1. **Motion mit Bedeutung:** Jede Animation erzählt etwas (Wand = Weg, Gold = Werkslicht, Vorhang = Erlebnis). Keine Effekte nur zum Selbstzweck.
2. **Performance zuerst:** Alle Scroll-Animationen auf `transform`/`opacity`, Lazy-Loading, `prefers-reduced-motion` respektieren (bei reduzierter Bewegung: statische Varianten). Ziel: Lighthouse 90+, &lt; 2 s Ladezeit.
3. **Mobile als Hauptgerät:** Über 60 % Fewo-Traffic kommt mobil. Die horizontale Galerie wird auf Mobile zur natürlichen Swipe-Galerie; der Custom-Cursor entfällt; Tilt wird durch Tap-to-Reveal ersetzt.

---

## 6. Das QR-System: Vom Werk an der Wand zur Werksseite

```mermaid
flowchart TD
  A["Gast steht vor dem Werk"] --> B["Scannt goldenes QR-Plättchen"]
  B --> C["Werk-Unterseite opens /werke/{slug}"]
  C --> D["Infos: Titel, Jahr, Technik, Material, Format, Geschichte, Preis"]
  D --> E["Status: Verfuegbar"]
  D --> F["Status: Verkauft / Im Raum"]
  E --> G["Anfrage oder Direktkauf im Shop"]
  F --> H["Aehnliche Werke vorschlagen"]
  G --> I["Konfirmation & Uebergabe vor Ort oder Versand"]
  H --> J["Sammler-Liste / Newsletter"]
```

### 6.1 Werks-Unterseiten (als Overlay im One-Pager, mit eigener URL)

Jedes Werk hat eine eigene, teilbare Adresse, z. B. `livinggallery-morsbach.de/werke/pure-expression-2`. Technisch werden diese Unterseiten aus demselben Projekt gerendert, erscheinen dem Nutzer aber als elegantes Overlay (Slide-up + Curtain) über dem One-Pager – so bleibt das One-Pager-Gefühl erhalten, SEO und QR-Deep-Links funktionieren trotzdem.

**Inhalte jeder Werksseite:**

- Großes Hauptbild + 2–3 Detailmakros (Gold, Struktur) mit Zoom-on-Hover
- Titel, Jahr, Technik (Mixed Media: Holz, Acryl, Blattgold, 3D-Elemente), Format in cm, Gewicht, Aufhängung
- Die Geschichte des Werks (2–4 Sätze, von der Künstlerin) – emotionaler Kaufauslöser
- **„Dieses Werk hängt in der Living Gallery, Raum Nordwand"** – Ortsbezug als Unique Selling Point
- Preis inkl. Hinweis auf Versicherung/Übergabe, Status-Badge
- CTA: „Anfragen" / „Jetzt erwerben" (je nach gewähltem Shop) + „Weitere Werke von micinterart"

### 6.2 Physische QR-Codes im Raum

- Goldene, im Design integrierte Plättchen (Metall oder Messing-Etiquette) neben jedem Werk, mit klein gedrucktem Werk-Titel. Das Plättchen selbst ist Teil der Inszenierung, kein aufklebender Zettel.
- **Dynamische QR-Codes** verwenden (nicht statisch): Die Codes zeigen immer auf `/werke/{slug}`. Tauscht die Künstlerin ein Werk aus, bleibt der Code an der Wand, nur der Inhalt der Seite ändert sich. Alternativ ein dauerhaftes Plättchen mit Aushang-Nummer.
- Scan-Statistik pro Code (Wie viele Gäste haben sich welches Werk angesehen? = kostenlose Marktforschung für Preisgestaltung).

### 6.3 Werkaufbau &amp; Verwaltung (CMS)

- Ein leichtes Headless-CMS (z. B. Sanity, Strapi oder ein WordPress-Headless-Setup) für: Werke (Bilder, Daten, Status, Preis), „Gerade im Raum"-Ticker, Künstlerin-Texte, Verfügbarkeits-/Preisdaten der Fewo.
- Statuswechsel „Verfügbar → Verkauft" in unter einer Minute, ohne Entwickler.
- Integration mit dem bestehenden micinterart-Shop möglich: Entweder Kauf-Abwicklung komplett dort (Auschecken auf bekannter Domain) oder ein eigener, schlanker Checkout mit Stripe/PayPal in der Living-Gallery-Seite. Empfehlung für den Start: Anfrage-Flow („Werk anfragen") mit automatischer Mail an die Künstlerin – niedrigste Hürde, kein Rechtsaufwand für Widerruf/Versand-AGB auf der neuen Seite; späterer Ausbau zum echten Checkout möglich.

### 6.4 Ausbaustufe: 360°-Panorama-Tour „Betritt die Galerie" (Phase 2, sobald Fotos/Videos vorliegen)

Das Flagschiff des digitalen Rundgangs: ein **voll begehbares 360°-Panorama der Wohnung**, in dem die Kunstwerke an den Wänden als klickbare Hotspots eingebettet sind – die Online-Version des realen Rundgangs.

**Die Interaktions-Journey:**

1. Einstieg: Der Nutzer landet mitten im Wohnraum (natürliche Blickrichtung zur Kunstwand), schwenkt frei per Maus/Touch oder Device-Tilt auf dem Smartphone.
2. Jedes hängende Werk trägt einen **schwebenden, goldenen Hotspot-Pin** (pulsierend, wie ein Gallery-Scheinwerfer), der bei Hover/Touch Werk-Titel und Preis anzeigt.
3. Klick auf den Pin: Die Kamera **fliegt sanft zum Werk heran** (dolly-zoom mit Easing, \~0,8 s), der Rest des Raums dunkelt leicht ab (Vignette) – das Werk steht dann groß im Zentrum.
4. Gleichzeitig gleitet das **Werks-Overlay** von rechts herein: Datenblatt, Geschichte, Preis, Status, CTA „Anfragen / Erwerben" – exakt dieselbe Werks-Unterseite wie beim QR-Scan. Ein Werk, ein Datenpfad, drei Zugänge (QR vor Ort, Galerie, 360°-Tour).
5. Schließen des Overlays: sanfter Zoom-out zurück in den Raum, Hotspots blenden wieder ein.

**Technische Umsetzung:**

- Aufnahme: 360°-Fotos pro Raum (Panoramakamera oder Fisheye-Rundumfotos) – idealerweise mit denselben Fotos/Videos wie das reguläre Fotoshooting, damit keine zweite Produktion nötig ist.
- Viewer: **Marzipano** (leichtgewichtig, sehr gute Hotspot-Unterstützung) oder **Pannellum**; für maximale Kontrolle **three.js** mit custom Kamera-Animation. Einbettung als eine der Sektionen des One-Pagers, kein externer Virtual-Tour-Dienst (kein Branding von Drittanbietern, volle Design-Kontrolle).
- Hotspots an die CMS-Werke gekoppelt: Werkt ein Werk aus (verkauft/ausgehängt), verschwindet sein Pin in der Tour automatisch – die Tour bleibt ohne Pflege aktuell.
- Performance: Panoramen als Kachel-Tiles (Equirectangular, progressive Loading), Startansicht niedrig aufgelöst; Mobile nutzt Touch-Swipe statt Maus-Parallax, `prefers-reduced-motion` schaltet die Flug-Animation auf einen sanften Crossfade.
- Aufwand Phase 2: ca. 2–4 Wochen zusätzlich, Material-kostenlos, wenn im selben Shooting mit produziert wird.

**Warum dieses Feature den Unterschied macht:** Buchungsentscheidungen bei Fewos fallen stark über die Gefühlsebene („kann ich mich hier wohlfühlen?"). Eine begehbare Galerie, in der jedes Werk anklickbar und käuflich ist, erzeugt genau dieses Vertrauen – und ist gleichzeitig das mit Abstand teilbarste Element der Seite (Instagram, Presse, Awards).

---

## 7. Technik &amp; Umsetzung

### 7.1 Empfohlener Stack (Agentur-Niveau, wartbar)

- **Framework:** Astro oder Next.js (SSR/SSG für SEO + Schnelligkeit)
- **Animationen:** GSAP (ScrollTrigger, Flip, QuickTo) + Lenis
- **360°-Viewer (Phase 2):** Marzipano oder Pannellum (Hotspot-Tour), optional three.js für die Kamera-Flüge zum Werk
- **CMS:** Sanity/Strapi (Werke &amp; Inhalte) – Alternativ: einfache JSON-Verwaltung, wenn nur \~10 Werke
- **Hosting:** Vercel / Netlify / Cloudflare Pages (free tier reicht initial)
- **Buchung:** Deep-Link/Embed der bestehenden Fewo-Plattform (FeWo-direkt, Airbnb, eigene Buchungsstrecke)
- **Bilder:** Format AVIF/WebP, responsive srcset, Blur-Up-Platzhalter

### 7.2 SEO &amp; Auffindbarkeit

- Zielkeywords: „Ferienwohnung Morsbach Kunst", „Ferienwohnung mit Sauna Bergisches Land", „Galerie übernachten NRW", „Mixed Media Kunst kaufen Oberberg".
- Werks-Unterseiten mit strukturierten Daten (`Product`, `VisualArtwork`) → Preise können in Google erscheinen.
- Google Business Profil der Fewo verknüpfen; Fotos zeigen Kunst im Raum.

### 7.3 Rechtliches &amp; Barrierefreiheit

- Impressum/Datenschutz von Anfang an sauber (Kontaktformular, Google Maps nur als stilisiertes SVG, keine unnötigen Tracker; Webfonts lizenzieren oder variable Open-Source-Fonts nutzen).
- Kontraste WCAG-AA, Fokus-Zustände sichtbar, Tastaturnavigation in Overlays, `prefers-reduced-motion`-Pfad.
- Kunstwerke: Urheberrecht liegt bei der Künstlerin; Verkaufsabwicklung klären (Rechnung, Widerrufsrecht bei Online-Verkauf).

---

## 8. Vorbilder &amp; Inspiration (nicht kopieren)

Die Seite orientiert sich an der Klasse dieser Referenzen, übersetzt sie aber in die eigene Geschichte „Kunst, in der man schläft":

- **Locomotive (ca) &amp; Studio Freight/Lenis (us):** butterweicher Scroll, Pinned Sections, typografische Inszenierung – Maßstab für Scroll-Gefühl und Text-Choreografie.
- **Resn (nl) &amp; Active Theory (us):** WebGL-Momente und immersives Storytelling – hier bewusst dosiert als Material-Parallax statt Full-WebGL, um Ladezeit zu sparen.
- **Bureau Cool / Studio Null / Selected Work aus dem Awwwards-Portfolio-Bereich:** Signature-Cursor, Marquee-Ticker, Gallery-Night-Modus.
- **Galerie- und Kunsthändler-Sites (z. B. David Zwirner, Gagosian Digital):** Werkseiten mit ruhiger Bildherrschaft, sauberen Datenblättern – Vorlage für die Werks-Overlays.
- **Design-Hotel-Sites (z. B. Hoxton, 25hours, Aman):** Mosaik-Bildwelten und „Anreise als Story" – Vorlage für Aufenthalt &amp; Lage.

**Was die Living Gallery anders macht als alle Vorbilder:** Der QR-gestützte, physische Kreislauf *Gast im Raum → scannt → kauft → Werk wechselt → Website aktualisiert sich → neuer Anreiz zum Wiederkommen*. Diese Loop gibt es bei keiner typischen Fewo- oder Galerie-Website.

---

## 9. Umsetzungsplan &amp; Aufwandsschätzung


| Phase                         | Inhalt                                                                  | Aufwand                        |
| ----------------------------- | ----------------------------------------------------------------------- | ------------------------------ |
| 1 · Konzept &amp; Content     | Fotoshooting (Raum + Werke), Texte, Werkdaten sammeln                   | 1–2 Wochen, überwiegend Client |
| 2 · Design                    | Styleboard, Desktop- &amp; Mobile-Design aller Sektionen, Werks-Overlay | 1–2 Wochen                     |
| 3 · Entwicklung               | One-Pager + Animationssystem + CMS + QR-Setup                           | 3–5 Wochen                     |
| 4 · Inhalte &amp; Feinschliff | Alle Werke einpflegen, Performance, SEO, Tests                          | 1–2 Wochen                     |
| 5 · Launch &amp; QR-Druck     | Go-live, QR-Plättchen produzieren und montieren, Analytics              | wenige Tage                    |
| 6 · Phase 2: 360°-Tour        | 360°-Aufnahmen (im selben Fotoshooting), Hotspot-Tour mit Werk-Overlays | 2–4 Wochen zusätzlich          |


**Realistische Kostenrahmen für diese Qualität** (Marktvergleich Agentur/Freelancer mit Profil):

- Freelancer mit Animationsschwerpunkt: ca. 6.000–10.000 €
- Kleinere Studio/Agentur mit Awwwards-Ambition: ca. 12.000–25.000 €
- Schlanke Startversion (Konzept wie oben, aber Galerie als Swipe statt Pinned Horizontal, kein Custom-Cursor): ca. 3.500–6.000 € – später ausbaufähig.

**Empfehlung für den Start:** Die schlanke Version mit allen „Story"-Elementen (Ticker, Wand-Panorama, QR-System, Werks-Overlays), aber Performance-freundlich animiert. Der „Wow"-Effekt entsteht hier zu 80 % durch Konzept (Kunst im Raum + QR-Loop), nicht durch teuerste Technik.

---

## 10. Content-Checkliste (was vor dem Design bereitzustehen muss)

- [ ] Professionelle Fotos: jede Wand mit Werken im Kontext, Terrasse, Sauna, Schlafraum, Fernsicht, Atelier, Portrait der Künstlerin
- [ ] Für Phase 2 direkt mit planen: 360°-Aufnahmen aller Räume (Panoramakamera/Fisheye), damit keine zweite Produktion nötig wird
- [ ] Liste aller aktuell hängenden Werke: Titel, Jahr, Technik, Format, Preis, Status, Geschichte je 2–4 Sätze
- [ ] Entscheidung: Kauf über bestehenden micinterart-Shop oder Anfrage-Flow
- [ ] Buchungslink/-kalender der Fewo (Plattform oder eigene Strecke)
- [ ] Texte: Wohnung, Künstlerin, Lage (kurz und markig, Deutsch mit englischer Untermenge für internationale Gäste – Toggle DE/EN)
- [ ] Logos/Wortmarke „Living Gallery" (Empfehlung: minimale Wortmarke + goldenes QR-Signet als Zweitelement)
- [ ] Rechtliches: Impressum, Datenschutz, AGB-Weg beim Verkauf

---

## 11. Quellen

- [Ferienwohnung AUSZEIT Morsbach – fewo-morsbach.de](https://www.fewo-morsbach.de/) (Ausstattung, Lage, Fernsicht, Sauna, Terrasse)
- [Das Bergische – Auszeit Morsbach](https://www.dasbergische.de/hotel/auszeit-morsbach) (Lage zur Basilika St. Gertrud, Naturpark)
- [Micaella Cervinscaia – Künstler-Direktory, Women United Art Movement](https://www.womenunitedartmovement.com/artistdirectory/micaella-cervinscaia) (Mixed Media, Materialien, Ausstellungen)
- [micinterart.de](https://micinterart.de) (Künstlerin, Workshops, bestehende Shop-Struktur)
- [MenschKunst-Katalog mit Werken von micinterart](https://menschkunst.de/katalog/category.php?kunstbereich_id=89&page=2) (beispielhafte Werktitel wie „Sanfte Briese", „Pure Expression 2")