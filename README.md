# Kaminuhr Spiele

Ruhige Spiele im Stil der [Kaminuhr](https://github.com/mu198/kaminuhr), gedacht für Seniorenheime und große Touchbildschirme, hoch und quer. Keine Uhr, keine Punkte, kein „Falsch“.

| Ordner | Spiel |
|---|---|
| `suchspiel/` | „Was ist anders?“: auf einem Bild etwas finden, das nicht passt, oder zwei Bilder vergleichen |
| `puzzle/` | Puzzle (in Arbeit) |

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
