---
title: "Bauregeln"
description: "Sieben Faustregeln, aus den Sätzen abgeleitet, damit Teilstrecken nicht zu Fallen werden."
order: 7
---

# Bauregeln

Aus den Sätzen in `docs/06-saetze.md` lassen sich direkte Bauhinweise ableiten:

1. **Jede einfahrbare Teilstrecke braucht einen vorwärts erreichbaren Ausgang.** Sonst ist sie eine Falle (Definition in `docs/04-graphentheorie.md`). Prüfen: Von jedem Zustand in S gibt es einen gerichteten Pfad nach draußen — mit dem SCC-Werkzeug oder der Demo-Seite (`/demo`) in linearer Zeit.

2. **Wendeschleifen brauchen zwei Weichen oder eine Federweiche.** Eine einzelne starre Weiche reicht nicht: Die Schleife ist dann für jede Stellung eine Falle (Satz 3).

3. **Überholgleise paarweise stellen.** Beide Weichen auf denselben Pfad — dann gelingen Hin- und Rückfahrt. Bei Mismatch ist der Zwischenbereich eine Falle (Satz 3).

4. **Für Dauerbetrieb: ein befahrbarer Kreis, der auch erreicht wird.** Ein Kreis allein reicht nicht (Ballon, Satz 3); der Kreis muss nach Satz 2 an den Weichen Wurzel + geschalteten Ast benutzen und vom Start aus erreichbar sein (Satz 5).

5. **Stichgleise enden am Puffer.** Als Abstellplatz in Ordnung, als Durchfahrtsweg eine Falle (Satz 1).

6. **Geometrie mitdenken.** Geschlossene Fahrten brauchen Winkelsumme ±360°; bei festen Bogenwinkeln ist das eine Bedingung an die Stückzahlen (Satz 4) — mit Brio-Bögen (45°) etwa n_L − n_R = ±8.

7. **Werkzeug: Zustandsgraph aufmalen.** Knoten = gerichtete Stücke (2|E| Stück), Pfeile = Übergänge; Senken rot, Kreise grün markieren. Fallen findet man mit einem SCC-Algorithmus in linearer Zeit (`docs/04-graphentheorie.md`) — oder interaktiv auf der Astro-Seite (`/zustandsgraph`).
