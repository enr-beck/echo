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
/* The light comes from the right, so the shadow falls to the left */
const SHADOW = '<path class="shadow" d="M10 34l-8 4h22l8-4z"/>';
const SHINE = '<path class="shine" d="M23 6.3a10 10 0 0 1 6.5 8.5"/>';
/* Only some looks show these parts, see src/style.css */
const rings = (...sizes: number[]) =>
  sizes.map((r) => `<circle class="halo" cx="20" cy="20" r="${r}"/>`).join('');
const PLAYER = `${rings(30, 24, 19)}${SHADOW}<path class="slip" transform="translate(-2.5 1.5)" d="M8 34V16a12 12 0 0 1 24 0v18z"/><path class="body" d="M8 34V16a12 12 0 0 1 24 0v18z"/><path class="shade" d="M8 34V16a12 12 0 0 1 7-10.9q-3 5.9-2.5 14.9t1.5 14z"/>${SHINE}${EYES}`;
export const ECHO_BODY = 'M8 34V16a12 12 0 0 1 24 0v18l-6-5-6 5-6-5z';
const ECHO = `${SHADOW}<path class="body" d="${ECHO_BODY}"/><path class="shade" d="M8 34V16a12 12 0 0 1 7-10.9q-3 5.9-2.5 14.9t1.5 9z"/>${SHINE}<path class="slip" transform="translate(2.5 2)" d="${ECHO_BODY}"/>${EYES}`;
const GUARD = `${SHADOW}<rect class="body" x="6" y="5" width="28" height="30" rx="5"/><path class="hat" d="M10 0h20v7h7v5H3V7h7z"/><path class="band" d="M10 7h20"/><g class="eyes"><ellipse cx="20" cy="19" rx="8" ry="5"/><circle class="pupil" cx="20" cy="19" r="3"/></g><text class="alarm" x="36" y="8">!</text><text class="asleep" x="34" y="8">zz</text>`;

const at = (x: number, y: number) => `transform="translate(${x * T} ${y * T})"`;
const group = (kind: string, { x, y }: Position, inside: string) =>
  `<g class="${kind}" ${at(x, y)}>${inside}</g>`;

/* The figures outside of a board: at the top of a view, and as a sign for each echo. place: attributes for
   the position in a larger drawing */
export const playerPicture = (place = '') =>
  `<svg viewBox="0 0 40 40" class="player" aria-hidden="true" ${place}>${PLAYER}</svg>`;
export const echoPicture = (n: number, place = '') =>
  `<svg viewBox="0 0 40 40" class="echo-${n}" aria-hidden="true" ${place}>${ECHO}</svg>`;
export const freeEcho = `<svg viewBox="0 0 40 40" aria-hidden="true"><path class="free" d="${ECHO_BODY}"/></svg>`;

/* The light from the exit falls on up to two fields to its left, but not through doors and walls */
function lightHtml(room: Room, x: number, y: number) {
  const free = (left: number) => {
    const sign = tile(room, x - left, y);
    return sign !== '#' && !isDoor(sign);
  };
  const length = free(1) ? (free(2) ? 72 : 40) : 0;
  const beam = length
    ? `<path class="beam" fill="url(#beam)" d="M8 17L${-length} 14v24L8 38z"/>`
    : '';
  return `<g class="exit" ${at(x, y)}>${rings(95, 70, 48, 30)}${beam}</g>`;
}
/* What the drawing of a room refers to */
const DEFS =
  '<defs><linearGradient id="beam" x1="1" x2="0"><stop class="bright" offset="0"/><stop class="faint" offset="1"/></linearGradient><pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle class="dot" cx="4" cy="4" r="1.5"/></pattern></defs>';

