//Task-1
let students = [
    { id: 1, name: "Puru", department: "CSE", mark: 95 },
    { id: 2, name: "Priya", department: "ECE", mark: 45 },
    { id: 3, name: "Adhya", department: "IT", mark: 70 },
    { id: 4, name: "Gani", department: "EEE", mark: 82 },
    { id: 5, name: "Kavi", department: "CSE", mark: 88 }
];

// Display all student names
console.log("Student Names:");
for(let student of students){
    console.log(student.name);
}

// Total Marks
let totalMarks = 0;

for(let student of students){
    totalMarks += student.mark;
}

console.log("Total Marks:", totalMarks);

// Students above 80
console.log("Students Above 80:");

for(let student of students){
    if(student.mark > 80){
        console.log(student.name);
    }
}

// Grade
console.log("Grades:");

for(let student of students){

    let grade;

    if(student.mark >= 90){
        grade = "A";
    }
    else if(student.mark >= 75){
        grade = "B";
    }
    else if(student.mark >= 50){
        grade = "C";
    }
    else{
        grade = "Fail";
    }

    console.log(student.name + " : " + grade);
}

// Function
function printStudent(student){
    console.log(student);
}

console.log("Student Details:");

for(let student of students){
    printStudent(student);
}

//task-2
let employees = [
    { id: 1, name: "Ravi", salary: 25000, department: "HR" },
    { id: 2, name: "Anu", salary: 45000, department: "IT" },
    { id: 3, name: "Kiran", salary: 35000, department: "Finance" }
];

// Employee Names
console.log("Employee Names:");

for(let emp of employees){
    console.log(emp.name);
}

// Total Salary
let totalSalary = 0;

for(let emp of employees){
    totalSalary += emp.salary;
}

console.log("Total Salary Expense:", totalSalary);

// Salary above 30000
console.log("Salary Above 30000:");

for(let emp of employees){
    if(emp.salary > 30000){
        console.log(emp.name);
    }
}

// Switch
for(let emp of employees){

    switch(emp.department){

        case "HR":
            console.log("HR - Human Resources");
            break;

        case "IT":
            console.log("IT - Information Technology");
            break;

        case "Finance":
            console.log("Finance - Accounts");
            break;
    }
}

// Callback
function payrollReport(callback){
    callback();
}

payrollReport(function(){
    console.log("Payroll Report Generated");
});

//task-3

let foods = [
    { id: 1, foodName: "Biryani", price: 250, category: "Main" },
    { id: 2, foodName: "Pizza", price: 300, category: "FastFood" },
    { id: 3, foodName: "Tea", price: 20, category: "Drink" }
];

console.log("Food Names:");

for(let food of foods){
    console.log(food.foodName);
}

// Total Menu Value
let total = 0;

for(let food of foods){
    total += food.price;
}

console.log("Total Menu Value:", total);

// Above 200
console.log("Foods Above 200:");

for(let food of foods){
    if(food.price > 200){
        console.log(food.foodName);
    }
}

// Switch
for(let food of foods){

    switch(food.category){

        case "Main":
            console.log("Main Course");
            break;

        case "FastFood":
            console.log("Fast Food");
            break;

        case "Drink":
            console.log("Beverage");
            break;
    }
}

// Callback
function orderConfirm(callback){
    callback();
}

orderConfirm(function(){
    console.log("Order Confirmed");
});

//task-4

let movies = [
    { movieName: "Pushpa", ticketPrice: 200, availableSeats: 50, language: "Telugu" },
    { movieName: "Leo", ticketPrice: 180, availableSeats: 0, language: "Tamil" },
    { movieName: "Jawan", ticketPrice: 220, availableSeats: 30, language: "Hindi" }
];

// Display Movie Names
console.log("Movie Names:");

for(let movie of movies){
    console.log(movie.movieName);
}

// Total Available Seats
let totalSeats = 0;

