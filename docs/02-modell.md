---
title: "Das Modell: Gleisgraph, Zustände, Übergänge"
description: "Ein Layout als endlicher Graph mit deterministischem Übergangssystem; daraus folgt: Jede Fahrt endet oder wird schließlich periodisch."
order: 2
---

# Das Modell

## Der Gleisgraph

Ein Layout ist ein endlicher Graph G = (V, E):

- **Kanten** sind die Gleisstücke (Gerade, Bogen, Weichenzunge, Kreuzung, Puffer …).
- **Ecken** sind die Verbindungspunkte, an denen Stückenden aufeinandertreffen. Jede Kante hat zwei **Halbkanten** (Anschlüsse, *Ports*); der **Grad** einer Ecke ist die Zahl der dort angeschlossenen Halbkanten.

Die Geometrie (Längen, feste Bogenwinkel, Einbettung in die Ebene) spielt für das Fallen-Phänomen zunächst keine Rolle — sie kommt erst bei der Frage ins Spiel, welche Graphen überhaupt baubar sind (Satz 4 in `docs/06-saetze.md`). Das Phänomen selbst ist schon auf Graphenebene sichtbar.

| Grad | Bedeutung | Beispiele |
|------|-----------|-----------|
| 1 | Puffer / offenes Ende / Ausgang ins „restliche Netz" | Prellbock, Anlagenskante |
| 2 | Stoß (zwei Stücke stoßen aneinander) | Gerade an Bogen |
| 3 | **Weiche**: eine Wurzel A und zwei Äste B, C | handelsübliche Weiche |
| 4 | **Kreuzung**: die Bahn fährt geradeaus weiter | Kreuzungsstück |

## Der Zustand der Bahn

Die Bahn steht auf einer Kante und fährt in eine Richtung. Der **Zustand** ist also eine *gerichtete Kante* (e, r) mit r ∈ {0, 1}. Bei |E| Stücken gibt es 2|E| Zustände.

Bei **kippenden** Weichen (Federweichen, die beim Auffahren umspringen) gehört der Stellungsvektor s dazu: Zustand = (e, r, s). Der Zustandsraum bleibt endlich.

## Der Übergang δ

Bei fester Weichenstellung ist das Weiterfahren eine **partielle Funktion** δ auf den Zuständen: δ(x) = y heißt „wer in Zustand x an der nächsten Ecke ankommt, fährt in Zustand y weiter"; δ(x) undefiniert heißt „die Fahrt endet hier" (Puffer, Entgleisung, Ausgang).

| Ankunft an der Ecke … | über Anschluss … | Fortsetzung |
|---|---|---|
| Grad 1 (Puffer/Ausgang) | beliebig | keine — Fahrtende |
| Grad 2 (Stoß) | beliebig | die einzige andere Kante, von der Ecke weg |
| Grad 4 (Kreuzung) | Port p | die Kante am **gegenüberliegenden** Port (geradeaus) |
| Grad 3 (Weiche, Stellung s) | Wurzel A | hinaus über Ast s (Spitzfahrt) |
| Grad 3 (Weiche, Stellung s) | Ast s | hinaus über Wurzel A (Auffahren im geschalteten Ast ist erlaubt) |
| Grad 3 (Weiche, Stellung s), **starr** | Ast ≠ s | keine — **Entgleisung** |
| Grad 3 (Weiche, Stellung s), **Feder** | Ast ≠ s | hinaus über Wurzel A, und die Stellung **kippt** auf den befahrenen Ast |

Die entscheidende Zeile ist die vorletzte bzw. letzte: **Von einem Ast zum anderen Ast gibt es bei keiner Weiche einen Übergang.** Die Weiche verbindet immer nur Wurzel ↔ geschalteter Ast.

## Die Fahrt

Eine **Fahrt** ist die Bahn (der Orbit) von δ ab einem Startzustand: x, δ(x), δ²(x), … Bei festen Stellungen ist sie **deterministisch** — während der Fahrt gibt es keine Wahl. (Wer von Hand umstellt, verlässt das deterministische Modell; siehe Bemerkung unten.)

**Satz 0 (Endlichkeit).** *Jede Fahrt endet nach endlich vielen Schritten (Puffer, Entgleisung, Ausgang) oder wird schließlich periodisch. Die Periodenlänge ist höchstens die Zahl der Zustände, also ≤ 2|E| (mit Stellungsvektor ≤ 2|E| · 2^#Weichen).*

*Beweis.* Der Zustandsraum ist endlich und δ deterministisch. Spätestens nach |Z| + 1 Schritten muss sich ein Zustand wiederholen; ab der ersten Wiederholung wiederholt sich die Folge periodisch. ∎

**Bemerkung (menschliches Eingreifen).** Wer Weichen während der Fahrt von Hand umstellt, macht das System nicht-deterministisch. Dann ist „kann die Bahn S vorwärts verlassen?" eine **Erreichbarkeitsfrage** im erweiterten Graphen, dessen Knoten Paare (Zustand, Stellungsvektor) sind und dessen Bögen „fahren" und „stellen" sind. Das Modell bleibt endlich, die Frage bleibt entscheidbar — sie wird nur Suchproblem statt Simulation.

Weiter in `docs/03-einfache-erklaerung.md` (anschaulich) und `docs/04-graphentheorie.md` (präzise).
