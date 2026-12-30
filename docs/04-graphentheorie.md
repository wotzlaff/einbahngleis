---
title: "Graphentheorie: der Zustandsgraph"
description: "Der Zustandsgraph als funktionaler Graph, seine Senken und Kreise, die SCC-Kondensation als partielle Ordnung — und ein vollständig durchgerechnetes Beispiel."
order: 4
---

# Graphentheorie: der Zustandsgraph

## Definition

Zum Layout G und fester Weichenstellung s bauen wir den **Zustandsgraphen** D:

- **Knoten:** die 2|E| Zustände (gerichteten Kanten) aus `docs/02-modell.md`.
- **Bögen:** x → y genau dann, wenn δ(x) = y. Dazu kommen **Senken**: Zustände ohne Nachfolger (Puffer, Entgleisung, Ausgang) — wir hängen an sie ein kleines ⊥.

Weil δ eine (partielle) Funktion ist, hat jeder Knoten **Ausgrad ≤ 1**: D ist ein **funktionaler Graph**.

## Struktur funktionaler Graphen

Jede Komponente eines funktionalen Graphen hat eine von zwei Formen:

1. **Rho-Form:** ein gerichteter Kreis, in den Bäume hineinmünden („ρ", daher auch *Pollard-Rho*).
2. **Baum in eine Senke:** alle Pfade enden im ⊥.

Eine Fahrt ist ein Pfad in D. Sie endet also in einer Senke oder läuft ab einem bestimmten Punkt im Kreis — genau Satz 0 aus `docs/02-modell.md`, jetzt als Graphenbild.

## Senken, Kreise, Kondensation

- **Senke** = Fahrtende (Puffer, Entgleisung, Ausgang).
- **Kreis** in D = Endlosfahrt: Die Bahn umrundet dauerhaft denselben gerichteten Zyklus von Stücken.
- **Starke Zusammenhangskomponenten (SCC):** maximale Mengen von Zuständen, die einander gegenseitig erreichen. Innerhalb einer SCC kann die Fahrt hin und her; **zwischen** SCCs gibt es nur Einbahnstraßen.
- **Kondensation:** Zieht man jede SCC zu einem Punkt zusammen, entsteht ein **DAG**. Die Fahrt ist ein Pfad in diesem DAG und endet in einer **Senken-SCC** (ein Kreis) oder im ⊥. Das ist der präzise Inhalt von „man fährt nur stromabwärts" (`docs/03-einfache-erklaerung.md`, Punkt 3).

## Fallen als abwärts abgeschlossene Mengen

Eine Teilstrecke S ⊆ E heißt **vorwärts abgeschlossen**, wenn kein Bogen in D von einem Zustand aus S zu einem Zustand außerhalb S führt. Dann gilt:

> **Wer S betritt, verlässt es vorwärts nie wieder.** S ist eine Falle (Lesart A aus `docs/01-phaenomen.md`).

Allgemeiner: Von einem Zustand x aus ist S **verlassbar** genau dann, wenn es in D einen gerichteten Pfad von x zu einem Zustand außerhalb S gibt. Bei festem s ist die Fahrt deterministisch — dann heißt „verlassbar" einfach: die Fahrt selbst führt hinaus oder nicht. Das „Können" aus Lesart B bekommt man, indem man den Zustandsraum um den Stellungsvektor erweitert (Bemerkung in `docs/02-modell.md`).

## Algorithmik

- **Eine Fahrt simulieren:** O(|Z|) — einfach δ iterieren und besuchte Zustände markieren.
- **Alle Fallen und Endloskreise finden:** SCC-Algorithmus (Tarjan) in O(|Z| + |δ|), also **linear in der Zahl der Gleisstücke**. Senken-SCCs sind die Endloskreise; abwärts abgeschlossene Bereiche sind die Fallen.

Genau das rechnet die interaktive Demo auf der Astro-Seite (`/demo` und `/zustandsgraph`) live im Browser.

## Durchgerechnetes Beispiel: die Wendeschleife

Das kleinste interessante Layout: ein **Stiel** (Kante a) von einem Ausgang E zur Weiche v, und eine **Schleife** aus zwei Bögen (Kante b rechts, Kante c links) über einen Stoß T zurück zu v. Drei Kanten, also **sechs Zustände**. Die Weiche v hat Wurzel A (Stiel) und Äste B (Kante b) und C (Kante c).

Übergänge bei **Stellung B, starre Weiche**:

| Zustand | Bedeutung | δ |
|---|---|---|
| a→ | Stiel, Richtung Weiche | b→ (Spitzfahrt A→B) |
| b→ | rechter Bogen, von v weg | c→ (am Stoß T auf die andere Kante) |
| c→ | linker Bogen, zur Weiche hin | **⊥ Entgleisung** (Ankunft von Ast C, gestellt auf B) |
| ←c | linker Bogen, von v weg | ←b (am Stoß T) |
| ←b | rechter Bogen, zur Weiche hin | ←a (Auffahren von B, erlaubt) |
| ←a | Stiel, von v weg | **⊥ Ausgang** erreicht |

**Beobachtung:** Der Gleisgraph enthält einen Kreis (b + c), aber der Zustandsgraph enthält **keinen einzigen Kreis** — alle sechs Bahnen enden in einer der beiden Senken. Der Kreis ist durch das Ast-zu-Ast-Verbot „richtungsmäßig zerrissen": Um ihn geschlossen zu umrunden, müsste man an v von Ast B zu Ast C wechseln (oder umgekehrt), und das kann keine Weiche.

Bei **Stellung C** spiegelt sich das Bild (b ↔ c vertauscht). Bei **Federweiche** kippt v bei der Rückkehr (Ankunft von Ast C bei Stellung B) auf C um, die Bahn fährt über die Wurzel A hinaus zum Ausgang — und die nächste Fahrt umrundet die Schleife in der anderen Richtung.

Das Bild dazu (interaktiv, Stellung umschaltbar) steht auf der Seite `/zustandsgraph` der Astro-Seite.
