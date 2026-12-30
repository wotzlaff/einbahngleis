# einbahngleis — Topologie von Spielzeugbahnstrecken

**Warum fährt man bei Spielzeugbahnen (Brio, Duplo, Lego) immer wieder vorwärts in eine Teilstrecke
hinein, die man nicht mehr vorwärts verlassen kann?**

Die kurze Antwort: Eine Weiche verbindet **niemals ihre beiden Äste** miteinander, und Vorwärtsfahren
ist **deterministisch** — während der Fahrt gibt es keine Wahl, nur Folge. Wer im Erreichbarkeitsgraphen
in einen Bereich einfährt, dessen Ausgänge alle „stromaufwärts" zeigen, kommt vorwärts nie wieder heraus.

Dieses Repo enthält die ausführliche Begründung als Markdown (`docs/`) und eine Astro-Seite mit
visuellen, teils interaktiven Erklärungen.

## Schnellstart

```bash
npm install
npm run dev        # Entwicklungsserver (http://localhost:4321)
npm run build      # statischer Build nach dist/
npm run preview    # Built-Version servieren
```

Voraussetzung: Node ≥ 22.23 (getestet mit Node 24, Astro 7.5).

Optional: `node scripts/shots.mjs` erzeugt nach `npm run build && npm run preview` Screenshots aller
Seiten inkl. Interaktionen nach `/tmp/shots` (braucht Chromium unter `/usr/bin/chromium`, überschreibbar
via `CHROMIUM`-, `BASE_URL`- und `SHOT_DIR`-Umgebungsvariablen).

## Repo-Struktur

```
AGENTS.md                   Anweisungen für Coding-Agenten
docs/                     Die Erklärungen als Markdown (kanonische Fassung, auch auf Git lesbar)
  01-phaenomen.md         Beobachtungen + präzise Frage (Was ist eine Falle?)
  02-modell.md            Gleisgraph, Zustände = gerichtete Kanten, Übergang δ, Satz 0 (Endlichkeit)
  03-einfache-erklaerung.md  Vier Punkte: Determinismus, Ast-zu-Ast-Verbot, nur stromabwärts
  04-graphentheorie.md    Zustandsgraph als funktionaler Graph, Senken, SCC-Kondensation, Beispiel
  05-weichen.md           Weichentypen (starr, Feder, fest) und ihre Übergangstabellen
  06-saetze.md            Wald-Satz, Ast-zu-Ast-Verbot, Ballon-Satz, Winkelsumme, geschlossene Fahrten
  07-bauregeln.md         Sieben Faustregeln fürs Bauen
  08-ausblick.md          Transition Systems/Knotentheorie, offene Fragen, Quellen
src/
  lib/engine.ts           Fahrt-Engine: Zustände, Übergang δ, ride(), transitionGraph()
  lib/layouts.ts          Drei Demo-Layouts (Wendeschleife, Überholgleis, Baum) mit SVG-Geometrie
  pages/                  Astro-Seiten: /, /erklaerung, /demo, /zustandsgraph, /saetze, /docs/*
  content.config.ts       Content Collection, die docs/*.md unter /docs/ rendert
  layouts/Base.astro      Layout, Navigation, Design (hell/dunkel via prefers-color-scheme)
scripts/shots.mjs         Screenshot- und Interaktionstest (puppeteer-core + Chromium)
```

## Die Mathematik in Kürze

- **Modell:** Layout = endlicher Graph; Zustand = gerichtete Kante (2|E| Stück); Übergang δ partiell
  und deterministisch bei fester Weichenstellung. **Satz 0:** Jede Fahrt endet (Puffer, Entgleisung,
  Ausgang) oder wird schließlich periodisch.
- **Ast-zu-Ast-Verbot (Satz 2):** Eine Weiche kennt nur die Übergänge Wurzel ↔ geschalteter Ast.
  Ein Kreis, der an einer Weiche beide Äste benutzt, ist bei *keiner* Stellung befahrbar.
