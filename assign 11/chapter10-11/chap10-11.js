// Question 1 ..........  Question 1 ..........  Question 1 ..........  Question 1.
var city = prompt("Enter your city name:");

if (city === "Karachi") {
    alert("Welcome to city of lights");
}




// Question 2 ..........  Question 2 ..........  Question 2 ..........  Question 2.
var gender = prompt("Enter your gender:");

if (gender === "male") {
    alert("Good Morning Sir.");
}
else if (gender === "female") {
    alert("Good Morning Ma’am.");
}



// Question 3 ..........  Question 3 ..........  Question 3 ..........  Question 3.
var color = prompt("Enter color of traffic signal:");

document.write("<table border='1'>");
document.write("<tr><th>Signal color</th><th>Message</th></tr>");

if (color === "red") {
    document.write("<tr><td>Red</td><td>Must Stop</td></tr>");
}
else if (color === "yellow") {
    document.write("<tr><td>Yellow</td><td>Ready to move</td></tr>");
}
else if (color === "green") {
    document.write("<tr><td>Green</td><td>Move now</td></tr>");
}

document.write("</table>");



// Question 4 ..........  Question 4 ..........  Question 4 ..........  Question 4.
var fuel = prompt("Enter remaining fuel in litres:");

fuel = parseFloat(fuel);

if (fuel < 0.25) {
    document.write("Please refill the fuel in your car");
}



// Question 5 ..........  Question 5 ..........  Question 5 ..........  Question 5.
// a.
var a = 4; 
if (++a === 5){ 
    alert("given condition for variable a is true"); 
}

// b.
var b = 82; 
if (b++ === 83){ 
    alert("given condition for variable b is true"); 
}

// c.
var c = 12; 
if (c++ === 13){ 
    alert("condition 1 is true"); 
} 
if (c === 13){ 
    alert("condition 2 is true"); 
} 
if (++c < 14){ 
    alert("condition 3 is true"); 
} 
if(c === 14){ 
    alert("condition 4 is true"); 
}

// d.
var materialCost = 20000; 
var laborCost = 2000; 
var totalCost = materialCost + laborCost; 
if (totalCost === laborCost + materialCost){ 
    alert("The cost equals"); 
}

// e.
if (true){ 
    alert("True"); 
} 
if (false){ 
    alert("False"); 
}

// f.
if("car" < "cat"){ 
    alert("car is smaller than cat"); 
}



// Question 6 ..........  Question 6 ..........  Question 6 ..........  Question 6.
var sub1 = +prompt("Enter marks of subject 1:");
var sub2 = +prompt("Enter marks of subject 2:");
var sub3 = +prompt("Enter marks of subject 3:");
var totalMarks = +prompt("Enter total marks:");
var obtainedMarks = sub1 + sub2 + sub3;
var percentage = (obtainedMarks / totalMarks) * 100;
var grade;
var remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks : " + totalMarks + "<br>");
document.write("Marks obtained : " + obtainedMarks + "<br>");
document.write("Percentage : " + percentage.toFixed(0) + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks + "<br><br>");



// Question 7 ..........  Question 7 ..........  Question 7 ..........  Question 7.
var secretNumber = 7;  // tum koi bhi number (1 to 10) rakh sakti ho
var guess = +prompt("Guess the secret number (1 to 10):");
if (guess === secretNumber) {
    document.write("Bingo! Correct answer");
}
else if (guess + 1 === secretNumber) {
    document.write("Close enough to the correct answer");
}



// Question 8 ..........  Question 8 ..........  Question 8 ..........  Question 8.
var num = +prompt("Enter a number:");

if (num % 3 === 0) {
    document.write("The number is divisible by 3");
}
else {
    document.write("The number is NOT divisible by 3");
}



// Question 9 ..........  Question 9 ..........  Question 9 ..........  Question 9.
var num = parseInt(prompt("Enter a number:"));

if (num % 2 === 0) {
    document.write("The number is even");
}
else {
    document.write("The number is odd");
}



// Question 10 ..........  Question 10 ..........  Question 10 ..........  Question 10.
var T = parseInt(prompt("Enter temperature:"));

if (T > 40) {
    document.write("It is too hot outside.");
}
else if (T > 30) {
    document.write("The Weather today is Normal.");
}
else if (T > 20) {
    document.write("Today’s Weather is cool.");
}
else if (T > 10) {
    document.write("OMG! Today’s weather is so Cool.");
}



// Question 11 ..........  Question 11 ..........  Question 11 ..........  Question 11.
var num1 = parseFloat(prompt("Enter first number:"));
var num2 = parseFloat(prompt("Enter second number:"));
var operation = prompt("Enter operation (+, -, *, /, %):");
var result;
if (operation === "+") {
    result = num1 + num2;
}
else if (operation === "-") {
    result = num1 - num2;
}
else if (operation === "*") {
    result = num1 * num2;
}
else if (operation === "/") {
    result = num1 / num2;
}
else if (operation === "%") {
    result = num1 % num2;
}
document.write("Result: " + result);