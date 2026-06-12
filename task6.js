//Task 1: Employee Bonus Calculator

let employee = {
    name: "Kavi",
    salary: 30000,
    experience: 5
};

function calculateBonus(emp) {
    let bonus = 0;

    if (emp.experience >= 5) {
        bonus = emp.salary * 0.20;
    }
    else if (emp.experience >= 2) {
        bonus = emp.salary * 0.10;
    }
    else {
        bonus = emp.salary * 0.05;
    }

    let finalSalary = emp.salary + bonus;

    console.log("Employee Name :", emp.name);
    console.log("Salary :", emp.salary);
    console.log("Experience :", emp.experience, "Years");
    console.log("Bonus :", bonus);
    console.log("Final Salary :", finalSalary);

    return finalSalary;
}

calculateBonus(employee);

//Task 2: College Admission System

let student = {
    name: "Kavi",
    age: 18,
    percentage: 75
};

function checkAdmission(data) {

    console.log("Student Name :", data.name);
    console.log("Age :", data.age);
    console.log("12th Percentage :", data.percentage);

    if (data.age >= 17) {

        if (data.percentage >= 60) {
            console.log("Admission Approved");
        }
        else {
            console.log("Admission Rejected");
        }

    } 
    else {
        console.log("Admission Rejected");
    }
}

checkAdmission(student);

//Task 3: Food Delivery Menu

let choice = 1;

switch (choice) {

    case 1:
        console.log("Order Confirmed : Pizza");
        break;

    case 2:
        console.log("Order Confirmed : Burger");
        break;

    case 3:
        console.log("Order Confirmed : Shawarma");
        break;

    case 4:
        console.log("Order Confirmed : Fried Rice");
        break;

    default:
        console.log("Invalid Selection");
}

//Task 4: Attendance Tracker

let students = [
    "Puru",
    "Arun",
    "Kavi",
    "Meena",
    "John",
    "Priya",
    "Adhya",
    "Anu",
    "Ravi",
    "Honey"
];

let count = 0;

for (let student of students) {
    console.log(student);
    count++;
}

console.log("Total Students :", count);

//Task 5: E-Commerce Cart

let cart = [
    { product: "Mobile", price: 15000 },
    { product: "Headset", price: 2000 },
    { product: "Charger", price: 1000 }
];

let total = 0;
let expensive = cart[0];

for (let item of cart) {

    console.log("Product :", item.product);

    total = total + item.price;

    if (item.price > expensive.price) {
        expensive = item;
    }
}

console.log("Total Cart Value :", total);

console.log(
    "Most Expensive Product :",
    expensive.product,
    "- ₹" + expensive.price
);

//Task 6: Bank Account Management

let balance = 10000;

function deposit(amount) {
    balance = balance + amount;
    console.log("Deposited :", amount);
}

function withdraw(amount) {

    if (amount <= balance) {
        balance = balance - amount;
        console.log("Withdrawn :", amount);
    } else {
        console.log("Insufficient Balance");
    }
}

function checkBalance() {
    console.log("Remaining Balance :", balance);
}

deposit(5000);

withdraw(3000);

checkBalance();

//Task 7: Movie Ticket Booking

let age = 25;

function ticketPrice(age) {

    if (age < 5) {
        console.log("Free Ticket");
    }

    else if (age >= 5 && age <= 18) {
        console.log("Ticket Price : ₹100");
    }

    else if (age > 18 && age <= 60) {
        console.log("Ticket Price : ₹200");
    }

    else {
        console.log("Ticket Price : ₹120");
    }
}

ticketPrice(age);

//Task 8: Online Shopping Discount

let purchase = 6000;

function calculateDiscount(amount) {

    let discount = 0;

    if (amount > 5000) {
        discount = amount * 0.20;
    }

    else if (amount > 3000) {
        discount = amount * 0.10;
    }

    else if (amount > 1000) {
        discount = amount * 0.05;
    }

    let finalAmount = amount - discount;

    console.log("Original Amount :", amount);
    console.log("Discount :", discount);
    console.log("Final Amount :", finalAmount);
}

calculateDiscount(purchase);

//Task 9: Food Inventory System

let inventory = ["Rice", "Oil", "Sugar", "Milk", "Egg"];

inventory.push("Bread");
inventory.push("Tea Powder");

inventory.shift();

inventory.pop();

let checkMilk = inventory.includes("Milk");

console.log("Milk Exists :", checkMilk);

console.log("Final Inventory :", inventory);

//Task 10: Hospital Patient Management

let patient = {
    patientName: "Ravi",
    age1: 45,
    disease: "Fever",
    doctor: "Dr. Kumar"
};

console.log("Patient Details");

for (let key in patient) {
    console.log(key + " :", patient[key]);
}

let { patientName, age1, disease, doctor } = patient;

console.log("\nAfter Destructuring");

console.log("Patient Name :", patientName);
console.log("Age :", age1);
console.log("Disease :", disease);
console.log("Doctor :", doctor);

//Task 11: Amazon Order Tracker

function sendSMS() {
    console.log("SMS Sent To Customer");
}
function placeOrder(callback) {

    console.log("Order Placed Successfully");

    callback();
}
placeOrder(sendSMS);

//Task 12: Cashback Offer Generator

function* cashbackOffers() {

    yield "10% Cashback";

    yield "20% Cashback";

    yield "Free Delivery";

    yield "Buy 1 Get 1";
}

let offer = cashbackOffers();

console.log(offer.next());

console.log(offer.next());

console.log(offer.next());

console.log(offer.next());

//Task 13: Employee Database

let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 30000 },
    { id: 3, name: "John", salary: 40000 }
];

let totalSalary = 0;
let highestSalary = employees[0];

console.log("Employee Names");

for (let emp of employees) {

    console.log(emp.name);

    totalSalary = totalSalary + emp.salary;

    if (emp.salary > highestSalary.salary) {
        highestSalary = emp;
    }
}

console.log("Total Salary Expense :", totalSalary);

console.log(
    "Highest Salary Employee :",
    highestSalary.name
);

console.log(
    "Highest Salary :",
    highestSalary.salary
);

//Task 14: Railway Reservation System

let totalSeats = 50;

function bookSeats(seats) {

    if (seats <= totalSeats) {

        totalSeats = totalSeats - seats;

        console.log("Booking Successful");
        console.log("Booked Seats :", seats);
        console.log("Available Seats :", totalSeats);

    } 
    else {

        console.log("Booking Rejected");
        console.log("Seats Unavailable");
    }
}

bookSeats(20);

bookSeats(15);

bookSeats(20);

//Task 15: Mobile Store Billing System

let products = {
    Mobile: 15000,
    Laptop: 50000,
    Headphone: 3000,
    Smartwatch: 7000
};

let selectedProducts = [
    "Mobile",
    "Headphone",
    "Smartwatch"
];

function generateBill(items) {

    let total = 0;

    console.log("Selected Products");

    for (let item of items) {

        console.log(item);

        total = total + products[item];
    }

    let gst = total * 0.18;

    let finalBill = total + gst;

    console.log("Total Amount : ₹" + total);

    console.log("GST (18%) : ₹" + gst);

    console.log("Final Bill : ₹" + finalBill);
}

generateBill(selectedProducts);