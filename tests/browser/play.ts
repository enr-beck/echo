/* Plays on the page with the keyboard. */
import { expect, type Page } from '@playwright/test';
import type { Attempt, Move } from '../../src/rules.ts';

const KEYS: Record<Move, string> = {
  L: 'ArrowLeft',
  R: 'ArrowRight',
  U: 'ArrowUp',
  D: 'ArrowDown',
  W: 'Space',
};
export const attempt = (text: string) => Array.from(text) as Move[];

export async function press(page: Page, moves: Attempt) {
  for (const move of moves) await page.keyboard.press(KEYS[move]);
}

/* All attempts but the last one are kept as echoes. */
export async function playAttempts(page: Page, attempts: Attempt[]) {
  for (const [i, moves] of attempts.entries()) {
    await press(page, moves);
    if (i === attempts.length - 1) return;
    await page.keyboard.press('e');
    await expect(page.locator('.echo')).toHaveCount(i + 1);
  }
}

/* The first room: one echo on the plate, then through the door */
export const FIRST_ROOM = [attempt('RDD'), attempt('RRDDRRRRR')];
