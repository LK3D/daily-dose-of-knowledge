# Daily Dose of Knowledge

Jeden Tag ein Thema, von null weg erklärt, ab fünf Minuten. Mit kurzen Texten und Grafiken zum Ausprobieren.

**Zur App:** https://lk3d.github.io/daily-dose-of-knowledge/

- **61 Themen in acht Bereichen**, von Drehstrom über Käse bis zum Staatsvertrag. Beim ersten Start wählst du, was dich interessiert. Nachrichtenthemen lassen sich eigens ausschalten.
- **Jeden Tag etwas Neues:** Unter „Heute“ wartet ein Thema, das noch nicht dran war. Alle anderen findest du unter „Themen“, mit Suche und Filter.
- **So viel Zeit, wie du hast:** Jedes Thema ist in drei Teile geteilt, jeder klärt eine Frage in fünf Minuten. Du wählst, ob du einen, zwei oder alle drei liest. Was übrig bleibt, wartet auf dich.
- **Zum Anfassen:** Jedes Thema beginnt mit einer Schätzfrage, zeigt jeden Gedanken mit einer Grafik zum Ziehen oder Antippen, und jeder Teil endet mit einer Quizfrage.
- **Fünf Designs:** Blister, Bauplan, Teletext, Plakat und Schulheft. Oder jeden Tag ein anderes.
- **Ohne Internet:** Nach dem ersten Laden geht alles offline. Am Handy im Browsermenü „Zum Startbildschirm hinzufügen“ wählen.

## Ein neues Thema hinzufügen

1. Eine Datei `themen/name.js` anlegen, am besten `themen/drehstrom.js` als Vorbild nehmen. Sie enthält `karte` (Titel, Bereich, Titelbild), Einstieg, Schätzfrage, das Feld `teile` und Quellen.
2. `teile` hat drei Teile. Jeder klärt genau eine Frage und hat vier bis fünf Schritte mit je einer Grafik, einen Merksatz und eine Quizfrage. Einer davon bekommt vier Paare zum Zuordnen.
3. Den Namen in `themen/reihenfolge.txt` eintragen. Die Reihenfolge dort ist die Reihenfolge der Tage.
4. `node tools/liste.mjs` ausführen. Das prüft alle Themen (Aufbau, höchstens fünf Minuten je Teil) und baut `themen/liste.js` neu.

Die Grafiken verwenden keine festen Farben, sondern Rollen wie `fa`, `fb` und `lt`. So passen sie automatisch zu allen fünf Designs.

## Dateien

- `themen/`: die Themen, dazu `reihenfolge.txt`, die daraus gebaute `liste.js` und `ideen.js` für später
- `grafik.js`: Schieberegler, Auswahl, Bewegung und andere Werkzeuge für die Grafiken
- `spiele.js`: Schätzfrage, Zuordnen, Quizfrage und das Glas mit den gelesenen Kapseln
- `stand.js`: was sich die App merkt und welches Thema heute dran ist
- `app.js`: Einführung, Heute, Themen, Lesen, Einstellungen
- `designs.js` und `designs.css`: die fünf Designs
- `sw.js`: Speicher für die Nutzung ohne Internet

Zum Testen eines anderen Tages: `?tag=2027-01-05` an die Adresse hängen.

Schriften: Sofia Sans, B612, Share Tech, VT323, Anybody, Instrument Sans und Shantell Sans, alle unter der SIL Open Font License (`fonts/LIZENZ.txt`).
