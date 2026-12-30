// Fahrt-Engine für Spielzeugbahn-Layouts.
// Modell siehe docs/02-modell.md: Zustände = gerichtete Kanten,
// Übergang δ ist eine partielle Funktion (bei fester Weichenstellung deterministisch).

export type Dir = 0 | 1;

export interface PortRef {
  vertex: string;
  port: string;
}

export interface EdgeDef {
  id: string;
  /** dir 0 fährt von a nach b, dir 1 von b nach a */
  a: PortRef;
  b: PortRef;
  /** SVG-Pfaddaten, gezeichnet von a nach b */
  d: string;
  /** Anzeigename der Kante (z. B. "a") */
  label?: string;
}

export type VertexKind = 'exit' | 'buffer' | 'joint' | 'switch' | 'crossing';

export interface VertexDef {
  id: string;
  kind: VertexKind;
  x: number;
  y: number;
  label?: string;
  /** Federweiche: kippt beim Auffahren vom nicht geschalteten Ast um */
  spring?: boolean;
  /** Kreuzung: Port -> gegenüberliegender Port */
  opposite?: Record<string, string>;
}

export interface StartDef {
  edge: string;
  dir: Dir;
  label: string;
}

export interface LayoutDef {
  id: string;
  name: string;
  description: string;
  viewBox: string;
  vertices: VertexDef[];
  edges: EdgeDef[];
  starts: StartDef[];
  /** Anfangsstellungen der Weichen: vertexId -> Port ('B' | 'C') */
  initialSettings: Record<string, string>;
  /** Positionen im Zustandsgraphen (Key: stateKey bzw. "sink:derail"/"sink:exit"), optional */
  statePos?: Record<string, { x: number; y: number }>;
}

export type Settings = Record<string, string>;

export interface State {
  edge: string;
  dir: Dir;
}

export type EndKind = 'buffer' | 'derail' | 'exit';

export interface StepResult {
  /** Ecke, an der die Entscheidung faellt */
  atVertex: string;
  /** Port, ueber den angekommen wurde */
  viaPort: string;
  next?: State;
  end?: EndKind;
  /** Federweiche gekippt */
  flip?: { vertex: string; to: string };
}

export interface RideStep extends StepResult {
  state: State;
}

export interface Ride {
  states: State[];
  steps: RideStep[];
  end?: EndKind;
  endVertex?: string;
  endPort?: string;
  /** Index in states, ab dem der Kreis beginnt (periodische Fahrt) */
  cycleStart?: number;
  flips: { vertex: string; to: string; afterStep: number }[];
  /** Endstellung nach der Fahrt (fuer Federweichen relevant) */
  finalSettings: Settings;
}

export function stateKey(s: State): string {
  return `${s.edge}:${s.dir}`;
}

export function edgeById(layout: LayoutDef, id: string): EdgeDef {
  const e = layout.edges.find((ed) => ed.id === id);
  if (!e) throw new Error(`Unbekannte Kante ${id}`);
  return e;
}

export function vertexById(layout: LayoutDef, id: string): VertexDef {
  const v = layout.vertices.find((vd) => vd.id === id);
  if (!v) throw new Error(`Unbekannte Ecke ${id}`);
  return v;
}

export function stateLabel(layout: LayoutDef, s: State): string {
  const base = edgeById(layout, s.edge).label ?? s.edge;
  return s.dir === 0 ? `${base}→` : `←${base}`;
}

function edgeAtPort(layout: LayoutDef, vertexId: string, port: string): EdgeDef | undefined {
  return layout.edges.find(
    (e) =>
      (e.a.vertex === vertexId && e.a.port === port) ||
      (e.b.vertex === vertexId && e.b.port === port),
  );
}

function otherEdgeAt(layout: LayoutDef, vertexId: string, excludeEdgeId: string): EdgeDef | undefined {
  return layout.edges.find(
    (e) => e.id !== excludeEdgeId && (e.a.vertex === vertexId || e.b.vertex === vertexId),
  );
}

/** Richtung, in der man eine Kante von der Ecke vertexId aus verlaesst */
function dirAwayFrom(edge: EdgeDef, vertexId: string): Dir {
  return edge.a.vertex === vertexId ? 0 : 1;
}

export interface StepOptions {
  /** Ueberschreibt vertex.spring zur Laufzeit (Demo: Weichentyp umschaltbar) */
  springOverride?: Record<string, boolean>;
}

