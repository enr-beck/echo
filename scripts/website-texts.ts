/* What softcapgames.com says about the game. Numbers come from the code, so they are always right. */
import type { LanguageId } from '../src/lang/index.ts';
import type { Look } from '../src/look.ts';
import { ROOMS } from '../src/rooms.ts';
import type { ICONS } from './website-drawings.ts';

const rooms = ROOMS.length;

interface WebsiteTexts {
  /* On the start page of the website, too */
  text: string;
  facts: string[];
  /* Describes the first picture */
  alt: string;
  features: { icon: keyof typeof ICONS; title: string; text: string }[];
  /* Captions of the pictures in the size of a phone */
  screens: { start: string; echo: string; caught: string; rooms: string };
  gallery: { title: string; text: string };
  /* The page leads through a door into each look. Their names come from the game */
  looks: { title: string; text: string; tag: (n: number, all: number) => string } & Record<
    Look,
    string
  >;
  /* Describes the picture of the doors */
  doors: Record<Look, string>;
}

export const texts: Record<LanguageId, WebsiteTexts> = {
  de: {
    text: 'Jeder Versuch kann als Echo zurückbleiben. Es wiederholt deine Schritte, hält Türen auf und lenkt Wächter ab. So löst du jeden Raum zusammen mit deinen früheren Ichs.',
    facts: ['Rundenbasiertes Rätselspiel', 'Allein', `${rooms} Räume`],
    alt: 'Ein Raum von oben: Echos stehen auf drei Platten und halten die Türen auf, der Wächter ist abgelenkt, und die Spielfigur geht zum Ausgang.',
    features: [
      {
        icon: 'team',
        title: 'Du bist dein eigenes Team',
        text: 'Behalte einen Versuch, und er läuft beim nächsten Mal Schritt für Schritt mit. Jeder Raum erlaubt nur so viele Echos, wie du wirklich brauchst.',
      },
      {
        icon: 'failing',
        title: 'Auch Scheitern hilft',
        text: 'Hat dich ein Wächter erwischt? Behalte den Versuch. Solange er mit deinem Echo beschäftigt ist, kommst du vorbei.',
      },
      {
        icon: 'time',
        title: 'Zeit zum Nachdenken',
        text: 'Es passiert nur etwas, wenn du ziehst oder wartest. Einzelne Schritte und das letzte Echo kannst du zurücknehmen.',
      },
      {
        icon: 'things',
        title: 'Türen, Platten, Schalter, Wächter',
        text: 'Platten halten Türen nur auf, solange jemand darauf steht. Schalter öffnen die einen Türen und schließen die anderen.',
      },
      {
        icon: 'tips',
        title: 'Tipps in zwei Stufen',
        text: 'Ein Tipp gibt dir erst einen Denkanstoß und dann, wenn du willst, die Lösung Schritt für Schritt.',
      },
      {
        icon: 'offline',
        title: 'Auch ohne Netz',
        text: 'Das Spiel lässt sich als App installieren. Du spielst mit der Tastatur, mit Knöpfen oder durch Wischen.',
      },
    ],
    screens: {
      start: 'Du und deine früheren Ichs',
      echo: 'Zwei Echos halten die Tür auf',
      caught: 'Erwischt, aber nicht umsonst',
      rooms: 'Alle Räume, und drei Looks zur Auswahl',
    },
    gallery: {
      title: 'Räume, die Teamarbeit brauchen',
      text: 'Jeder Raum lässt sich lösen, aber keiner ohne Echos.',
    },
    looks: {
      title: 'Drei Looks, ein Spiel',
      text: 'Auf dem Startbildschirm wählst du, wie das Spiel aussieht. Die Räume bleiben dieselben.',
      tag: (n, all) => `Look ${n} von ${all}`,
      light: 'Warmes Licht fällt durch die Tür, und deine Echos stehen hinter dir Schlange.',
      night: 'Alles ist dunkel. Nur du, deine Echos und der Ausgang leuchten.',
      print: 'Knallige Farben wie auf einem Plakat, bei dem jeder Druck etwas verrutscht ist.',
    },
    doors: {
      light:
        'Die Spielfigur steht im Licht einer offenen Tür, links und rechts von ihr vier Echos.',
      night:
        'Ein dunkler Gang aus vielen Bögen. Am hellen Ausgang leuchten die Spielfigur und drei Echos.',
      print:
        'Die Spielfigur und zwei Echos als übereinander gedruckte Formen in Blau, Pink und Gelb.',
    },
  },
  en: {
    text: 'Every attempt can stay behind as an echo. It repeats your steps, holds doors open and distracts guards. That is how you solve each room together with your earlier selves.',
    facts: ['Turn-based puzzle game', 'Single-player', `${rooms} rooms`],
    alt: 'A room from above: echoes stand on three plates and hold the doors open, the guard is distracted, and the player heads for the exit.',
    features: [
      {
        icon: 'team',
        title: 'You are your own team',
        text: 'Keep an attempt, and it walks along step by step the next time. Every room only allows as many echoes as you really need.',
      },
      {
        icon: 'failing',
        title: 'Failing helps, too',
        text: 'Did a guard catch you? Keep the attempt. While the guard is busy with your echo, you can get past.',
      },
      {
        icon: 'time',
        title: 'Time to think',
        text: 'Things only happen when you move or wait. You can take back single steps and the last echo.',
      },
      {
        icon: 'things',
        title: 'Doors, plates, switches, guards',
        text: 'Plates only hold doors open while someone stands on them. Switches open some doors and close others.',
      },
      {
        icon: 'tips',
        title: 'Tips in two stages',
        text: 'A tip first gives you an idea and then, if you want, the solution step by step.',
      },
      {
        icon: 'offline',
        title: 'Offline, too',
        text: 'You can install the game as an app. Play with the keyboard, with buttons or by swiping.',
      },
    ],
    screens: {
      start: 'You and your earlier selves',
      echo: 'Two echoes hold the door open',
      caught: 'Caught, but not in vain',
      rooms: 'All rooms, and three looks to choose from',
    },
    gallery: {
      title: 'Rooms that need teamwork',
      text: 'Every room can be solved, but none without echoes.',
    },
    looks: {
      title: 'Three looks, one game',
      text: 'On the start screen, you choose what the game looks like. The rooms stay the same.',
      tag: (n, all) => `Look ${n} of ${all}`,
      light: 'Warm light falls through the door, and your echoes queue up behind you.',
      night: 'Everything is dark. Only you, your echoes and the exit glow.',
      print: 'Bright colours as on a poster, where every print has slipped a little.',
    },
    doors: {
      light:
        'The player stands in the light of an open door, with four echoes to the left and right.',
      night: 'A dark passage of many arches. The player and three echoes glow at the bright exit.',
      print:
        'The player and two echoes as shapes printed on top of each other in blue, pink and yellow.',
    },
  },
};
