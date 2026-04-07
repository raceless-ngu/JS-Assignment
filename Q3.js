function isPalindrome(num) {
    let str = num.toString();
    let rev = str.split('').reverse().join('');
    return str === rev;
}

let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

let found = -1;

for (let X = 0; X <= 100000; X++) {
    let val = N + X;

    if (val % K === 0 && isPalindrome(val)) {
        found = X;
        break;
    }
}

alert(found);