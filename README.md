# Daily Dose of Knowledge

Jeden Tag ein Thema, in 5, 10 oder 15 Minuten verstanden. Mit kurzen Texten und Grafiken zum Ausprobieren.

**Zur App:** https://lk3d.github.io/daily-dose-of-knowledge/

- **60 Themen in acht Bereichen**, von Drehstrom über Käse bis zum Staatsvertrag. Beim ersten Start wählst du, was dich interessiert. Nachrichtenthemen lassen sich eigens ausschalten.
- **Jeden Tag etwas Neues:** Unter „Heute“ wartet ein Thema, das noch nicht dran war. Alle anderen findest du unter „Themen“, mit Suche und Filter.
- **So viel Zeit, wie du hast:** 5 Minuten bringen das Wichtigste, 10 den Hintergrund dazu, 15 gehen ins Detail. Verlängern geht auch mitten im Thema.
- **Zum Anfassen:** Jedes Thema beginnt mit einer Schätzfrage, hat vier Grafiken zum Ziehen und Antippen und endet mit einer Quizfrage und einem Zuordnungsspiel.
- **Fünf Designs:** Blister, Bauplan, Teletext, Plakat und Schulheft. Oder jeden Tag ein anderes.
- **Ohne Internet:** Nach dem ersten Laden geht alles offline. Am Handy im Browsermenü „Zum Startbildschirm hinzufügen“ wählen.

## Ein neues Thema hinzufügen

1. Eine Datei `themen/name.js` anlegen, am besten eine bestehende kopieren. Sie enthält `karte` (Titel, Bereich, Titelbild), Einstieg, Schätzfrage, vier Schritte mit je einer Grafik, vier Paare zum Zuordnen, Merksatz, Quizfrage und Quellen.
2. Für 10 und 15 Minuten eine Datei `themen/mehr/name.js` mit den Teilen `mehr` und `tiefer` anlegen, je vier Schritte und eine Quizfrage. Ohne sie gibt es nur die kurze Fassung.
3. Den Namen in `themen/reihenfolge.txt` eintragen. Die Reihenfolge dort ist die Reihenfolge der Tage.
4. `node tools/liste.mjs` ausführen. Das prüft alle Themen (Aufbau und Dauer aller drei Längen) und baut `themen/liste.js` neu.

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
