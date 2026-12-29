/* npm run rooms:play
   The game with the rooms from best.json in place of its own. Only for trying them: nothing here gets into
   the build. It runs at an address of its own, so that it does not touch the saved progress of the game. */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import type { Plan } from '../../src/rooms.ts';

interface Found extends Plan {
  chains: number;
  double: number;
  baits: number;
}

const found = JSON.parse(
  readFileSync(path.join(import.meta.dirname, 'best.json'), 'utf8'),
) as Found[];

const TEXTS = {
  de: { chains: 'Kettenreaktion', double: 'Doppelte Aufgabe', baits: 'Köder', none: 'Einfach' },
  en: { chains: 'Chain reaction', double: 'Two jobs', baits: 'Bait', none: 'Simple' },
};

function roomTexts(language: keyof typeof TEXTS) {
  const names = TEXTS[language];
  return Object.fromEntries(
    found.map((room) => {
      const kinds = (['chains', 'double', 'baits'] as const).filter((kind) => room[kind]);
      const hint = kinds.map((kind) => names[kind]).join(', ') || names.none;
      return [room.id, { name: room.id.replace('seed-', 'Seed '), hint }];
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
