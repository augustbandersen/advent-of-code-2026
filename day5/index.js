const response = await fetch("input.txt");
const text = await response.text();

const buttons = text.trim().split(/\s+/).map(label => label.slice(1, -1));

function pressButton(value, button) {
    //append
    if (/^\d+$/.test(button)) {
        return Number(`${value}${button}`);
    }

    //multiply
    if (button.startsWith("*")) {
        return value * Number(button.slice(1));
    }

    //divide and round down
    if (button.startsWith("/")) {
        return Math.floor(value / Number(button.slice(1)));
    }

    //replace
    if (button.includes("->")) {
        const [from, to] = button.split("->");
        return Number(String(value).replaceAll(from, to));
    }

    //coctal 
    if (button === "oct") {
        return Number(value.toString(8));
    }

    //backspace
    if (button === "bksp") {
        return Math.floor(value / 10);
    }
}

let reachable = new Set([0]);

for (let press = 0; press < 3; press++) {
    const next = new Set(reachable);

    for (const value of reachable) {
        for (const button of buttons) {
            next.add(pressButton(value, button));
        }
    }

    reachable = next;
}

let total = 0;
for (const value of reachable) {
    total += value;
}

console.log(total); 
//part1: 22743

const reachablePartTwo = new Set([0]);
let totalPartTwo = 0;

for (const value of reachablePartTwo) {
  totalPartTwo += value;

  for (const button of buttons) {
    const result = pressButton(value, button);

    if (result <= 9999) {
      reachablePartTwo.add(result);
    }
  }
}

console.log(totalPartTwo); 
//part2: 42939414