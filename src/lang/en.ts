/* English texts, same structure as de.ts. */
import type { Texts } from './de.ts';

const en: Texts = {
  locale: 'en-GB',
  name: 'English',
  title: 'I Was Here Before Me',
  start: {
    intro:
      'Every attempt can stay behind as an echo. It repeats your steps, holds doors open and distracts guards. Solve each room together with your earlier selves.',
    play: 'Play',
    next: (n) => `Continue with room ${n}`,
    language: 'Language',
    look: 'Look',
    looks: { light: 'Ray of light', night: 'Night at the museum', print: 'Double print' },
    progress: (n, all) => `${n} of ${all} rooms solved`,
    room: (n, name, solved) => (solved ? `Room ${n}: ${name}, solved` : `Room ${n}: ${name}`),
    version: (v) => `Version ${v}`,
  },
  game: {
    home: 'To the start',
    room: (n, name) => `${n}. ${name}`,
    board: (name) => `Board: ${name}`,
    echoes: (kept, all) => `Echoes: ${kept} of ${all} kept`,
    step: (n) => `Step ${n}`,
    keep: 'Keep echo',
    wait: 'Wait',
    waitKey: 'space bar',
    undo: 'Step back',
    takeBack: 'Undo echo',
    retry: 'Retry attempt',
    restart: 'Restart room',
    next: 'Next room',
    solved: 'Solved!',
    allSolved: 'Solved! That was the last room.',
    caught: 'Caught! Even this attempt can become an echo.',
    caughtLast: 'Caught! Try again.',
  },
  tips: {
    idea: 'Tip',
    solution: 'Show solution',
    more: 'Show more',
    fromStart:
      'The solution starts without echoes. If you already have some, begin with “Restart room”.',
    attempt: (n, way) => `Echo ${n}: ${way}. Then “Keep echo”.`,
    last: (way) => `Finally: ${way}.`,
    step: (n, move) => `${n}× ${move}`,
    moves: { L: 'left', R: 'right', U: 'up', D: 'down', W: 'wait' },
  },
  result: {
    label: 'Your result to share',
    copy: 'Copy result',
    copied: 'Copied',
    text: (room, echoes, steps, tips) =>
      `I Was Here Before Me, room ${room}\n${echoes === 1 ? '1 echo' : `${echoes} echoes`}, ${steps} steps, ${tips ? (tips === 1 ? '1 tip' : `${tips} tips`) : 'no tips'}`,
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
      tip: 'Step on the round plate and keep the attempt. Your echo then goes there, and the door stays open.',
    },
    three: {
      name: 'Three of you',
      hint: 'Two plates with the same sign have to be pressed at the same time.',
      tip: 'Send one echo to each of the two plates. You go straight ahead through the door.',
    },
    chain: {
      name: 'Chain reaction',
      hint: 'Echoes can hold doors open for each other, too.',
      tip: 'The first echo holds the door with the circle open. The second one walks through it and stands on the plate with the square.',
    },
    timing: {
      name: 'One echo, two jobs',
      hint: 'Only one echo. It has to change plates at the right time, so plan some waiting.',
      tip: 'Step on the plate with the circle, wait there for a moment and then go to the one with the square. Only then keep the echo.',
    },
    shift: {
      name: 'First here, then there',
      hint: 'The first door needs two echoes, but only until you are through. Then one of them can go to the other plate. Let it wait a few steps first.',
      tip: 'The first echo stays on the plate with the circle at the top. The second one waits on the other at the bottom and then goes right to the square.',
    },
    bait: {
      name: 'Bait',
      hint: 'Even an attempt that ends at the guard can be useful.',
      tip: 'Run into the guard on purpose and keep the attempt. While it is busy with the echo, you get past it.',
    },
    behind: {
      name: 'Behind the door',
      hint: 'One holds the door open, one makes a sacrifice.',
      tip: 'The second echo runs through the door to the guard. Wait until the echo is caught before you go through yourself.',
    },
    last: {
      name: 'All together',
      hint: 'Three doors, one guard and four echoes.',
      tip: 'Two echoes stand on the first two plates, one distracts the guard. The fourth walks past it to the plate with the triangle.',
    },
    swap: {
      name: 'Back and forth',
      hint: 'When one door opens, the other one closes. An echo can flip the switch a second time.',
      tip: 'The echo flips the switch, waits, steps aside and back on it. Meanwhile you walk through the first door.',
    },
    errand: {
      name: 'The detour',
      hint: 'The switch is far away from the exit, and the way there needs a plate.',
      tip: 'The first echo holds the door with the circle open, the second one flips the switch and flips it again later. You wait in front of the lower door.',
    },
    cross: {
      name: 'Crossed over',
      hint: 'Two switches and four doors. Keep an eye on which doors are open.',
      tip: 'One echo for each switch. The one with the diamond is flipped twice, the one with the cross only once, and not before you are through the second door.',
    },
    lockout: {
      name: 'Locked out',
      hint: 'The guard has already seen you. Shut the door in front of it, but it will not stay shut forever.',
      tip: 'The echo flips the switch at once and locks the guard out. As soon as you are through the lower left door, it flips the switch again.',
    },
    relay: {
      name: 'Relay race',
      hint: 'A switch, a plate and a guard. Every echo has its moment.',
      tip: 'One echo only works the switch, the other one goes to the plate late. You lure the guard into the middle part yourself and walk around it.',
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
  /* Only in the app that was installed from the old address, see src/move */
  move: {
    title: 'I am somewhere else now',
    text: 'The game has a new address. Open it here, and your progress comes along. You can then install it there again and delete this app.',
    iphone:
      'On iPhone and iPad, a newly installed app starts from the beginning. The progress stays in the browser there.',
  },
  legal: { imprint: 'Imprint', privacy: 'Privacy' },
};

export default en;
