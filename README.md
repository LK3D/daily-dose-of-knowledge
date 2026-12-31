# Daily Dose of Knowledge

Jeden Tag ein Thema, in höchstens fünf Minuten verstanden. Mit kurzen Texten und Grafiken zum Ausprobieren.

**Zur App:** https://lk3d.github.io/daily-dose-of-knowledge/

- **Bereiche:** Beim ersten Start wählst du, was dich interessiert, von Technik bis Politik. Aktuelle Nachrichtenthemen lassen sich eigens ausschalten.
- **Jeden Tag etwas Neues:** Die App nimmt täglich das nächste Thema, das noch nicht dran war. Alle anderen kannst du jederzeit unter „Alle Themen“ öffnen.
- **Fünf Designs:** Blister, Bauplan, Teletext, Plakat und Schulheft. Oder jeden Tag ein anderes.
- **Ohne Internet:** Nach dem ersten Laden geht alles offline. Am Handy im Browsermenü „Zum Startbildschirm hinzufügen“ wählen.

## Ein neues Thema hinzufügen

1. Eine Datei `themen/name.js` anlegen, am besten eine bestehende kopieren. Ein Thema hat einen Einstieg, vier Schritte mit je einer Grafik, einen Merksatz, eine Frage und Quellen.
2. In `themen/liste.js` eine Zeile mit Titel, Bereich und Titelbild ergänzen. Die Reihenfolge dort ist die Reihenfolge der Tage.

Die Grafiken verwenden keine festen Farben, sondern Rollen wie `fa`, `fb` und `lt`. So passen sie automatisch zu allen fünf Designs.

## Dateien

- `themen/`: die Themen, dazu `liste.js` mit Reihenfolge, Bereichen und Ideen für später
- `grafik.js`: Schieberegler, Auswahl, Bewegung und andere Werkzeuge für die Grafiken
- `app.js`: Tagesauswahl, Lesen, Einstellungen
- `designs.js` und `designs.css`: die fünf Designs
- `sw.js`: Speicher für die Nutzung ohne Internet

Zum Testen eines anderen Tages: `?tag=2027-01-05` an die Adresse hängen.

Schriften: Sofia Sans, B612, Share Tech, VT323, Anybody, Instrument Sans und Shantell Sans, alle unter der SIL Open Font License (`fonts/LIZENZ.txt`).
