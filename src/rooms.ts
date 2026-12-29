/* The rooms. Names and hints are in src/lang/ under the same id. Solved rooms are saved under it, so it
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

export const ROOMS = [
  {
    id: 'door',
    chapter: 'echoes',
    echoes: 1,
    map: ['###########', '#S..#.....#', '#...#.....#', '#.a.A...X.#', '#...#.....#', '###########'],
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
  },
  {
    id: 'bait',
    chapter: 'echoes',
    echoes: 1,
    map: ['#############', '###S#########', '###.#########', '#........G.X#', '#############'],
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
  },
] as const satisfies readonly Plan[];

export type RoomId = (typeof ROOMS)[number]['id'];
