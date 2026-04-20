/// ==========================
// Using Arrays | Lesson 3
// Practice: Array Methods
// ==========================

// Task 1: Adding and Removing Elements

let fruits = ["apple", "banana", "cherry"];

fruits.push("orange");     // add to end
fruits.shift();            // remove first element
fruits.unshift("grape");   // add to beginning

// Final result:
console.log("Task 1 Output:");
console.log(fruits);     // ["grape", "banana", "cherry", "orange"]


//  Task 2: Query and Access

let colors = ["red", "blue", "green", "blue", "yellow"];

let includesResult = colors.includes("blue");
let firstIndex = colors.indexOf("blue");
let lastIndex = colors.lastIndexOf("blue");

let task2Result = [includesResult, firstIndex, lastIndex];

console.log("\nTask 2 Output:");
console.log(task2Result); // [true, 1, 3]


//  Task 3: Combining Arrays

let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];

let allTeams = teamA.concat(teamB);
allTeams.push("Eve");

console.log("\nTask 3 Output:");
console.log(allTeams); // ["Alice", "Bob", "Charlie", "Diana", "Eve"]


//  Task 4: Extracting and Splicing
let numbers = [10, 20, 30, 40, 50];

let middleNumbers = numbers.slice(1, 3);
numbers.splice(3, 2, 60, 70);

console.log("\nTask 4 Output:");
console.log("middleNumbers:", middleNumbers); // [20, 30]
console.log("numbers:", numbers);             // [10, 20, 30, 60, 70]



//  Task 5: Sorting and Reversing
let scores = [85, 70, 95, 60, 75];

scores.sort((a, b) => a - b).reverse();

console.log("\nTask 5 Output:");
console.log(scores); // [95, 85, 75, 70, 60]