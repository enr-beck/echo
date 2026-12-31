/* The game on the page: a room, the attempts in it, and all input. The rules are in src/rules.ts. */
import { buildBoard, drawBoard, echoPicture, freeEcho } from './board.ts';
import { texts } from './i18n.ts';
import { type RoomId, ROOMS } from './rooms.ts';
import { type Attempt, begin, type Move, play, readRoom, type Room, type State } from './rules.ts';
import { linkTo, resultText } from './result.ts';
import { load, save } from './store.ts';
import { tipsOf } from './tips.ts';
import { $, show } from './view.ts';

const KEYS: Record<string, Move> = {
  ArrowLeft: 'L',
  ArrowRight: 'R',
  ArrowUp: 'U',
  ArrowDown: 'D',
  a: 'L',
  d: 'R',
  w: 'U',
  s: 'D',
  ' ': 'W',
};
/* Shorter movements on the board are a tap, in pixels */
const SWIPE = 18;
/* The rewind, in milliseconds */
const REWIND = 700;
const REWIND_STEP = 40;

let index = 0;
let room: Room;
let kept: Attempt[] = [];
let moves: Move[] = [];
/* All states of the current attempt */
let states: State[] = [];
/* How many tips of this room are shown */
let tips = 0;
/* Set while an attempt is rewound */
let rewind = 0;

const plan = () => ROOMS[index] ?? ROOMS[0];
const now = () => states.at(-1) ?? begin(room, kept);

export function solvedRooms(): RoomId[] {
  const saved = load('solved');
  return Array.isArray(saved) ? ROOMS.map((r) => r.id).filter((id) => saved.includes(id)) : [];
}

function drawTips(solved: boolean) {
  const { id, solution } = plan();
  const all = tipsOf(texts, texts.rooms[id].tip, solution);
  const shown = all.slice(0, tips);
  /* The first tip is only an idea, the solution follows it. */
  if (tips > 1) shown.splice(1, 0, texts.tips.fromStart);
  $('tips').hidden = solved;
  $('tips').replaceChildren(
    ...shown.map((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      return p;
    }),
  );
  const { idea, solution: showSolution, more } = texts.tips;
  $('tip-text').textContent = [idea, showSolution][tips] ?? more;
  $('tip').hidden = solved || tips >= all.length;
}

function drawResult(solved: boolean) {
  $('result').hidden = !solved;
  if (!solved) return;
  const { id } = plan();
  $('copy').textContent = texts.result.copy;
  $('result-text').setAttribute('aria-label', texts.result.label);
  $('result-text', HTMLTextAreaElement).value = resultText(
    texts,
    {
      room: texts.game.room(index + 1, texts.rooms[id].name),
      echoes: kept.length,
      steps: kept.reduce((sum, attempt) => sum + attempt.length, moves.length),
      tips,
    },
    linkTo(id),
  );
}

async function copyResult() {
  const text = $('result-text', HTMLTextAreaElement);
  text.select();
  try {
    await navigator.clipboard.writeText(text.value);
    $('copy').textContent = texts.result.copied;
  } catch {
    /* The text stays selected, so it can be copied by hand. */
  }
}

function draw() {
  const state = now();
  const { solved, caught } = state;
  const left = room.echoes - kept.length;
  drawBoard(room, states);
  /* src/style.css shows the notice about a new version again once the room is solved */
  $('game').classList.toggle('solved', solved);
  $('step').textContent = texts.game.step(moves.length);
  $('echoes').setAttribute('aria-label', texts.game.echoes(kept.length, room.echoes));
  $('echoes').innerHTML = Array.from({ length: room.echoes }, (_, i) =>
    i < kept.length ? echoPicture(i + 1) : freeEcho,
  ).join('');
  const last = index === ROOMS.length - 1;
  $('message').textContent = solved
    ? last
      ? texts.game.allSolved
      : texts.game.solved
    : caught
      ? left
        ? texts.game.caught
        : texts.game.caughtLast
      : '';
  $('next').hidden = !solved || last;
  $('keep').hidden = solved;
  $('keep', HTMLButtonElement).disabled = !left || !moves.length;
  $('wait').hidden = solved || caught;
  $('undo').hidden = solved;
  const takesEcho = !moves.length && kept.length > 0;
  $('undo-text').textContent = takesEcho ? texts.game.takeBack : texts.game.undo;
  $('undo', HTMLButtonElement).disabled = !moves.length && !takesEcho;
  $('retry').hidden = solved;
  drawTips(solved);
  drawResult(solved);
}

