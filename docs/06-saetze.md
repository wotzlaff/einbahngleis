---
title: "Sätze"
description: "Wald-Satz, Ast-zu-Ast-Verbot, Ballon-Satz, Winkelsummen-Bedingung und die Charakterisierung geschlossener Fahrten — mit Beweisen."
order: 6
---

# Sätze

Alle Sätze beziehen sich auf das Modell aus `docs/02-modell.md`: Gleisgraph G, Zustände = gerichtete Kanten, Übergang δ nach Weichentyp (`docs/05-weichen.md`). „Fahrt“ = Orbit von δ; „Kreis befahrbar“ = es gibt eine geschlossene Fahrt, die genau diesen Kreis umrundet.

## Satz 1 (Wald-Satz)

**Ist G kreisfrei (ein Wald), so endet jede Fahrt nach endlich vielen Schritten — an einer Ecke vom Grad 1 (Puffer/Ausgang) oder durch Entgleisung an einer starren Weiche. Insbesondere existiert keine unendliche Fahrt.**

*Beweis.* Die Fahrt ist ein **nicht-rückwärtsgerichteter Kantenzug**: Die Bahn kehrt niemals sofort auf derselben Kante um (an jeder Ecke mit Grad ≥ 2 führt jeder Übergang auf eine andere Kante). Auf einem Wald besucht ein nicht-rückwärtsgerichteter Kantenzug keine Ecke zweimal: Tat er es doch, läge zwischen zwei Besuchen derselben Ecke ein geschlossener nicht-rückwärtsgerichteter Teilzug — und ein endlicher Graph, der einen solchen Zug zulässt, enthält einen Kreis (ein kürzester geschlossener nicht-rückwärtsgerichteter Zug ist ein einfacher Kreis). Also ist die Fahrt ein einfacher Pfad der Länge ≤ |V| − 1 und endet dort, wo keine nicht-rückwärtsgerichtete Fortsetzung existiert: an Grad 1 oder an einer starren Weiche, die vom falschen Ast angefahren wird. ∎

**Folgerung.** Ohne Kreis im Gleisgraphen ist die ganze Anlage irgendwann eine Falle; Dauerbetrieb braucht mindestens einen Kreis. (Umgekehrt reicht ein Kreis nicht — siehe Satz 3.)

## Satz 2 (Ast-zu-Ast-Verbot / Befahrbarkeit von Kreisen)

**Sei K ein Kreis in G und s eine Weichenstellung. K ist bei s als geschlossene Fahrt befahrbar genau dann, wenn K an jeder Weiche v auf K genau die Wurzel und den bei s geschalteten Ast von v benutzt (in beliebiger Richtung) und an jeder Kreuzung auf K die gegenüberliegenden Anschlüsse. Benutzt K an einer Weiche beide Äste, so ist K bei keiner Stellung befahrbar.**

*Beweis.* Direkt aus der Übergangstabelle (`docs/02-modell.md`): An einer Weiche existieren nur die Übergänge Wurzel ↔ geschalteter Ast; ein Übergang Ast ↔ Ast existiert nie. An einer Kreuzung existiert nur der Übergang zum gegenüberliegenden Anschluss. Ein Kreis, der diese Ports benutzt, liefert in beiden Richtungen eine geschlossene Fahrt; ein Kreis, der sie verletzt, ist an der betreffenden Ecke undurchfahrbar. ∎

## Satz 3 (Ballon-Satz)

**Hängt ein Kreis K, der außer an v weder Weichen noch Kreuzungen enthält, an genau einer starren Weiche v und benutzt an v beide Äste (die Wurzel A führt nach draußen), so ist K für jede Stellung eine Falle: Jede Fahrt, die über die Wurzel in K einfährt, umrundet K vollständig und kommt an v über den anderen Ast an — dort gibt es keinen Übergang, die Bahn entgleist.**

*Beweis.* Nach Satz 2 ist K bei keiner Stellung geschlossen befahrbar (K benutzt an v beide Äste). Konkreter Ablauf: Die Fahrt kommt über A an v an (einziger Zugang zu K), Spitzfahrt über den geschalteten Ast in K hinein; innerhalb K sind alle Ecken Stöße (Grad 2), also ist die Fortsetzung entlang K erzwungen; die Fahrt umrundet K vollständig und kommt an v über den anderen Ast an. Dort ist die Weiche nicht geschaltet — starr ⇒ kein Übergang ⇒ Entgleisung. Für Stellung B wie für C symmetrisch. ∎

**Drei Auswege:**

