/* Judges a room: how many echoes it needs, what they have to do, and whether everything in it matters.
   All limits count searched ways instead of time, so that every computer comes to the same result. */
import { type Plan } from '../../src/rooms.ts';
import { type Attempt, play, readRoom, type Room, same } from '../../src/rules.ts';
import { explore, solve } from '../../tests/solver.ts';

const MOST_ECHOES = 3;
/* Searches per question. Whatever takes longer counts as not solvable. */
const LIMIT = 250;

/* Like tests/solver.ts, but echoes only go to one place and stay there. That is much faster. */
function solveSimply(
  room: Room,
  echoes: number,
  kept: Attempt[],
  left: { searches: number },
): Attempt[] | null {
  if (left.searches-- <= 0) return null;
  const { solution, ends } = explore(room, kept);
  if (solution) return [...kept, solution];
  if (!echoes) return null;
  for (const end of ends) {
    if (!end.caught && !room.plates.some((p) => same(p, end.at))) continue;
    const result = solveSimply(room, echoes - 1, [...kept, end.moves], left);
    if (result) return result;
  }
  return null;
}
const quick = (room: Room, echoes: number, kept: Attempt[] = []) =>
  solveSimply(room, echoes, kept, { searches: LIMIT });

export interface Verdict {
  plan: Plan;
  score: number;
  solution: Attempt[];
  steps: number;
  /* Echoes that only get where they have to go with the help of an earlier one */
  chains: number;
  /* Echoes that help at two doors */
  double: number;
  /* Echoes that let themselves be caught */
  baits: number;
  /* Share of the obvious first echoes that lead nowhere */
  traps: number;
}
export type Result = Verdict | 'no room' | 'unsolved' | 'too easy' | 'pointless parts';

function echoWork(room: Room, solution: Attempt[]) {
  const kept = solution.slice(0, -1);
  const states = play(room, kept, solution.at(-1) ?? []);
  const last = states.at(-1);
  const doorAt = (x: number, y: number) => /[A-C]/.exec(room.map[y]?.[x] ?? '')?.[0];
  const jobs = kept.map(() => new Set<string>());
  states.forEach((state, turn) => {
    const before = states[turn - 1];
    if (!before) return;
    /* Whoever walks into a door needed those who stood on its plates. */
    [state.player, ...state.echoes].forEach((who, i) => {
      const old = i ? before.echoes[i - 1] : before.player;
      const door = doorAt(who.x, who.y);
      if (!door || !old || same(old, who)) return;
      const plates = room.plates.filter((p) => p.door === door);
      before.echoes.forEach((e, n) => {
        if (n !== i - 1 && !e.caught && plates.some((p) => same(p, e))) jobs[n]?.add(door);
      });
    });
  });
  const baits = last?.echoes.filter((e) => e.caught).length ?? 0;
  const idle = jobs.filter((job, i) => !job.size && !last?.echoes[i]?.caught).length;
  const chains = kept.filter((attempt, i) => {
    const alone = play(room, [], attempt).at(-1);
    const helped = play(room, kept.slice(0, i), attempt).at(-1);
    return alone && helped && !same(alone.player, helped.player);
  }).length;
  return { baits, idle, chains, double: jobs.filter((job) => job.size > 1).length };
}

const stepsOf = (solution: Attempt[]) => solution.reduce((sum, a) => sum + a.length, 0);

/* The same room without one of its parts */
function withoutParts({ map }: Plan) {
  const text = map.join('\n');
  const read = (changed: string) => readRoom({ id: '', echoes: 0, map: changed.split('\n') });
  const doors = [...new Set(text.match(/[A-C]/g))];
  const variants = doors.map((d) => read(text.replaceAll(d, '.').replaceAll(d.toLowerCase(), '.')));
  if (text.includes('G')) variants.push(read(text.replace('G', '.')));
  for (const door of doors) {
    const plate = door.toLowerCase();
    if (text.split(plate).length <= 2) continue;
    variants.push(read(text.replace(plate, '.')));
    const last = text.lastIndexOf(plate);
    variants.push(read(text.slice(0, last) + '.' + text.slice(last + 1)));
  }
  return variants;
}

export function judge(plan: Plan | null): Result {
  if (!plan) return 'no room';
  const room = readRoom(plan);
  if (quick(room, 0)) return 'too easy';
  let echoes = 1;
  let solution = quick(room, echoes);
  while (!solution && echoes < MOST_ECHOES) solution = quick(room, ++echoes);
  if (!solution) return 'unsolved';
  const steps = stepsOf(solution);
  for (const variant of withoutParts(plan)) {
    const easier = quick(variant, echoes - 1) ?? quick(variant, echoes);
    if (easier && easier.length === solution.length && stepsOf(easier) > steps - 3)
      return 'pointless parts';
  }
  /* Fewer echoes may be enough if one of them does two things one after the other. This search is slow, so
     it comes last. */
  for (let better; echoes > 1 && (better = solve(room, echoes - 1)); echoes = better.length - 1)
    solution = better;
  const { idle, ...work } = echoWork(room, solution);
  if (idle) return 'pointless parts';
  const first = explore(room, []).ends.filter(
    (e) => e.caught || room.plates.some((p) => same(p, e.at)),
  );
  const dead = first.filter((e) => !quick(room, echoes - 1, [e.moves])).length;
  const traps = first.length ? dead / first.length : 0;
  const score =
    echoes * 2 +
    work.chains * 3 +
    work.double * 5 +
    work.baits * 2 +
    traps * 6 -
    stepsOf(solution) / 40;
  return { plan: { ...plan, echoes }, score, solution, steps: stepsOf(solution), traps, ...work };
}
