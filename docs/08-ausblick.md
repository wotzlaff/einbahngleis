---
title: "Ausblick und Verbindungen"
description: "Transition Systems und Knotentheorie, offene Fragen zu Komplexität und Einbettbarkeit, Quellen zu den System-Maßen."
order: 8
---

# Ausblick und Verbindungen

## Transition Systems (Knotentheorie)

Legt man an jeder Ecke eine feste **Transition** fest — eine Paarung der anliegenden Halbkanten —, so zerfällt ein Layout, das nur aus Grad-2- und Grad-4-Ecken besteht, in **disjunkte geschlossene Fahrten**: Man startet auf einer gerichteten Kante, folgt den Paarungen, bis man wieder am Start ankommt; die übrigen Kanten zerlegt man rekursiv ebenso. Das ist exakt die **Circuit Decomposition** eines Transition-Systems auf einem 4-regulären Graphen, wie sie in der Knotentheorie bei Medialgraphen und Tait-Graphen auftaucht.

**Weichen (Grad 3) und Puffer (Grad 1) sind die Defekte** dieses Bildes: An ihnen können Fahrten enden (Senken) oder — bei verstellbaren Weichen — zwischen Kreisen wechseln. Das Fallen-Phänomen ist damit die Frage, wie sich die Circuit Decomposition unter solchen Defekten verhält.

## Offene Fragen

1. **Komplexität des Stellungsproblems:** Bei frei wählbaren Stellungen: Existiert eine Stellung mit unendlicher Fahrt? Ist sie von einem gegebenen Startzustand aus erreichbar? Das sieht nach einem Constraint-Problem über die Kreise aus (Satz 2 liefert die lokalen Bedingungen); eine NP-Vollständigkeit wäre zu prüfen — hier nicht bewiesen.
2. **Einbettbarkeit:** Welche abstrakten Graphen sind mit gegebenen Stücken (feste Längen, feste Bogenwinkel) überhaupt baubar? Satz 4 liefert eine notwendige Winkelsummen-Bedingung; ob sie zusammen mit den Längen auch hinreichend ist, ist eine Frage der Einbettungstheorie (Rotationssysteme mit Winkelzuweisung).
3. **Mehrere Züge:** Mit mehreren Zügen auf demselben Layout kommen Kollisionen an Kreuzungen und Weichen hinzu — aus der Topologie wird ein Scheduling-/Ressourcenproblem. Das deterministische Einzelzugmodell aus `docs/02-modell.md` trägt dann nicht mehr allein.

## Quellen zu den System-Maßen

- Brio-Bögen: 45° pro Stück, acht Bögen pro Vollkreis (woodenrailway.info, „Track Guide“/„Track Math“).
- Duplo-Bögen: 30° pro Stück, zwölf Bögen pro Vollkreis; Gerade 128 mm (8 Noppen), Bogenradius 256 mm (trackengineer.com, trackplanner.io).
- Duplo-Weichen: Handhebel; nicht alle auffahrbar, falsches Stellen kann zur Entgleisung führen (duplo-schienen.de, „Einbauregeln für Weichen“).
- Lego R40-Bögen: 22,5° pro Stück, sechzehn Bögen pro Vollkreis (u. a. transponderings.blog, l-gauge.org).
- Auffahren gegen die Stellung bei Holzweichen (z. B. Brio) führt typischerweise zur Entgleisung (printedtracks.com, bensch.be).

- Lesenswert zur Schließbedingung von Kreisen aus festen Stücken: „Is this Duplo train track under too much tension?“ (puzzling.stackexchange.com/questions/122232).

Die vollständigen URLs stehen in der `README.md`.
