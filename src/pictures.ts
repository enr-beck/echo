/* The pictures at the top of the start screen and of "What's new?". All colours are in src/style.css. */
import { echoPicture, playerPicture } from './board.ts';
import { $ } from './view.ts';

const WALL =
  '<path class="joints" d="M0 40h390M0 88h390M0 136h390M0 184h390M60 0v40M190 0v40M320 0v40M120 40v48M250 40v48M60 88v48M190 88v48M120 136v48M60 184v31M190 184v31"/>';
/* The player at the door, and the echoes behind */
const ROOM = `<svg class="scene" viewBox="0 0 390 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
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

export function drawPictures() {
  $('scene').innerHTML = ROOM;
  $('visitors').innerHTML = echoPicture(2) + echoPicture(1) + playerPicture();
}
