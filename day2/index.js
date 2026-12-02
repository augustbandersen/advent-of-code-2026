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