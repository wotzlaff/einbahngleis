---
title: "Weichentypen und ihre Übergänge"
description: "Starr, Feder, fest verdrahtet: Was ‚stellbar‘ und ‚nicht stellbar‘ im Modell bedeutet."
order: 5
---

# Weichentypen und ihre Übergänge

Im Modell (`docs/02-modell.md`) ist eine Weiche vollständig durch ihre **Übergangsfunktion** beschrieben. Die Bauart legt diese Funktion fest.

## Anatomie

- **Wurzel A:** der einzelne Anschluss auf der Stammgleis-Seite.
- **Äste B, C:** die beiden Anschlüsse auf der Verzweigungsseite.
- **Spitzfahrt:** Ankunft von der Wurzel — die Stellung **entscheidet** den Fahrweg.
- **Auffahren:** Ankunft von einem Ast — die Äste **vereinigen** sich zur Wurzel; bei falscher Stellung blockiert die Zunge (starr) oder klappt um (Feder).

## Die Typen

| Typ | Von Wurzel A | Vom geschalteten Ast s | Vom anderen Ast | Stellung |
|---|---|---|---|---|
| **starr** (Handweiche) | hinaus über s | hinaus über A | **Entgleisung** | von Hand, bleibt |
| **Feder** (auffahrbar) | hinaus über s | hinaus über A | hinaus über A, **Stellung kippt** auf den befahrenen Ast | kippt beim Auffahren |
| **Feder, rückstellend** | hinaus über s | hinaus über A | hinaus über A, stellt sich danach in Ruhestellung zurück | Ruhestellung |
| **fest** („nicht stellbar“) | hinaus über den fest verdrahteten Ast | hinaus über A | Entgleisung (oder der Ast ist ein Blindstummel) | konstant |

„Stellbar“ heißt im Modell: Der Stellungsvektor s ist eine **Variable**, die man vor oder während der Fahrt ändern kann. „Nicht stellbar“ heißt: s ist eine **Konstante** — die Weiche verhält sich wie eine starre Weiche mit fester Stellung, und man kann sie auch nicht benutzen, um aus einer Falle herauszukommen.

Welche Spielzeugsysteme welchen Typ verbauen, variiert (bei vielen Holzsystemen à la Brio ist die Handweiche starr; Auffahren gegen die Stellung führt dort typischerweise zur Entgleisung). Für die Mathematik ist nur die Übergangstabelle relevant — alle Sätze in `docs/06-saetze.md` gelten für jeden Typ; man muss nur die richtige Tabellenzeile benutzen.

## Systeme im Überblick (typische Werte)

| System | Bogenwinkel | Bögen pro Vollkreis | Gerade | Bogenradius (Mitte) | Weiche (typisch) |
|---|---|---|---|---|---|
| **Brio** (Holz) | 45° | 8 | 216 mm | ≈ 110 / 202 mm | Handhebel, starr; Auffahren gegen die Stellung entgleist typischerweise |
| **Duplo** | 30° | 12 | 128 mm (8 Noppen) | 256 mm | Hebel von Hand; je nach Weiche nicht auffahrbar – falsches Stellen kann entgleisen |
| **Lego** (R40) | 22,5° | 16 | 128 mm (16 Noppen) | 320 mm | Hebel oder motorisch (Powered Up), starr |

Duplo und Lego haben beide 128-mm-Geraden, aber verschiedene Bogenwinkel (30° vs. 22,5°) – die Systeme sind nicht mischbar, Brio ist ein eigenes Holzsystem. Fürs Modell: Die Duplo-Weiche ist im Regelfall ein **starrer** Typ mit Handhebel – die Wendeschleifen-Falle (Satz 3) gilt also auch dort, und die Winkelsummen-Bedingung (Satz 4) lautet bei Duplo (n_L − n_R) · 30° = ±360°, also n_L − n_R = ±12.

## Warum das Ast-zu-Ast-Verbot für alle Typen gilt

In **keiner** Zeile der Tabelle steht ein Übergang von Ast B zu Ast C (oder umgekehrt). Das ist geometrisch klar: Die beiden Äste treffen sich nur an der Zunge, und die Zunge kann immer nur einen der beiden mit der Wurzel verbinden. Wer eine Teilstrecke über den einen Ast betritt und über den anderen verlassen will, braucht dafür **zwei verschiedene Weichen** — oder eine Federweiche, die während der Fahrt umklappt — oder einen Menschen, der umstellt.
