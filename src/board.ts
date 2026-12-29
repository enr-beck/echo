/* Draws a room as SVG. All colours are in src/style.css, which also moves the figures smoothly. */
import { isDoor, isPressed, type Position, type Room, type State, tile } from './rules.ts';
import { $ } from './view.ts';

/* Size of a field in the drawing */
const T = 40;

/* Plates, switches and doors that belong together carry the same sign. */
const DIAMOND = '<path class="sign" d="M20 10l10 10-10 10-10-10z"/>';
const CROSS = '<path class="sign" d="M17 11h6v6h6v6h-6v6h-6v-6h-6v-6h6z"/>';
const SIGNS: Record<string, string> = {
  A: '<circle class="sign" cx="20" cy="20" r="8"/>',
  B: '<rect class="sign" x="13" y="13" width="14" height="14"/>',
  C: '<path class="sign" d="M20 11l9 16H11z"/>',
  ...{ 1: DIAMOND, D: DIAMOND, O: DIAMOND },
  ...{ 2: CROSS, E: CROSS, P: CROSS },
};
const EYES =
  '<g class="eyes"><circle cx="16" cy="17" r="3.6"/><circle cx="25" cy="17" r="3.6"/><circle class="pupil" cx="17" cy="17" r="1.8"/><circle class="pupil" cx="26" cy="17" r="1.8"/></g>';
const SHADOW = '<ellipse class="shadow" cx="22" cy="35" rx="13" ry="4"/>';
const PLAYER = `${SHADOW}<path class="body" d="M8 34V16a12 12 0 0 1 24 0v18z"/>${EYES}`;
const ECHO = `${SHADOW}<path class="body" d="M8 34V16a12 12 0 0 1 24 0v18l-6-5-6 5-6-5z"/>${EYES}`;
const GUARD = `${SHADOW}<rect class="body" x="6" y="5" width="28" height="30" rx="5"/><path class="hat" d="M10 0h20v7h7v5H3V7h7z"/><g class="eyes"><ellipse cx="20" cy="19" rx="8" ry="5"/><circle class="pupil" cx="20" cy="19" r="3"/></g><text class="alarm" x="36" y="8">!</text><text class="asleep" x="34" y="8">zz</text>`;

const at = (x: number, y: number) => `transform="translate(${x * T} ${y * T})"`;
const group = (kind: string, { x, y }: Position, inside: string) =>
  `<g class="${kind}" ${at(x, y)}>${inside}</g>`;

function field(room: Room, x: number, y: number) {
  const sign = tile(room, x, y);
  if (sign === '#') return '';
  const floor = `<rect class="floor${(x + y) % 2 ? ' odd' : ''}" width="40.5" height="40.5"/>`;
  const wall = tile(room, x, y - 1) === '#' ? '<rect class="edge" width="40.5" height="9"/>' : '';
  const start = sign === 'S' ? '<rect class="start" x="6" y="6" width="28" height="28"/>' : '';
  const exit =
    sign === 'X'
      ? '<path class="frame" d="M5 38V16a15 15 0 0 1 30 0v22z"/><path class="light" d="M10 38V17a10 10 0 0 1 20 0v21z"/>'
      : '';
  return `<g ${at(x, y)}>${floor}${wall}${start}${exit}</g>`;
}

let plates: Element[] = [];
let switches: Element[] = [];
let doors: Element[] = [];
let figures: SVGGElement[] = [];

export function buildBoard(room: Room, kept: number) {
  const fields = room.map.flatMap((row, y) => Array.from(row).map((_, x) => field(room, x, y)));
  const plateHtml = room.plates.map((p) =>
    group('plate', p, `<rect x="4" y="4" width="32" height="32" rx="6"/>${SIGNS[p.door] ?? ''}`),
  );
  const switchHtml = room.switches.map((s) =>
    group(
      'switch',
      s,
      `<rect class="base" x="3" y="7" width="34" height="30" rx="15"/><g class="knob"><circle cx="20" cy="22" r="13"/><g transform="translate(6 8) scale(0.7)">${SIGNS[s.sign] ?? ''}</g></g>`,
    ),
  );
  const doorHtml = room.map.flatMap((row, y) =>
    Array.from(row).flatMap((sign, x) =>
      isDoor(sign)
        ? `<g class="door" data-door="${sign}" ${at(x, y)}><rect class="panel" x="4" width="32" height="40" rx="3"/><path class="posts" d="M3 0v40M37 0v40"/>${SIGNS[sign] ?? ''}</g>`
        : [],
    ),
  );
  const people = [
    ...room.guards.map(() => `<g class="figure guard">${GUARD}</g>`),
    ...Array.from({ length: kept }, (_, i) => `<g class="figure echo echo-${i + 1}">${ECHO}</g>`),
    `<g class="figure player">${PLAYER}</g>`,
  ];
  const board = $('board');
  /* Only half of the outer walls, so that the fields are larger on a phone */
  board.innerHTML = `<svg viewBox="${T / 2} ${T / 2} ${(room.width - 1) * T} ${(room.height - 1) * T}" aria-hidden="true">${[...fields, ...plateHtml, ...switchHtml, ...doorHtml, ...people].join('')}</svg>`;
  plates = [...board.querySelectorAll('.plate')];
  switches = [...board.querySelectorAll('.switch')];
  doors = [...board.querySelectorAll('.door')];
  figures = [...board.querySelectorAll<SVGGElement>('.figure')];
}

function place(figure: SVGGElement, { x, y }: Position, look: number) {
  figure.style.transform = `translate(${x * T}px, ${y * T}px)`;
  figure.style.setProperty('--look', `${look * 3}px`);
}

/* before: the state to look back at, so that the figures look where they are going */
export function drawBoard(room: Room, state: State, before = state) {
  const { guards, echoes, player, open, flipped } = state;
  plates.forEach((plate, i) => {
    const p = room.plates[i];
    plate.classList.toggle('pressed', !!p && isPressed(p, state));
  });
  switches.forEach((element, i) => {
    element.classList.toggle('flipped', flipped.has(room.switches[i]?.sign ?? ''));
  });
  for (const door of doors)
    door.classList.toggle('open', open.has(door.getAttribute('data-door') ?? ''));
  figures.forEach((figure, i) => {
    const guard = guards[i];
    if (guard) {
      place(figure, guard, Math.sign((guard.target?.x ?? guard.x) - guard.x));
      figure.classList.toggle('alert', !!guard.target);
      figure.classList.toggle('busy', guard.busy);
      return;
    }
    const n = i - guards.length;
    const echo = echoes[n];
    const who = echo ?? player;
    const old = echo ? before.echoes[n] : before.player;
    place(figure, who, Math.sign(who.x - (old?.x ?? who.x)));
    figure.classList.toggle('gone', !!echo?.caught);
  });
}
