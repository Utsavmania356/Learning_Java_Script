/*************************************************
 * JAVASCRIPT STRINGS – COMPLETE GUIDE
 *************************************************/

/*
1️⃣ Creating Strings
*/
console.log("1️⃣ Creating strings");

let str1 = "Hello";
let str2 = 'World';
let str3 = `Hello World`; // Template literal

console.log(str1, str2, str3);

/*
2️⃣ String length
*/
console.log("\n2️⃣ String length");

let text = "JavaScript";
console.log(text.length);

/*
3️⃣ Accessing characters
*/
console.log("\n3️⃣ Accessing characters");

console.log(text[0]);       // J
console.log(text.charAt(1)); // a

/*
4️⃣ Strings are immutable
*/
console.log("\n4️⃣ Strings are immutable");

let word = "Hello";
word[0] = "Y";  // No effect
console.log(word); // Hello

/*
5️⃣ Converting case
*/
console.log("\n5️⃣ Converting case");

let name = "utsav";
console.log(name.toUpperCase());
console.log(name.toLowerCase());

/*
6️⃣ String concatenation
*/
console.log("\n6️⃣ String concatenation");

let firstName = "Utsav";
let lastName = "Mishra";

console.log(firstName + " " + lastName);
console.log(`${firstName} ${lastName}`); // Template literal

/*
7️⃣ substring(), slice(), substr()
*/
console.log("\n7️⃣ substring / slice / substr");

let msg = "JavaScript";

console.log(msg.substring(0, 4)); // Java
console.log(msg.slice(4, 10));    // Script
console.log(msg.substr(4, 6));    // Script (deprecated but asked in exams)

/*
8️⃣ Searching in string
*/
console.log("\n8️⃣ Searching in string");

let sentence = "I love JavaScript";

console.log(sentence.includes("love"));
console.log(sentence.indexOf("JavaScript"));
console.log(sentence.startsWith("I"));
console.log(sentence.endsWith("JavaScript"));

/*
9️⃣ Replacing content
*/
console.log("\n9️⃣ Replace content");

let line = "I like Java";
console.log(line.replace("Java", "JavaScript"));

/*
🔟 Trimming spaces
*/
console.log("\n🔟 Trim spaces");

let spaced = "   Hello World   ";
console.log(spaced.trim());

/*
1️⃣1️⃣ Splitting string
*/
console.log("\n1️⃣1️⃣ Split string");

let data = "HTML,CSS,JavaScript";
let arr = data.split(",");
console.log(arr);

/*
1️⃣2️⃣ Join array into string
*/
console.log("\n1️⃣2️⃣ Join array into string");

let joined = arr.join(" | ");
console.log(joined);

/*
1️⃣3️⃣ Comparing strings
*/
console.log("\n1️⃣3️⃣ Comparing strings");

let a = "apple";
let b = "banana";

console.log(a === b);
console.log(a.localeCompare(b)); // -1, 0, or 1

/*
1️⃣4️⃣ Repeat string
*/
console.log("\n1️⃣4️⃣ Repeat string");

console.log("JS ".repeat(3));

/*
1️⃣5️⃣ Escape characters
*/
console.log("\n1️⃣5️⃣ Escape characters");

console.log("Hello\nWorld");
console.log("She said \"JavaScript is awesome\"");

/*
1️⃣6️⃣ Real-world example: Count vowels
*/
console.log("\n1️⃣6️⃣ Count vowels");

let input = "javascript";
let vowels = "aeiou";
let count = 0;

for (let ch of input) {
    if (vowels.includes(ch)) {
        count++;
    }
}
console.log("Vowel count =", count);

/*************************************************
 * END OF STRINGS
 *************************************************/
