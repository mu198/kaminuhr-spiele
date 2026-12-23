# Kaminuhr Spiele

Ruhige Spiele im Stil der [Kaminuhr](https://github.com/mu198/kaminuhr), gedacht für Seniorenheime und große Touchbildschirme, hoch und quer. Keine Uhr, keine Punkte, kein „Falsch“.

| Ordner | Spiel |
|---|---|
| `suchspiel/` | „Was ist anders?“: auf einem Bild etwas finden, das nicht passt, oder zwei Bilder vergleichen |
| `puzzle/` | Puzzle (in Arbeit) |

Zum Ausprobieren `index.html` im Ordner des Spiels im Browser öffnen. Es wird nichts aus dem Internet geladen.

## Suchspiel

- Ein Bild („Was passt hier nicht?“) oder zwei Bilder („Was ist anders?“), mit 1 bis 3 versteckten Dingen
- Sechs Bilder: Kamin, Garten, Kaffeetafel, Bauernhof, Strand und in der Adventszeit Weihnachten. Was anders ist, wechselt von Runde zu Runde.
- Wird eine Weile nichts gefunden, leuchtet die Stelle sanft auf. Der Knopf „Hilfe“ zeigt sie sofort.
- Zum Schluss erscheint eine Frage zum Erzählen. Zeit bis zur Hilfe und Frage stehen unter „Personal“.

Neue Bilder und Unterschiede kommen in `suchspiel/szenen.js` dazu, der Aufbau ist dort oben erklärt.

Bilder: Egon, Carlo und Waldi aus der Kaminuhr, dazu Fluent Emoji von Microsoft (MIT, siehe `suchspiel/BILDER-LIZENZ.txt`).
