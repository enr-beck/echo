/* Checks rules and texts without a browser: npm test. */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { ADDRESS } from '../src/address.ts';
import {
  entryHtml,
  HEADING,
  HIGHLIGHT,
  highlights,
  KINDS,
  newer,
  parseChangelog,
} from '../src/changelog.ts';
import { preferredLanguage } from '../src/i18n.ts';
import { LANGUAGES } from '../src/lang/index.ts';
import { hasReason, newEntries, reminder, TEXTS } from '../scripts/website-reminder.ts';
import { resultText } from '../src/result.ts';
import { CHAPTERS, ROOMS } from '../src/rooms.ts';
import { type Move, play, readRoom, SWITCH_DOORS } from '../src/rules.ts';
import { tipsOf } from '../src/tips.ts';
import { solve } from './solver.ts';

const root = new URL('../', import.meta.url);
const read = (file: string) => readFileSync(new URL(file, root), 'utf8');

/* ---------- Rules ---------- */
const moves = (text: string) => Array.from(text) as Move[];
const last = <T>(list: T[]) => list.at(-1)!;
const room = (echoes: number, ...map: string[]) =>
  readRoom({ id: 'test', chapter: 'echoes', echoes, map });
{
  const r = room(1, '########', '#S.a.AX#', '########');
  const alone = last(play(r, [], moves('RRRRR')));
  assert.deepEqual(alone.player, { x: 4, y: 1 }, 'the door closes once the plate is free');
  const helped = last(play(r, [moves('RR')], moves('WRRRRR')));
  assert.ok(helped.solved && helped.open.has('A'), 'an echo stays where its attempt ended');
  assert.deepEqual(last(play(r, [], moves('ULD'))).player, r.start, 'walls stop');

  const two = room(1, '######', '#Sa.a#', '#..AX#', '######');
  assert.ok(!last(play(two, [], moves('R'))).open.has('A'), 'a door needs all its plates');
  assert.ok(last(play(two, [moves('RRR')], moves('RWW'))).open.has('A'));
}
{
  const r = room(1, '#########', '#S....G.#', '#.#######', '#X#######', '#########');
  const states = play(r, [], moves('WWW'));
  assert.deepEqual(
    states.map((s) => s.guards[0]!.x),
    [6, 5, 4, 3],
    'a guard runs towards whoever is in view',
  );
  assert.ok(last(play(r, [], moves('RRR'))).caught);
  const bait = last(play(r, [moves('RRR')], moves('WWWDD')));
  assert.ok(bait.echoes[0]!.caught && bait.guards[0]!.busy && bait.solved, 'an echo keeps it busy');
  const around = play(r, [], moves('DWWWW'));
  assert.equal(around[1]!.guards[0]!.target, null, 'around the corner there is nothing to see');
}

{
  /* One switch, a door that starts closed and one that starts open */
  const r = room(1, '#########', '#S1..DOX#', '#...#####', '#########');
  const on = (text: string, kept: Move[][] = []) => last(play(r, kept, moves(text)));
  assert.ok(on('').open.has('O') && !on('').open.has('D'));
  assert.ok(on('R').open.has('D') && !on('R').open.has('O'), 'stepping on it flips both doors');
  assert.ok(on('RWW').open.has('D'), 'waiting on it does nothing');
  assert.ok(on('RRR').open.has('D'), 'and it stays that way afterwards');
  assert.ok(on('RRL').open.has('O'), 'the second step flips it back');
  assert.ok(on('R', [moves('R')]).open.has('O'), 'two at once cancel each other out');
  assert.deepEqual(on('RRRRR').player, { x: 5, y: 1 }, 'the open door has closed');
  const between = on('RRRRWWR', [moves('DWWWUR')]);
  assert.deepEqual(between.player, { x: 6, y: 1 }, 'a door does not hold whoever stands in it');

  const guarded = room(0, '########', '#S.1.GX#', '########');
  const run = play(guarded, [], moves('WW'));
  assert.equal(run[2]!.guards[0]!.x, 3, 'the guard runs across the switch');
  assert.ok(!run[2]!.flipped.size, 'without flipping it');
}

