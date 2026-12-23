# Kaminuhr Spiele

Ruhige Spiele im Stil der [Kaminuhr](https://github.com/mu198/kaminuhr), gedacht für Seniorenheime und große Touchbildschirme, hoch und quer. Keine Uhr, keine Punkte, kein „Falsch“.

| Ordner | Spiel |
|---|---|
| `suchspiel/` | „Was ist anders?“: auf einem Bild etwas finden, das nicht passt, oder zwei Bilder vergleichen |
| `puzzle/` | Puzzle mit 2 bis 20 großen Teilen, sechs gezeichnete Bilder oder eigene Fotos |

Zum Ausprobieren `index.html` im Ordner des Spiels (beim Puzzle in `puzzle/assets/`) im Browser öffnen. Es wird nichts aus dem Internet geladen.

## Suchspiel

- Ein Bild („Was passt hier nicht?“) oder zwei Bilder („Was ist anders?“), mit 1 bis 3 versteckten Dingen
- Sechs Bilder: Kamin, Garten, Kaffeetafel, Bauernhof, Strand und in der Adventszeit Weihnachten. Was anders ist, wechselt von Runde zu Runde.
- Wird eine Weile nichts gefunden, leuchtet die Stelle sanft auf. Der Knopf „Hilfe“ zeigt sie sofort.
- Zum Schluss erscheint eine Frage zum Erzählen. Zeit bis zur Hilfe und Frage stehen unter „Personal“.

Neue Bilder und Unterschiede kommen in `suchspiel/szenen.js` dazu, der Aufbau ist dort oben erklärt.

Bilder: Egon, Carlo und Waldi aus der Kaminuhr, dazu Fluent Emoji von Microsoft (MIT, siehe `suchspiel/BILDER-LIZENZ.txt`).

## Puzzle

- 2, 4, 6, 12 oder 20 Teile, nie gedreht. Teile mit dem Finger schieben oder erst das Teil, dann den Platz antippen. Mehrere Personen können gleichzeitig schieben.
- Sechs Bilder: Kamin, Garten, Herbstwald, Winterdorf, See und Kaffeetafel. Unter „Personal“ lässt sich ein Ordner mit eigenen Fotos wählen, jede Runde zeigt ein anderes. Der Dateiname steht am Ende unter dem Bild.
- Das Bild ist blass als Vorlage zu sehen. Passiert 12 Sekunden nichts, leuchten ein Teil und sein Platz auf. Beides ist unter „Personal“ einstellbar.
- Zum Schluss erscheint eine Frage zum Erzählen.

Neue Bilder kommen in `puzzle/assets/bilder.js` dazu (gezeichnet, 1200 × 900). Die Figuren in `puzzle/assets/tiere.js` stammen aus der Kaminuhr.

Android-App: Paket `de.mu1989.kaminuhr.puzzle`, ab Android 7.1, ohne jede Berechtigung (auch kein Internet). „Personal“ fragt die Tablet-PIN ab, wenn es eine gibt. Bauen mit `puzzle/build.sh`, Voraussetzungen stehen oben im Skript, das Ergebnis liegt in `puzzle/out/`.
