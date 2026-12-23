# Kaminuhr Spiele

Ruhige Spiele im Stil der [Kaminuhr](https://github.com/mu198/kaminuhr), gedacht für Seniorenheime und große Touchbildschirme, hoch und quer. Keine Uhr, keine Punkte, kein „Falsch“.

| Ordner | Spiel |
|---|---|
| `suchspiel/` | „Was ist anders?“: auf einem Bild etwas finden, das nicht passt, oder zwei Bilder vergleichen |
| `puzzle/` | Puzzle mit 2 bis 20 großen Teilen, sechs gezeichnete Bilder oder eigene Fotos |

Jedes Spiel ist eine eigene Android-App (ab Android 7.1) ohne eine einzige Berechtigung, auch ohne Internet. Die APK-Dateien liegen unter [Releases](../../releases). Zum Ausprobieren im Browser genügt beim Suchspiel `suchspiel/assets/index.html`.

Bauen: `./build.sh` im Ordner des Spiels (JDK 17 und Android-Build-Tools, ohne Gradle).

## Suchspiel (0.1)

- Ein Bild („Was passt hier nicht?“) oder zwei Bilder („Was ist anders?“), mit 1 bis 3 versteckten Dingen
- Sechs Bilder: Kamin, Garten, Kaffeetafel, Bauernhof, Strand und in der Adventszeit Weihnachten. Was anders ist, wechselt von Runde zu Runde.
- Wird eine Weile nichts gefunden, leuchtet die Stelle sanft auf. Der Knopf „Hilfe“ zeigt sie sofort.
- Zum Schluss erscheint eine Frage zum Erzählen. Zeit bis zur Hilfe und Frage stehen unter „Personal“.

Neue Bilder und Unterschiede kommen in `suchspiel/assets/szenen.js` dazu, der Aufbau ist dort oben erklärt.

Bilder: Egon, Carlo und Waldi aus der Kaminuhr, dazu Fluent Emoji von Microsoft (MIT, siehe `suchspiel/assets/BILDER-LIZENZ.txt`).

Paket `de.mu1989.kaminuhr.suchspiel`. Die Einstellungen unter „Personal“ fragen nach der PIN des Tablets, wenn eine Bildschirmsperre eingerichtet ist.

## Puzzle

- 2, 4, 6, 12 oder 20 Teile, nie gedreht. Teile mit dem Finger schieben oder erst das Teil, dann den Platz antippen. Mehrere Personen können gleichzeitig schieben.
- Sechs Bilder: Kamin, Garten, Herbstwald, Winterdorf, See und Kaffeetafel. Eigene Fotos lassen sich unter „Personal“ wählen, im Browser bleiben sie nur bis zum Schließen.
- Das Bild ist blass als Vorlage zu sehen. Passiert 12 Sekunden nichts, leuchten ein Teil und sein Platz auf. Beides ist unter „Personal“ einstellbar.
- Zum Schluss erscheint eine Frage zum Erzählen.

Neue Bilder kommen in `puzzle/bilder.js` dazu (gezeichnet, 1200 × 900). Die Figuren in `puzzle/tiere.js` stammen aus der Kaminuhr.
