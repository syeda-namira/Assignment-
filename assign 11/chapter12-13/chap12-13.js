// Question 1 ..........  Question 1 ..........  Question 1 ..........  Question 1.
var ch = prompt("Enter a character:");

if (ch >= "0" && ch <= "9") {
    console.log("Number");
}
else if (ch >= "A" && ch <= "Z") {
    console.log("Uppercase letter");
}
else if (ch >= "a" && ch <= "z") {
    console.log("Lowercase letter");
}
else {
    console.log("Other character");
}



// Question 2 ..........  Question 2 ..........  Question 2 ..........  Question 2.
var num1 = prompt("Enter first number:");
var num2 = prompt("Enter second number:");

if (num1 > num2) {
    console.log("First number is larger");
}
else if (num2 > num1) {
    console.log("Second number is larger");
}
else {
    console.log("Both numbers are equal");
}



// Question 3 ..........  Question 3 ..........  Question 3 ..........  Question 3.
var num = parseInt(prompt("Enter a number:"));

if (num > 0) {
    console.log("Positive number");
}
else if (num < 0) {
    console.log("Negative number");
}
else {
    console.log("Zero");
}



// Question 4 ..........  Question 4 ..........  Question 4 ..........  Question 4.
var ch = prompt("Enter a alphabet:");

if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u") {
    console.log(true);
}
else {
    console.log(false);
}



// Question 5 ..........  Question 5 ..........  Question 5 ..........  Question 5.
var correctPassword = "12345";

var userPassword = prompt("Enter your password:");

if (userPassword === "") {
    console.log("Please enter your password");
}
else if (userPassword === correctPassword) {
    console.log("Correct! The password you entered matches the original password");
}
else {
    console.log("Incorrect password");
}



// Question 6 ..........  Question 6 ..........  Question 6 ..........  Question 6.
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
} 
// CODE FIXED......



// Question 7 ..........  Question 7 ..........  Question 7 ..........  Question 7.
var time = parseInt(prompt("Enter time in 24-hour format (like 1900 for 7pm):"));

if (time >= 0 && time < 1200) {
    console.log("Good morning");
}
else if (time >= 1200 && time < 1700) {
    console.log("Good afternoon");
}
else if (time >= 1700 && time < 2100) {
    console.log("Good evening");
}
else if (time >= 2100 && time <= 2359) {
    console.log("Good night");
}
else {
    console.log("Invalid time");
}