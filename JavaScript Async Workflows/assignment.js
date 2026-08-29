// // Question 1: The Server Verification Latency Simulator
// // Write a function from scratch named verifyUserCredentials(username, password) that checks login records and returns a Promise object.Inside the promise, establish a 1500ms background execution window using setTimeout.If the username matches "admin" and the password matches "secret123", trigger resolve("🔓 Access granted successfully.").For any other inputs, trigger reject("❌ Security violation: Invalid credentials.").Write the consumer block below using.then() and.catch() to handle both flows.

// function verifyUserCredentials(username,password){
// return new Promise((resolve,reject)=>{
//     setTimeout(() => {
   
//         if (username==="admin" && password==="secret123"){
//             resolve("🔓 Access granted successfully.")
//         }else{
//             reject("❌ Security violation: Invalid credentials.")
//         }
//     },1500)
// })

// }
// verifyUserCredentials("admin", "secret123")
//     .then((message) => { console.log(message) })
//     .catch((err) => { console.log("error:"+err) })

// // ...............................................................................................................................................................................................................................................................................
// //     Question 2: Secure Electronic Payment Gateway
// // Create a function from scratch called executeSecureGatewayCall(transactionAmount) returning a Promise.If the amount is greater than 0, resolve the promise with a unique confirmation string: TXN - ${ Math.floor(Math.random() * 100000) } after a 1 - second timeout delay.If the amount is less than or equal to 0, immediately reject with "Transaction failed: Null value detected." without waiting.Consume it and append a.finally() block logging "Gateway connection terminated.".

// function executeSecureGatewayCall(transactionAmount){
//     return new Promise((resolve, reject)=>{
       
//             if (transactionAmount > 0){
//                 setTimeout(() => {
//                 resolve( `TXN - ${ Math.floor(Math.random() * 100000)}`)
//                 }, 1000)
//             }else{
//                 reject("Transaction failed: Null value detected.")
//             }
       
       
//     })
// }

// executeSecureGatewayCall(500)
// .then((message)=>{console.log(message)})
// .catch((error)=>{console.log(error)})
// .finally(() => console.log("Gateway connection terminated."))


// ...............................................................................................................................................................................................................................................................................

// Question 3: Multi-Stage Document Metadata Pipeline
// Write an operational promise chain using the public API endpoint [https://jsonplaceholder.typicode.com/posts/1](https://jsonplaceholder.typicode.com/posts/1). First, use fetch() to load the raw response and convert it to JSON via response.json(). In the following .then() block, print out the post's title property using a standard template string, and isolate the numerical userId by explicitly returning it down the pipeline. In the subsequent .then() block, receive that single userId value and print Associated User Account: ${userId}. Attach a terminal error trap block to intercept pipeline failures.
fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(`Post Title: ${data.title}`);

        return data.userId;
    })
    .then((userId) => {
        console.log(`Associated User Account: ${userId}`);
    })
    .catch((error) => {
        console.log("Pipeline failed:", error);
    });
// ...............................................................................................................................................................................................................................................................................
// Question 4: Sequential Dependent API Requests
// Construct a multi - stage dependency chain using data relationships.Fetch user information from [https://jsonplaceholder.typicode.com/users/2](https://jsonplaceholder.typicode.com/users/2). Inside the user resolution block, log the account name, then dynamically create and return a brand new fetch() request targeting their respective task sheet via [https://jsonplaceholder.typicode.com/todos?userId=$](https://jsonplaceholder.typicode.com/todos?userId=$){user.id}. Continue the chain by converting that nested response to JSON, and print the total count of assigned to-do elements found in the resulting array.
fetch("https://jsonplaceholder.typicode.com/users/2")
    .then((response) => {
        return response.json();
    })
    .then((user) => {

        console.log(`Account Name: ${user.name}`);

        return fetch(`https://jsonplaceholder.typicode.com/todos?userId=${user.id}`);
    })
    .then((response) => {
        return response.json();
    })
    .then((todos) => {

        console.log(`Total assigned to-do elements: ${todos.length}`);
    })
    .catch((error) => {
        console.log("Error:", error);
    });
// ...............................................................................................................................................................................................................................................................................
// Question 5: Isolated Dashboard Loader Profile
// Write a clean operational wrapper function called loadUserDashboardProfile() using the async/await structure from scratch. Implement secure local error boundaries by wrapping your code completely in a try/catch block.Inside the execution lane, use await fetch() to query[https://jsonplaceholder.typicode.com/users/4](https://jsonplaceholder.typicode.com/users/4), convert the body to JSON, and log out the user's name, city location, and company division name cleanly on three separate output lines.
async function loadUserDashboardProfile() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/4"
        );

        const user = await response.json();

        console.log(`Name: ${user.name}`);
        console.log(`City: ${user.address.city}`);
        console.log(`Company: ${user.company.name}`);

    } catch (error) {

        console.log("Error loading dashboard profile:", error);

    }
}

loadUserDashboardProfile();
// ...............................................................................................................................................................................................................................................................................
// Question 6: Complex Task Data Aggregation Engine
// Write an async function from scratch named compileSystemMetrics().First, initiate an await fetch() request to[https://jsonplaceholder.typicode.com/todos](https://jsonplaceholder.typicode.com/todos) to capture the entire system task manifest. Convert the response payload into a standard JavaScript array object. Using standard array manipulation filters, isolate the tasks that are not complete (completed: false), calculate the array length, and log out: System Health Check -> Incomplete Workload Remaining: ${count} elements..
async function compileSystemMetrics() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
    );

    const todos = await response.json();

    const incompleteTasks = todos.filter(
        (task) => task.completed === false
    );

    const count = incompleteTasks.length;

    console.log(
        `System Health Check -> Incomplete Workload Remaining: ${count} elements.`
    );
}

compileSystemMetrics();