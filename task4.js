//Task 1: Age Category Finder
let age = Number(prompt("Enter Age:"));

if (age >= 0 && age <= 12) {
    console.log("Child");
}
else if (age <= 19) {
    console.log("Teenager");
}
else if (age <= 59) {
    console.log("Adult");
}
else {
    console.log("Senior Citizen");
}
//Task 2: Salary Hike Calculator
let salary = Number(prompt("Enter Salary:"));
let hike;

if (salary < 20000) {
    hike = salary * 0.20;
}
else if (salary <= 50000) {
    hike = salary * 0.10;
}
else {
    hike = salary * 0.05;
}

console.log("Old Salary:", salary);
console.log("New Salary:", salary + hike);
//Task 3: Electricity Department
let units = Number(prompt("Enter Units:"));
let bill;

if (units <= 100) {
    bill = units * 5;
}
else if (units <= 200) {
    bill = units * 7;
}
else {
    bill = units * 10;
}

console.log("Total Bill:", bill);
//Task 4: Simple ATM
let balance = 10000;
let withdraw = Number(prompt("Enter Amount:"));

if (withdraw <= balance) {
    balance -= withdraw;

    console.log("Withdrawal Successful");
    console.log("Remaining Balance:", balance);
}
else {
    console.log("Insufficient Funds");
}
//Task 5: Login Validation
let username = prompt("Enter Username:");
let password = prompt("Enter Password:");

if (username === "admin" && password === "12345") {
    console.log("Login Successful");
}
else {
    console.log("Invalid Credentials");
}
//Task 6: Mobile Recharge Offer
let amount = Number(prompt("Recharge Amount:"));

if (amount >= 499) {
    console.log("Netflix Offer");
}
else if (amount >= 299) {
    console.log("2GB Extra Data");
}
else {
    console.log("No Offer");
}
//Task 7: Traffic Signal System (switch)
let color = prompt("Enter Color:");

switch (color) {

case "Red":
console.log("Stop");
break;

case "Yellow":
console.log("Ready");
break;

case "Green":
console.log("Go");
break;

default:
console.log("Invalid");
}
//Task 8: Employee Attendance
let working = Number(prompt("Working Days:"));
let present = Number(prompt("Present Days:"));

let attendance = (present / working) * 100;

console.log("Attendance:", attendance + "%");

if (attendance >= 75) {
    console.log("Eligible");
}
else {
    console.log("Not Eligible");
}
//Task 9: Bus Ticket Booking
let ticket = Number(prompt("Number of Tickets:"));

let total = ticket * 500;

let gst = total * 0.05;

console.log("Total:", total);

console.log("GST:", gst);

console.log("Final:", total + gst);
//Task 10: Restaurant Bill
let bil = Number(prompt("Food Cost:"));

if (bil > 2000) {
    bil -= bil * 0.10;
}

console.log("Final Bill:", bil);



//Task 11: Police Recruitment (Nested if)
let agge = Number(prompt("Enter Age:"));
let height = Number(prompt("Enter Height:"));
let weight = Number(prompt("Enter Weight:"));

if (agge >= 18) {

    if (height >= 160) {

        if (weight >= 55) {
            console.log("Selected");
        }

        else {
            console.log("Rejected - Weight less than 55");
        }
    }

    else {
        console.log("Rejected - Height less than 160");
    }
}

else {
    console.log("Rejected - Age less than 18");
}
//Task 12: Student Result
let s1 = Number(prompt("Subject 1:"));
let s2 = Number(prompt("Subject 2:"));
let s3 = Number(prompt("Subject 3:"));
let s4 = Number(prompt("Subject 4:"));
let s5 = Number(prompt("Subject 5:"));

let totall = s1 + s2 + s3 + s4 + s5;

let percentage = totall / 5;

console.log("Total:", totall);
console.log("Percentage:", percentage);

if (percentage >= 90) {
    console.log("Grade A+");
}
else if (percentage >= 80) {
    console.log("Grade A");
}
else if (percentage >= 70) {
    console.log("Grade B");
}
else if (percentage >= 60) {
    console.log("Grade C");
}
else {
    console.log("Fail");
}
//Task 13: Employee Shift Finder
let time = Number(prompt("Enter Time (0-23):"));

if (time >= 6 && time < 14) {
    console.log("Morning Shift");
}
else if (time >= 14 && time < 22) {
    console.log("Afternoon Shift");
}
else {
    console.log("Night Shift");
}
//Task 14: Loan Eligibility
let aage = Number(prompt("Age:"));
let salaary = Number(prompt("Salary:"));
let experience = Number(prompt("Experience:"));

if (
aage >= 21 &&
salaary >= 25000 &&
experience >= 2
) {
console.log("Eligible");
}

else {
console.log("Not Eligible");
}
//Task 15: Cab Fare Calculator
let km = Number(prompt("Enter Distance:"));

let fare;

if (km <= 5) {
    fare = km * 20;
}

else {
    fare = (5 * 20) + ((km - 5) * 15);
}

console.log("Fare:", fare);
//Task 16: Multiplication Table Generator (Loop)
let num = Number(prompt("Enter Number:"));

for (let i = 1; i <= 10; i++) {

console.log(
num + " x " +
i + " = " +
(num * i)
);

}
//Task 17: Password Checker
let passwordd = prompt("Enter Password:");

let length = passwordd.length;

if (length < 6) {
console.log("Weak");
}

else if (length <= 10) {
console.log("Medium");
}

else {
console.log("Strong");
}
Task 18: Company Bonus System
let sallary = Number(prompt("Salary:"));

let exp = Number(prompt("Experience:"));

let bonus;

if (exp <= 2) {
bonus = sallary * 0.05;
}

else if (exp <= 5) {
bonus = sallary * 0.10;
}

else {
bonus = sallary * 0.20;
}

console.log("Bonus:", bonus);

console.log(
"Final Salary:",
sallary + bonus
);
//Task 19: Countdown Timer (while loop)
let count = 10;

while (count >= 1) {

console.log(count);

count--;

}

console.log(
"Happy New Year"
);
//Task 20: Interview Selection System (Nested if)
let degree =
prompt("Degree Completed (yes/no):");

let communication =
prompt("Communication (Good/Bad):");

let technical =
Number(prompt("Technical Score:"));

if (degree === "yes") {

if (
communication === "Good"
) {

if (technical >= 70) {

console.log("Selected");

}

else {

console.log(
"Rejected - Technical Score below 70"
);

}

}

else {

console.log(
"Rejected - Communication not good"
);

}

}

else {

console.log(
"Rejected - Degree not completed"
);

}