const response = await fetch("input.txt");
const text = await response.text();

let acc = 2026n;

for (const line of text.trim().split(/\r?\n/)) {
  if (!line.trim()) continue;

  const [instruction, condition] = line.trim().split(" if acc ");

  if (condition) {
    const [operator, value] = condition.split(" ");
    const limit = BigInt(value);

    if (operator === "<" && acc >= limit) continue;
    if (operator === ">" && acc <= limit) continue;
  }

  const [left, , right] = instruction.slice("acc = ".length).split(" ");

  if (left === "acc") {
    acc += BigInt(right);
  } else {
    acc = BigInt(left) - acc;
  }
}

console.log(acc.toString()); 
//part1: 15206733