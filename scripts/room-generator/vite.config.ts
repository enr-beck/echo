/* npm run rooms:play
   The game with the rooms from best.json in place of its own. Only for trying them: nothing here gets into
   the build. It runs at an address of its own, so that it does not touch the saved progress of the game. */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import type { SolvedPlan } from '../../src/rooms.ts';

interface Found extends SolvedPlan {
  chains: number;
  double: number;
  baits: number;
}

const found = JSON.parse(
  readFileSync(path.join(import.meta.dirname, 'best.json'), 'utf8'),
) as Found[];

const TEXTS = {
  de: {
    chains: ['Kettenreaktion', 'Ein Echo hält einem anderen eine Tür auf.'],
    double: ['Doppelte Aufgabe', 'Ein Echo wird nacheinander an zwei Stellen gebraucht.'],
    baits: ['Köder', 'Ein Echo lässt sich absichtlich fangen.'],
    none: ['Einfach', 'Jedes Echo hat genau eine Aufgabe.'],
  },
  en: {
    chains: ['Chain reaction', 'One echo holds a door open for another one.'],
    double: ['Two jobs', 'One echo is needed in two places, one after the other.'],
    baits: ['Bait', 'One echo gets caught on purpose.'],
    none: ['Simple', 'Every echo has exactly one job.'],
  },
};

function roomTexts(language: keyof typeof TEXTS) {
  const names = TEXTS[language];
  return Object.fromEntries(
    found.map((room) => {
      const kinds = (['chains', 'double', 'baits'] as const).filter((kind) => room[kind]);
      const about = kinds.length ? kinds.map((kind) => names[kind]) : [names.none];
      const hint = about.map(([name]) => name).join(', ');
      const tip = about.map(([, text]) => text).join(' ');
      return [room.id, { name: room.id.replace('seed-', 'Seed '), hint, tip }];
    }),
  );
}

const generatedRooms: Plugin = {
  name: 'generated-rooms',
  enforce: 'pre',
  transform(code, id) {
    if (/\/src\/rooms\.ts$/.test(id)) {
      const chapters = [...new Set(found.map((room) => room.chapter))];
      return `export const CHAPTERS = ${JSON.stringify(chapters)};
export const ROOMS = ${JSON.stringify(found)};`;
    }
    const language = /\/src\/lang\/(de|en)\.ts$/.exec(id)?.[1] as keyof typeof TEXTS | undefined;
    if (!language) return;
    return code.replace(
      'export default',
      () => `${language}.rooms = ${JSON.stringify(roomTexts(language))};\nexport default`,
    );
  },
};

export default defineConfig({
  root: path.join(import.meta.dirname, '../../src'),
  publicDir: '../public',
  cacheDir: '../node_modules/.vite-rooms',
  server: { port: 5180, strictPort: true },
  plugins: [generatedRooms],
});
