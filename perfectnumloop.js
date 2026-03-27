// Perfect Number using while loop

let num = 6;
let i = 1;
let sum = 0;

while (i < num) {

    if (num % i === 0) {
        sum = sum + i;
    }

    i++;
}

if (sum === num) {
    console.log("Perfect Number");
} else {
    console.log("Not a Perfect Number");
}