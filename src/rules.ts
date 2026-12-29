/* The rules of the game, without any text and without the page, so that tests/check.ts can try them.
   Time only passes with a move: first the player and all echoes, then the guards. */
import type { Plan } from './rooms.ts';

/* Left, right, up, down, wait */
export type Move = 'L' | 'R' | 'U' | 'D' | 'W';
export type Attempt = readonly Move[];

export interface Position {
  x: number;
  y: number;
}
export interface Plate extends Position {
  /* The door it belongs to, as in the map */
  door: string;
}
export interface Room {
  width: number;
  height: number;
  map: readonly string[];
  start: Position;
  exit: Position;
  plates: Plate[];
  guards: Position[];
  echoes: number;
}
export interface Echo extends Position {
  caught: boolean;
}
export interface Guard extends Position {
  /* Where the guard last saw someone */
  target: Position | null;
  /* Holds an echo and does nothing else any more */
  busy: boolean;
}
export interface State {
  turn: number;
  player: Position;
  echoes: Echo[];
  guards: Guard[];
  open: ReadonlySet<string>;
  caught: boolean;
  solved: boolean;
}

const STEPS: Record<Move, Position> = {
  L: { x: -1, y: 0 },
  R: { x: 1, y: 0 },
  U: { x: 0, y: -1 },
  D: { x: 0, y: 1 },
  W: { x: 0, y: 0 },
};

export const same = (a: Position, b: Position) => a.x === b.x && a.y === b.y;
export const tile = (room: Pick<Room, 'map'>, x: number, y: number) => room.map[y]?.[x] ?? '#';
export const isDoor = (sign: string) => /^[A-C]$/.test(sign);

export function readRoom({ map, echoes }: Plan): Room {
  const found: Record<string, Position[]> = {};
  map.forEach((row, y) => {
    Array.from(row).forEach((sign, x) => (found[sign] ??= []).push({ x, y }));
  });
  const [start] = found.S ?? [];
  const [exit] = found.X ?? [];
  if (!start || !exit) throw new Error('A room needs a start and an exit');
  const plates = ['a', 'b', 'c'].flatMap((sign) =>
    (found[sign] ?? []).map((at) => ({ ...at, door: sign.toUpperCase() })),
  );
  const width = map[0]?.length ?? 0;
  return {
    ...{ width, height: map.length, map, start, exit, plates, echoes },
    guards: found.G ?? [],
  };
}

export const isPressed = (plate: Position, { player, echoes }: Pick<State, 'player' | 'echoes'>) =>
  same(player, plate) || echoes.some((e) => !e.caught && same(e, plate));

/* A door is open as long as someone stands on each of its plates. */
function openDoors(room: Room, state: Pick<State, 'player' | 'echoes'>) {
  const closed = new Set(room.plates.filter((p) => !isPressed(p, state)).map((p) => p.door));
  return new Set(room.plates.map((p) => p.door).filter((door) => !closed.has(door)));
}

export function begin(room: Room, kept: readonly Attempt[]): State {
  const player = room.start;
  const echoes = kept.map(() => ({ ...room.start, caught: false }));
  return {
    turn: 0,
    player,
    echoes,
    guards: room.guards.map((g) => ({ ...g, target: null, busy: false })),
    open: openDoors(room, { player, echoes }),
    caught: false,
    solved: false,
  };
}

function isFree(room: Room, open: ReadonlySet<string>, x: number, y: number) {
  const sign = tile(room, x, y);
  return sign !== '#' && (!isDoor(sign) || open.has(sign));
}

function moved<T extends Position>(room: Room, open: ReadonlySet<string>, who: T, move: Move): T {
  const x = who.x + STEPS[move].x;
  const y = who.y + STEPS[move].y;
  return isFree(room, open, x, y) ? { ...who, x, y } : who;
}

/* How far away someone is in a straight line, Infinity if there is no clear view */
function distance(room: Room, open: ReadonlySet<string>, from: Position, to: Position) {
  if (from.x !== to.x && from.y !== to.y) return Infinity;
  const dx = Math.sign(to.x - from.x);
  const dy = Math.sign(to.y - from.y);
  const length = Math.abs(to.x - from.x) + Math.abs(to.y - from.y);
  for (let i = 1; i <= length; i++)
    if (!isFree(room, open, from.x + dx * i, from.y + dy * i)) return Infinity;
  return length;
}

/* Guards take whoever stands on their field, an echo rather than the player. */
function grab(state: State): State {
  const echoes = [...state.echoes];
  let caught = state.caught;
  const guards = state.guards.map((guard) => {
    if (guard.busy) return guard;
    const i = echoes.findIndex((e) => !e.caught && same(e, guard));
    const echo = echoes[i];
    if (echo) {
      echoes[i] = { ...echo, caught: true };
      return { ...guard, target: null, busy: true };
    }
    if (same(state.player, guard)) caught = true;
    return guard;
  });
  return { ...state, echoes, guards, caught };
}

/* Runs towards the nearest one in view, otherwise to where someone was last seen */
function chase(room: Room, { player, echoes, open }: State, guard: Guard): Guard {
  if (guard.busy) return guard;
  let { target } = guard;
  let nearest = Infinity;
  for (const who of [...echoes.filter((e) => !e.caught), player]) {
    const d = distance(room, open, guard, who);
    if (d < nearest) {
      nearest = d;
      target = { x: who.x, y: who.y };
    }
  }
  if (!target) return guard;
  const x = guard.x + Math.sign(target.x - guard.x);
  const y = guard.y + Math.sign(target.y - guard.y);
  const next = isFree(room, open, x, y) ? { ...guard, x, y } : guard;
  return { ...next, target: same(next, target) ? null : target };
}

export function step(room: Room, kept: readonly Attempt[], before: State, move: Move): State {
  let state: State = {
    ...before,
    turn: before.turn + 1,
    player: moved(room, before.open, before.player, move),
    /* An echo that has done all its steps stays where it is. */
    echoes: before.echoes.map((e, i) =>
      e.caught ? e : moved(room, before.open, e, kept[i]?.[before.turn] ?? 'W'),
    ),
  };
  state = grab(state);
  state = { ...state, open: openDoors(room, state) };
  const seen = state;
  state = grab({ ...state, guards: state.guards.map((g) => chase(room, seen, g)) });
  return {
    ...state,
    open: openDoors(room, state),
    solved: !state.caught && same(state.player, room.exit),
  };
}

/* All states of an attempt, from the start to its last step */
export function play(room: Room, kept: readonly Attempt[], moves: Attempt): State[] {
  let state = begin(room, kept);
  return [state, ...moves.map((move) => (state = step(room, kept, state, move)))];
}
