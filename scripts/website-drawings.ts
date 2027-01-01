/* Drawings for the page on softcapgames.com that the game itself does not show like this. They wear the styles of
   the game, and everything around them is transparent. */
import { echoPicture, playerPicture } from '../src/board.ts';
import type { Look } from '../src/look.ts';

export interface Drawing {
  html: string;
  width: number;
  height: number;
}

const svg = (width: number, height: number, inside: string): Drawing => ({
  html: `<svg class="website" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="display:block">${inside}</svg>`,
  width,
  height,
});
const figure = (draw: (place: string) => string, x: number, y: number, size: number) =>
  draw(`x="${x}" y="${y}" width="${size}" height="${size}"`);
const echo = (n: number) => (place: string) => echoPicture(n, place);

/* The player in the light of the door, between the echoes. The wall and the floor are on the website */
const light = svg(
  1600,
  560,
  `<defs><linearGradient id="beam-down" x2="0" y2="1"><stop offset="0" style="stop-color:var(--light)"/><stop offset="1" style="stop-color:var(--glow)"/></linearGradient></defs>
  <path d="M673 360h254l305 200H368z" fill="url(#beam-down)"/>
  <path class="frame" d="M680 360V124a120 120 0 0 1 240 0v236z"/><path class="light" d="M706 360V128a94 94 0 0 1 188 0v232z"/><path class="glow" d="M706 360V128a94 94 0 0 1 44-79.600V360z"/>
  ${figure(echo(4), 355, 340, 150)}${figure(echo(2), 525, 340, 150)}${figure(echo(1), 925, 340, 150)}${figure(echo(3), 1095, 340, 150)}
  ${figure(playerPicture, 685, 274, 230)}`,
);

/* One door behind the other, as on the start screen, but wider */
const arches = Array.from({ length: 7 }, (_, i) => {
  const r = 590 - i * 80;
  const bottom = 620 - i * 20;
  return `<path class="arch-${i + 1}" d="M${700 - r} ${bottom}V${r + 20 + i * 22}a${r} ${r} 0 0 1 ${2 * r} 0V${bottom}z"/>`;
}).join('');
const night = svg(
  1400,
  620,
  `<g class="night">${arches}<path class="floor-light" d="M620 500h160l300 120H320z"/></g>
  ${figure(echo(1), 446, 464, 130)}${figure(echo(2), 794, 464, 130)}${figure(echo(3), 900, 472, 96)}
  ${figure(playerPicture, 590, 382, 220)}`,
);

/* The picture of the start screen in the shape of a door */
const print = (scene: string): Drawing => ({
  html: `<div style="width:760px;height:520px;overflow:hidden;border-radius:380px 380px 0 0">${scene}</div>`,
  width: 760,
  height: 520,
});

/* scene: the picture at the top of the start screen in this look */
export const door = (look: Look, scene: string) => ({ light, night, print: print(scene) })[look];

const PLATE =
  '<g class="plate"><rect class="rim" x="4" y="6" width="32" height="32" rx="7"/><g class="top"><rect x="4" y="3" width="32" height="31" rx="7"/><circle class="sign" cx="20" cy="18" r="8"/></g></g>';
const SWITCH =
  '<g class="switch flipped"><rect class="base" x="3" y="7" width="34" height="30" rx="15"/><g class="knob"><circle cx="20" cy="22" r="13"/><path class="sign" transform="translate(6 8) scale(0.7)" d="M20 10l10 10-10 10-10-10z"/></g></g>';
const GUARD =
  '<g class="guard"><rect class="body" x="6" y="5" width="28" height="30" rx="5"/><path class="hat" d="M10 0h20v7h7v5H3V7h7z"/><path class="band" d="M10 7h20"/><g class="eyes"><ellipse cx="20" cy="19" rx="8" ry="5"/><circle class="pupil" cx="20" cy="19" r="3"/></g></g>';
const part = (inside: string) => (place: string) =>
  `<svg viewBox="0 0 40 40" ${place}>${inside}</svg>`;
const two = (left: (place: string) => string, right: (place: string) => string) =>
  svg(132, 64, figure(left, 2, 2, 60) + figure(right, 62, 2, 60));
const line = (path: string) =>
  svg(
    132,
    64,
    `<svg x="0" y="2" width="60" height="60" viewBox="0 0 24 24" style="fill:none;stroke:var(--go);stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="${path}"/></svg>`,
  );

/* One for each of the features in website-texts.ts */
export const ICONS = {
  team: two(echo(1), playerPicture),
  failing: two(part(GUARD), echo(2)),
  time: line('M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9'),
  things: two(part(PLATE), part(SWITCH)),
  tips: line('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 11v1h7v-1A6 6 0 0 0 12 3z'),
  offline: line(
    'M8.5 2.5h7a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM11 18.5h2',
  ),
};
