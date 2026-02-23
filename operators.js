let a="5"
let b="3"
console.log("a=",a,"b=",b)
console.log("Unary +a =", +a); // 5 (number)
console.log("Unary -a =", -a);  //-5
console.log("a++ =", a++); // 5 (returns the value before incrementing)
console.log("After a++ , a =", a); // 6
console.log("++b =", ++b); // 4 (increments first, then returns the value)
console.log("After ++b , b =", b); // 4

//Assingment operators
let c=10;
let d=4;
c+=2; // c = c + 2
console.log("After c+=2 , c =", c);

d*=3;
console.log("After d*=3,d =",d);

//comparison operators
let e="6"
let f=7
console.log("e==f",e==f); // false (loose equality, checks value)
console.log("e!=f",e!=f); // true (loose inequality, checks value)
console.log("e===f",e===f); // false (strict equality, checks value and type)
console.log("e!==f",e!==f); // true (strict inequality, checks value and type)
console.log("e>f",e>f); // false (compares values, "6" is converted to 6)
console.log("e<f",e<f); // true (compares values, "6" is converted to 6)

//Logical operators

let g=9
let h=12
let i=15
let cond1=(g<h)
let cond2=(g===9)
let cond3=(i<h)
console.log("cond1 && cond2", cond1 && cond2); 
// true (both conditions are true)
console.log("cond2 && cond3", cond2 && cond3); 
// false (cond2 is true, but cond3 is false)
console.log("cond1 || cond3",cond1 || cond3); 
// true (cond1 is true, so the overall expression is true)
console.log("!cond3",!cond3); 
// true (negation of false is true)