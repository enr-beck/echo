/* npm run rooms:generate -- [rooms] [first seed]
   Tries seeds on several cores and writes the best rooms to best.json. */
import { writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { generate } from './generate.ts';
import { judge, type Result, type Verdict } from './judge.ts';

const BEST = 10;
/* So that the best ones are not all alike */
const PER_KIND = 2;

if (!isMainThread) {
  const { from, to, every } = workerData as { from: number; to: number; every: number };
  const results: Result[] = [];
  for (let seed = from; seed < to; seed += every) results.push(judge(generate(seed)));
  parentPort?.postMessage(results);
} else {
  const count = Number(process.argv[2] ?? 1000);
  const first = Number(process.argv[3] ?? 1);
  const cores = Math.max(1, Math.floor(availableParallelism() / 2));
  const began = performance.now();
  const parts = await Promise.all(
    Array.from(
      { length: cores },
      (_, i) =>
        new Promise<Result[]>((done, fail) => {
          const data = { from: first + i, to: first + count, every: cores };
          new Worker(new URL(import.meta.url), { workerData: data })
            .once('message', done)
            .once('error', fail);
        }),
    ),
  );
  const results = parts.flat();
  const good = results.filter((r): r is Verdict => typeof r === 'object');
  for (const reason of ['no room', 'too easy', 'unsolved', 'pointless parts'])
    console.log(`${reason}: ${results.filter((r) => r === reason).length}`);
  console.log(`good: ${good.length} of ${count}`);
  console.log(`${Math.round((performance.now() - began) / 1000)} s on ${cores} cores\n`);

  const kinds = new Map<string, number>();
  const best = good
    .sort((a, b) => b.score - a.score || a.plan.id.localeCompare(b.plan.id))
    .filter(({ plan, chains, double, baits }) => {
      const kind = [plan.echoes, chains, double, baits].join();
      const n = (kinds.get(kind) ?? 0) + 1;
      kinds.set(kind, n);
      return n <= PER_KIND;
    })
    .slice(0, BEST);
  for (const { plan, score, solution, steps, chains, double, baits, traps } of best)
    console.log(
      `${plan.id}  score ${score.toFixed(1)}, echoes ${plan.echoes}, steps ${steps}, chains ${chains}, double ${double}, baits ${baits}, traps ${Math.round(traps * 100)} %\n${plan.map.join('\n')}\n${solution.map((a) => a.join('')).join(' | ')}\n`,
    );
  writeFileSync(
    path.join(import.meta.dirname, 'best.json'),
    JSON.stringify(
      best.map(({ plan, solution, chains, double, baits }) => ({
        ...plan,
        solution: solution.map((attempt) => attempt.join('')),
        ...{ chains, double, baits },
      })),
      null,
      2,
    ) + '\n',
  );
}