for(let movie of movies){
    totalSeats += movie.availableSeats;
}

console.log("Total Available Seats:", totalSeats);

// Booking Check
console.log("Booking Status:");

for(let movie of movies){

    if(movie.availableSeats > 0){
        console.log(movie.movieName + " - Booking Available");
    }
    else{
        console.log(movie.movieName + " - House Full");
    }
}

// Switch Statement
for(let movie of movies){

    switch(movie.language){

        case "Telugu":
            console.log("Telugu Movie");
            break;

        case "Tamil":
            console.log("Tamil Movie");
            break;

        case "Hindi":
            console.log("Hindi Movie");
            break;
    }
}

// Callback Function
function bookingConfirmation(callback){
    callback();
}

bookingConfirmation(function(){
    console.log("Ticket Booked Successfully");
});

//task-5

let patients = [
    { patientId: 1, patientName: "Ramesh", age: 65, disease: "Heart" },
    { patientId: 2, patientName: "Sita", age: 40, disease: "Brain" },
    { patientId: 3, patientName: "Kumar", age: 72, disease: "Bone" }
];

// Patient Names
console.log("Patient Names:");

for(let patient of patients){
    console.log(patient.patientName);
}

// Total Patients
let totalPatients = 0;

for(let patient of patients){
    totalPatients++;
}

console.log("Total Patients:", totalPatients);

// Patients Above 60
console.log("Patients Above 60:");

for(let patient of patients){
    if(patient.age > 60){
        console.log(patient.patientName);
    }
}

// Switch Statement
for(let patient of patients){

    switch(patient.disease){

        case "Heart":
            console.log("Cardiology Department");
            break;

        case "Brain":
            console.log("Neurology Department");
            break;

        case "Bone":
            console.log("Orthopedic Department");
            break;
    }
}

// Callback
function appointmentConfirmation(callback){
    callback();
}

appointmentConfirmation(function(){
    console.log("Appointment Confirmed");
});

//task-6

let books = [
    { bookId: 1, bookName: "JavaScript", author: "John", price: 600, category: "Programming" },
    { bookId: 2, bookName: "Python", author: "David", price: 550, category: "Programming" },
    { bookId: 3, bookName: "History", author: "Ravi", price: 300, category: "Education" }
];

// Book Names
console.log("Book Names:");

for(let book of books){
    console.log(book.bookName);
}

// Total Book Value
let totalValue = 0;

for(let book of books){
    totalValue += book.price;
}

console.log("Total Book Value:", totalValue);

// Books Above 500
console.log("Books Above 500:");

for(let book of books){
    if(book.price > 500){
        console.log(book.bookName);
    }
}

// Switch Statement
for(let book of books){

    switch(book.category){

        case "Programming":
            console.log("Programming Book");
            break;

        case "Education":
            console.log("Educational Book");
            break;

        default:
            console.log("General Book");
    }
}

// Function
function issueBook(bookName){
    console.log(bookName + " Issued Successfully");
}

issueBook("JavaScript");

//task-7
let products = [
    { productId: 1, productName: "Laptop", price: 50000, stock: 5 },
    { productId: 2, productName: "Mouse", price: 500, stock: 20 },
    { productId: 3, productName: "Keyboard", price: 1500, stock: 8 }
];

// Display Products
console.log("Product Names:");

for(let product of products){
    console.log(product.productName);
}

// Inventory Value
let inventoryValue = 0;

for(let product of products){
    inventoryValue += product.price * product.stock;
}

console.log("Inventory Value:", inventoryValue);

// Stock Less Than 10
console.log("Products With Low Stock:");

for(let product of products){
    if(product.stock < 10){
        console.log(product.productName);
    }
}

// Stock Status
for(let product of products){

    if(product.stock < 10){
        console.log(product.productName + " - Low Stock");
    }
    else{
        console.log(product.productName + " - In Stock");
    }
}

