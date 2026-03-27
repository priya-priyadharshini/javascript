// Spy Number

let num = 123;
let sum = 0;
let product = 1;

while (num > 0) {
    let digit = num % 10;

    sum = sum + digit;
    product = product * digit;

    num = Math.floor(num / 10);
}

if (sum === product) {
    console.log("Spy Number");
} else {
    console.log("Not a Spy Number");
}