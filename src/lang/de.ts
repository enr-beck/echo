/* German texts. Their structure is the model for all other languages. */
const de = {
  locale: 'de-DE',
  name: 'Deutsch',
  title: 'Ich war schon hier',
  start: {
    intro:
      'Jeder Versuch kann als Echo zurückbleiben. Es wiederholt deine Schritte, hält Türen auf und lenkt Wächter ab. Löse jeden Raum zusammen mit deinen früheren Ichs.',
    play: 'Spielen',
    next: (n: number) => `Weiter mit Raum ${n}`,
    language: 'Sprache',
    look: 'Look',
    looks: { light: 'Lichtspalt', night: 'Nachts im Museum', print: 'Doppeldruck' },
    progress: (n: number, all: number) => `${n} von ${all} Räumen gelöst`,
    room: (n: number, name: string, solved: boolean) =>
      solved ? `Raum ${n}: ${name}, gelöst` : `Raum ${n}: ${name}`,
    version: (v: string) => `Version ${v}`,
  },
  game: {
    home: 'Zum Start',
    room: (n: number, name: string) => `${n}. ${name}`,
    board: (name: string) => `Spielfeld: ${name}`,
    echoes: (kept: number, all: number) => `Echos: ${kept} von ${all} behalten`,
    step: (n: number) => `Schritt ${n}`,
    keep: 'Echo behalten',
    wait: 'Warten',
    waitKey: 'Leertaste',
    undo: 'Schritt zurück',
    takeBack: 'Echo zurück',
    retry: 'Versuch neu',
    restart: 'Raum neu',
    next: 'Nächster Raum',
    solved: 'Geschafft!',
    allSolved: 'Geschafft! Das war der letzte Raum.',
    caught: 'Erwischt! Auch dieser Versuch kann ein Echo werden.',
    caughtLast: 'Erwischt! Versuch es noch einmal.',
  },
  tips: {
    idea: 'Tipp',
    solution: 'Lösung zeigen',
    more: 'Mehr zeigen',
    fromStart: 'Die Lösung beginnt ohne Echos. Hast du schon welche, fang mit „Raum neu“ an.',
    attempt: (n: number, way: string) => `Echo ${n}: ${way}. Dann „Echo behalten“.`,
    last: (way: string) => `Zum Schluss: ${way}.`,
    step: (n: number, move: string) => `${n}× ${move}`,
    moves: { L: 'links', R: 'rechts', U: 'hoch', D: 'runter', W: 'warten' },
  },
  result: {
    label: 'Dein Ergebnis zum Teilen',
    copy: 'Ergebnis kopieren',
    copied: 'Kopiert',
    text: (room: string, echoes: number, steps: number, tips: number) =>
      `Ich war schon hier, Raum ${room}\n${echoes === 1 ? '1 Echo' : `${echoes} Echos`}, ${steps} Schritte, ${tips ? (tips === 1 ? '1 Tipp' : `${tips} Tipps`) : 'ohne Tipp'}`,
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
      tip: 'Geh auf die runde Platte und behalte den Versuch. Dein Echo läuft dann dorthin, und die Tür bleibt offen.',
    },
    three: {
      name: 'Zu dritt',
      hint: 'Zwei Platten mit demselben Zeichen müssen gleichzeitig gedrückt sein.',
      tip: 'Schick je ein Echo auf die beiden Platten. Du selbst gehst geradeaus durch die Tür.',
    },
    chain: {
      name: 'Kettenreaktion',
      hint: 'Echos können sich auch gegenseitig Türen aufhalten.',
      tip: 'Das erste Echo hält die Tür mit dem Kreis auf. Das zweite geht dort hindurch und stellt sich auf die Platte mit dem Quadrat.',
    },
    timing: {
      name: 'Ein Echo, zwei Aufgaben',
      hint: 'Nur ein Echo. Es muss zur richtigen Zeit die Platte wechseln, also plane Wartezeit ein.',
      tip: 'Geh auf die Platte mit dem Kreis, warte dort kurz und geh dann auf die mit dem Quadrat. Erst danach behältst du das Echo.',
    },
    shift: {
      name: 'Erst hier, dann dort',
      hint: 'Die erste Tür braucht zwei Echos, aber nur, bis du durch bist. Danach kann eins davon zur anderen Platte gehen. Lass es vorher ein paar Schritte warten.',
      tip: 'Das erste Echo bleibt oben auf der Platte mit dem Kreis. Das zweite wartet unten auf der anderen und geht dann nach rechts zum Quadrat.',
    },
    bait: {
      name: 'Köder',
      hint: 'Auch ein Versuch, der beim Wächter endet, kann nützlich sein.',
      tip: 'Lauf dem Wächter absichtlich in die Arme und behalte den Versuch. Solange er mit dem Echo beschäftigt ist, kommst du an ihm vorbei.',
    },
    behind: {
      name: 'Hinter der Tür',
      hint: 'Einer hält die Tür auf, einer opfert sich.',
      tip: 'Das zweite Echo läuft durch die Tür zum Wächter. Geh selbst erst durch, wenn er es gefangen hat.',
    },
    last: {
      name: 'Alle zusammen',
      hint: 'Drei Türen, ein Wächter und vier Echos.',
      tip: 'Zwei Echos stehen auf den ersten beiden Platten, eines lenkt den Wächter ab. Das vierte geht an ihm vorbei zur Platte mit dem Dreieck.',
    },
    swap: {
      name: 'Hin und her',
      hint: 'Geht die eine Tür auf, geht die andere zu. Ein Echo kann den Schalter ein zweites Mal umlegen.',
      tip: 'Das Echo legt den Schalter um, wartet, tritt zur Seite und wieder darauf. In der Zwischenzeit gehst du durch die erste Tür.',
    },
    errand: {
      name: 'Der Umweg',
      hint: 'Der Schalter liegt weit weg vom Ausgang, und der Weg dorthin braucht eine Platte.',
      tip: 'Das erste Echo hält die Tür mit dem Kreis auf, das zweite legt den Schalter um und später noch einmal. Du selbst wartest vor der unteren Tür.',
    },
    cross: {
      name: 'Über Kreuz',
      hint: 'Zwei Schalter und vier Türen. Achte darauf, welche Türen gerade offen sind.',
      tip: 'Ein Echo für jeden Schalter. Den mit der Raute legt es zweimal um, den mit dem Kreuz nur einmal, und zwar erst, wenn du durch die zweite Tür bist.',
    },
    lockout: {
      name: 'Ausgesperrt',
      hint: 'Der Wächter hat dich schon gesehen. Schließ die Tür vor ihm, aber sie bleibt nicht für immer zu.',
      tip: 'Das Echo legt den Schalter sofort um und sperrt den Wächter aus. Sobald du durch die Tür unten links bist, legt es ihn noch einmal um.',
    },
    relay: {
      name: 'Staffellauf',
      hint: 'Schalter, Platte und Wächter. Jedes Echo hat seinen Moment.',
      tip: 'Ein Echo bedient nur den Schalter, das andere geht erst spät zur Platte. Den Wächter lockst du selbst in den mittleren Teil und läufst um ihn herum.',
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
  /* Only in the app that was installed from the old address, see src/move */
  move: {
    title: 'Ich bin jetzt woanders',
    text: 'Das Spiel hat eine neue Adresse. Öffne sie hier, dann kommt dein Fortschritt mit. Danach kannst du es dort neu installieren und diese App löschen.',
    iphone:
      'Auf iPhone und iPad fängt eine neu installierte App von vorn an. Dort bleibt der Fortschritt im Browser.',
  },
  legal: { imprint: 'Impressum', privacy: 'Datenschutz' },
};

export default de;
export type Texts = typeof de;
