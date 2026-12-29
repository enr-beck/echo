/* Tips for a room: first an idea, then its solution, one attempt at a time. */
import type { Texts } from './lang/index.ts';
import { type Move, runs } from './rules.ts';

/* All tips of a room in the order in which they are shown */
export function tipsOf(texts: Texts, idea: string, solution: readonly string[]) {
  const { attempt, last, step, moves } = texts.tips;
  const way = (attempt: string) =>
    runs(Array.from(attempt) as Move[])
      .map(({ move, count }) => step(count, moves[move]))
      .join(', ');
  return [
    idea,
    ...solution.map((s, i) => (i === solution.length - 1 ? last(way(s)) : attempt(i + 1, way(s)))),
  ];
}
