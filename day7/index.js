const response = await fetch("input.txt");
const text = await response.text();

const instructions = new Map();
const allRules = [];

for (const line of text.split(/\r?\n/)) {
  if (!line.trim()) continue;

  const [name, , ...rule] = line.trim().split(/\s+/);
  instructions.set(name, rule);
  allRules.push([name, rule]);
}

const resolved = new Map();

function findLocation(name) {
  if (resolved.has(name)) return resolved.get(name);

  const [type, arg1, arg2, arg3] = instructions.get(name);
  let position;

  if (type === "at") {
    position = arg1.split(",").map(Number);
  } else if (type === "between") {
    const [x1, y1] = findLocation(arg1);
    const [x2, y2] = findLocation(arg3);
    position = [(x1 + x2) / 2, (y1 + y2) / 2];
  } else {
    const [dx, dy] = type.split(",").map(Number);
    const [x, y] = findLocation(arg2);
    position = [x + dx, y + dy];
  }

  resolved.set(name, position);
  return position;
}

console.log(findLocation("SHOVEL").join(",")); 
//part1: 10599,11485

//part2 idk