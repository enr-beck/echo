/* English texts, same structure as de.ts. */
import type { Texts } from './de.ts';

const en: Texts = {
  locale: 'en-GB',
  name: 'English',
  title: 'Echo',
  start: {
    intro:
      'Every attempt can stay behind as an echo. It repeats your steps, holds doors open and distracts guards. Solve each room together with your earlier selves.',
    play: 'Play',
    language: 'Language',
    progress: (n, all) => `${n} of ${all} rooms solved`,
    room: (n, name, solved) => (solved ? `Room ${n}: ${name}, solved` : `Room ${n}: ${name}`),
    version: (v) => `Version ${v}`,
  },
  game: {
    home: 'To the start',
    room: (n, name) => `${n}. ${name}`,
    board: (name) => `Board: ${name}`,
    status: (kept, all, steps) => `Echoes ${kept} of ${all}, step ${steps}`,
    keep: 'Keep echo (E)',
    wait: 'Wait (space bar)',
    undo: 'Step back (Z)',
    takeBack: 'Take back echo (Z)',
    retry: 'Retry attempt (R)',
    restart: 'Restart room',
    next: 'Next room',
    solved: 'Solved!',
    allSolved: 'Solved! That was the last room.',
    caught: 'Caught! Even this attempt can become an echo.',
    caughtLast: 'Caught! Try again.',
  },
  help: {
    title: 'How to play',
    move: 'Move with the arrow keys or WASD, or swipe across the board. Things only happen when you move or wait.',
    echo: '“Keep echo” rewinds to the start. Your echo then repeats each of your steps and stays where it ends. If it was the wrong one, take it back at the start of your next attempt.',
    door: 'A door is open as long as someone stands on every plate with its sign.',
    guard:
      'Guards run towards the nearest one they see in a straight line. A guard who catches an echo is busy.',
  },
  rooms: {
    door: {
      name: 'Open the door',
      hint: 'The door closes as soon as you leave the plate. Stand on it and keep that as an echo.',
    },
    three: {
      name: 'Three of you',
      hint: 'Two plates with the same sign have to be pressed at the same time.',
    },
    chain: { name: 'Chain reaction', hint: 'Echoes can hold doors open for each other, too.' },
    timing: {
      name: 'One echo, two jobs',
      hint: 'Only one echo. It has to change plates at the right time, so plan some waiting.',
    },
    bait: { name: 'Bait', hint: 'Even an attempt that ends at the guard can be useful.' },
    behind: {
      name: 'Behind the door',
      hint: 'One holds the door open, one makes a sacrifice.',
    },
    last: { name: 'The last room', hint: 'Three doors, one guard and four echoes.' },
  },
  changelog: {
    title: 'What’s new?',
    back: 'Back',
    unread: 'Unread',
    unreadCount: (n) => `${n} unread`,
    today: 'Today',
    yesterday: 'Yesterday',
    newer: 'Newer',
    older: 'Older',
    page: (n, all) => `Page ${n} of ${all}`,
  },
  update: { text: 'There is a new version.', reload: 'Reload' },
  legal: { imprint: 'Imprint', privacy: 'Privacy' },
};

export default en;
