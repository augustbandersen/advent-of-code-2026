const response = await fetch("input.txt");
const text = await response.text();
const regions = text.trim().split(/\r?\n\s*\r?\n/);
const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

function movesToShelter(grid, startRow, startCol) {
  const queue = [[startRow, startCol, 0]];
  const visited = new Set([`${startRow},${startCol}`]);

  for (let i = 0; i < queue.length; i++) {
    const [row, col, moves] = queue[i];
    if (grid[row][col] === "S") return moves;

    for (const [dr, dc] of directions) {
      const nextRow = row + dr;
      const nextCol = col + dc;
      const tile = grid[nextRow]?.[nextCol];
      const key = `${nextRow},${nextCol}`;

      if (tile === undefined || tile === "#" || visited.has(key)) continue;

      visited.add(key);
      queue.push([nextRow, nextCol, moves + 1]);
    }
  }

  throw new Error("no reachable shelter");
}

let product = 1;

for (const region of regions) {
  const grid = region.split(/\r?\n/);
  let regionMoves = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (grid[row][col] === "@") {
        regionMoves += movesToShelter(grid, row, col);
      }
    }
  }

  product *= regionMoves;
}

console.log(product); 
//part1: 47145369600