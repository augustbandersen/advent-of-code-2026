const response = await fetch("input.txt");
const text = await response.text();
const graph = new Map();

function connect(from, to) {
  if (!graph.has(from)) graph.set(from, new Set());
  graph.get(from).add(to);
}

for (const line of text.trim().split(/\s+/)) {
  const [light, neighbors] = line.split("-");

  for (const neighbor of neighbors.split(",")) {
    connect(light, neighbor);
    connect(neighbor, light);
  }
}

function distancesFrom(start) {
  const distances = new Map([[start, 0]]);
  const queue = [start];

  for (let i = 0; i < queue.length; i++) {
    const light = queue[i];

    for (const neighbor of graph.get(light)) {
      if (distances.has(neighbor)) continue;

      distances.set(neighbor, distances.get(light) + 1);
      queue.push(neighbor);
    }
  }

  return distances;
}

const width = Math.sqrt(graph.size);
const corners = [...graph.keys()].filter(light => graph.get(light).size === 2);
const cornerDistances = corners.map(distancesFrom);

const center = [...graph.keys()].find(light =>
  cornerDistances.every(distances => distances.get(light) === width - 1)
);

console.log(center); 
//part1: 1196


const fromFirst = cornerDistances[0];
const fromAdjacent = cornerDistances.find(
  distances => distances.get(corners[0]) === width - 1
);

function gridPosition(light) {
  const distance = fromFirst.get(light);
  const x = (distance - fromAdjacent.get(light) + width - 1) / 2;
  return [x, distance - x];
}

function placeLight(target) {
  for (const swap of [false, true]) {
    for (const xSign of [1, -1]) {
      for (const ySign of [1, -1]) {
        function orient(light) {
          const [x, y] = gridPosition(light);
          return [xSign * (swap ? y : x), ySign * (swap ? x : y)];
        }

        //shift the grid
        const [x1, y1] = orient("1");
        const offsetX = 47 - x1;
        const offsetY = 30 - y1;

        function place(light) {
          const [x, y] = orient(light);
          return [x + offsetX, y + offsetY];
        }

        const [x2, y2] = place("2");
        const [x3, y3] = place("3");

        if (x2 === 29 && y2 === 59 && x3 === 56 && y3 === 35) {
          return place(target);
        }
      }
    }
  }
}

console.log(placeLight("2026").join(",")); 
//part2: 46,40