function startAttempt() {
  moves = [];
  states = [begin(room, kept)];
  buildBoard(room, kept.length);
  draw();
}

/* Also stops what would go on after leaving the room */
export function stopRewind() {
  clearInterval(rewind);
  rewind = 0;
}

export function openRoom(i: number) {
  if (!ROOMS[i]) return;
  stopRewind();
  index = i;
  tips = 0;
  room = readRoom(plan());
  kept = [];
  const { name, hint } = texts.rooms[plan().id];
  $('room').textContent = texts.game.room(i + 1, name);
  $('hint').textContent = hint;
  $('board').setAttribute('aria-label', texts.game.board(name));
  show('game');
  startAttempt();
  $('board').focus({ preventScroll: true });
}

function go(move: Move) {
  const { solved, caught } = now();
  if (solved || caught || rewind) return;
  moves.push(move);
  states = play(room, kept, moves);
  if (now().solved) {
    const { id } = plan();
    save('solved', [...new Set([...solvedRooms(), id])]);
  }
  draw();
  if (now().solved) $($('next').hidden ? 'home' : 'next').focus({ preventScroll: true });
}

/* Keeps the attempt as an echo. It runs back to the start first, so that the idea is visible. */
function keep() {
  if (rewind || now().solved || !moves.length || kept.length >= room.echoes) return;
  const finish = () => {
    stopRewind();
    kept = [...kept, moves];
    startAttempt();
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    return;
  }
  const began = performance.now();
  const time = Math.min(REWIND, states.length * REWIND_STEP);
  rewind = window.setInterval(() => {
    const part = (performance.now() - began) / time;
    const left = states.length - Math.floor(part * states.length);
    if (left > 0) drawBoard(room, states.slice(0, left), false);
    else finish();
  }, REWIND_STEP);
}

/* Takes back the last step. At the start of an attempt, the last echo becomes the current attempt again,
   with all its steps. Only the last one, because later echoes rely on the earlier ones. */
function undo() {
  if (rewind || now().solved) return;
  if (moves.length) moves.pop();
  else {
    const last = kept.at(-1);
    if (!last) return;
    kept = kept.slice(0, -1);
    moves = [...last];
    buildBoard(room, kept.length);
  }
  states = play(room, kept, moves);
  draw();
}

/* Starting the room again does not make anyone forget the tips. */
function restart() {
  const shown = tips;
  openRoom(index);
  tips = shown;
  draw();
}

function tip() {
  if (now().solved || tips > plan().solution.length) return;
  tips++;
  draw();
}

function retry() {
  if (!rewind && !now().solved) startAttempt();
}

function onKey(e: KeyboardEvent) {
  if ($('game').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  /* On a button, the space bar presses the button */
  if (key === ' ' && e.target instanceof HTMLElement && e.target.closest('button, summary')) return;
  const move = KEYS[key];
  if (move) {
    e.preventDefault();
    go(move);
  } else if (key === 'e') keep();
  else if (key === 'z') {
    /* Holding the key goes back to the start, but does not take echoes back in passing. */
    if (!e.repeat || moves.length) undo();
  } else if (key === 'r') retry();
  else if (key === 't' && !e.repeat) tip();
}

function prepareSwipe(board: HTMLElement) {
  let from: PointerEvent | null = null;
  board.onpointerdown = (e) => {
    from = e;
    board.setPointerCapture(e.pointerId);
  };
  /* Otherwise, the browser takes a quick swipe for scrolling and ignores the next tap on a button. */
  board.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  board.onpointercancel = () => (from = null);
  board.onpointerup = (e) => {
    if (!from || e.pointerId !== from.pointerId) return;
    const x = e.clientX - from.clientX;
    const y = e.clientY - from.clientY;
    from = null;
    if (Math.hypot(x, y) < SWIPE) return;
    if (Math.abs(x) > Math.abs(y)) go(x > 0 ? 'R' : 'L');
    else go(y > 0 ? 'D' : 'U');
  };
}

export function prepareGame() {
  $('copy').onclick = () => void copyResult();
  addEventListener('keydown', onKey);
  prepareSwipe($('board'));
  const actions = {
    keep,
    undo,
    retry,
    wait: () => go('W'),
    restart,
    tip,
    next: () => openRoom(index + 1),
  };
  for (const [id, action] of Object.entries(actions))
    $(id).onclick = () => {
      action();
      if (!now().solved) $('board').focus({ preventScroll: true });
    };
}
