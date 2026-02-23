// Take input from user
let user = prompt("Enter a number");
let n = Number(user);

// Create array from 1 to n
let num = [];
for (let i = 1; i <= n; i++) {
    num.push(i);
}

console.log("Array:", num);

// Calculate sum using reduce
let sum = num.reduce((a, b) => {
    return a + b;
}, 0);

console.log("Sum:", sum);
