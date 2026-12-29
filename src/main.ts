import { openRoom, prepareGame, solvedRooms, stopRewind } from './game.ts';
import { chosenLanguage, fillLanguageMenu, language, texts, useLanguage } from './i18n.ts';
import { startServiceWorker, version } from './pwa.ts';
import { ROOMS } from './rooms.ts';
import { $, show } from './view.ts';
import { drawUnread } from './whats-new.ts';

function drawRooms() {
  const solved = solvedRooms();
  $('progress').textContent = texts.start.progress(solved.length, ROOMS.length);
  $('rooms').replaceChildren(
    ...ROOMS.map(({ id }, i) => {
      const button = document.createElement('button');
      const done = solved.includes(id);
      button.type = 'button';
      button.className = done ? 'done' : '';
      button.textContent = String(i + 1);
      button.setAttribute('aria-label', texts.start.room(i + 1, texts.rooms[id].name, done));
      button.onclick = () => openRoom(i);
      return button;
    }),
  );
}

function drawStart() {
  $('language', HTMLSelectElement).value = language;
  $('version').textContent = version && texts.start.version(version.slice(0, 4));
  drawRooms();
  drawUnread();
}

fillLanguageMenu($('language', HTMLSelectElement), drawStart);
prepareGame();
/* The first unsolved room, or the first one if all are solved */
$('play').onclick = () => {
  const solved = solvedRooms();
  const unsolved = ROOMS.findIndex(({ id }) => !solved.includes(id));
  openRoom(Math.max(0, unsolved));
};
$('home').onclick = () => {
  stopRewind();
  drawStart();
  show('start');
  $('play').focus({ preventScroll: true });
};

useLanguage(chosenLanguage());
drawStart();
startServiceWorker();
/* Anything that opens by itself, makes sounds or runs against the clock at the start has to wait for the
   intro: softCapSplash.done.then(…). See the README of soft-cap-brand. */
