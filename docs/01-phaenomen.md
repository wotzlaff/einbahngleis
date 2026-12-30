---
title: "Das Phänomen: hineinfahren ohne vorwärts herauszukommen"
description: "Beobachtungen an Spielzeugbahnen (Brio, Duplo, Lego) und die präzise Frage, die dahintersteht."
order: 1
---

# Das Phänomen

Man baut eine Strecke aus Spielzeuggleisen — Brio, Duplo, Lego, egal welches System. Die Stücke rasten zusammen, die Weichen lassen sich stellen (manche auch nicht). Dann schickt man die Bahn los, **nur vorwärts**, und irgendwann passiert es:

> Die Bahn fährt in eine Teilstrecke hinein, und ab diesem Moment führt **kein vorwärts gerichteter Fahrweg mehr aus ihr heraus**. Man muss die Bahn von Hand zurücksetzen, die Weiche während der Fahrt umstellen — oder die Bahn entgleist.

Das passiert erstaunlich regelmäßig, und es liegt nicht am Geschick beim Bauen. Diese Notiz sammelt die Beobachtungen, baut ein Modell und beweist ein paar Sätze dazu.

## Vier typische Situationen

**1. Das Stichgleis (Sackgasse).** Ein Abzweig endet im Puffer.

```
                Puffer
                  │
                  │
──●───────────────┘
  Weiche
```

Hinein geht vorwärts problemlos (Weiche entsprechend gestellt), heraus nur rückwärts.

**2. Die Wendeschleife an genau einer Weiche.** Beide Enden der Schleife hängen an derselben Weiche:

```
              ╭──────────────╮
              │              │
──●───────────┤              │
  Weiche      ╰──────────────╯
```

Die Bahn fährt über die Wurzel und einen Ast hinein, umrundet die Schleife und kommt an der Weiche **über den anderen Ast** wieder an. Bei einer starren Weiche entgleist sie dort — bei jeder denkbaren Stellung. Warum, ist der Kern der ganzen Untersuchung: siehe `docs/03-einfache-erklaerung.md` und Satz 3 in `docs/06-saetze.md`.

**3. Das Überholgleis mit nicht zusammenpassenden Weichen.** Zwei Weichen, dazwischen zwei parallele Wege. Stellt man die beiden Weichen auf verschiedene Wege, fährt die Bahn in den Zwischenbereich hinein und entgleist an der fernen Weiche.

**4. Die baumartige Anlage ohne Kreis.** Ist die gesamte Anlage kreisfrei, endet **jede** Fahrt irgendwann am Puffer oder an einer falsch gestellten Weiche — spätestens nach endlich vielen Stücken (Satz 1 in `docs/06-saetze.md`).

## Die präzise Frage

Sei S eine Teilstrecke (eine Menge von Gleisstücken). Wann ist S eine **Falle**?

- **Lesart A (feste Weichenstellungen):** Die Fahrt, so wie sie bei den aktuellen Stellungen abläuft, verlässt S nach dem Eintritt nie wieder — sie endet in S (Puffer, Entgleisung) oder läuft in S im Kreis.
- **Lesart B (über alle Stellungen):** Es gibt keine Weichenstellung und keine Folge von Stellaktionen, mit der die Bahn S vorwärts wieder verlässt.

Lesart A ist die Beobachtung beim Fahren, Lesart B die Aussage „da kommt man mit keiner Einstellung mehr heraus". Die Graphentheorie (`docs/04-graphentheorie.md`) liefert für beide ein Kriterium; die einfache Erklärung (`docs/03-einfache-erklaerung.md`) zeigt, warum die Fallen so häufig sind.

## Die Antwort in einem Satz

> Eine Weiche verbindet **niemals ihre beiden Äste miteinander**, und Vorwärtsfahren ist **deterministisch**: Während der Fahrt gibt es keine Wahl, nur Folge. Wer im Erreichbarkeitsgraphen in einen Bereich einfährt, dessen Ausgänge alle „stromaufwärts" zeigen, kommt vorwärts nie wieder heraus.

Der Rest dieser Notizen macht das präzise: Modell (`docs/02-modell.md`), einfache Erklärung (`docs/03-einfache-erklaerung.md`), Graphentheorie (`docs/04-graphentheorie.md`), Weichentypen (`docs/05-weichen.md`), Sätze (`docs/06-saetze.md`), Bauregeln (`docs/07-bauregeln.md`), Ausblick (`docs/08-ausblick.md`).