export function step(
  layout: LayoutDef,
  settings: Settings,
  state: State,
  opts: StepOptions = {},
): StepResult {
  const edge = edgeById(layout, state.edge);
  const arrival = state.dir === 0 ? edge.b : edge.a;
  const vertex = vertexById(layout, arrival.vertex);
  const base: StepResult = { atVertex: vertex.id, viaPort: arrival.port };

  switch (vertex.kind) {
    case 'exit':
      return { ...base, end: 'exit' };
    case 'buffer':
      return { ...base, end: 'buffer' };
    case 'joint': {
      const other = otherEdgeAt(layout, vertex.id, edge.id);
      if (!other) return { ...base, end: 'buffer' };
      return { ...base, next: { edge: other.id, dir: dirAwayFrom(other, vertex.id) } };
    }
    case 'crossing': {
      const opp = vertex.opposite?.[arrival.port];
      const other = opp ? edgeAtPort(layout, vertex.id, opp) : undefined;
      if (!other) return { ...base, end: 'derail' };
      return { ...base, next: { edge: other.id, dir: dirAwayFrom(other, vertex.id) } };
    }
    case 'switch': {
      const setting = settings[vertex.id] ?? 'B';
      const spring = opts.springOverride?.[vertex.id] ?? vertex.spring ?? false;
      if (arrival.port === 'A') {
        // Spitzfahrt: die Stellung entscheidet den Fahrweg
        const out = edgeAtPort(layout, vertex.id, setting);
        if (!out) return { ...base, end: 'derail' };
        return { ...base, next: { edge: out.id, dir: dirAwayFrom(out, vertex.id) } };
      }
      if (arrival.port === setting) {
        // Auffahren im geschalteten Ast: heraus ueber die Wurzel
        const out = edgeAtPort(layout, vertex.id, 'A');
        if (!out) return { ...base, end: 'derail' };
        return { ...base, next: { edge: out.id, dir: dirAwayFrom(out, vertex.id) } };
      }
      // Ankunft vom nicht geschalteten Ast
      if (spring) {
        const out = edgeAtPort(layout, vertex.id, 'A');
        if (!out) return { ...base, end: 'derail' };
        return {
          ...base,
          next: { edge: out.id, dir: dirAwayFrom(out, vertex.id) },
          flip: { vertex: vertex.id, to: arrival.port },
        };
      }
      // starr: kein Übergang Ast -> Ast, Entgleisung
      return { ...base, end: 'derail' };
    }
  }
}

export function ride(
  layout: LayoutDef,
  settings: Settings,
  start: State,
  opts: StepOptions = {},
  maxSteps = 500,
): Ride {
  const localSettings: Settings = { ...settings };
  const states: State[] = [];
  const steps: RideStep[] = [];
  const flips: Ride['flips'] = [];
  const visited = new Map<string, number>();
  let current: State | undefined = start;
  let end: EndKind | undefined;
  let endVertex: string | undefined;
  let endPort: string | undefined;
  let cycleStart: number | undefined;

  for (let i = 0; i < maxSteps && current; i++) {
    const key = `${stateKey(current)}|${JSON.stringify(localSettings)}`;
    const seen = visited.get(key);
    if (seen !== undefined) {
      cycleStart = seen;
      break;
    }
    visited.set(key, states.length);
    states.push(current);
    const r = step(layout, localSettings, current, opts);
    steps.push({ ...r, state: current });
    if (r.flip) {
      localSettings[r.flip.vertex] = r.flip.to;
      flips.push({ vertex: r.flip.vertex, to: r.flip.to, afterStep: steps.length - 1 });
    }
    if (r.end) {
      end = r.end;
      endVertex = r.atVertex;
      endPort = r.viaPort;
      current = undefined;
      break;
    }
    current = r.next;
  }

  return { states, steps, end, endVertex, endPort, cycleStart, flips, finalSettings: localSettings };
}

export interface TransitionEdge {
  from: State;
  to?: State;
  end?: EndKind;
  atVertex: string;
  viaPort: string;
}

/** Vollstaendiger Uebergangsgraph bei fester Stellung (ohne kippende Weichen sinnvoll) */
export function transitionGraph(
  layout: LayoutDef,
  settings: Settings,
  opts: StepOptions = {},
): TransitionEdge[] {
  const out: TransitionEdge[] = [];
  for (const e of layout.edges) {
    for (const dir of [0, 1] as Dir[]) {
      const s: State = { edge: e.id, dir };
      const r = step(layout, settings, s, opts);
      out.push({ from: s, to: r.next, end: r.end, atVertex: r.atVertex, viaPort: r.viaPort });
    }
  }
  return out;
}
