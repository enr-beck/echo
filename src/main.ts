import './arrival.ts';
import { openRoom, prepareGame, solvedRooms, stopRewind } from './game.ts';
import { chosenLanguage, fillLanguageMenu, language, texts, useLanguage } from './i18n.ts';
import { startServiceWorker, version } from './pwa.ts';
import { drawPictures } from './pictures.ts';
import { CHAPTERS, type RoomId, ROOMS } from './rooms.ts';
import { $, show } from './view.ts';
import { drawUnread } from './whats-new.ts';

/* The first unsolved room, or -1 if all are solved */
const nextRoom = (solved = solvedRooms()) => ROOMS.findIndex(({ id }) => !solved.includes(id));

function roomButton(i: number, id: RoomId, solved: boolean, next: boolean) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = solved ? 'done' : next ? 'next' : '';
  button.textContent = String(i + 1);
  button.setAttribute('aria-label', texts.start.room(i + 1, texts.rooms[id].name, solved));
  button.onclick = () => openRoom(i);
  return button;
}

function drawRooms() {
  const solved = solvedRooms();
  const next = nextRoom(solved);
  const upcoming = solved.length ? ROOMS[next] : undefined;
  $('play-text').textContent = upcoming ? texts.start.next(next + 1) : texts.start.play;
  $('play-room').textContent = upcoming ? texts.rooms[upcoming.id].name : '';
  $('progress').textContent = texts.start.progress(solved.length, ROOMS.length);
  $('track').style.setProperty('--part', String(solved.length / ROOMS.length));
  $('rooms').replaceChildren(
    ...CHAPTERS.flatMap((chapter) => {
      const title = document.createElement('h2');
      title.textContent = texts.chapters[chapter];
      const list = document.createElement('div');
      ROOMS.forEach((room, i) => {
        if (room.chapter === chapter)
          list.append(roomButton(i, room.id, solved.includes(room.id), i === next));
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
drawPictures();
/* If all rooms are solved, it starts with the first one again */
$('play').onclick = () => openRoom(Math.max(0, nextRoom()));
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
