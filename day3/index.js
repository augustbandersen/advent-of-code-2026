const response = await fetch("input.txt");
const text = await response.text();
const positions = text
  .split("\n")
  .filter(row => row.trim() !== "")
  .map(row => row.split(""));
console.log(positions);

let squareCount = 0;

for (let row = 0; row < positions.length; row++) {
  for (let col = 0; col < positions[row].length; col++) {
    if (positions[row][col] !== "#") continue;

    for (
      let size = 1;
      row + size < positions.length && col + size < positions[row].length;
      size++
    ) {
      const bottom = row + size;
      const right = col + size;

      if (
        positions[row][right] === "#" &&
        positions[bottom][col] === "#" &&
        positions[bottom][right] === "#"
      ) {
        squareCount++;
      }
    }
  }
}

console.log(squareCount);
//part 1: 283

//part 2: idk