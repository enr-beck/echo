/* German texts. Their structure is the model for all other languages. */
const de = {
  locale: 'de-DE',
  name: 'Deutsch',
  title: 'Echo',
  start: {
    intro:
      'Jeder Versuch kann als Echo zurückbleiben. Es wiederholt deine Schritte, hält Türen auf und lenkt Wächter ab. Löse jeden Raum zusammen mit deinen früheren Ichs.',
    play: 'Spielen',
    language: 'Sprache',
    progress: (n: number, all: number) => `${n} von ${all} Räumen gelöst`,
    room: (n: number, name: string, solved: boolean) =>
      solved ? `Raum ${n}: ${name}, gelöst` : `Raum ${n}: ${name}`,
    version: (v: string) => `Version ${v}`,
  },
  game: {
    home: 'Zum Start',
    room: (n: number, name: string) => `${n}. ${name}`,
    board: (name: string) => `Spielfeld: ${name}`,
    status: (kept: number, all: number, steps: number) =>
      `Echos ${kept} von ${all}, Schritt ${steps}`,
    keep: 'Echo behalten (E)',
    wait: 'Warten (Leertaste)',
    undo: 'Schritt zurück (Z)',
    takeBack: 'Echo zurücknehmen (Z)',
    retry: 'Versuch neu (R)',
    restart: 'Raum neu',
    next: 'Nächster Raum',
    solved: 'Geschafft!',
    allSolved: 'Geschafft! Das war der letzte Raum.',
    caught: 'Erwischt! Auch dieser Versuch kann ein Echo werden.',
    caughtLast: 'Erwischt! Versuch es noch einmal.',
  },
  help: {
    title: 'So geht es',
    move: 'Bewege dich mit den Pfeiltasten oder WASD, oder wische über das Feld. Es passiert nur etwas, wenn du ziehst oder wartest.',
    echo: '„Echo behalten“ spult zurück zum Start. Dein Echo wiederholt dann jeden deiner Schritte und bleibt am Ende stehen. War es das falsche, nimm es am Start des nächsten Versuchs zurück.',
    door: 'Eine Tür ist offen, solange auf allen Platten mit ihrem Zeichen jemand steht.',
    switch:
      'Ein Schalter springt um, sobald jemand darauf tritt, und bleibt dann so. Er öffnet alle geschlossenen Türen mit seinem Zeichen und schließt alle offenen. Wächter lösen ihn nicht aus.',
    guard:
      'Wächter laufen auf den Nächsten zu, den sie in gerader Linie sehen. Wer ein Echo fängt, ist beschäftigt.',
  },
  chapters: { echoes: 'Echos', switches: 'Schalter' },
  rooms: {
    door: {
      name: 'Tür auf',
      hint: 'Die Tür schließt, sobald du die Platte verlässt. Stell dich darauf und behalte das als Echo.',
    },
    three: {
      name: 'Zu dritt',
      hint: 'Zwei Platten mit demselben Zeichen müssen gleichzeitig gedrückt sein.',
    },
    chain: {
      name: 'Kettenreaktion',
      hint: 'Echos können sich auch gegenseitig Türen aufhalten.',
    },
    timing: {
      name: 'Ein Echo, zwei Aufgaben',
      hint: 'Nur ein Echo. Es muss zur richtigen Zeit die Platte wechseln, also plane Wartezeit ein.',
    },
    shift: {
      name: 'Erst hier, dann dort',
      hint: 'Die erste Tür braucht zwei Echos, aber nur, bis du durch bist. Danach kann eins davon zur anderen Platte gehen. Lass es vorher ein paar Schritte warten.',
    },
    bait: {
      name: 'Köder',
      hint: 'Auch ein Versuch, der beim Wächter endet, kann nützlich sein.',
    },
    behind: { name: 'Hinter der Tür', hint: 'Einer hält die Tür auf, einer opfert sich.' },
    last: { name: 'Alle zusammen', hint: 'Drei Türen, ein Wächter und vier Echos.' },
    swap: {
      name: 'Hin und her',
      hint: 'Geht die eine Tür auf, geht die andere zu. Ein Echo kann den Schalter ein zweites Mal umlegen.',
    },
    errand: {
      name: 'Der Umweg',
      hint: 'Der Schalter liegt weit weg vom Ausgang, und der Weg dorthin braucht eine Platte.',
    },
    cross: {
      name: 'Über Kreuz',
      hint: 'Zwei Schalter und vier Türen. Achte darauf, welche Türen gerade offen sind.',
    },
    lockout: {
      name: 'Ausgesperrt',
      hint: 'Der Wächter hat dich schon gesehen. Schließ die Tür vor ihm, aber sie bleibt nicht für immer zu.',
    },
    relay: {
      name: 'Staffellauf',
      hint: 'Schalter, Platte und Wächter. Jedes Echo hat seinen Moment.',
    },
  },
  changelog: {
    title: 'Was ist neu?',
    back: 'Zurück',
    unread: 'Ungelesen',
    unreadCount: (n: number) => `${n} ungelesen`,
    today: 'Heute',
    yesterday: 'Gestern',
    newer: 'Neuere',
    older: 'Ältere',
    page: (n: number, all: number) => `Seite ${n} von ${all}`,
  },
  update: { text: 'Es gibt eine neue Version.', reload: 'Neu laden' },
  legal: { imprint: 'Impressum', privacy: 'Datenschutz' },
};

export default de;
export type Texts = typeof de;
