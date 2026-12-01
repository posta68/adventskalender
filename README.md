# Digitaler Adventskalender

Eine statische Website aus HTML, CSS und JavaScript, ohne Installation oder Build-Schritt. Alle Pfade sind relativ, damit die Seite auch in einem GitHub-Pages-Projekt funktioniert.

## Lokal ausprobieren

ZIP entpacken, `index.html` doppelklicken. Am 1. Dezember 2026 (Berlin) ist nur Türchen 1 freigeschaltet. Für eine lokale Vorschau aller 24 Türchen in der Browser-Adresszeile an die Adresse von `index.html` den Zusatz `?preview=1` anhängen. Der Vorschauparameter funktioniert nur bei lokalen Dateien bzw. localhost, nicht auf GitHub Pages. Alternativ `python -m http.server 8000` im Projektordner starten und `http://localhost:8000/?preview=1` besuchen.

## GitHub Pages

1. Auf https://github.com/new ein Repository namens `adventskalender` anlegen. Mit GitHub Free: Public auswählen. Optional eine README initialisieren.
2. Die entpackten Dateien direkt in die oberste Ebene des Repositorys hochladen (Add file → Upload files → Commit changes). Nicht die ZIP oder einen zusätzlichen umschließenden Ordner hochladen. `.nojekyll` kann bei Bedarf über Add file → Create new file separat erstellt werden (leer oder eine Leerzeile).
3. Settings → Pages → Build and deployment → Source: Deploy from a branch. Branch: main, Folder: /(root), Save.
4. In Settings → Pages steht nach erfolgreicher Veröffentlichung die tatsächliche URL, normalerweise `https://DEINNAME.github.io/adventskalender/`. Den Link kannst du teilen.

## Inhalte ändern

Nur `kalender.js` bearbeiten. In GitHub Datei öffnen, Stiftsymbol wählen, ändern, Commit changes. Beispiele für einzelne Einträge (jeweils die vorhandene Zeile ersetzen, Kommata zwischen Einträgen beibehalten):

```js
2: { title: "Ein Video", text: "Viel Spaß!", url: "https://www.youtube.com/watch?v=DEINE_VIDEO_ID" },
3: { title: "Ein PDF", text: "Für dich", url: "tag-03.pdf" },
4: { title: "Ein Gruß", text: "Ich wünsche dir einen schönen Tag!", url: "" },
```

Das Video-Beispiel enthält einen Platzhalter; ersetze ihn durch deinen echten Link. Für ein PDF oder Bild die Datei mit genau dem angegebenen Namen in die oberste Repository-Ebene hochladen. Unterordner gehen auch, z. B. `geschenke/tag-03.pdf`. Groß-/Kleinschreibung beachten. Bei externen Links muss die Zielseite für deine Besucher erreichbar sein. Keine vertraulichen Dateien hochladen.

`autoOpen: true` öffnet den Link nach der Drehung im gleichen Tab; Browser-Zurück führt zum Kalender. Bei `false` bleibt die Karte umgedreht und der Besucher öffnet den Link per Klick. Leere URLs zeigen nur die Karte. Nur Tag 1 hat bereits einen Beispielinhalt. Geöffnete Karten werden in der aktuellen Browser-Sitzung gespeichert, sofern der Browser sessionStorage zulässt.

## Design und Jahr

In `kalender.js`: `year`, `title`, `subtitle`, `background`, `timeZone`, `order` anpassen. Für ein eigenes Foto z. B. `weihnachten.jpg` hochladen und `background: "weihnachten.jpg"` setzen. Das Foto füllt den Bildschirm und kann je nach Format beschnitten werden. `style.css` enthält Farben, Größe und Abstände der Karten. `winter.svg` ist ein selbst erstelltes Platzhalter-Hintergrundbild.

## Datum und Sicherheit

Freigabe jeweils um 00:00 Uhr in Europe/Berlin, nach dem 24. bleiben alle Türchen offen (auch in Folgejahren, bis das konfigurierte Jahr geändert wird). Die Sperre ist nur eine visuelle Browser-Sperre: Der Besucher kann seine Systemzeit ändern oder öffentliche Dateien und Quellcode direkt lesen. Wenn Überraschungen wirklich geheim bleiben sollen, URLs/PDFs erst am jeweiligen Tag veröffentlichen. Auch GitHub-Historie und bereits veröffentlichte Dateien können öffentlich sein. Echte Zugriffskontrolle benötigt ein Backend. Die Seite ist ohne Konto zugänglich, GitHub Pages muss erfolgreich aktiviert sein. Die Veröffentlichung nach einem Commit erfolgt nicht augenblicklich und kann einige Minuten benötigen.

## Dateien

- `index.html`: Struktur der Website
- `style.css`: Layout, Farben, 3D-Animation und mobile Darstellung
- `kalender.js`: alle persönlichen Einstellungen und Tagesinhalte
- `app.js`: Freischaltung, Interaktion, Sitzungszustand
- `winter.svg`: austauschbarer Hintergrund
- `beispiel.html`: Beispielinhalt von Tag 1
- `.nojekyll`: statische Veröffentlichung ohne Jekyll
