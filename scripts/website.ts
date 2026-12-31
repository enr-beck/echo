/* Puts everything softcapgames.com shows about the game into dist/website, after npm run build: texts, pictures and
   highlights from the changelogs. It is published with the game, and the website fetches it every night. The format is
   described in the README of softcapgames-website. The service worker does not know these files, players never load them. */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { chromium, type Page } from '@playwright/test';
import { preview } from 'vite';
import { highlights, parseChangelog } from '../src/changelog.ts';
import { type LanguageId, LANGUAGES } from '../src/lang/index.ts';
import { ROOMS, type RoomId } from '../src/rooms.ts';
import { attempt, playAttempts, press } from '../tests/browser/play.ts';
import { texts } from './website-texts.ts';

const OUT = 'dist/website';
const DESKTOP = { width: 1160, height: 900 };
const PHONE = { width: 390, height: 780 };

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const server = await preview({ logLevel: 'warn' });
const address = server.resolvedUrls!.local[0]!;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const converter = await browser.newPage();

interface Shot {
  language: LanguageId;
  viewport?: typeof PHONE;
  /* What the browser remembers from earlier */
  saved?: Record<string, unknown>;
  /* What happens before the picture is taken */
  act?: (page: Page) => Promise<void>;
  /* Selector of the only element to show */
  part?: string;
}

/* The browser turns the pictures into WebP, which is much smaller. */
async function take(file: string, { language, viewport = PHONE, saved = {}, act, part }: Shot) {
  const page = await browser.newPage({
    viewport,
    hasTouch: viewport === PHONE,
    isMobile: viewport === PHONE,
    deviceScaleFactor: 2,
    colorScheme: 'light',
    reducedMotion: 'reduce',
  });
  await page.addInitScript(
    (entries) => {
      for (const [key, value] of Object.entries(entries))
        localStorage.setItem(`i-was-here-before-me.${key}`, JSON.stringify(value));
    },
    { ...saved, language },
  );
  await page.goto(address);
  await act?.(page);
  /* No frame around whatever has the focus */
  await page.addStyleTag({ content: '* { outline: none !important }' });
  await page.evaluate(() => document.fonts.ready);
  const png = (await (part ? page.locator(part) : page).screenshot()).toString('base64');
  await page.close();
  const { url, width, height } = await converter.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    canvas.getContext('2d')!.drawImage(image, 0, 0);
    return {
      url: canvas.toDataURL('image/webp', 0.85),
      width: image.width,
      height: image.height,
    };
  }, png);
  const name = `${file}-${language}.webp`;
  writeFileSync(`${OUT}/${name}`, Buffer.from(url.split(',')[1]!, 'base64'));
  return { file: name, width, height };
}

const openRoom = (page: Page, id: RoomId) =>
  page
    .locator('#rooms button')
    .nth(ROOMS.findIndex((room) => room.id === id))
    .click();

/* Plays the solution of the room, but leaves out the last steps, so that the picture shows it in progress. */
const playMost = (id: RoomId, missing: number) => async (page: Page) => {
  const attempts = ROOMS.find((room) => room.id === id)!.solution.map(attempt);
  const last = attempts.pop()!;
  await openRoom(page, id);
  await playAttempts(page, [...attempts, last.slice(0, last.length - missing)]);
};

async function pageOf(language: LanguageId, changelog: string) {
  const { alt, screens, gallery, ...rest } = texts[language];
  const phone = async (name: keyof typeof screens, shot: Omit<Shot, 'language'>) => ({
    ...(await take(name, { language, ...shot })),
    alt: screens[name],
    caption: screens[name],
  });
  const room = async (id: RoomId, missing: number) => {
    const { name } = LANGUAGES[language].rooms[id];
    const shot = { language, viewport: DESKTOP, part: '#board', act: playMost(id, missing) };
    return { ...(await take(`room-${id}`, shot)), alt: name, caption: name };
  };
  return {
    ...rest,
    picture: {
      ...(await take('game', {
        language,
        viewport: DESKTOP,
        part: '#board',
        act: playMost('last', 5),
      })),
      alt,
    },
    screens: [
      await phone('start', {}),
      await phone('echo', { act: playMost('three', 4) }),
      await phone('caught', {
        act: async (page) => {
          await openRoom(page, 'bait');
          await press(page, attempt('DDRRR'));
        },
      }),
      /* Below the picture, so that all rooms are visible */
      await phone('rooms', {
        saved: { solved: ROOMS.slice(0, 5).map(({ id }) => id) },
        act: (page) =>
          page.evaluate(() => {
            const { top } = document.getElementById('play')!.getBoundingClientRect();
            scrollTo(0, top + scrollY - 24);
          }),
      }),
    ],
    gallery: {
      ...gallery,
      pictures: [
        await room('chain', 5),
        await room('behind', 4),
        await room('swap', 4),
        await room('relay', 6),
      ],
    },
    highlights: highlights(english, changelog),
  };
}

const english = readFileSync('CHANGELOG.md', 'utf8');
const page = {
  format: 1,
  updated: parseChangelog(english)[0]!.time,
  languages: Object.keys(LANGUAGES),
  de: await pageOf('de', readFileSync('CHANGELOG.de.md', 'utf8')),
  en: await pageOf('en', english),
};
writeFileSync(`${OUT}/page.json`, JSON.stringify(page, null, 2) + '\n');
await browser.close();
await server.close();
console.log(`${OUT}: texts, pictures and ${page.en.highlights.length} highlights`);
