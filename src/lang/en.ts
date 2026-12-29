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
    switch:
      'A switch flips as soon as someone steps on it, and then stays that way. It opens all closed doors with its sign and closes all open ones. Guards do not set it off.',
    guard:
      'Guards run towards the nearest one they see in a straight line. A guard who catches an echo is busy.',
  },
  chapters: { echoes: 'Echoes', switches: 'Switches' },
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
    shift: {
      name: 'First here, then there',
      hint: 'The first door needs two echoes, but only until you are through. Then one of them can go to the other plate. Let it wait a few steps first.',
    },
    bait: { name: 'Bait', hint: 'Even an attempt that ends at the guard can be useful.' },
    behind: {
      name: 'Behind the door',
      hint: 'One holds the door open, one makes a sacrifice.',
    },
    last: { name: 'All together', hint: 'Three doors, one guard and four echoes.' },
    swap: {
      name: 'Back and forth',
      hint: 'When one door opens, the other one closes. An echo can flip the switch a second time.',
    },
    errand: {
      name: 'The detour',
      hint: 'The switch is far away from the exit, and the way there needs a plate.',
    },
    cross: {
      name: 'Crossed over',
      hint: 'Two switches and four doors. Keep an eye on which doors are open.',
    },
    lockout: {
      name: 'Locked out',
      hint: 'The guard has already seen you. Shut the door in front of it, but it will not stay shut forever.',
    },
    relay: {
      name: 'Relay race',
      hint: 'A switch, a plate and a guard. Every echo has its moment.',
    },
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
