/* Makes a room from a seed. The same seed always gives the same room, whether it is any good or not. */
import type { Plan } from '../../src/rooms.ts';

const WIDEST = 17;

/* mulberry32: small, and the same on every computer */
export function randomFrom(seed: number) {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Chamber {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function generate(seed: number): Plan | null {
  const random = randomFrom(seed);
  const between = (from: number, to: number) => from + Math.floor(random() * (to - from + 1));
  const chance = (p: number) => random() < p;
  const pick = <T>(list: readonly T[]) => list[Math.floor(random() * list.length)];

  /* Chambers in one or two rows, with a wall of one field between them */
  const rows = chance(0.55) ? 1 : 2;
  const widths = Array.from({ length: between(rows === 1 ? 3 : 2, 4) }, () => between(1, 4));
  const heights = Array.from({ length: rows }, () => (rows === 1 ? between(2, 5) : between(1, 3)));
  const width = widths.reduce((a, b) => a + b + 1, 1);
  const height = heights.reduce((a, b) => a + b + 1, 1);
  if (width > WIDEST) return null;
  const grid = Array.from({ length: height }, () => Array<string>(width).fill('#'));
  const set = (x: number, y: number, sign: string) => {
    const row = grid[y];
    if (row) row[x] = sign;
  };
  const chambers: Chamber[] = [];
  let y = 1;
  for (const h of heights) {
    let x = 1;
    for (const w of widths) {
      chambers.push({ x, y, width: w, height: h });
      for (let i = 0; i < w * h; i++) set(x + (i % w), y + Math.floor(i / w), '.');
      x += w + 1;
    }
    y += h + 1;
  }

  /* A random tree connects all chambers. Most connections are doors. */
  const columns = widths.length;
  const start = Math.floor(random() * chambers.length);
  const steps = new Map([[start, 0]]);
  const doors: string[] = [];
  const connect = (a: number, b: number) => {
    const [from, to] = [chambers[Math.min(a, b)], chambers[Math.max(a, b)]];
    if (!from || !to) return;
    let sign = '.';
    if (chance(0.75) && (doors.length < 3 || chance(0.5))) {
      sign = doors.length && chance(0.15) ? (pick(doors) ?? 'A') : ('ABC'[doors.length] ?? 'C');
      if (!doors.includes(sign)) doors.push(sign);
    }
    if (from.y === to.y) set(to.x - 1, between(from.y, from.y + from.height - 1), sign);
    else set(between(from.x, from.x + from.width - 1), to.y - 1, sign);
  };
  while (steps.size < chambers.length) {
    const open = [...steps.keys()].flatMap((i) =>
      [i % columns ? i - 1 : -1, (i + 1) % columns ? i + 1 : -1, i - columns, i + columns]
        .filter((j) => chambers[j] && !steps.has(j))
        .map((j) => [i, j] as const),
    );
    const edge = pick(open);
    if (!edge) return null;
    connect(...edge);
    steps.set(edge[1], (steps.get(edge[0]) ?? 0) + 1);
  }
  if (!doors.length) return null;

  const place = (sign: string, where: (i: number) => boolean) => {
    const fields = chambers.flatMap(({ x, y, width, height }, i) =>
      where(i)
        ? Array.from({ length: width * height }, (_, n) => ({
            x: x + (n % width),
            y: y + Math.floor(n / width),
          })).filter((f) => grid[f.y]?.[f.x] === '.')
        : [],
    );
    const field = pick(fields);
    if (field) set(field.x, field.y, sign);
    return !!field;
  };
  const far = Math.max(...steps.values());
  let fits = place('S', (i) => i === start) && place('X', (i) => steps.get(i) === far);
  for (const door of doors)
    for (let i = chance(0.2) ? 2 : 1; i > 0; i--) fits &&= place(door.toLowerCase(), () => true);
  if (chance(0.55)) fits &&= place('G', (i) => i !== start);
  for (let i = chance(0.4) ? between(1, 2) : 0; i > 0; i--) place('#', () => true);
  return fits
    ? { id: `seed-${seed}`, chapter: 'echoes', echoes: 0, map: grid.map((row) => row.join('')) }
    : null;
}
