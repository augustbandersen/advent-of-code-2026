const response = await fetch("input.txt");
const text = await response.text();
const chars = text.split('');
console.log(text);
console.log(chars);

const waypoint = ['r','o','y','g','b','v'];

let distance = 0;
let i = 0;
chars.forEach((char) => {
  do {
    if (i == 5) {
      i = 0;
    } else {
      i++;
    }
    distance++;
  } 
  while (char != waypoint[i])
});

console.log(distance);
//part 1: 3384

const remaining = chars;
const rearranged = [];
let distance2 = 0;
let j = 0;

while (remaining.length > 0) {
  //destinations from farthest to nearest.
  for (let steps = waypoint.length; steps >= 1; steps--) {
    const nextPosition = (j + steps) % waypoint.length;
    const color = waypoint[nextPosition];
    const index = remaining.indexOf(color);

    if (index === -1) continue;

    rearranged.push(color);
    remaining.splice(index, 1);
    distance2 += steps;
    j = nextPosition;
    break;
  }
}

console.log(rearranged.join(""));
console.log(distance2);
//part 2: 5587
