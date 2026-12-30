# AGENTS.md

Anweisungen für Coding-Agenten in diesem Repo.

**Projekt:** Topologie von Spielzeugbahnstrecken (Brio, Duplo, Lego) – warum fährt man
vorwärts in Teilstrecken hinein, die man nicht mehr vorwärts verlassen kann?
Mathematische Erklärungen als Markdown in `docs/`, dazu eine Astro-Seite mit
interaktiven Visualisierungen. Leitidee: Eine Weiche verbindet niemals ihre beiden
Äste, und Vorwärtsfahren ist deterministisch – im Zustandsgraphen fährt man nur
„stromabwärts“.

## Orientierung

- **Theorie ändern** (Modell, Sätze, Weichentypen): zuerst `docs/02-modell.md`,
  `docs/05-weichen.md`, `docs/06-saetze.md` anpassen, dann Engine und Seiten
  nachziehen. Die Demo-Ergebnisse müssen zur Theorie passen.
- **Engine / Layouts / Demo-Texte ändern:** `src/lib/engine.ts` (reines TypeScript,
  kein DOM), `src/lib/layouts.ts` (Layouts als Daten mit SVG-Pfaden), `src/pages/`.
- **Neue Doku:** `docs/0X-kurzname.md` mit Frontmatter `title`, `description`,
  `order` – erscheint automatisch unter `/docs/` (Collection in
  `src/content.config.ts`).
- **Design / Navigation / CSS:** `src/layouts/Base.astro` (CSS-Variablen, Dark Mode
  via `prefers-color-scheme`).

## Schritte bei jeder Änderung

1. Ändern.
2. `npm run build` (Skripte stehen in `package.json`) – fertig, wenn der Build grün ist.
3. Bei visuellen oder interaktiven Änderungen: `npm run preview` starten und
   `node scripts/shots.mjs` laufen lassen (braucht Chromium; Env `CHROMIUM`,
   `BASE_URL`, `SHOT_DIR`, Bilder nach `/tmp/shots`). Fertig, wenn keine
   Konsolenfehler auftreten und die Demo-Statustexte zur Theorie passen
   (Wendeschleife starr: Entgleisung an der Weiche bei beiden Stellungen;
   Federweiche: Ausgang mit gekippter Weiche; Überholgleis: Mismatch entgleist an
   der fernen Weiche, passende Stellungen: Durchfahrt; Baum: Puffer).
4. Screenshots bei visuellen Änderungen ansehen, auf Deutsch committen.

## Konventionen (steht in keinem Config)

- **Deutsch** für Docs, UI-Texte, Kommentare und Commits.
- **Docs:** Mathematik in Unicode (δ, ⊆, ±, α), kein LaTeX. Querverweise zwischen
  Docs als `` `docs/0X-name.md` `` in Backticks – die Dateien werden auch außerhalb
  der Site gelesen.
- **Astro-Whitespace:** Astro verschluckt Leerzeichen an Zeilenumbrüchen neben
  Inline-Tags (JSX-Regeln) – Leerzeichen explizit auf dieselbe Zeile ziehen
  (Bugbild: „istdeterministisch“).
- **SVG:** `viewBox` eng um den Inhalt; Beschriftungen über die Klassen `lbl*`
  (Halo via `paint-order: stroke`); Overlays (Zug, Endmarkierungen) mit
  `pointer-events="none"`, damit Weichen darunter klickbar bleiben; das Klickziel
  einer Weiche (`switch-hit`) als oberstes Element zeichnen. Kantenlabels platziert
  der Demo-Code senkrecht zur Strecke, vom Layout-Zentrum weg – neue Layouts
  brauchen dafür keine Sonderfälle.
- **Abhängigkeiten sparsam:** die Seite nutzt kein UI-Framework; neue Packages mit
  Begründung im Commit.
- **Interne Links:** in `.astro`-Seiten mit
  `const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');` prefixen
  (`` href={`${BASE}demo/`} ``) – die Site läuft auf GitHub Pages unter
  `/einbahngleis/`; Astro prefix nur Assets automatisch. `BASE_URL` hat in Astro 7
  keinen trailing Slash, daher die `replace`-Normalisierung.

## Deployment (GitHub Pages)

- **Aktuell: Branch-Deployment.** Pages-Quelle ist der Branch `gh-pages`
  (Root, `build_type=legacy`) mit `.nojekyll`, damit Jekyll das Asset-Verzeichnis
  `_astro/` nicht ignoriert. Deployen mit `bash scripts/deploy-ghpages.sh`
  (baut die Site und force-pusht `dist/` auf `gh-pages`; der Force-Push auf den
  reinen Deploy-Branch ist Absicht). Live-URL:
  <https://wotzlaff.github.io/einbahngleis/>.
- `astro.config.mjs` setzt `site: 'https://wotzlaff.github.io'` und
  `base: '/einbahngleis'`; interne Links über `BASE` (s. Konventionen).
  Bei Custom Domain oder Repo-Umbenennung beides anpassen.
- **Actions-Workflow geparkt:** `.github/workflows/deploy.yml.disabled`
  (Auto-Deploy bei Push; während der Einrichtung war GitHub Actions gestört,
  Runs hingen in der Queue, auch der self-hosted Runner bekam keine Jobs).
  Reaktivieren: Datei nach `deploy.yml` zurückbenennen, Pages-Quelle per API
  auf `build_type=workflow` stellen und `runs-on` prüfen.
- **Self-hosted Runner entfernt:** `einbahngleis-local` lief während der
  Actions-Störung auf dieser Maschine (`~/actions-runner`), ist inzwischen
  gestoppt und abgemeldet – für Branch-Deployment nicht nötig. Falls Actions
  reaktiviert wird: entweder `runs-on: ubuntu-latest` setzen oder Runner neu
  registrieren (Token via
  `gh api -X POST repos/wotzlaff/einbahngleis/actions/runners/registration-token`,
  dann `~/actions-runner/config.sh`). **Sicherheit** bei selbst gehosteten
  Runnern im öffentlichen Repo: Workflow-Code läuft lokal aus; Trigger auf
  `push` (main) + `workflow_dispatch` beschränken, keine
  `pull_request`-Trigger.
- Verifizieren nach Deploy: `curl -sI https://wotzlaff.github.io/einbahngleis/`
  (HTTP 200) plus Unterseite und Asset unter `/einbahngleis/_astro/` prüfen
  (letzteres prüft, ob `.nojekyll` wirkt). Build-Status:
  `gh api repos/wotzlaff/einbahngleis/pages/builds`.
- Lokal unter Base testen: `npm run preview` serviert unter `/einbahngleis/`;
  `BASE_URL=http://localhost:4321/einbahngleis/ node scripts/shots.mjs`.

## Git

Branch `main`, Commits auf Deutsch. `node_modules/`, `dist/`, `.astro/` sind in
`.gitignore` und bleiben ungetrackt.
