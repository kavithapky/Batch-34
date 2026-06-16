//task1 Employee Salary Management
let employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 50000 },
    { id: 3, name: "John", salary: 75000 }
];

// Salary above 40000
let highSalary = employees.filter(emp => emp.salary > 40000);
console.log(highSalary);

// First employee salary above 60000
let firstEmployee = employees.find(emp => emp.salary > 60000);
console.log(firstEmployee);

// Total salary expense
let totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
console.log(totalSalary);


// Employee names
let names = employees.map(emp => emp.name);
console.log(names);

//task2 College Admission Form

function admission(name, age, percentage) {

    if (age >= 18 && percentage >= 60) {
        return name + " Admission Approved";
    } else {
        return name + " Admission Rejected";
    }

}

console.log(admission("Rahul", 20, 75));

//task3 E-Commerce Cart
let cart = [
    { product: "Shoes", price: 2000, qty: 2 },
    { product: "Watch", price: 1500, qty: 1 },
    { product: "Bag", price: 1000, qty: 3 }
];

let totalBill = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

console.log(totalBill);

let expensive = cart.reduce((max, item) =>
    item.price > max.price ? item : max
);

console.log(expensive);

cart.forEach(item => console.log(item.product));

//task4 Traffic Fine System

let signal = "red";

switch(signal){

    case "red":
        console.log("Stop");
        console.log("Fine: ₹1000");
        break;

    case "yellow":
        console.log("Ready");
        console.log("Fine: ₹500");
        break;

    case "green":
        console.log("Go");
        console.log("No Fine");
        break;

    default:
        console.log("Invalid Signal");
}

//task5 Student Result Processing
let students = [
    {name:"A",mark:95},
    {name:"B",mark:45},
    {name:"C",mark:80},
    {name:"D",mark:30}
];

let pass = students.filter(student => student.mark >= 35);
console.log(pass);

let fail = students.filter(student => student.mark < 35);
console.log(fail);

let grades = students.map(student => {

    if(student.mark>=90){
        return student.name+" Grade A";
    }
    else if(student.mark>=75){
        return student.name+" Grade B";
    }
    else if(student.mark>=35){
        return student.name+" Grade C";
    }
    else{
        return student.name+" Fail";
    }

});

console.log(grades);
//task6 Online Food Delivery
function placeOrder(customerName,...items){

    console.log(customerName);

    console.log(items);

    console.log(items.length);

}

placeOrder("kavi","Pizza","Burger","Juice");
//task7 Bank Account System
let balance = 5000;

function deposit(amount){
    balance += amount;
    return balance;
}

function withdraw(amount){
    balance -= amount;
    return balance;
}

function checkBalance(){
    return balance;
}

console.log(deposit(2000));

console.log(withdraw(1000));

console.log(checkBalance());
//task8 Movie Ticket Booking

let bookedSeats=[];

bookedSeats.push(5);
bookedSeats.push(8);
bookedSeats.push(10);

let seat=8;

if(bookedSeats.includes(seat)){
    console.log("Seat Already Booked");
}
else{
    console.log("Seat Available");
}

console.log(bookedSeats);
//task9 User Login Validation
let username="Kavi";

let password="password123";

let email="rahul@gmail.com";

if(!username.includes(" ")){
    console.log("Valid Username");
}
else{
    console.log("Invalid Username");
}

if(password.length>=8){
    console.log("Valid Password");
}
else{
    console.log("Invalid Password");
}

if(email.includes("@")){
    console.log("Valid Email");
}
else{
    console.log("Invalid Email");
}
//task10 Product API Dashboard
fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    data.forEach(product=>{
        console.log(product.title);
    });

    let costly=data.filter(product=>product.price>1000);

    console.log(costly);

    console.log("Total Products:",data.length);

});
//task11 Birthday Day Finder
let dob = new Date("2001-09-04");

let days=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

console.log(dob.getDate());

console.log(dob.getMonth()+1);

console.log(dob.getFullYear());

console.log(days[dob.getDay()]);
//task12 Netflix Subscription System
let plan="Premium";

let benefit=
plan=="Mobile" ? "Mobile Only":
plan=="Basic" ? "HD":
plan=="Standard" ? "Full HD":
"Ultra HD + 4 Screens";

console.log(plan);

console.log(benefit);
//task13 Hospital Patient Management

let patients=[
    {id:1,name:"Rahul",status:"Critical"},
    {id:2,name:"John",status:"Normal"},
    {id:3,name:"David",status:"Critical"}
];

let critical=patients.filter(patient=>patient.status=="Critical");

console.log(critical);

let patient=patients.find(patient=>patient.id==2);

console.log(patient);

console.log(patients.length);
//task14 Inventory Management System
let inventory1=[
    {name:"Laptop",price:50000}
];

let inventory2=[
    {name:"Mouse",price:1000}
];

let allProducts=[...inventory1,...inventory2];

console.log(allProducts);

let {name,price}=inventory1[0];

console.log(name);

console.log(price);

let newInventory=[...allProducts,{name:"Keyboard",price:2000}];

console.log(newInventory);
//task15  WhatsApp Group Management
let members=["Rahul","John","David"];

members.push("Kavin");

members.pop();

members.shift();

members.unshift("Raju");

members.splice(1,0,"Arun");

console.log(members);