/*************************************************
 * JAVASCRIPT LOOPS – COMPLETE GUIDE
 *************************************************/

/*
1️⃣ for loop
Used when number of iterations is known
*/
console.log("1️⃣ for loop");

for (let i = 1; i <= 5; i++) {
    console.log("i =", i);
}

/*
2️⃣ while loop
Used when condition is checked BEFORE execution
*/
console.log("\n2️⃣ while loop");

let count = 1;
while (count <= 5) {
    console.log("count =", count);
    count++;
}

/*
3️⃣ do-while loop
Executes AT LEAST ONCE, condition checked AFTER execution
*/
console.log("\n3️⃣ do-while loop");

let num = 1;
do {
    console.log("num =", num);
    num++;
} while (num <= 5);

/*
4️⃣ for...of loop
Used to iterate over arrays, strings, iterable objects
*/
console.log("\n4️⃣ for...of loop");

let arr = [10, 20, 30, 40];

for (let value of arr) {
    console.log("value =", value);
}

/*
5️⃣ for...in loop
Used to iterate over object keys (NOT recommended for arrays)
*/
console.log("\n5️⃣ for...in loop");

let student = {
    name: "Utsav",
    age: 22,
    branch: "ISE"
};

for (let key in student) {
    console.log(key, "=", student[key]);
}