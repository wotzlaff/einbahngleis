// Layout-Daten fuer die Demo- und Zustandsgraph-Seiten.
// Koordinaten sind SVG-Benutzeroordinaten; Kanten-pfade sind von a nach b gezeichnet.
// Modell und Bezeichnung (Wurzel A, Aeste B/C) siehe docs/02-modell.md und docs/05-weichen.md.

import type { LayoutDef } from './engine';

/** Wendeschleife (Ballon) an genau einer Weiche — das klassische Fallen-Layout. */
export const balloon: LayoutDef = {
  id: 'balloon',
  name: 'Wendeschleife an einer Weiche',
  description:
    'Ein Stiel (Kante a) von Ausgang E zur Weiche v, daran eine Schleife aus zwei Bögen (b rechts, c links) über Stoß T. Die Schleife benutzt an v beide Äste — nach dem Ast-zu-Ast-Verbot ist sie bei starrer Weiche für jede Stellung eine Falle.',
  viewBox: '0 70 560 290',
  vertices: [
    { id: 'E', kind: 'exit', x: 90, y: 300, label: 'Ausgang E' },
    { id: 'v', kind: 'switch', x: 330, y: 300, label: 'Weiche v' },
    { id: 'T', kind: 'joint', x: 330, y: 100, label: 'Stoß T' },
  ],
  edges: [
    { id: 'a', label: 'a', a: { vertex: 'E', port: 'P' }, b: { vertex: 'v', port: 'A' }, d: 'M 90 300 L 330 300' },
    { id: 'b', label: 'b', a: { vertex: 'v', port: 'B' }, b: { vertex: 'T', port: 'P' }, d: 'M 330 300 C 410 240 430 100 330 100' },
    { id: 'c', label: 'c', a: { vertex: 'T', port: 'P' }, b: { vertex: 'v', port: 'C' }, d: 'M 330 100 C 230 100 250 240 330 300' },
  ],
  starts: [
    { edge: 'a', dir: 0, label: 'auf dem Stiel Richtung Weiche (a→)' },
    { edge: 'b', dir: 0, label: 'im rechten Bogen von der Weiche weg (b→)' },
    { edge: 'c', dir: 0, label: 'im linken Bogen zur Weiche hin (c→)' },
    { edge: 'a', dir: 1, label: 'auf dem Stiel von der Weiche weg (←a)' },
  ],
  initialSettings: { v: 'B' },
  statePos: {
    'a:0': { x: 80, y: 80 },
    'b:0': { x: 240, y: 80 },
    'c:0': { x: 400, y: 80 },
    'c:1': { x: 80, y: 240 },
    'b:1': { x: 240, y: 240 },
    'a:1': { x: 400, y: 240 },
    'sink:derail': { x: 512, y: 80 },
    'sink:exit': { x: 512, y: 240 },
  },
};

/** Ueberholgleis: zwei Weichen v1, v2 mit zwei parallelen Pfaden (oben o1-o3, unten u1-u3). */
export const passing: LayoutDef = {
  id: 'passing',
  name: 'Überholgleis mit zwei Weichen',
  description:
    'Zwei parallele Pfade zwischen Weiche v1 (West) und v2 (Ost). Gelingen Hin- und Rückfahrt nur, wenn beide Weichen auf denselben Pfad gestellt sind; bei Mismatch entgleist die Fahrt an der fernen Weiche.',
  viewBox: '0 70 800 300',
  vertices: [
    { id: 'W', kind: 'exit', x: 70, y: 210, label: 'Ausgang West' },
    { id: 'O', kind: 'exit', x: 730, y: 210, label: 'Ausgang Ost' },
    { id: 'v1', kind: 'switch', x: 250, y: 210, label: 'Weiche v1' },
    { id: 'v2', kind: 'switch', x: 550, y: 210, label: 'Weiche v2' },
    { id: 'j1', kind: 'joint', x: 370, y: 110 },
    { id: 'j2', kind: 'joint', x: 470, y: 110 },
    { id: 'j3', kind: 'joint', x: 370, y: 310 },
    { id: 'j4', kind: 'joint', x: 470, y: 310 },
  ],
  edges: [
    { id: 'w', label: 'w', a: { vertex: 'W', port: 'P' }, b: { vertex: 'v1', port: 'A' }, d: 'M 70 210 L 250 210' },
    { id: 'o1', label: 'o1', a: { vertex: 'v1', port: 'B' }, b: { vertex: 'j1', port: 'P' }, d: 'M 250 210 C 300 170 330 110 370 110' },
    { id: 'o2', label: 'o2', a: { vertex: 'j1', port: 'P' }, b: { vertex: 'j2', port: 'P' }, d: 'M 370 110 L 470 110' },
    { id: 'o3', label: 'o3', a: { vertex: 'j2', port: 'P' }, b: { vertex: 'v2', port: 'B' }, d: 'M 470 110 C 510 110 500 170 550 210' },
    { id: 'u1', label: 'u1', a: { vertex: 'v1', port: 'C' }, b: { vertex: 'j3', port: 'P' }, d: 'M 250 210 C 300 250 330 310 370 310' },
    { id: 'u2', label: 'u2', a: { vertex: 'j3', port: 'P' }, b: { vertex: 'j4', port: 'P' }, d: 'M 370 310 L 470 310' },
    { id: 'u3', label: 'u3', a: { vertex: 'j4', port: 'P' }, b: { vertex: 'v2', port: 'C' }, d: 'M 470 310 C 510 310 500 250 550 210' },
    { id: 'e', label: 'e', a: { vertex: 'v2', port: 'A' }, b: { vertex: 'O', port: 'P' }, d: 'M 550 210 L 730 210' },
  ],
  starts: [
    { edge: 'w', dir: 0, label: 'von West Richtung v1 (w→)' },
    { edge: 'e', dir: 1, label: 'von Ost Richtung v2 (←e)' },
    { edge: 'o2', dir: 0, label: 'im oberen Pfad Richtung Ost (o2→)' },
    { edge: 'u2', dir: 1, label: 'im unteren Pfad Richtung West (←u2)' },
  ],
  initialSettings: { v1: 'B', v2: 'B' },
};

