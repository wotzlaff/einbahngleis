---
title: "Die einfache Erklärung"
description: "Vier Punkte, die das Fallen-Phänomen ohne schwere Graphentheorie erklären: Determinismus, Ast-zu-Ast-Verbot, nur stromabwärts fahren."
order: 3
---

# Die einfache Erklärung

Graphentheorie ist nötig, um es **präzise** zu machen — zum **Verstehen** reichen vier Beobachtungen.

## 1. Vorwärtsfahren ist deterministisch

Während der Fahrt gibt es keine Wahl. An jeder Ecke gibt es genau eine Fortsetzung — oder keine. Die „Wahl" wurde längst getroffen, nämlich beim **Stellen der Weichen vor der Fahrt**. „Ich kann nicht mehr herausfahren" heißt deshalb zunächst ganz unspektakulär: *Die eingestellte Fahrstraße führt nicht hinaus.* Die Bahn folgt einer Einbahnstraße, die man selbst gelegt hat.

## 2. Die Weiche verbindet niemals Ast mit Ast

Eine Weiche hat eine **Wurzel** A (der einzelne Anschluss auf der Stammgleis-Seite) und zwei **Äste** B und C (die Verzweigungsseite). In jeder Stellung verbindet sie genau **Wurzel ↔ geschalteter Ast**:

- von der Wurzel kommend (Spitzfahrt): hinaus über den geschalteten Ast;
- vom geschalteten Ast kommend (Auffahren): hinaus über die Wurzel;
- vom **anderen** Ast kommend: **nichts** — bei starren Weichen entgleist die Bahn, bei Federweichen klappt die Weiche um.

**Ast ↔ Ast existiert nie.** Wer über Ast B in eine Teilstrecke hineinfährt und über Ast C wieder hinaus will, scheitert an *jeder denkbaren Weichenstellung*. Das ist der ganze Trick der Wendeschleifen-Falle: hinein über B, zurück über C — die Tür steht auf der falschen Seite, egal wie man stellt.

## 3. Man fährt nur stromabwärts

„Vorwärts erreichbar" ist eine gerichtete Beziehung. Fasst man Zustände, die einander gegenseitig erreichen (Kreise), zu einem einzigen Punkt zusammen, bleibt eine **partielle Ordnung** übrig: ein gerichteter azyklischer Graph (DAG). Die Fahrt ist ein Pfad darin — und Pfade in einem DAG können nur **bergab** laufen, nie zurück bergauf.

Eine Teilstrecke ist eine Falle, wenn ihre Ausgänge im Gefälle **bergauf** lägen: Man kann hinein-, aber nicht hinausfahren. Nicht, weil die Gleise das nicht hergäben — sondern weil die *Richtung* fehlt.

## 4. Die Standardfallen sind genau das

- **Stichgleis:** Der einzige Ausgang ist ein Puffer — eine Senke. Hinein vorwärts, heraus nur rückwärts.
- **Wendeschleife an einer Weiche:** Hinein über Ast B (Spitzfahrt), Rückkehr über Ast C — Ast zu Ast, verboten (Punkt 2). Für **jede** Stellung eine Falle.
- **Überholgleis mit Mismatch:** Die Ausfahrtsweiche steht auf dem anderen Pfad — Auffahren gegen die Stellung, Entgleisung an der fernen Weiche.
- **Baum ohne Kreis:** Jeder Weg endet an einem Blatt (Puffer) — Satz 1 in `docs/06-saetze.md`.

## Was hilft

- **Federweiche** statt starrer Weiche: Das Auffahren vom falschen Ast klappt die Weiche um, die Bahn kommt über die Wurzel heraus (und wechselt dabei die Richtung).
- **Zweite Weiche:** Wendeschleifen und Überholgleise mit zwei Weichen haben Stellungen, bei denen Hin- und Rückfahrt gelingen.
- **Von Hand umstellen**, während die Bahn in der Schleife ist.
- **Kreis einplanen:** Ohne Kreis im Gleisgraphen endet jede Fahrt am Puffer.

Präzise wird das in `docs/04-graphentheorie.md` (Zustandsgraph, Senken, Kondensation) und `docs/06-saetze.md` (Sätze mit Beweisen).
