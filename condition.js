/*************************************************
 * JAVASCRIPT CONDITIONAL STATEMENTS – COMPLETE
 *************************************************/

/*
1️⃣ if statement
Used when you want to execute code only if a condition is true
*/
let age = 18;

if (age >= 18) {
    console.log("You are eligible to vote");
}

/*
2️⃣ if–else statement
Used when you have exactly two choices
*/
let number = 7;

if (number % 2 === 0) {
    console.log("Number is even");
} else {
    console.log("Number is odd");
}

/*
3️⃣ if–else if–else ladder
Used when there are multiple conditions
*/
let marks = 82;

if (marks >= 90) {
    console.log("Grade: A");
} else if (marks >= 75) {
    console.log("Grade: B");
} else if (marks >= 50) {
    console.log("Grade: C");
} else {
    console.log("Fail");
}

/*
4️⃣ Nested if
if statement inside another if
*/
let username = "admin";
let password = "1234";

if (username === "admin") {
    if (password === "1234") {
        console.log("Login successful");
    } else {
        console.log("Wrong password");
    }
} else {
    console.log("User not found");
}

/*
5️⃣ switch statement
Best used when comparing ONE variable with MANY fixed values
*/
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Invalid day");
}

/*
6️⃣ Ternary Operator (?:)
Short form of if–else
Syntax: condition ? value_if_true : value_if_false
*/
let score = 45;

let result = score >= 40 ? "Pass" : "Fail";
console.log(result);