function field(room: Room, x: number, y: number) {
  const sign = tile(room, x, y);
  if (sign === '#') return '';
  const floor = `<rect class="floor${(x + y) % 2 ? ' odd' : ''}" width="40.5" height="40.5"/>`;
  const isWall = (wx: number, wy: number) => tile(room, wx, wy) === '#' && !isDoor(sign);
  const wall =
    (isWall(x - 1, y)
      ? '<rect class="shadow" width="6" height="40.5"/><rect class="dots" width="6" height="40.5" fill="url(#dots)"/>'
      : '') +
    (isWall(x, y - 1)
      ? '<rect class="shadow" y="13" width="40.5" height="6"/><rect class="front" width="40.5" height="13"/><rect class="edge" y="10" width="40.5" height="3"/><rect class="dots" width="40.5" height="9" fill="url(#dots)"/>'
      : '');
  const start = sign === 'S' ? '<rect class="start" x="6" y="6" width="28" height="28"/>' : '';
  const exit =
    sign === 'X'
      ? '<path class="frame" d="M4 38V17a16 16 0 0 1 32 0v21z"/><path class="light" d="M9 38V18a11 11 0 0 1 22 0v20z"/><path class="glow" d="M9 38V18a11 11 0 0 1 6-9.8V38z"/>'
      : '';
  return `<g ${at(x, y)}>${floor}${wall}${start}${exit}</g>`;
}

let plates: Element[] = [];
let switches: Element[] = [];
let doors: Element[] = [];
let figures: SVGGElement[] = [];
let trail: Element | null = null;

export function buildBoard(room: Room, kept: number) {
  const fields = room.map.flatMap((row, y) => Array.from(row).map((_, x) => field(room, x, y)));
  const plateHtml = room.plates.map((p) =>
    group(
      'plate',
      p,
      `<rect class="rim" x="4" y="6" width="32" height="32" rx="7"/><g class="top"><rect x="4" y="3" width="32" height="31" rx="7"/><g transform="translate(0 -1.5)">${SIGNS[p.door] ?? ''}</g></g>`,
    ),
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
        ? `<g class="door" data-door="${sign}" ${at(x, y)}><g class="panel"><rect x="5" width="30" height="40"/><path d="M5 6h30M5 34h30"/></g><path class="posts" d="M3 0v40M37 0v40"/>${SIGNS[sign] ?? ''}</g>`
        : [],
    ),
  );
  const lights = room.map.flatMap((row, y) =>
    Array.from(row).map((sign, x) => (sign === 'X' ? lightHtml(room, x, y) : '')),
  );
  const people = [
    ...room.guards.map(() => `<g class="figure guard">${GUARD}</g>`),
    ...Array.from({ length: kept }, (_, i) => `<g class="figure echo echo-${i + 1}">${ECHO}</g>`),
    `<g class="figure player">${PLAYER}</g>`,
  ];
  const board = $('board');
  /* Only half of the outer walls, so that the fields are larger on a phone */
  board.innerHTML = `<svg viewBox="${T / 2} ${T / 2} ${(room.width - 1) * T} ${(room.height - 1) * T}" aria-hidden="true">${[DEFS, ...fields, ...lights, ...plateHtml, ...switchHtml, ...doorHtml, '<g class="trail"></g>', ...people].join('')}</svg>`;
  trail = board.querySelector('.trail');
  plates = [...board.querySelectorAll('.plate')];
  switches = [...board.querySelectorAll('.switch')];
  doors = [...board.querySelectorAll('.door')];
  figures = [...board.querySelectorAll<SVGGElement>('.figure')];
}

function place(figure: SVGGElement, { x, y }: Position, look: number) {
  figure.style.transform = `translate(${x * T}px, ${y * T}px)`;
  figure.style.setProperty('--look', `${look * 3}px`);
}

/* All states of the attempt so far. The one before the last is there to look back at, so that the figures
   look where they are going, and the player leaves a trail. */
export function drawBoard(room: Room, states: readonly State[], looking = true) {
  const state = states.at(-1);
  if (!state) return;
  const before = (looking && states.at(-2)) || state;
  const steps = new Set(
    states.map(({ player: { x, y } }) => `cx="${x * T + 20}" cy="${y * T + 28}"`),
  );
  if (trail) trail.innerHTML = [...steps].map((step) => `<circle ${step} r="2.8"/>`).join('');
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
