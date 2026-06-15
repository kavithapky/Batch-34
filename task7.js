//Task 1: Traffic Signal Management

let signal = "Red";   // User input

switch(signal){
    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Get Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}

//Task 2: Employee Attendance Report

for(let employee = 1; employee <= 30; employee++) {
    console.log("Employee " + employee + " Present");
}

//Task 3: ATM Cash Withdrawal

let balance = 10000;

while(balance > 0){
    balance = balance - 500;
    console.log("Remaining Balance: ₹" + balance);
}


//Task 4: College Admission Eligibility

let age = 19;
let percentage = 75;
let entranceExam = true;

if(age >= 18){

    if(percentage >= 70){

        if(entranceExam === true){
            console.log("Admission Approved");
        }else{
            console.log("Rejected: Entrance Exam Not Passed");
        }

    }else{
        console.log("Rejected: Percentage Below 70");
    }

}else{
    console.log("Rejected: Age Must Be 18 or Above");
}
//task-5
function delivery(customerName, foodItem, address) {

    console.log("Customer: " + customerName);
    console.log("Food: " + foodItem);
    console.log("Address: " + address);
    console.log(" Hello kavi your Order Delivered Successfully to tpt");
}

delivery("Rahul", "Pizza", "Hyderabad");

//Task 6: Salary Processing System

function calculateSalary() {
    let salary = 50000;

    return salary;   // Return salary
}

function calculateBonus(salary) {
    let bonus = salary * 0.10;

    return salary + bonus;   // Return final salary
}
let finalSalary = calculateBonus(calculateSalary());

console.log("Final Salary: ₹" + finalSalary);
//task-7
//Task 7: E-commerce Discount Engine

function applyDiscount(amount, callback) {

    let discount = amount * 0.10;
    let finalAmount = amount - discount;

    console.log("Discount Applied: ₹" + discount);

    callback(finalAmount); // Execute invoice function
}

function generateInvoice(total) {
    console.log("Invoice Generated");
    console.log("Final Amount: ₹" + total);
}

applyDiscount(5000, generateInvoice);

//task-8
function* offers() {

    yield "10% OFF";
    yield "20% OFF";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

let offer = offers();

console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
//task-9

let scienceStudents = ["puru", "Arjun"];
let commerceStudents = ["kavi", "Kiran"];

let students = [...scienceStudents, ...commerceStudents];

console.log(students);
//task-10
//Task 10: Online Exam System

function calculateMarks(studentName, ...marks) {

    let total = 0;

    for(let mark of marks){
        total = total + mark;
    }

    console.log("Student Name: " + studentName);
    console.log("Total Marks: " + total);
}

calculateMarks("kavi", 98, 92, 79, 89, 95);
//task-11
//Task 11: Employee Profile

let employee = {
    name: "kavi",
    department: "IT",
    salary: 60000,
    experience: 4
};

let { name, department, salary, experience } = employee;

console.log("Name:", name);
console.log("Department:", department);
console.log("Salary:", salary);
console.log("Experience:", experience);
//task-12
let products = [
    {name:"Laptop", price:60000},
    {name:"Mouse", price:800},
    {name:"Phone", price:25000},
    {name:"Keyboard", price:1500}
];

let result = products.filter(function(product){
    return product.price > 5000;
});

console.log(result);
//task-13
let customers = [
    {name:"Rahul", amount:20000},
    {name:"Arjun", amount:70000},
    {name:"Ravi", amount:90000}
];

let customer = customers.find(function(item){
    return item.amount > 50000;
});

console.log(customer);
//task-14
let expenses = [10000, 5000, 7000, 12000];

let totall = expenses.reduce(function(sum, expense){
    return sum + expense;
},0);

console.log("Total Expense: ₹" + totall);
//task-15
let players = [
    {name:"A", age:20},
    {name:"B", age:21},
    {name:"C", age:19}
];

let resullt = players.every(function(player){
    return player.age >= 18;
});

console.log(resullt);
//task-16
let candidates = [
    {name:"Rahul", skill:"Java"},
    {name:"Arjun", skill:"React"},
    {name:"Ravi", skill:"Python"}
];

let results = candidates.some(function(candidate){
    return candidate.skill == "React";
});

console.log(results);
//task-17
let mobile = "9876543210";

if (
    mobile.length == 10 &&
    (
        mobile.startsWith("9") ||
        mobile.startsWith("8") ||
        mobile.startsWith("7") ||
        mobile.startsWith("6")
    )
) {
    console.log("Valid Number");
}
else {
    console.log("Invalid Number");
}
//task-18
let title = "Learn JavaScript Complete Course";

let slug = title.toLowerCase().split(" ").join("-");

console.log(slug);
//task-19
//Task 19: Employee Sorting Dashboard

let employees = [
    { name: "Arun", salary: 30000 },
    { name: "kavi", salary: 50000 },
    { name: "puru", salary: 40000 }
];


let highestToLowest = [...employees].sort(function(a, b){
    return b.salary - a.salary;
});


let lowestToHighest = [...employees].sort(function(a, b){
    return a.salary - b.salary;
});

console.log("Highest → Lowest");
console.log(highestToLowest);

console.log("Lowest → Highest");
console.log(lowestToHighest);
//task-20
let movies = ["Leo", "Pushpa", "RRR", "Salaar"];

let booking = movies.map(function(movie, index){
    return "BOOK" + (index + 1) + " - " + movie;
});

console.log(booking);

