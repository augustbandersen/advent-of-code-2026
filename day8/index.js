const response = await fetch("input.txt");
const text = await response.text();

const [seed, start, length] = text.trim()
  .split(/\r?\n/)
  .map(line => line.split(":")[1].trim());

const startIndex = Number(start) - 1;
const endIndex = startIndex + Number(length);
let letters = seed;

for (let step = 1; letters.length < endIndex; step++) {
  const from = step - 1;
  const chunk = letters.slice(from, from + step);
  letters += chunk.split("").reverse().join("");
}

console.log(letters.slice(startIndex, endIndex)); 
//part1: qvbdtwnjwqjdtwqv

function letterAt(index) {
  while (index >= seed.length) {
    const lettersNeeded = index - seed.length + 1;
    const step = Math.ceil((Math.sqrt(8 * lettersNeeded + 1) - 1) / 2);
    const lengthBeforeStep = seed.length + step * (step - 1) / 2;
    const offset = index - lengthBeforeStep;

    //trace letter back
    index = 2 * step - 2 - offset;
  }

  return seed[index];
}

const partTwoStart = startIndex + 100_000_000_000_000;
let password = "";

for (let i = 0; i < Number(length); i++) {
  password += letterAt(partTwoStart + i);
}

console.log(password); 
//part2: vbwtwnjvbdtqwnjv