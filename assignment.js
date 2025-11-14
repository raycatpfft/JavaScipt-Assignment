// Question1 - welcome message
alert("welcome!");

//_________________________________________________________________________________________________________

// Question2 - storing name
let myName = "shaiz";
console.log("my name is:", myName);

//_________________________________________________________________________________________________________

// Question3 - two numbers + addition
let x = 12;
let y = 8;
let sum = x + y;
console.log("sum is:", sum);

//_________________________________________________________________________________________________________

// Question4 - legal variable names:
let username;
let user_age;
let totalAmount;
let $rate;
let hello123;

// illegal variable names:
// let 1test;     - cause it starts with number
// let my-name;   - hyphen not allowed so it's illegal
// let @test;     - special character not allowed 
// let user name; - space not allowed
// let null;      - undefined value 

//_________________________________________________________________________________________________________

// Question5 - math operation:
let a = 20;
let b = 4;

console.log("add:", a + b);
console.log("sub:", a - b);
console.log("multiply:", a * b);
console.log("divide:", a / b);

//_________________________________________________________________________________________________________

// Question6 -> part (a) - even or odd:
let num = 17;

if (num % 2 === 0) {
    console.log("even number");
} else {
    console.log("odd number");
}

//_________________________________________________________________________________________________________

// Question6 -> part (b) pre and post increment & decrement:
let n = 5;

console.log("pre-increment:", ++n);   // goes up first, then shows
console.log("post-increment:", n++);  // shows first, then goes up
console.log("after increment:", n);    

console.log("pre-decrement:", --n);   // goes down first, then shows
console.log("post-decrement:", n--);  // shows first, then goes down
console.log("after decrement:", n);

//_________________________________________________________________________________________________________

// Question7 joining first and last name:
let firstName = "makhdoom";
let lastName = "shaiz";

// putting them together
let fullName = firstName + " " + lastName;

// showing it on screen
console.log("my full name is " + fullName);

//_________________________________________________________________________________________________________

// Question 8 - asking user about their favorite color using prompt
let favColor = prompt("what's your favorite color doe?");

// show a message using their answer
console.log("Subarshii desu, your favorite color is " + favColor + "!"); 

//_________________________________________________________________________________________________________

// Question 9 - check if a number is bigger than 10 using if
let number = 15;

if (number > 10) {
    console.log("yatta! the number is bigger than 10");
}

//_________________________________________________________________________________________________________

// Question 10 - compare 5 and "5" using == and ===
console.log("5 == '5':", 5 == "5");   // true
console.log("5 === '5':", 5 === "5"); // false

//_________________________________________________________________________________________________________

// Question 11 - ask the user for marks and give them a grade using if...else
let marks = parseFloat(prompt("enter your marks")); // convert to number

if (marks >= 80) {
    console.log("A grade");
} else if (marks >= 60) {
    console.log("B grade");
} else if (marks >= 40) {
    console.log("C grade");
} else {
    console.log("Fail");
}

//_________________________________________________________________________________________________________

// bonus question - simple calculator using user input and if...else
let n1 = parseFloat(prompt("enter first number")); 
let n2 = parseFloat(prompt("enter second number")); 
let op = prompt("enter operator (+, -, *, /)"); 

if (op === "+") {
    console.log("Result:", n1 + n2);
} else if (op === "-") {
    console.log("Result:", n1 - n2);
} else if (op === "*") {
    console.log("Result:", n1 * n2);
} else if (op === "/") {
    console.log("Result:", n1 / n2);
} else {
    console.log("that operator doesn’t work, try again");
}
