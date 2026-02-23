/*************************************************
 * JAVASCRIPT ARRAYS – COMPLETE GUIDE
 *************************************************/

/*
1. Creating an Array
*/
console.log("1. Creating arrays");

let arr1 = [10, 20, 30, 40];
let arr2 = []; // empty array

console.log(arr1);
console.log(arr2);

/*
2. Accessing elements (0-based index)
*/
console.log("\n2. Accessing elements");

console.log(arr1[0]); // 10
console.log(arr1[2]); // 30

/*
3. Updating elements
*/
console.log("\n3. Updating elements");

arr1[1] = 25;
console.log(arr1);

/*
4. Array length
*/
console.log("\n4. Array length");

console.log(arr1.length);

/*
5. Looping through array (for loop)
*/
console.log("\n5. Looping using for");

for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
}

/*
6. for...of loop (BEST for values)
*/
console.log("\n6. for...of loop");

for (let value of arr1) {
    console.log(value);
}

/*
7. Adding elements
*/
console.log("\n7. Adding elements");

arr1.push(50);       // add at end
arr1.unshift(5);    // add at start
console.log(arr1);

/*
8. Removing elements
*/
console.log("\n8. Removing elements");

arr1.pop();          // remove last
arr1.shift();       // remove first
console.log(arr1);

/*
9. splice() – add/remove/replace
*/
console.log("\n9. splice()");

let companies = ["Bloomberg", "Microsoft", "Uber", "Google"];
companies.splice(2, 1, "Ola"); // replace Uber with Ola
console.log(companies);

/*
10. slice() – copy part of array (non-destructive)
*/
console.log("\n10. slice()");

let nums = [1, 2, 3, 4, 5];
let part = nums.slice(1, 4);
console.log(part);
console.log(nums);

/*
11. concat() – merge arrays
*/
console.log("\n11. concat()");

let a = [1, 2];
let b = [3, 4];
let merged = a.concat(b);
console.log(merged);

/*
12. indexOf() & includes()
*/
console.log("\n12. indexOf & includes");

console.log(merged.indexOf(3));   // 2
console.log(merged.includes(10)); // false

/*
13. map() – transform array
*/
console.log("\n13. map()");

let prices = [100, 200, 300];
let discounted = prices.map(p => p * 0.7);
console.log(discounted);

/*
14. filter() – select elements
*/
console.log("\n14. filter()");

let marks = [85, 40, 30, 90, 76];
let passed = marks.filter(m => m >= 40);
console.log(passed);

/*
15. reduce() – reduce to single value
*/
console.log("\n15. reduce()");

let total = marks.reduce((sum, m) => sum + m, 0);
console.log("Total =", total);

/*
16. sort() – sorting array
*/
console.log("\n16. sort()");

let numbers = [10, 5, 100, 20];
numbers.sort((x, y) => x - y); // ascending
console.log(numbers);

/*
17. reverse()
*/
console.log("\n17. reverse()");

numbers.reverse();
console.log(numbers);

/*
18. Arrays are mutable
*/
console.log("\n18. Arrays are mutable");

let ref = numbers;
ref[0] = 999;
console.log(numbers);

/*
19. Find max element
*/
console.log("\n19. Find max");

let max = Math.max(...numbers);
console.log("Max =", max);

/*
20. Real-world example – Average marks
*/
console.log("\n20. Average marks");

let scores = [85, 97, 44, 37, 76, 60];
let avg = scores.reduce((s, v) => s + v, 0) / scores.length;
console.log("Average =", avg);

/*************************************************
 * END OF ARRAYS
 *************************************************/