- **Ballon-Satz (Satz 3):** Eine Wendeschleife an genau einer starren Weiche ist für *jede* Stellung
  eine Falle. Auswege: Federweiche (kippt um, Richtung wechselt), zwei Weichen (beide auf denselben
  Pfad stellen), von Hand umstellen.
- **Wald-Satz (Satz 1):** Ohne Kreis im Gleisgraphen endet jede Fahrt am Puffer oder an einer
  falsch gestellten starren Weiche.
- **Winkelsumme (Satz 4):** Geschlossene Fahrten brauchen Winkelsumme ±360°; bei festen Bogenwinkeln
  α ist das eine diophantische Bedingung: (n_L − n_R)·α = ±360° (Brio: α = 45°, also ±8; Duplo: α = 30°, also ±12).
- **Zustandsgraph:** funktionaler Graph (Ausgrad ≤ 1); Senken = Fahrtenden, Kreise = Endlosfahrten;
  SCC-Kondensation = DAG → „man fährt nur stromabwärts". Fallen findet man mit Tarjan in linearer Zeit.

Die interaktive Demo (`/demo`) rechnet genau dieses Modell live im Browser; `/zustandsgraph` zeigt den
Zustandsgraphen der Wendeschleife (6 Zustände, zwei Ketten in zwei Senken — kein Kreis, obwohl der
Gleisplan einen enthält).

## Deployment (GitHub Pages)

Live: <https://wotzlaff.github.io/einbahngleis/> – aktuell per **Branch-Deployment**:
`bash scripts/deploy-ghpages.sh` baut die Site und pusht `dist/` auf den
`gh-pages`-Branch (Pages-Quelle: Branch, mit `.nojekyll` für `_astro/`).
Der Actions-Workflow (`.github/workflows/deploy.yml.disabled`) ist vorerst
geparkt, weil GitHub Actions bei der Einrichtung gestört war; Reaktivierung =
Datei zurückbenennen + Pages-Quelle auf „GitHub Actions“ stellen. Details inkl.
self-hosted Runner und Sicherheitshinweis in `AGENTS.md`.
`astro.config.mjs` setzt `site` und `base: '/einbahngleis'`, interne Links nutzen
`import.meta.env.BASE_URL`. Für eine Custom Domain `site`/`base` anpassen und
die Domain unter Settings → Pages eintragen.

## Quellen zu den System-Maßen

- Brio-Bögen: 45° pro Stück, acht Bögen pro Vollkreis — <https://woodenrailway.info/track/brio-track-guide>,
  <https://woodenrailway.info/track/track-math>
- Duplo-Bögen: 30° pro Stück, zwölf Bögen pro Vollkreis; Gerade 128 mm (8 Noppen), Radius 256 mm —
  <https://trackengineer.com/guides/plan-a-duplo-train-track/>, <https://trackplanner.io/en/track-systems/lego-duplo>
- Duplo-Weichen: Handhebel, je nach Weiche nicht auffahrbar; falsches Stellen kann entgleisen —
  <https://www.duplo-schienen.de/lego-duplo-weichen-regeln.html>
- Lego R40-Bögen: 22,5° pro Stück, sechzehn Bögen pro Vollkreis —
  <https://transponderings.blog/2024/05/03/the-straight-the-curved-and-the-pointy-of-lego-compatible-train-track/>,
  <http://l-gauge.org/wiki/index.php/Reference_Track_Configurations>
- Auffahren gegen die Stellung bei Holzweichen (z. B. Brio) führt typischerweise zur Entgleisung —
  <https://printedtracks.com/blog/brio-switch-track/>, <https://bensch.be/fixing-brio-switches-or-why-do-trains-derail-them>

Welche Spielzeugsysteme welche Weichenbauart (starr / Feder / fest) verbauen, variiert; das Modell und
alle Sätze gelten für jeden Typ — man muss nur die passende Zeile der Übergangstabelle benutzen
(`docs/05-weichen.md`).