/** Baum ohne Kreis — nach dem Wald-Satz endet jede Fahrt am Puffer oder an einer Weiche. */
export const tree: LayoutDef = {
  id: 'tree',
  name: 'Baum ohne Kreis',
  description:
    'Kreisfreie Anlage: Jede Fahrt ist ein einfacher Pfad und endet an einem Puffer, am Ausgang oder durch Entgleisung an einer falsch gestellten starren Weiche (Wald-Satz, docs/06-saetze.md).',
  viewBox: '0 70 800 390',
  vertices: [
    { id: 'E', kind: 'exit', x: 70, y: 210, label: 'Ausgang E' },
    { id: 'v1', kind: 'switch', x: 250, y: 210, label: 'Weiche v1' },
    { id: 'P1', kind: 'buffer', x: 450, y: 110, label: 'Puffer P1' },
    { id: 'v2', kind: 'switch', x: 450, y: 310, label: 'Weiche v2' },
    { id: 'P2', kind: 'buffer', x: 640, y: 310, label: 'Puffer P2' },
    { id: 'P3', kind: 'buffer', x: 600, y: 410, label: 'Puffer P3' },
  ],
  edges: [
    { id: 't0', label: 't0', a: { vertex: 'E', port: 'P' }, b: { vertex: 'v1', port: 'A' }, d: 'M 70 210 L 250 210' },
    { id: 't1', label: 't1', a: { vertex: 'v1', port: 'B' }, b: { vertex: 'P1', port: 'P' }, d: 'M 250 210 C 300 170 340 110 450 110' },
    { id: 't2', label: 't2', a: { vertex: 'v1', port: 'C' }, b: { vertex: 'v2', port: 'A' }, d: 'M 250 210 C 300 250 340 310 450 310' },
    { id: 't3', label: 't3', a: { vertex: 'v2', port: 'B' }, b: { vertex: 'P2', port: 'P' }, d: 'M 450 310 L 640 310' },
    { id: 't4', label: 't4', a: { vertex: 'v2', port: 'C' }, b: { vertex: 'P3', port: 'P' }, d: 'M 450 310 C 500 350 540 410 600 410' },
  ],
  starts: [
    { edge: 't0', dir: 0, label: 'von E Richtung v1 (t0→)' },
    { edge: 't2', dir: 0, label: 'von v1 Richtung v2 (t2→)' },
    { edge: 't1', dir: 1, label: 'von Puffer P1 Richtung v1 (←t1)' },
    { edge: 't3', dir: 1, label: 'von Puffer P2 Richtung v2 (←t3)' },
  ],
  initialSettings: { v1: 'B', v2: 'B' },
};

export const layouts: LayoutDef[] = [balloon, passing, tree];

export function layoutById(id: string): LayoutDef {
  const l = layouts.find((x) => x.id === id);
  if (!l) throw new Error(`Unbekanntes Layout ${id}`);
  return l;
}
