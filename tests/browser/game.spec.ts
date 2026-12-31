/* The game: solving all rooms, the controls, saved progress and the languages. */
import { expect, type Page, test } from '@playwright/test';
import { LANGUAGES } from '../../src/lang/index.ts';
import { type RoomId, ROOMS } from '../../src/rooms.ts';
import { expectToFit, KEY, watchErrors } from './helpers.ts';
import { attempt, FIRST_ROOM, playAttempts, press } from './play.ts';

const { de, en } = LANGUAGES;
async function expectStatus(page: Page, kept: number, all: number, steps: number) {
  await expect(page.locator('#echoes')).toHaveAttribute('aria-label', de.game.echoes(kept, all));
  await expect(page.locator('#step')).toHaveText(de.game.step(steps));
}
const message = (page: Page) => page.locator('#message');
const openRoom = (page: Page, id: RoomId) =>
  page
    .locator('#rooms button')
    .nth(ROOMS.findIndex((r) => r.id === id))
    .click();

test.beforeEach(({ page }) => {
  watchErrors(page);
});

test('all rooms can be solved one after the other', async ({ page }) => {
  await page.goto('./');
  await expectToFit(page);
  await expect(page.locator('#progress')).toHaveText(de.start.progress(0, ROOMS.length));
  await page.locator('#play').click();
  for (const [i, plan] of ROOMS.entries()) {
    await expect(page.locator('#room')).toHaveText(de.game.room(i + 1, de.rooms[plan.id].name));
    await playAttempts(page, plan.solution.map(attempt));
    const last = i === ROOMS.length - 1;
    await expect(message(page)).toHaveText(last ? de.game.allSolved : de.game.solved);
    await expectToFit(page);
    await expect(page.locator(last ? '#home' : '#next')).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(page.locator('#progress')).toHaveText(de.start.progress(ROOMS.length, ROOMS.length));
});

test('buttons keep, take back and start again', async ({ page }) => {
  await page.goto('./');
  await page.locator('#play').click();
  await expect(page.locator('#keep')).toBeDisabled();
  await page.locator('#wait').click();
  await press(page, attempt('RD'));
  await expectStatus(page, 0, 1, 3);
  await expect(page.locator('.trail circle')).toHaveCount(3);
  await page.locator('#undo').click();
  await expectStatus(page, 0, 1, 2);
  await expect(page.locator('.trail circle')).toHaveCount(2);
  await page.locator('#retry').click();
  await expectStatus(page, 0, 1, 0);
  await press(page, attempt('RDD'));
  await expect(page.locator('.plate')).toHaveClass(/pressed/);
  await expect(page.locator('.door')).toHaveClass(/open/);
  await page.locator('#keep').click();
  await expectStatus(page, 1, 1, 0);
  await press(page, attempt('R'));
  await expect(page.locator('#keep')).toBeDisabled();
  await page.locator('#restart').click();
  await expectStatus(page, 0, 1, 0);
  await expect(page.locator('.echo')).toHaveCount(0);
});

test('the last echo can be taken back and becomes the attempt again', async ({ page }) => {
  await page.goto('./');
  await openRoom(page, 'three');
  const undo = page.locator('#undo');
  await expect(undo).toBeDisabled();
  await playAttempts(page, [attempt('UU'), attempt('DDR'), attempt('R')]);
  await expect(undo).toHaveText(de.game.undo);
  await page.keyboard.press('z');
  await expect(undo).toHaveText(de.game.takeBack);
  await expectToFit(page);

  await undo.click();
  await expectStatus(page, 1, 2, 3);
  await expect(page.locator('.echo')).toHaveCount(1);
  await expect(undo).toHaveText(de.game.undo);
  /* Without the step too many, it is the right echo. */
  await page.keyboard.press('z');
  await page.keyboard.press('e');
  await press(page, attempt('RRRRRRRRR'));
  await expect(message(page)).toHaveText(de.game.solved);
});

test('holding the key does not take back echoes', async ({ page }) => {
  await page.goto('./');
  await page.locator('#play').click();
  await playAttempts(page, [attempt('RDD'), attempt('RR')]);
  /* Every further "down" without an "up" is a repetition. */
  for (let i = 0; i < 5; i++) await page.keyboard.down('z');
  await expectStatus(page, 1, 1, 0);
  await page.keyboard.up('z');
  await page.keyboard.press('z');
  await expectStatus(page, 0, 1, 3);
});

test('a caught attempt can become an echo, as long as one is left', async ({ page }) => {
  await page.goto('./');
  await openRoom(page, 'bait');
  await press(page, attempt('DDRRRR'));
  await expect(message(page)).toHaveText(de.game.caught);
  await expect(page.locator('#wait')).toBeHidden();
  await expectToFit(page);
  await page.locator('#keep').click();
  await press(page, attempt('DDRRRR'));
  await expect(page.locator('.guard')).toHaveClass(/busy/);
  await expect(message(page)).toHaveText('');

  await page.locator('#restart').click();
  await press(page, attempt('U'));
  await page.keyboard.press('e');
  await press(page, attempt('DDRRRR'));
  await expect(message(page)).toHaveText(de.game.caughtLast);
  await expect(page.locator('#keep')).toBeDisabled();
});

test('rooms come in chapters, and a switch flips its doors', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#rooms h2')).toHaveText(Object.values(de.chapters));
  await openRoom(page, 'swap');
  const door = (sign: string) => page.locator(`.door[data-door="${sign}"]`);
  await expect(door('D')).not.toHaveClass(/open/);
  await expect(door('O')).toHaveClass(/open/);
  await press(page, attempt('RD'));
  await expect(page.locator('.switch')).toHaveClass(/flipped/);
  await expect(door('D')).toHaveClass(/open/);
  await expect(door('O')).not.toHaveClass(/open/);
  await page.keyboard.press('z');
  await expect(page.locator('.switch')).not.toHaveClass(/flipped/);
});

