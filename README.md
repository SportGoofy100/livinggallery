# Living Gallery Morsbach

Im Projektordner `node server.cjs` starten und http://127.0.0.1:4173 öffnen. Keine Paketinstallation erforderlich. Nicht per Doppelklick starten: Der Katalog wird über HTTP geladen.

## Vor dem Livegang

- Raumillustration und Werkstudien sind Vorschaumotive, keine Fotos der Wohnung oder Originalwerke. Freigegebene Bilder, Preise, Maße, Beschriftungen und Hängeorte ergänzen.
- `data/works.json` speist Galerie und Details. Slugs nach QR-Druck nicht ändern. Status `Verkauft` entfernt die Anfrageaktion. Optionale Textfelder: `medium`, `price`, `format`. Bei neuer Hängung auch Wandnummern und Beschriftungen in `index.html` aktualisieren.
- `/qr/studie-01` und `/werke/studie-01` führen lokal zur ersten Werkansicht. Auf statischem Hosting funktionieren die Hashlinks direkt; für kurze QR-Pfade Weiterleitungen einrichten. Schilder erst mit bestätigter öffentlicher Domain drucken und testen.
- Werkfragen öffnen einen WhatsApp-Entwurf beim öffentlich verlinkten Kontakt von micinterart, keine automatische Nachricht. Empfänger und Empfang vor Veröffentlichung testen. Buchungen laufen beim Unterkunftsanbieter.
- Impressum und Datenschutzerklärung stehen als zwei eigenständige, ohne JavaScript aufklappbare Texte im Footer. Vor Veröffentlichung alle Platzhalter ausfüllen, die tatsächliche Betreiberrolle, Kontaktverarbeitung und Hostingpraxis bestätigen und beide Entwurfsvermerke entfernen.