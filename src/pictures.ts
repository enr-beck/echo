/* The pictures at the top of the start screen and of "What's new?". All colours are in src/style.css
   and src/looks.css. */
import { ECHO_BODY, echoPicture, playerPicture } from './board.ts';
import type { Look } from './look.ts';
import { $ } from './view.ts';

const WALL =
  '<path class="joints" d="M0 40h390M0 88h390M0 136h390M0 184h390M60 0v40M190 0v40M320 0v40M120 40v48M250 40v48M60 88v48M190 88v48M120 136v48M60 184v31M190 184v31"/>';
/* The player at the door, and the echoes behind */
const ROOM_LIGHT = `<svg class="scene" viewBox="0 0 390 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="wall" x1="1" x2="0"><stop class="wall-lit" offset="0"/><stop class="wall-dark" offset="1"/></linearGradient>
    <linearGradient id="floor" x1="1" x2="0"><stop class="floor-lit" offset="0"/><stop class="floor-dark" offset="0.85"/></linearGradient>
  </defs>
  <rect width="390" height="215" fill="url(#wall)"/>${WALL}
  <rect class="ground" y="205" width="390" height="95"/><path d="M286 212L-40 300H390V212z" fill="url(#floor)"/>
  <path class="frame" d="M268 212V104a55 55 0 0 1 110 0v108z"/><path class="light" d="M280 212V106a43 43 0 0 1 86 0v106z"/><path class="glow" d="M280 212V106a43 43 0 0 1 20-36.4V212z"/>
  ${echoPicture(3, 'x="4" y="138" width="100" height="100"')}
  ${echoPicture(2, 'x="66" y="134" width="110" height="110"')}
  ${echoPicture(1, 'x="133" y="130" width="120" height="120"')}
  ${playerPicture('x="212" y="122" width="136" height="136"')}
</svg>`;

/* One door behind the other, like the echoes */
const ARCHES = Array.from({ length: 7 }, (_, i) => {
  const r = 205 - i * 29;
  const bottom = 400 - i * 17;
  return `<path class="arch-${i + 1}" d="M${195 - r} ${bottom}V${195 + i * 8}a${r} ${r} 0 0 1 ${2 * r} 0V${bottom}z"/>`;
}).join('');
const ROOM_NIGHT = `<svg class="scene night" viewBox="0 0 390 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  ${ARCHES}<path class="floor-light" d="M164 298h62L330 400H60z"/>
  ${echoPicture(3, 'x="196" y="270" width="36" height="36"')}
  ${echoPicture(2, 'x="232" y="260" width="60" height="60"')}
  ${echoPicture(1, 'x="78" y="262" width="84" height="84"')}
  ${playerPicture('x="123" y="250" width="144" height="144"')}
</svg>`;

/* Three prints on top of each other */
const ROOM_PRINT = `<svg class="scene print" viewBox="0 0 390 318" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><pattern id="halftone" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle class="dot" cx="4" cy="4" r="1.5"/></pattern></defs>
  <path class="halftone" fill="url(#halftone)" d="M-200 318V290L590 60V318z"/>
  <g class="prints">
    <path class="first" transform="translate(-46 42) scale(8.2)" d="${ECHO_BODY}"/>
    <g transform="translate(-46 42) scale(8.2)"><g class="eyes"><circle cx="12.7" cy="17" r="3.6"/><circle class="pupil" cx="13.7" cy="17.3" r="2"/></g></g>
    <path class="second" transform="translate(26 36) scale(8.3)" d="${ECHO_BODY}"/>
  </g>
  ${playerPicture('x="98" y="34" width="336" height="336"')}
</svg>`;

const ROOMS: Record<Look, string> = { light: ROOM_LIGHT, night: ROOM_NIGHT, print: ROOM_PRINT };

export function drawPictures(look: Look) {
  $('scene').innerHTML = ROOMS[look];
  $('visitors').innerHTML = echoPicture(2) + echoPicture(1) + playerPicture();
}
