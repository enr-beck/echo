import './arrival.ts';
import { openRoom, prepareGame, solvedRooms, stopRewind } from './game.ts';
import { chosenLanguage, fillLanguageMenu, language, texts, useLanguage } from './i18n.ts';
import { startServiceWorker, version } from './pwa.ts';
import { CHAPTERS, type RoomId, ROOMS } from './rooms.ts';
import { $, show } from './view.ts';
import { drawUnread } from './whats-new.ts';

function roomButton(i: number, id: RoomId, solved: boolean) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = solved ? 'done' : '';
  button.textContent = String(i + 1);
  button.setAttribute('aria-label', texts.start.room(i + 1, texts.rooms[id].name, solved));
  button.onclick = () => openRoom(i);
  return button;
}

function drawRooms() {
  const solved = solvedRooms();
  $('progress').textContent = texts.start.progress(solved.length, ROOMS.length);
  $('rooms').replaceChildren(
    ...CHAPTERS.flatMap((chapter) => {
      const title = document.createElement('h2');
      title.textContent = texts.chapters[chapter];
      const list = document.createElement('div');
      ROOMS.forEach((room, i) => {
        if (room.chapter === chapter) list.append(roomButton(i, room.id, solved.includes(room.id)));
      });
      return [title, list];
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

/* A shared link ends with the id of its room, such as #bait. The address forgets it at once, so that a
   reload leads to the start again. */
function openLink() {
  const i = ROOMS.findIndex(({ id }) => `#${id}` === location.hash);
  if (i < 0) return;
  history.replaceState(null, '', location.pathname + location.search);
  openRoom(i);
}

useLanguage(chosenLanguage());
drawStart();
openLink();
addEventListener('hashchange', openLink);
startServiceWorker();
/* Anything that opens by itself, makes sounds or runs against the clock at the start has to wait for the
   intro: softCapSplash.done.then(…). See the README of soft-cap-brand. */
