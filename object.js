/*************************************************
 * JAVASCRIPT OBJECTS & CLASSES – COMPLETE GUIDE
 *************************************************/

/*
==============================
1. CREATING OBJECTS
==============================
Objects store data in key:value pairs
*/
console.log("1. Creating Objects");

let student = {
    name: "Utsav",
    age: 22,
    marks: 85
};

console.log(student);
console.log(student.name);
console.log(student["age"]);

/*
==============================
2. ADD / UPDATE / DELETE PROPERTIES
==============================
*/
console.log("\n2. Modify Properties");

student.city = "Bangalore";  // add
student.marks = 90;          // update
delete student.age;          // delete

console.log(student);

/*
==============================
3. OBJECT METHODS (FUNCTION INSIDE OBJECT)
==============================
*/
console.log("\n3. Object Methods");

let person = {
    name: "Rahul",
    greet: function() {
        return "Hello, I am " + this.name;
    }
};

console.log(person.greet());

/*
==============================
4. LOOP THROUGH OBJECT
==============================
*/
console.log("\n4. Loop Through Object");

for (let key in student) {
    console.log(key, ":", student[key]);
}

/*
==============================
5. NESTED OBJECT
==============================
*/
console.log("\n5. Nested Object");

let user = {
    name: "Aman",
    address: {
        city: "Delhi",
        pincode: 110001
    }
};

console.log(user.address.city);

/*
==============================
6. OBJECT DESTRUCTURING
==============================
*/
console.log("\n6. Destructuring");

let { name, marks } = student;
console.log(name, marks);

/*
==============================
7. CLASS BASICS
==============================
Blueprint for creating objects
*/
console.log("\n7. Classes");

class Car {
    constructor(brand, price) {
        this.brand = brand;
        this.price = price;
    }

    info() {
        return this.brand + " costs " + this.price;
    }
}

let car1 = new Car("BMW", 5000000);
console.log(car1.info());

/*
==============================
8. ADD METHOD AFTER CLASS
==============================
*/
console.log("\n8. Adding Method Later");

Car.prototype.horn = function() {
    return "Beep Beep!";
};

console.log(car1.horn());

/*
==============================
9. INHERITANCE
==============================
Child class inherits parent class
*/
console.log("\n9. Inheritance");

class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return this.name + " makes a sound";
    }
}

class Dog extends Animal {
    speak() {
        return this.name + " barks";
    }
}

let dog1 = new Dog("Tommy");
console.log(dog1.speak());

/*
==============================
10. SUPER KEYWORD
==============================
*/
console.log("\n10. Super Keyword");

class Person {
    constructor(name) {
        this.name = name;
    }
}

class Student extends Person {
    constructor(name, course) {
        super(name);
        this.course = course;
    }

    info() {
        return this.name + " studies " + this.course;
    }
}

let s1 = new Student("Utsav", "Computer Science");
console.log(s1.info());

/*
==============================
11. STATIC METHOD
==============================
Belongs to class, not object
*/
console.log("\n11. Static Method");

class MathUtils {
    static add(a, b) {
        return a + b;
    }
}

console.log(MathUtils.add(5, 7));

/*
==============================
12. REAL WORLD EXAMPLE
==============================
*/
console.log("\n12. Real World Example");

class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
    }

    withdraw(amount) {
        this.balance -= amount;
    }

    getBalance() {
        return this.balance;
    }
}

let acc = new BankAccount("Utsav", 1000);
acc.deposit(500);
acc.withdraw(200);
console.log("Balance:", acc.getBalance());

/*************************************************
 * END OF OBJECTS & CLASSES
 *************************************************/
