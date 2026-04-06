// question 1...... question 1......... question 1..... question 1

var a = 10;

document.write("The value of a is: " + a + "<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");


// question 2 ........ question 2 ......... question 2 ........ question 2

var a = 2;
var b = 1;

document.write("Values:<br>");
document.write("a = " + a + "<br>");
document.write("b = " + b + "<br><br>");

console.log("\nStep 1: --a");
var step1 = --a; // a = 1 now
document.write("Value of --a: " + step1 + "<br>");
document.write("a now = " + a + "<br><br>");

document.write("Step 2: --a - --b<br>");
var step2 = --a - --b; // a = 0, b = 0
document.write("Value of --a - --b: " + step2 + "<br>");
document.write("a now = " + a + "<br>");
document.write("b now = " + b + "<br><br>");

document.write("Step 3: --a - --b + ++b<br>");
var step3 = --a - --b + ++b; // a = -1, b = 1
document.write("Value of --a - --b + ++b: " + step3 + "<br>");
document.write("a now = " + a + "<br>");
document.write("b now = " + b + "<br><br>");

document.write("Step 4: --a - --b + ++b + b--<br>");
var step4 = --a - --b + ++b + b--; // a = -2, b = 0
document.write("Value of --a - --b + ++b + b--: " + step4 + "<br>");
document.write("a now = " + a + "<br>");
document.write("b now = " + b + "<br><br>");

var result = --a - --b + ++b + b--;
document.write("Final result:<br>");
document.write("a = " + a + "<br>");
document.write("b = " + b + "<br>");
document.write("result = " + result + "<br>");



// question 3 ........ question 3 ......... question 3 ........ question 3
var userName = prompt("Enter your name:");
alert("Hello, " + userName + "! Welcome to our website.");



// question 4 ........ question 4 ......... question 4 ........ question 4
var num = prompt("Enter a number to show its multiplication table:");
if (num === "" || num === null) {
    num = 5;
}
num = Number(num);
document.write("<h2>Multiplication Table of " + num + "</h2>");
for (var i = 1; i <= 10; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}



// question 5 (A)........ question 5 (A)......... question 5 (A)........ question 5 (A).
var subject1 = prompt("Enter the name of subject 1:");
var subject2 = prompt("Enter the name of subject 2:");
var subject3 = prompt("Enter the name of subject 3:");

// question 5 (B)........ question 5 (B)......... question 5 (B) ....... question 5 (B).
var totalMarks = 100;

// question 5 (c) ....... question 5 (c) ........ question 5 (c) ....... question 5 (c).  
var marks1 = prompt("Enter marks of " + subject1);

// question 5 (D) ....... question 5 (D) ........ question 5 (D) ....... question 5 (D).
var marks2 = prompt("Enter marks of " + subject2);
var marks3 = prompt("Enter marks of " + subject3);

// question 5 (E) ....... question 5 (E) ........ question 5 (E) ....... question 5 (E).
var total = Number(marks1) + Number(marks2) + Number(marks3);
var percentage = (total / 300) * 100;

document.write("<br>Result:<br>");
document.write("Total Marks: 300<br>");
document.write("Obtained Marks: " + total + "<br>");
document.write("Percentage: " + percentage + "%<br>");