/*************************************************
 * JAVASCRIPT FUNCTIONS & METHODS – ESSENTIALS
 *************************************************/

/*
==============================
1. FUNCTION DECLARATION
==============================
Used to define reusable logic
*/
console.log("1. Function Declaration");

function add(a, b) {
    return a + b;
}

console.log(add(5, 3)); // 8

/*
==============================
2. FUNCTION EXPRESSION
==============================
Function stored in a variable
*/
console.log("\n2. Function Expression");

const multiply = function (a, b) {
    return a * b;
};

console.log(multiply(4, 5)); // 20

/*
==============================
3. ARROW FUNCTION (MOST USED)
==============================
Shorter syntax, commonly used
*/
console.log("\n3. Arrow Function");

const subtract = (a, b) => a - b;
console.log(subtract(10, 4)); // 6

/*
==============================
4. PARAMETERS & ARGUMENTS
==============================
*/
console.log("\n4. Parameters & Arguments");

function greet(name) {
    return "Hello " + name;
}

console.log(greet("Utsav"));

/*
==============================
5. RETURN STATEMENT
==============================
Returns value from function
*/
console.log("\n5. Return Statement");

function square(n) {
    return n * n;
}

console.log(square(6)); // 36

/*
==============================
6. DEFAULT PARAMETERS
==============================
Used when argument is missing
*/
console.log("\n6. Default Parameters");

function welcome(name = "Guest") {
    return "Welcome " + name;
}

console.log(welcome());
console.log(welcome("Aman"));

/*
==============================
7. CALLBACK FUNCTION (VERY IMPORTANT)
==============================
Function passed as argument
*/
console.log("\n7. Callback Function");

function calculate(a, b, operation) {
    return operation(a, b);
}

console.log(calculate(8, 2, add));       // 10
console.log(calculate(8, 2, subtract));  // 6

/*
==============================
8. STRING METHODS (ESSENTIAL)
==============================
*/
console.log("\n8. String Methods");

let str = "JavaScript";

console.log(str.length);
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.includes("Script"));
console.log(str.slice(0, 4));

/*
==============================
9. ARRAY METHODS (ESSENTIAL)
==============================
*/
console.log("\n9. Array Methods");

let arr = [1, 2, 3, 4, 5];

arr.push(6);     // add at end
arr.pop();       // remove last
arr.shift();     // remove first
arr.unshift(0);  // add at start

console.log(arr);

/*
==============================
10. map() – TRANSFORM ARRAY
==============================
*/
console.log("\n10. map()");

let doubled = arr.map(n => n * 2);
console.log(doubled);

/*
==============================
11. filter() – SELECT ELEMENTS
==============================
*/
console.log("\n11. filter()");

let evens = arr.filter(n => n % 2 === 0);
console.log(evens);

/*
==============================
12. reduce() – REDUCE TO SINGLE VALUE
==============================
*/
console.log("\n12. reduce()");

let sum = arr.reduce((total, n) => total + n, 0);
console.log(sum);

/*
==============================
13. OBJECT METHODS
==============================
*/
console.log("\n13. Object Methods");

let student = {
    name: "Utsav",
    age: 22,
    greet: function () {
        return "Hello, I am " + this.name;
    }
};

console.log(student.greet());

/*
==============================
14. MATH METHODS (ESSENTIAL)
==============================
*/
console.log("\n14. Math Methods");

console.log(Math.max(10, 20, 5));
console.log(Math.min(10, 20, 5));
console.log(Math.random());
console.log(Math.floor(4.7));
console.log(Math.ceil(4.2));

/*
==============================
15. REAL-WORLD FUNCTION EXAMPLE
==============================
*/
console.log("\n15. Real-world Example");

function countVowels(str) {
    let count = 0;
    for (const ch of str.toLowerCase()) {
        if ("aeiou".includes(ch)) {
            count++;
        }
    }
    return count;
}

console.log(countVowels("JavaScript")); // 3

/*************************************************
 * END OF FUNCTIONS & METHODS
 *************************************************/
