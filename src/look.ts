/* The look of the game. The colours and shapes of each one are in src/style.css and src/looks.css, and the
   pictures in src/pictures.ts. */
import { playerPicture, echoPicture } from './board.ts';
import { texts } from './i18n.ts';
import { drawPictures } from './pictures.ts';
import { load, save } from './store.ts';
import { $ } from './view.ts';

export const LOOKS = ['light', 'night', 'print'] as const;
export type Look = (typeof LOOKS)[number];

const isLook = (look: unknown): look is Look => LOOKS.some((known) => known === look);

/* Without a choice, or if the saved one is unknown, the first look */
function chosenLook(): Look {
  const look = load('look');
  return isLook(look) ? look : LOOKS[0];
}

function useLook(look: Look) {
  const page = document.documentElement;
  page.dataset.look = look;
  drawPictures(look);
  /* Around the page, for example in the bar of the installed app */
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', getComputedStyle(page).getPropertyValue('--wall').trim());
}

/* Each choice wears its own look */
export function drawLooks() {
  const chosen = chosenLook();
  $('looks').replaceChildren(
    ...LOOKS.map((look) => {
      const label = document.createElement('label');
      label.dataset.look = look;
      label.innerHTML = `<input type="radio" name="look" value="${look}"/><span class="sample">${echoPicture(2)}${echoPicture(1)}${playerPicture()}</span><span class="name"></span>`;
      const input = label.querySelector('input');
      const name = label.querySelector('.name');
      if (name) name.textContent = texts.start.looks[look];
      if (input) {
        input.checked = look === chosen;
        input.onchange = () => {
          save('look', look);
          useLook(look);
        };
      }
      return label;
    }),
  );
}

useLook(chosenLook());