// Callback Function
function generateReport(callback){
    callback();
}

generateReport(function(){
    console.log("Product Report Generated");
});

//task-8
let applicants = [
    { name: "Rahul", age: 19, percentage: 85, department: "CSE" },
    { name: "Priya", age: 17, percentage: 90, department: "ECE" },
    { name: "Arun", age: 20, percentage: 58, department: "IT" }
];

// Applicant Names
console.log("Applicant Names:");

for(let applicant of applicants){
    console.log(applicant.name);
}

// Eligibility Check
let eligibleCount = 0;

console.log("Eligible Students:");

for(let applicant of applicants){

    if(applicant.age >= 18 && applicant.percentage >= 60){

        console.log(applicant.name);
        eligibleCount++;
    }
}

console.log("Total Eligible Students:", eligibleCount);

// Switch Statement
for(let applicant of applicants){

    switch(applicant.department){

        case "CSE":
            console.log("Computer Science Engineering");
            break;

        case "ECE":
            console.log("Electronics Engineering");
            break;

        case "IT":
            console.log("Information Technology");
            break;
    }
}

// Callback Function
function admissionResult(callback){
    callback();
}

admissionResult(function(){
    console.log("Admission Result Generated");
});

//task-9

let passengers = [
    { passengerId: 1, name: "Ravi", seatNumber: 1, ticketPrice: 500, busType: "AC" },
    { passengerId: 2, name: "Anu", seatNumber: 2, ticketPrice: 500, busType: "AC" },
    { passengerId: 3, name: "Kiran", seatNumber: 3, ticketPrice: 400, busType: "NonAC" }
];

// Passenger Names
console.log("Passenger Names:");

for(let passenger of passengers){
    console.log(passenger.name);
}

// Total Collection
let totalCollection = 0;

for(let passenger of passengers){
    totalCollection += passenger.ticketPrice;
}

console.log("Total Collection:", totalCollection);

// Occupied Seats
console.log("Occupied Seats:");

for(let passenger of passengers){
    console.log(passenger.seatNumber);
}

// Switch Statement
for(let passenger of passengers){

    switch(passenger.busType){

        case "AC":
            console.log("Air Conditioned Bus");
            break;

        case "NonAC":
            console.log("Non Air Conditioned Bus");
            break;
    }
}

// Callback Function
function ticketConfirmation(callback){
    callback();
}

ticketConfirmation(function(){
    console.log("Ticket Confirmed");
});

//task-10

let mobiles = [
    {
        brand: "Samsung",
        model: "Galaxy A54",
        price: 35000,
        stock: 5
    },
    {
        brand: "Redmi",
        model: "Note 13",
        price: 18000,
        stock: 10
    },
    {
        brand: "Apple",
        model: "iPhone 15",
        price: 80000,
        stock: 3
    }
];

// Display Mobile Names
console.log("Mobile Names:");

for(let mobile of mobiles){
    console.log(mobile.brand + " " + mobile.model);
}

// Calculate Total Stock Value
let totalStockValue = 0;

for(let mobile of mobiles){
    totalStockValue += mobile.price * mobile.stock;
}

console.log("Total Stock Value:", totalStockValue);

// Mobiles Above 20000
console.log("Mobiles Above 20000:");

for(let mobile of mobiles){
    if(mobile.price > 20000){
        console.log(mobile.brand + " " + mobile.model);
    }
}

// Switch Statement
for(let mobile of mobiles){

    switch(mobile.brand){

        case "Samsung":
            console.log("Samsung - Android Premium Brand");
            break;

        case "Redmi":
            console.log("Redmi - Budget Android Brand");
            break;

        case "Apple":
            console.log("Apple - iOS Premium Brand");
            break;

        default:
            console.log("Other Brand");
    }
}

// Callback Function
function salesReport(callback){
    callback();
}

salesReport(function(){
    console.log("Sales Report Generated Successfully");
});




