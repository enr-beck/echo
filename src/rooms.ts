/* The rooms. Names and hints are in src/lang/ under the same id. Solved rooms are saved under it, so it
   must not change.
   # wall, . floor, S start, X exit, G guard, a b c plates, A B C the doors that belong to them */

export interface Plan {
  id: string;
  /* How many echoes may be kept */
  echoes: number;
  map: readonly string[];
}

export const ROOMS = [
  {
    id: 'door',
    echoes: 1,
    map: ['###########', '#S..#.....#', '#...#.....#', '#.a.A...X.#', '#...#.....#', '###########'],
  },
  {
    id: 'three',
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
    id: 'bait',
    echoes: 1,
    map: ['#############', '###S#########', '###.#########', '#........G.X#', '#############'],
  },
  {
    id: 'behind',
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
] as const satisfies readonly Plan[];

export type RoomId = (typeof ROOMS)[number]['id'];
