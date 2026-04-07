let N = parseInt(prompt("Enter N:"));
let seed = parseInt(prompt("Enter seed:"));

let current = N;

for (let i = 0; i < 3; i++) {
    if (current % 2 === 0) {
        current = current / 2 + seed;
    } else {
        current = current * 3 - seed;
    }
}

let numStr = current.toString();

if (current >= 100 && current <= 999 && numStr[1] == seed) {
    alert("YES, " + current);
} else {
    alert("NO, " + current);
}