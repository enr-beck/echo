/* Finds a solution for a room: the attempts to keep as echoes, and the last one that reaches the exit. */
import {
  type Attempt,
  begin,
  type Move,
  play,
  type Position,
  type Room,
  same,
  type State,
  step,
} from '../src/rules.ts';

const MOVES: Move[] = ['L', 'R', 'U', 'D', 'W'];
/* A step off a switch and back flips it again. */
const BACK: [Move, Move][] = [
  ['L', 'R'],
  ['R', 'L'],
  ['U', 'D'],
  ['D', 'U'],
];
/* Longest wait on a plate or a switch before the echo goes on */
const LONGEST_WAIT = 14;

export interface End {
  at: Position;
  caught: boolean;
  moves: Attempt;
}

/* Everything the player can reach next to the given echoes, each with the shortest way */
export function explore(room: Room, kept: Attempt[]) {
  const longest = Math.max(0, ...kept.map((a) => a.length));
  const key = ({ turn, player, guards, echoes, caught, flipped }: State) =>
    JSON.stringify([Math.min(turn, longest), player, guards, echoes, caught, [...flipped].sort()]);
  const first = begin(room, kept);
  const queue: { state: State; moves: Attempt }[] = [{ state: first, moves: [] }];
  const seen = new Set([key(first)]);
  const ends = new Map<string, End>();
  for (const { state, moves } of queue) {
    const { player, caught } = state;
    const end = `${player.x},${player.y},${caught}`;
    if (moves.length && !ends.has(end)) ends.set(end, { at: player, caught, moves });
    if (state.solved) return { solution: moves, ends: [] };
    if (caught) continue;
    for (const move of MOVES) {
      const next = step(room, kept, state, move);
      const k = key(next);
      if (seen.has(k)) continue;
      seen.add(k);
      queue.push({ state: next, moves: [...moves, move] });
    }
  }
  return { solution: null, ends: [...ends.values()] };
}

/* Only useful echoes are tried: those that end on a plate, on a switch or at a guard, go from one plate or
   switch to another, or flip a switch and later flip it back. */
export function solve(room: Room, echoes: number, kept: Attempt[] = []): Attempt[] | null {
  const { solution, ends } = explore(room, kept);
  if (solution) return [...kept, solution];
  if (!echoes) return null;
  const targets: Position[] = [...room.plates, ...room.switches];
  const reach = (p: Position) => ends.find((e) => !e.caught && same(e.at, p))?.moves;
  const useful = ends
    .filter((e) => e.caught || targets.some((p) => same(p, e.at)))
    .map((e) => e.moves);
  for (const from of targets) {
    const there = reach(from);
    if (!there) continue;
    const goOn = (rest: Attempt) => {
      for (let wait = 0; wait < LONGEST_WAIT; wait++)
        useful.push([...there, ...Array<Move>(wait).fill('W'), ...rest]);
    };
    const back =
      room.switches.some((s) => same(s, from)) &&
      BACK.find(([off]) => !same(play({ ...room, start: from }, [], [off]).at(-1)!.player, from));
    if (back) goOn(back);
    const { ends: further } = explore(
      { ...room, start: from, guards: [], exit: { x: -1, y: -1 } },
      [],
    );
    for (const to of targets) {
      const on = further.find((e) => same(e.at, to))?.moves;
      if (from !== to && on) goOn(on);
    }
  }
  for (const attempt of useful) {
    const result = solve(room, echoes - 1, [...kept, attempt]);
    if (result) return result;
  }
  return null;
}