1. **Federweiche:** Bei der Rückkehr klappt v auf den angefahrenen Ast um, die Bahn verlässt K über die Wurzel. Dafür wechselt **jede Durchfahrt die Umlaufrichtung** (die Stellung liegt danach auf dem anderen Ast).
2. **Zwei Weichen:** Führt K zwischen zwei Weichen v₁, v₂ über zwei verschiedene Pfade (Überholgleis), so gibt es Stellungen, bei denen Hin- und Rückfahrt gelingen — nämlich wenn **beide Weichen auf denselben Pfad** gestellt sind. Bei nicht zusammenpassenden Stellungen entgleist die Fahrt an der fernen Weiche: Der Zwischenbereich ist dann eine Falle.
3. **Von Hand umstellen**, während die Bahn in K ist.

## Satz 4 (Winkelsumme / Umlaufsatz)

**Bei starrer Geometrie dreht jedes Bogenstück um einen festen Winkel α (Brio: 45° pro Bogen, acht Bögen pro Vollkreis; Duplo: 30° pro Bogen, zwölf Bögen pro Vollkreis; Lego R40: 22,5° pro Bogen, sechzehn Bögen pro Vollkreis), Geraden und Kreuzungen um 0. Jede geschlossene Fahrt in der Ebene hat Winkelsumme ±360° (Umlaufsatz). Für eine geschlossene Fahrt aus n_L Links- und n_R Rechtsbögen muss also gelten: (n_L − n_R) · α = ±360°.** Weichenfahrwege tragen eigene, stückfeste Winkel bei.

*Beweis.* Umlaufsatz für stückweise glatte ebene Kurven; die Drehwinkel addieren sich entlang der Fahrt. ∎

**Bedeutung.** Das ist eine **diophantische Bedingung** an die Stückzahlen: Mit α = 45° etwa n_L − n_R = ±8 (acht Linksbögen; oder zehn links und zwei rechts; …), mit Duplo (α = 30°) entsprechend ±12 (zwölf Bögen pro Vollkreis). Dass ein Kreis aus festen Stücken manchmal nur „fast“ schließt und unter Spannung steht, ist genau diese Einbettungsbedingung in Aktion. Nicht jeder abstrakte Kreis aus Satz 2 ist mit den vorhandenen Stücken auch **baubar** — zur Graphenbedingung kommt eine Einbettungsbedingung mit festen Winkeln und Längen hinzu (Rotationssystem mit Winkelzuweisung).

## Satz 5 (Charakterisierung geschlossener Fahrten, kreuzungsfrei)

**Sei G kreuzungsfrei und s eine feste Weichenstellung. Dann umrundet jede periodische Fahrt dauerhaft genau einen einfachen Kreis K von G, und K benutzt an jeder Weiche auf K genau die Wurzel und den geschalteten Ast (Bedingung aus Satz 2). Umgekehrt liefert jeder Kreis K mit dieser Eigenschaft, der von einem Startzustand aus erreichbar ist, eine periodische Fahrt — in beiden Umlaufrichtungen.**

*Beweis.* Sei C eine periodische Fahrt, also ein gerichteter Kreis im Zustandsgraphen D. Sei H die Menge der (ungerichteten) Kanten, die in C vorkommen. An jeder Weiche v kommen in C nur die Anschlüsse Wurzel A und geschalteter Ast s vor — das sind die einzigen zulässigen Übergänge an v, und die Kante am nicht geschalteten Ast wird in einer periodischen Fahrt nie befahren (Ankunft dort wäre das Ende der Fahrt). Also hat jede Weiche in H Grad ≤ 2; Stöße haben Grad 2, Puffer Grad 1. H ist somit ein Graph mit Maximalgrad 2, also eine disjunkte Vereinigung von Pfaden und Kreisen. Die Projektion von C auf G ist ein geschlossener nicht-rückwärtsgerichteter Kantenzug in H; in einer Pfadkomponente existiert kein solcher Zug (man müsste an einem Blatt umkehren), also liegt C ganz in einer Kreiskomponente K von H. K ist ein einfacher Kreis von G und benutzt an jeder Weiche Wurzel + geschalteten Ast. Umgekehrt: Erfüllt K diese Bedingung, so ist an jeder Ecke von K die nicht-rückwärtsgerichtete Fortsetzung eindeutig und zulässig — die Fahrt umrundet K in beiden Richtungen periodisch. ∎

**Bemerkung (Kreuzungen).** Mit Kreuzungen kann eine periodische Fahrt mehrere Kreise hintereinander durchlaufen (Achterfahrt über eine Kreuzung); die einzelnen Kreisanteile erfüllen weiterhin Satz 2 inklusive Geradeaus-Bedingung. Auf die volle Formulierung mit Kreuzungen verzichten wir hier.

**Bemerkung.** Ein Kreis im Gleisgraphen ist also **nicht hinreichend** für Dauerfahrt: Beim Ballon (Satz 3) ist ein Kreis vorhanden, aber alle Fahrten enden — die Weiche „zerschneidet“ den Kreis richtungsmäßig. Dauerfahrt braucht einen Kreis, der **und** die Weichenstellungen **zusammenpassen**.