test('tips come one by one, and the result counts them', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await openRoom(page, 'door');
  const { tip } = de.rooms.door;
  const { solution } = ROOMS[0];
  const tips = page.locator('#tips p');
  const button = page.locator('#tip');
  await expect(tips).toHaveCount(0);
  await expect(button).toHaveText(de.tips.idea);
  await button.click();
  await expect(tips).toHaveText([tip]);
  await expect(button).toHaveText(de.tips.solution);
  await page.keyboard.press('t');
  await expect(tips).toHaveText([
    tip,
    de.tips.fromStart,
    de.tips.attempt(1, '1× rechts, 2× runter'),
  ]);
  await expect(button).toHaveText(de.tips.more);
  await button.click();
  await expect(tips).toHaveCount(4);
  await expect(button).toBeHidden();
  await expectToFit(page);
  /* Starting again does not hide that there were tips. */
  await page.locator('#restart').click();
  await expect(tips).toHaveCount(4);
  await playAttempts(page, solution.map(attempt));
  await expect(page.locator('#tips')).toBeHidden();
  const text = de.result.text(de.game.room(1, de.rooms.door.name), 1, 12, 3);
  await expect(page.locator('#result-text')).toHaveValue(`${text}\n👻 💡💡💡`);
  await page.locator('#copy').click();
  await expect(page.locator('#copy')).toHaveText(de.result.copied);
  /* Windows turns the line breaks of the clipboard into its own. */
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.replaceAll('\r', '')).toBe(`${text}\n👻 💡💡💡`);
  await expectToFit(page);
  await page.locator('#next').click();
  await expect(page.locator('#result')).toBeHidden();
  await expect(tips).toHaveCount(0);
});

test('a shared link opens its room', async ({ page }) => {
  await page.goto('./#unknown');
  await expect(page.locator('#start')).toBeVisible();
  await page.goto('./#bait');
  const name = page.locator('#room');
  const title = (id: RoomId) =>
    de.game.room(ROOMS.findIndex((r) => r.id === id) + 1, de.rooms[id].name);
  await expect(name).toHaveText(title('bait'));
  await expect(page).toHaveURL(/\/$/);
  await page.evaluate(() => (location.hash = '#swap'));
  await expect(name).toHaveText(title('swap'));
});

test('swiping moves, a tap does not', async ({ page }) => {
  await page.goto('./');
  await page.locator('#play').click();
  const box = (await page.locator('#board').boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const swipe = async (dx: number, dy: number) => {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y + dy);
    await page.mouse.up();
  };
  await swipe(3, 2);
  await expectStatus(page, 0, 1, 0);
  await swipe(40, 5);
  await swipe(4, 40);
  await swipe(0, 40);
  await expectStatus(page, 0, 1, 3);
  await expect(page.locator('.plate')).toHaveClass(/pressed/);
});

