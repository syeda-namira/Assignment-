// 1. Empty array using literal notation.............
var studentNames1 = [];
console.log("Empty array (literal):", studentNames1);



// 2. Empty array using object notation........
var studentNames2 = new Array();
console.log("Empty array (object):", studentNames2);



// 3. Strings array...........
var fruits = ["apple", "banana", "mango"];
console.log("Strings array:", fruits);



// 4. Numbers array............
var marks = [10, 20, 30, 40];
console.log("Numbers array:", marks);



// 5. Boolean array..............
var isAvailable = [true, false, true];
console.log("Boolean array:", isAvailable);



// 6. Mixed array...............
var mixedArray = ["apple", 10, true, "banana", false];
console.log("Mixed array:", mixedArray);



// 7. Declare and initialize array.............
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
for (var i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}



// 8. Array of student names.................
var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var totalMarks = 500;
for (var i = 0; i < students.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;

    document.write(
        "Score of " + students[i] + " is " + scores[i] +
        ". Percentage: " + percentage + "%" + "<br>"
    );
}



// question 9 : Create array...........
var colors = ["Red", "Green", "Blue"];
document.write("Initial colors: " + colors + "<br><br>");

// a. Add color at beginning.........
var color1 = prompt("Enter a color to add at beginning:");
colors.unshift(color1);
document.write("After adding at beginning: " + colors + "<br><br>");

// b. Add color at end...........
var color2 = prompt("Enter a color to add at end:");
colors.push(color2);
document.write("After adding at end: " + colors + "<br><br>");

// c. Add two colors at beginning............
colors.unshift("Yellow");
colors.unshift("Purple");
document.write("After adding two colors at beginning: " + colors + "<br><br>");

// d. Remove first color..........
colors.shift();
document.write("After removing first color: " + colors + "<br><br>");

// e. Remove last color............
colors.pop();
document.write("After removing last color: " + colors + "<br><br>");

// f. Add color at specific index..............
var index1 = prompt("Enter index to add color:");
var newColor = prompt("Enter color name:");
colors.splice(index1, 0, newColor);
document.write("After adding color at index: " + colors + "<br><br>");

// g. Delete color(s) from specific index..............
var index2 = prompt("Enter index to delete color(s):");
var count = prompt("How many colors you want to delete:");
colors.splice(index2, count);
document.write("After deleting color(s): " + colors + "<br>");



// question 10 : Store scores
var scores = [320, 230, 480, 120];
document.write("Original Scores: " + scores + "<br><br>");
scores.sort();
document.write("Sorted Scores: " + scores);



// question 11 : Create cities array
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("Cities List: " + cities + "<br><br>");
var selectedCities = cities.slice(0, 3);
document.write("Selected Cities: " + selectedCities);



// question 12 : Create array
var arr = ["This ", "is ", "my ", "cat"];
var result = arr.join("");
document.write("Array: " + arr + "<br><br>");
document.write("String: " + result);



// question 13: Create array
var items = [];
items.push("Apple");
items.push("Banana");
items.push("Mango");
document.write("Array: " + items + "<br><br>");
document.write("First Out: " + items.shift() + "<br>");
document.write("Second Out: " + items.shift() + "<br>");
document.write("Third Out: " + items.shift() + "<br>");



// question 14: Create array
var items = [];
items.push("Apple");
items.push("Banana");
items.push("Mango");
document.write("Last In First Out:<br><br>");
document.write(items.pop() + "<br>");
document.write(items.pop() + "<br>"); 
document.write(items.pop() + "<br>"); 



// question 15 : 
var phones = [];
phones.push("Apple");
phones.push("Samsung");
phones.push("Motorola");
phones.push("Nokia");
phones.push("Sony");
phones.push("Haier");
document.write("<h3>Select your phone:</h3>");
document.write("<select>");
for (var i = 0; i < phones.length; i++) {
    document.write("<option>" + phones[i] + "</option>");
}

document.write("</select>");