const response = await fetch("input.txt");
const text = await response.text();
const barcodes = text.split("\n").filter(Boolean);
console.log(barcodes);

function minInstructions(barcode) {
  for (let length = 1; length < barcode.length; length++) {
    const pattern = Array(length).fill(null);
    let matches = true;

    for (let i = 0; i < barcode.length; i++) {
      const color = barcode[i];
      if (color === "?") continue;

      const slot = i % length;
      if (pattern[slot] !== null && pattern[slot] !== color) {
        matches = false;
        break;
      }

      pattern[slot] = color;
    }

    if (matches) return length;
  }

  return barcode.length;
}

let total = 0;
for (const barcode of barcodes) {
  total += minInstructions(barcode);
}

console.log(total); 
//part1: 7904

const giantBarcode = text.replace(/\s/g, "");
const partTwo = minInstructions(giantBarcode);

console.log(partTwo); //1613