test.describe('on a phone', () => {
  test.skip(({ isMobile }) => !isMobile);
  test('a tap right after a quick swipe counts, and buttons name no keys', async ({ page }) => {
    await page.goto('./');
    await page.locator('#play').tap();
    const box = (await page.locator('#board').boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    const cdp = await page.context().newCDPSession(page);
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', dx = 0) =>
      cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: type === 'touchEnd' ? [] : [{ x: x + dx, y }],
      });
    await touch('touchStart');
    for (const dx of [10, 20, 30, 40]) await touch('touchMove', dx);
    await touch('touchEnd');
    await expectStatus(page, 0, 1, 1);
    await page.locator('#keep').tap();
    await expectStatus(page, 1, 1, 0);
    for (const id of ['keep', 'wait', 'tip', 'undo', 'retry'])
      expect(
        await page.locator(`#${id}`).evaluate((e) => getComputedStyle(e, '::after').content),
        id,
      ).toBe('none');
  });
});

test.describe('with animations', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });
  test('keeping an echo rewinds, and leaving meanwhile stops it', async ({ page }) => {
    const now = Date.now();
    await page.clock.install({ time: now });
    await page.goto('./');
    await page.clock.pauseAt(now + 60_000);
    await page.locator('#play').click();
    await press(page, attempt('RDD'));
    await page.keyboard.press('e');
    await press(page, attempt('R'));
    await expect(page.locator('.echo')).toHaveCount(0);
    await page.clock.runFor(1000);
    await expect(page.locator('.echo')).toHaveCount(1);
    await expectStatus(page, 1, 1, 0);

    await page.locator('#restart').click();
    await press(page, attempt('RDD'));
    await page.keyboard.press('e');
    await page.locator('#home').click();
    await page.locator('#play').click();
    await page.clock.runFor(1000);
    await expect(page.locator('.echo')).toHaveCount(0);
  });
});

test('remembers solved rooms and ignores broken data', async ({ page }) => {
  await page.goto('./');
  await page.locator('#play').click();
  await playAttempts(page, FIRST_ROOM);
  await expect(message(page)).toHaveText(de.game.solved);
  await page.reload();
  await expect(page.locator('#progress')).toHaveText(de.start.progress(1, ROOMS.length));
  await expect(page.locator('#rooms .done')).toHaveCount(1);
  await expect(page.locator('#rooms .next')).toHaveText('2');
  await expect(page.locator('#play')).toContainText(de.start.next(2));
  await page.locator('#play').click();
  await expect(page.locator('#room')).toHaveText(de.game.room(2, de.rooms[ROOMS[1].id].name));
  await page.evaluate((key) => localStorage.setItem(key, '{"x":1}'), KEY + 'solved');
  await page.reload();
  await expect(page.locator('#progress')).toHaveText(de.start.progress(0, ROOMS.length));
});

test('keeps what was saved under the old name of the game', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => localStorage.setItem('echo.language', '"en"'));
  await page.reload();
  await expect(page).toHaveTitle(en.title);
  expect(await page.evaluate((key) => localStorage.getItem(key), KEY + 'language')).toBe('"en"');
  expect(await page.evaluate(() => localStorage.getItem('echo.language'))).toBeNull();
});

test('starts in the language of the browser and remembers another one', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#play')).toHaveText(de.start.play);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await page.locator('#language').selectOption('en');
  await expect(page.locator('#play')).toHaveText(en.start.play);
  await expect(page.locator('#progress')).toHaveText(en.start.progress(0, ROOMS.length));
  await page.reload();
  await expect(page.locator('#play')).toHaveText(en.start.play);
  await expect(page).toHaveTitle(en.title);
  await page.locator('#play').click();
  await expect(page.locator('#hint')).toHaveText(en.rooms.door.hint);
  await expectToFit(page);
});

test('every look fits, and the game remembers the chosen one', async ({ page }) => {
  await page.goto('./');
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-look', 'light');
  const looks = Object.entries(de.start.looks);
  await expect(page.locator('#looks .name')).toHaveText(looks.map(([, name]) => name));
  for (const [look, name] of looks.reverse()) {
    await page.getByRole('radio', { name }).check();
    await expect(root).toHaveAttribute('data-look', look);
    await expectToFit(page);
    await openRoom(page, 'relay');
    await playAttempts(page, [attempt('RD'), attempt('RRD'), attempt('R')]);
    await expectToFit(page);
    await page.locator('#home').click();
    await page.locator('#whats-new').click();
    await expectToFit(page);
    await page.locator('#changelog-back').click();
    await page.reload();
    await expect(root).toHaveAttribute('data-look', look);
    await expect(page.getByRole('radio', { name })).toBeChecked();
  }
  await page.evaluate((key) => localStorage.setItem(key, '"unknown"'), KEY + 'look');
  await page.reload();
  await expect(root).toHaveAttribute('data-look', 'light');
});

test.describe('without a translation', () => {
  test.use({ locale: 'fr-FR' });
  test('starts in English', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('#play')).toHaveText(en.start.play);
  });
});
