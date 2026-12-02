const response = await fetch("input.txt");
const text = await response.text();
const ids = text.split("\n").filter(line => line.trim() !== "").map(Number);
console.log(ids);

let counts = {};
ids.forEach(ele => {
  counts[ele] = (counts[ele] || 0) + 1;
});
console.log(counts);

const sortedCounts = Object.entries(counts)
    .sort(([, countA], [, countB]) => countB - countA);

console.log(sortedCounts);

console.log(sortedCounts[0][0]*sortedCounts[1][0]*sortedCounts[2][0]);
//part 1: 76923790

let length = sortedCounts.length;
console.log(sortedCounts[length-1][0]*sortedCounts[length-2][0]*sortedCounts[length-3][0]);
///part 2: 117046800