// question 1 .......... question 1 .......... question 1 .......... question 1 .
var arr = [[], [], []];
console.log(arr);


// question 2 .......... question 2 .......... question 2 .......... question 2 .
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
console.log(matrix[0]);
console.log(matrix[1]);
console.log(matrix[2]);



// question 3 .......... question 3 .......... question 3 .......... question 3 .
for (var i = 1; i <= 10; i++) {
    console.log(i);
}



// question 4 .......... question 4 .......... question 4 .......... question 4 .
var number = prompt("Enter table number:");
var length = prompt("Enter table length:");

for (var i = 1; i <= length; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}



// question 5 .......... question 5 .......... question 5 .......... question 5 .
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
console.log("");
for (var i = 0; i < fruits.length; i++) {
    console.log("Element at index " + i + " is " + fruits[i]);
}
// question 6 .......... question 6 .......... question 6 .......... question 6 .
document.write("<h3>Counting:</h3>");
for (var i = 1; i <= 15; i++) {
    document.write(i);
    if (i != 15) { document.write(", "); }
}
document.write("<br><br>");

// b. Reverse counting 10 to 1
document.write("<h3>Reverse counting:</h3>");
for (var i = 10; i >= 1; i--) {
    document.write(i);
    if (i != 1) { document.write(", "); }
}
document.write("<br><br>");

// c. Even numbers 0 to 20
document.write("<h3>Even:</h3>");
for (var i = 0; i <= 20; i += 2) {
    document.write(i);
    if (i != 20) { document.write(", "); }
}
document.write("<br><br>");

// d. Odd numbers 1 to 19
document.write("<h3>Odd:</h3>");
for (var i = 1; i < 20; i += 2) {
    document.write(i);
    if (i != 19) { document.write(", "); }
}
document.write("<br><br>");

// e. Series 2k to 20k
document.write("<h3>Series:</h3>");
for (var i = 2; i <= 20; i += 2) {
    document.write(i + "k");
    if (i != 20) { document.write(", "); }
}
document.write("<br><br>");



// question 7 .......... question 7 .......... question 7 .......... question 7 .
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Welcome to our bakery! What do you want to search for?");

if (userInput !== null) {
    var searchItem = userInput.toLowerCase();
    var index = A.indexOf(searchItem);
    if (index !== -1) {
        alert(searchItem.toUpperCase() + " is available at index " + index + " in our bakery");
    } else {
        alert("We are sorry, " + userInput + " is not available in our bakery");
    }
}



// question 8 .......... question 8 .......... question 8 .......... question 8 .
var A = [24, 53, 78, 91, 12];
alert("ARRAY ITEMS: " + A.join(", "));
var largest = A[0];
for (var i = 1; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}
alert("THE LARGEST NUMBER IS " + largest);



// question 9 .......... question 9 .......... question 9 .......... question 9 .
var A = [24, 53, 78, 91, 12];
alert("ARRAY ITEMS: " + A.join(", "));
var smallest = A[0];
for (var i = 1; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}
alert("THE SMALLEST NUMBER IS " + smallest);



// question 10 .......... question 10 .......... question 10 .......... question 10 . 
var multiples = "";
    for (var i = 1; i <= 100; i++) {
        if (i % 5 === 0) {  
            multiples += i + ","; 
        }
    }
    multiples = multiples.slice(0, -1);
    alert(multiples);