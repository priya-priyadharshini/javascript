let arr = [0, 1, 0, 3, 12];

let result = [];

// First push non-zero elements
for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
        result.push(arr[i]);
    }
}

// Then push zeros
for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {
        result.push(arr[i]);
    }
}

console.log(result);