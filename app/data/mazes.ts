const maps = [
  [
    '#######',
    '#S....#',
    '#.###.#',
    '#.#...#',
    '#.#.#.#',
    '#...#F#',
    '#######',
  ],
  [
    '#########',
    '#S#.....#',
    '#.#.###.#',
    '#.#.#...#',
    '#.#.#.#.#',
    '#...#.#.#',
    '###.#.#.#',
    '#.....#F#',
    '#########',
  ],
  [
    '###########',
    '#S..#.....#',
    '#.#.#.###.#',
    '#.#...#...#',
    '#.###.#.#.#',
    '#.....#.#.#',
    '#####.#.#.#',
    '#.......#F#',
    '###########',
  ],
]

export interface MazeCell {
  x: number
  y: number
  wall: boolean
  start: boolean
  goal: boolean
}

export function mazeRows(level: number): MazeCell[][] {
  const map = maps[Math.min(maps.length, Math.max(1, level)) - 1] ?? maps[0]!
  return map.map((row, y) => [...row].map((cell, x) => ({
    x,
    y,
    wall: cell === '#',
    start: cell === 'S',
    goal: cell === 'F',
  })))
}

export function mazeStart(rows: MazeCell[][]): { x: number, y: number } {
  for (const row of rows) {
    for (const cell of row) {
      if (cell.start) return { x: cell.x, y: cell.y }
    }
  }
  return { x: 1, y: 1 }
}
