/* The rooms. Names, hints and tips are in src/lang/ under the same id. Solved rooms are saved under it, so it
   must not change.
   # wall, . floor, S start, X exit, G guard, a b c plates, A B C the doors that belong to them,
   1 2 switches, D E their doors that start closed, O P those that start open */

export const CHAPTERS = ['echoes', 'switches'] as const;
export type Chapter = (typeof CHAPTERS)[number];

export interface Plan {
  id: string;
  chapter: Chapter;
  /* How many echoes may be kept */
  echoes: number;
  map: readonly string[];
}

export interface SolvedPlan extends Plan {
  /* The moves of each attempt, for the tips. All but the last one are kept as echoes. */
  solution: readonly string[];
}

export const ROOMS = [
  {
    id: 'door',
    chapter: 'echoes',
    echoes: 1,
    map: ['###########', '#S..#.....#', '#...#.....#', '#.a.A...X.#', '#...#.....#', '###########'],
    solution: ['RDD', 'RRDDRRRRR'],
  },
  {
    id: 'three',
    chapter: 'echoes',
    echoes: 2,
    map: [
      '#############',
      '#a....#.....#',
      '#.....#.....#',
      '#S....A...X.#',
      '#.....#.....#',
      '#a....#.....#',
      '#############',
    ],
    solution: ['UU', 'DD', 'RRRRRRRRR'],
  },
  {
    id: 'chain',
    chapter: 'echoes',
    echoes: 2,
    map: [
      '###############',
      '#S...#....#...#',
      '#....#....#...#',
      '#.a..A..b.B.X.#',
      '#....#....#...#',
      '###############',
    ],
    solution: ['RDD', 'RRRDDRRRR', 'RRRDDRRRRRRRR'],
  },
  {
    id: 'timing',
    chapter: 'echoes',
    echoes: 1,
    map: [
      '###############',
      '#a...#....#...#',
      '#....#....#...#',
      '#S...A....B.X.#',
      '#....#....#...#',
      '#b...#....#...#',
      '###############',
    ],
    solution: ['UUWWDDDD', 'RRRRRRRRRRR'],
  },
  {
    id: 'shift',
    chapter: 'echoes',
    echoes: 2,
    map: [
      '#############',
      '#a...#...#..#',
      '#....#...#..#',
      '#S...A...B.X#',
      '#....#...#..#',
      '#a..b#...#..#',
      '#############',
    ],
    solution: ['UU', 'DDWWRRR', 'RRRRRRRRRR'],
  },
  {
    id: 'bait',
    chapter: 'echoes',
    echoes: 1,
    map: ['#############', '###S#########', '###.#########', '#........G.X#', '#############'],
    solution: ['DDRRR', 'DDRRRRRRRR'],
  },
  {
    id: 'behind',
    chapter: 'echoes',
    echoes: 2,
    map: [
      '###############',
      '#S....#########',
      '#..a..#########',
      '#.....A...G.X.#',
      '#.....#########',
      '###############',
    ],
    solution: ['RRD', 'RRDDRRRR', 'RRDDWWRRRRRRRRR'],
  },
  {
    id: 'last',
    chapter: 'echoes',
    echoes: 4,
    map: [
      '#################',
      '#S..#...#....#..#',
      '#...#...#....#..#',
      '#.a.A.b.B..G.C.X#',
      '#...#...#....#..#',
      '#...#...#..c.#..#',
      '#################',
    ],
    solution: ['RDD', 'RRDDRRR', 'RRDDRRRRR', 'RRDDRRRRRRRRDD', 'RRDDWWWWRRRRRRRRRRRR'],
  },
  {
    id: 'swap',
    chapter: 'switches',
    echoes: 1,
    map: [
      '###############',
      '#S...#....#...#',
      '#.1..D....O.X.#',
      '#....#....#...#',
      '###############',
    ],
    solution: ['RDWWWLR', 'RRRDRRRRRRRR'],
  },
  {
    id: 'errand',
    chapter: 'switches',
    echoes: 2,
    map: [
      '#############',
      '#S..#.......#',
      '#.a.A.....1.#',
      '#...#########',
      '#...D...O.X.#',
      '#...#...#...#',
      '#############',
    ],
    solution: ['RD', 'RRDRRRRRRRWWWLR', 'DDDRRWWWWWRRRRWRRR'],
  },
  {
    id: 'cross',
    chapter: 'switches',
    echoes: 2,
    map: [
      '################',
      '#S..#..#..#..#.#',
      '#.1.D..P..O..EX#',
      '#.2.#..#..#..#.#',
      '################',
    ],
    solution: ['RDWWWWLR', 'DDWWWWWWWR', 'RRDRRRRRRRRRRR'],
  },
  {
    id: 'lockout',
    chapter: 'switches',
    echoes: 1,
    map: [
      '###############',
      '#S....O...G...#',
      '#.1...#.......#',
      '#.....#########',
      '#.....D....O.X#',
      '###############',
    ],
    solution: ['RDWWWWWWWLR', 'DDDRRRRRRRRRRRR'],
  },
  {
    id: 'relay',
    chapter: 'switches',
    echoes: 2,
    map: [
      '###################',
      '#S..#....#....#...#',
      '#.1.D..a.O..G.A.X.#',
      '#...#....#....#...#',
      '###################',
    ],
    solution: ['RDWLRWWWWWWWLR', 'RRDWWWWWWWWWWWWRRRR', 'RRDRRWRURRDRRRURRWDRRR'],
  },
] as const satisfies readonly SolvedPlan[];

export type RoomId = (typeof ROOMS)[number]['id'];
