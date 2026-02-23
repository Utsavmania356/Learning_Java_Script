/*************************************************
 * ASYNCHRONOUS JAVASCRIPT – COMPLETE GUIDE
 *************************************************/

console.log("1. Synchronous vs Asynchronous");

/*
Synchronous → runs line by line
Asynchronous → does not block execution
*/

console.log("Start");

setTimeout(() => {
    console.log("This runs after 2 seconds");
}, 2000);

console.log("End");

/*
Output order:
Start
End
(after 2 sec) This runs after 2 seconds
*/

/*************************************************
2. CALLBACK FUNCTION
*************************************************/

console.log("\n2. Callback Function");

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function done() {
    console.log("Greeting completed");
}

greet("Utsav", done);


/*************************************************
3. CALLBACK HELL (Problem)
*************************************************/

console.log("\n3. Callback Hell Example");

setTimeout(() => {
    console.log("Step 1");
    setTimeout(() => {
        console.log("Step 2");
        setTimeout(() => {
            console.log("Step 3");
        }, 1000);
    }, 1000);
}, 1000);

/*
Problem:
Too many nested callbacks → hard to read
*/


/*************************************************
4. PROMISES
*************************************************/

console.log("\n4. Promises");

let myPromise = new Promise((resolve, reject) => {
    let success = true;

    setTimeout(() => {
        if (success) {
            resolve("Promise resolved!");
        } else {
            reject("Promise rejected!");
        }
    }, 1000);
});

myPromise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });


/*************************************************
5. CHAINING PROMISES
*************************************************/

console.log("\n5. Promise Chaining");

function asyncTask(num) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Task done:", num);
            resolve(num * 2);
        }, 1000);
    });
}

asyncTask(2)
    .then(result => asyncTask(result))
    .then(result => asyncTask(result));


/*************************************************
6. ASYNC / AWAIT (CLEANEST METHOD)
*************************************************/

console.log("\n6. Async / Await");

function waitTask(num) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(num * 2);
        }, 1000);
    });
}

async function runTasks() {
    let r1 = await waitTask(2);
    console.log("Result 1:", r1);

    let r2 = await waitTask(r1);
    console.log("Result 2:", r2);
}

runTasks();


/*************************************************
7. TRY / CATCH WITH ASYNC
*************************************************/

console.log("\n7. Error Handling");

function errorTask() {
    return new Promise((resolve, reject) => {
        reject("Something went wrong!");
    });
}

async function handleError() {
    try {
        let result = await errorTask();
        console.log(result);
    } catch (error) {
        console.log("Caught Error:", error);
    }
}

handleError();


/*************************************************
8. FETCH API (REAL WORLD EXAMPLE)
*************************************************/

console.log("\n8. Fetch API Example");

async function getData() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        let data = await response.json();
        console.log("User Data:", data[0]);
    } catch (error) {
        console.log("Fetch Error:", error);
    }
}

getData();

/*************************************************
END OF ASYNCHRONOUS JS
*************************************************/