/* ---------- Tips and results ---------- */
assert.deepEqual(tipsOf(LANGUAGES.en, 'An idea.', ['RRU', 'W']), [
  'An idea.',
  'Echo 1: 2× right, 1× up. Then “Keep echo”.',
  'Finally: 1× wait.',
]);
{
  const result = { room: '5. Bait', echoes: 2, steps: 24, tips: 1 };
  assert.equal(
    resultText(LANGUAGES.en, result, 'https://x/#bait'),
    'I Was Here Before Me, room 5. Bait\n2 echoes, 24 steps, 1 tip\n👻👻 💡\nhttps://x/#bait',
  );
  assert.equal(
    resultText(LANGUAGES.de, { ...result, echoes: 1, tips: 0 }, ''),
    'Ich war schon hier, Raum 5. Bait\n1 Echo, 24 Schritte, ohne Tipp\n👻',
  );
}

/* ---------- Rooms ---------- */
{
  const order = ROOMS.map((r) => CHAPTERS.indexOf(r.chapter));
  assert.deepEqual(
    order,
    order.toSorted((a, b) => a - b),
    'the chapters follow each other',
  );
  assert.equal(new Set(ROOMS.map((r) => r.id)).size, ROOMS.length);
  for (const plan of ROOMS) {
    const r = readRoom(plan);
    const { id, map, echoes } = plan;
    for (const row of map)
      assert.match(row, /^#[#.SXGa-cA-EOP12]*#$/, `${id}: unknown sign or gap`);
    assert.ok(
      map.every((row) => row.length === r.width),
      `${id}: all rows are equally long`,
    );
    assert.match(map[0] + map.at(-1)!, /^#+$/, `${id}: closed at the top and at the bottom`);
    for (const door of map.join('').match(/[A-C]/g) ?? [])
      assert.ok(
        r.plates.some((p) => p.door === door),
        `${id}: door ${door} has no plate`,
      );
    const signs = map.join('');
    for (const [sign, doors] of Object.entries(SWITCH_DOORS))
      for (const door of Object.values(doors))
        assert.equal(
          signs.includes(sign),
          signs.includes(door),
          `${id}: a switch needs both kinds of doors, and they need the switch`,
        );
    const shown = plan.solution.map(moves);
    assert.equal(shown.length, echoes + 1, `${id}: the shown solution uses all echoes`);
    for (const [i, attempt] of shown.entries()) {
      const run = play(r, shown.slice(0, i), attempt);
      assert.equal(run.length, attempt.length + 1, `${id}: attempt ${i + 1} ends too early`);
      attempt.forEach((move, t) => {
        if (move !== 'W')
          assert.notDeepEqual(
            run[t]!.player,
            run[t + 1]!.player,
            `${id}: ${i + 1} runs into a wall`,
          );
      });
      assert.equal(last(run).solved, i === echoes, `${id}: attempt ${i + 1}`);
    }
    const solution = solve(r, echoes);
    assert.ok(solution, `${id}: cannot be solved with ${echoes} echoes`);
    assert.ok(last(play(r, solution.slice(0, -1), last(solution))).solved);
    assert.equal(solve(r, echoes - 1), null, `${id}: can be solved with fewer echoes`);
  }
}

/* ---------- Languages ---------- */
{
  assert.equal(preferredLanguage(['fr-FR', 'de-AT', 'en']), 'de');
  assert.equal(preferredLanguage(['fr']), 'en');
  assert.equal(preferredLanguage([]), 'en');
  for (const [k, texts] of Object.entries(LANGUAGES)) {
    const manifest = JSON.parse(read(`public/manifest.${k}.webmanifest`)) as Record<
      string,
      unknown
    >;
    assert.equal(manifest.lang, k);
    assert.equal(manifest.name, texts.title, `${k}: the app is called like the game`);
    /* Browsers resolve it against the domain, so all games on GitHub Pages would be the same app */
    assert.ok(!('id' in manifest), `${k}: the manifest must not have an id`);
  }
  const files = readdirSync(new URL('public', root)).filter((f) => f.endsWith('.webmanifest'));
  assert.equal(files.length, Object.keys(LANGUAGES).length, 'one manifest per language');
}

/* ---------- Names that have to match in several files ---------- */
{
  const name = (JSON.parse(read('package.json')) as { name: string }).name;
  const { host } = new URL(ADDRESS);
  const expected = {
    'src/store.ts': `'${name}.'`,
    'src/pwa.ts': `'${name}-files-'`,
    'src/service-worker.ts': `'${name}-files-'`,
    'src/move/service-worker.ts': `'${name}-files-'`,
    'src/move/index.html': `https://${host}/`,
    'deploy/setup.sh': `DOMAIN=${host}\n`,
    'deploy/deploy.sh': `/var/www/${name}}`,
    '.github/workflows/ci.yml': `https://${host}/version.txt`,
  };
  for (const [file, text] of Object.entries(expected))
    assert.ok(read(file).includes(text), `${file}: "${text.trim()}" is missing`);
}

/* ---------- Changelog: "What's new?" shows both files, so they have to match ---------- */
{
  const FILES = {
    'CHANGELOG.md': ['Added', 'Changed', 'Fixed'],
    'CHANGELOG.de.md': ['Neu', 'Geändert', 'Behoben'],
  };
  const outlines = Object.entries(FILES).map(([file, names]) => {
    const text = read(file);
    const lines = text.split('\n');
    /* Whatever the game would silently leave out is an error */
    for (const [i, line] of lines.entries()) {
      if (i < lines.findIndex((x) => x.startsWith('## '))) continue;
      /* Only in the English file, below a heading */
      if (line === HIGHLIGHT && names.includes('Added') && lines[i - 2]!.startsWith('## '))
        continue;
      if (line.startsWith('## '))
        assert.match(
          line,
          HEADING,
          `${file}: has to be "## [0.1.2] - 2026-12-28 14:05 UTC - Title"`,
        );
      else if (line.startsWith('### '))
        assert.ok(names.includes(line.slice(4)), `${file}: unknown group "${line}"`);
      else assert.match(line, /^(- \S.*)?$/, `${file}: neither a heading nor an entry`);
    }

    const versions = parseChangelog(text);
    assert.equal(versions.at(-1)!.version, '0.1.0', `${file}: the first version`);
    /* A little later than now is fine, because clocks differ */
    let before = Date.now() + 10 * 60 * 1000;
    versions.forEach(({ version, time, groups }, i) => {
      const at = Date.parse(time);
      assert.equal(new Date(at).toISOString().slice(0, 16) + 'Z', time, `${file}: no such time`);
      assert.ok(
        at <= before,
        `${file}: ${version} is later than the version above it, or than now`,
      );
      before = at;
      if (i) {
        const [major, minor, patch] = version.split('.').map(Number) as [number, number, number];
        const next = [`${major}.${minor}.${patch + 1}`, `${major}.${minor + 1}.0`];
        const above = versions[i - 1]!.version;
        assert.ok(next.includes(above), `${file}: ${above} does not follow ${version}`);
      }
      const order = groups.map((g) => names.indexOf(g.name));
      assert.ok(order.length, `${file}: ${version} is empty`);
      assert.deepEqual(order, [...new Set(order)].sort(), `${file}: order of groups in ${version}`);
      for (const { name, entries } of groups)
        assert.ok(entries.length, `${file}: ${name} in ${version} is empty`);
    });
    return versions.map(
      ({ version, time, groups }) =>
        `${version} ${time} ${groups.map((g) => `${g.kind}: ${g.entries.length}`).join(', ')}`,
    );
  });
  assert.deepEqual(outlines[1], outlines[0], 'CHANGELOG.de.md does not match CHANGELOG.md');
  assert.deepEqual(Object.keys(KINDS), Object.values(FILES).flat());

  const [example] = parseChangelog(
    '# Title\n- Not an entry\n## [0.1.2] - 2026-12-25 18:00 UTC - A & B\n\n### Added\n\n' +
      '- **New** <img src=x onerror="x()"> & `code`. ([#1](https://example.org/1), [#2](https://example.org/2))\n',
  );
  assert.deepEqual(example, {
    version: '0.1.2',
    time: '2026-12-25T18:00Z',
    title: 'A & B',
    groups: [
      {
        kind: 'added',
        name: 'Added',
        entries: ['**New** <img src=x onerror="x()"> & `code`.'],
      },
    ],
  });
  assert.equal(
    entryHtml(example.groups[0]!.entries[0]!),
    '<b>New</b> &lt;img src=x onerror=&quot;x()&quot;&gt; &amp; code.',
  );
  assert.equal(entryHtml('See [this](javascript:x) <b>'), 'See this &lt;b&gt;');

  assert.ok(newer('0.1.10', '0.1.9') && newer('0.2.0', '0.1.99'));
  assert.ok(!newer('0.1.9', '0.1.10') && !newer('0.1.9', '0.1.9'));
}

/* What softcapgames.com shows: the marked versions, in both languages */
{
  const [en, de] = [read('CHANGELOG.md'), read('CHANGELOG.de.md')];
  const shown = highlights(en, de);
  assert.ok(shown.length > 0 && shown.length <= 3);
  assert.deepEqual(
    shown.map(({ time }) => time),
    highlights(en, en).map(({ time }) => time),
  );
  const release = (n: number, mark = '') =>
    `## [0.1.${n}] - 2026-12-24 09:3${n} UTC - V${n}\n${mark}\n### Added\n\n- **A** [b](c) ${n}\n\n`;
  const marked = `# Changelog\n\n${release(3)}${release(2, `\n${HIGHLIGHT}\n`)}${release(1)}`;
  assert.deepEqual(highlights(marked, marked), [
    { time: '2026-12-24T09:32Z', title: 'V2', text: 'A b 2' },
  ]);
}

/* The reminder about these texts in pull requests */
{
  const release = (version: string, ...entries: string[]) =>
    `## [${version}] - 2026-12-24 09:30 UTC - V\n\n${entries.join('\n')}\n\n`;
  const old = release('0.1.1', '### Added', '- Stars', '- Sounds', '### Fixed', '- Door');
  const link = '([#9](https://example.org/9))';
  const added = release('0.1.2', '### Added', `- A pendulum ${link}`) + old;
  const line = 'Website texts: not affected, because';
  const check = (after: string, description = '', textsChanged = false) =>
    reminder({ before: old, after, textsChanged, description });

  /* Nothing new under "Added" */
  assert.equal(check(old), null);
  assert.equal(check(release('0.1.2', '### Changed', '- Lamp', '### Fixed', '- Silk') + old), null);
  assert.equal(check(old.replace('Stars', 'Golden stars')), null, 'better words are not new');
  assert.equal(check(old.replace('- Sounds\n', '')), null);

  /* New, with changed texts or with a reason */
  assert.equal(check(added, '', true), null);
  assert.equal(check(added, `Adds it.\r\n\r\n${line} the texts name no things.\r\nBye`), null);

  /* New, and nobody has thought of the texts */
  const message = check(added) ?? '';
  assert.ok(message.includes('0.1.2: A pendulum\n'), 'names the entry');
  assert.ok(message.includes(TEXTS) && message.includes(`\n${line} <reason>\n`));
  assert.ok(check(added, message), 'copying the message is not enough');
  assert.deepEqual(newEntries(old, old.replace('- Sounds', '- Sounds\n- Music')), ['0.1.1: Music']);
  for (const reason of ['', ' ', ' <reason>', ' <your reason here>', ' ...', ' n/a', ' TODO'])
    assert.ok(!hasReason(line + reason), `no real reason: "${reason}"`);
  assert.ok(!hasReason(`We could write "${line} nothing has changed"`), 'a line of its own');
  assert.ok(!hasReason(`<!--\n${line} nothing has changed\n-->`), 'hidden');

  assert.ok(read(TEXTS).includes('export const texts'), `${TEXTS} is where the texts are`);
}

console.log('Rules and texts are fine.');
