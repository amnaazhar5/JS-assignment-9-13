//********CHAPTER 9-11********//
//-----QUESTION 01-------//

//var city =prompt("Enter your city name");
//if (city === "Karachi") {
// document.write("Welcome to City of lights");
//}

//------QUESTION 02------//

//var gender =prompt("Enter your gender");
//if (gender === "male"){
//  document.write("Good Morning Sir");
//}
//if (gender === "female"){
//  document.write("Good Morning Ma'am");
//}

//-----QUESTION 03-------//

//var signalColor =prompt ("Enter signal Color");
//if (signalColor === "Red") {
//  document.write("Must Stop");
//}
//if (signalColor === "Yellow") {
//  document.write("Ready to move");
//}
//if (signalColor === "Green") {
//  document.write("Move Now");
//}

//-----QUESTION 04------//

//var fuel =prompt("Enter remaining fuel in liters");
//if (fuel < 0.25 ) {
//  document.write("Please refill the fuel in your car");
//}

//-----QUESTION 05------//

// a) 

//var a = 4;
//if (++a === 5) {
// alert("given condition for variable a is true");
//}

//b)

//var a = 82;
//if (b++ === 83) {
// alert("given condition for variable a is true");
//}

//C)

//var c = 12;
//if (c++ === 13) {
//alert("Condition 1 is true");
//}
//if (c++ === 13) {
 // alert("Condition 2 is true");
//}
//if (++c < 14) {
//  alert("Condition 3 is true");
//}
//if (c === 14) {
//  alert("Condition 4 is true");
//}

//d)

//var materialCost = 20000;
//var laborCost = 2000;
//var totalCost = materialCost + laborCost;
//if (totalCost === laborCost + materialCost){
//  alert("The cost equals");
//}

//e)

//if (true){
//  alert("True");
//}
//if (false){
//  alert("False");
//}

//f)

//if ("car" < "cat") {
//  alert("car is smaller then cat");
//}

//------QUESTION 06------//

//var sub1 = Number(prompt("Enter Marks of Subject 1:"));
//var sub2 = Number(prompt("Enter Marks of Subject 2:"));
//var sub3 = Number(prompt("Enter Marks of Subject 3:"));
//var totalMarks = Number(prompt("Enter total marks"));

//var obtainedMarks = sub1 + sub2 + sub3;
//var percentage = (obtainedMarks/totalMarks) * 100;
//var grade , remarks;

//if(percentage >= 80){
//  grade = "A-One";
//remarks = "Excellent";
//}
//if(percentage >= 70){
//  grade = "A";
//  remarks = "Good";
//}
//if(percentage >= 60){
//grade = "B";
//  remarks = "You need to improve";
//}
//else{
//  grade = "Fail";
//  remarks = "Sorry";
//}
//document.write("Total Marks: " + totalMarks + "<br>");
//document.write("Marks Obtained: " + obtainedMarks + "<br>");
//document.write("Percentage: " + percentage.toFixed(0) + "%<br>");
//document.write("Grade: " + grade + "<br>");
//document.write("Remarks:" + remarks);

//-------QUESTION 07----//

//var secretNum = 7;
//var guess = +prompt("Guess the secret number (1 to 10)");
//if (guess === secretNum){  
//alert("Bingo! Correct answer ");
//}
//if (guess + 1 === secretNum){
//alert("Close enough to the correct answer ");
//}

//-----QUESTION 08-------//

//var num = +prompt("Enter number to check divisibility by 3 ");
//if (num % 3 === 0) {
//  alert("The number is divisible by 3");
//}

//------QUESTION 09------//

//var number = prompt("Enter a number:");
//number = Number (number);
//if (number % 2 === 0){
//  alert(number + " is even.");}
//else {
//alert(number + " is odd.");
//}

//------QUESTION 10-------//

//var temperature = prompt("Enter the temperature:");
//temperature = Number(temperature);
//if (temperature > 40){
//  alert("It is too hot outside.");
//} else if (temperature > 30){
//alert("The Weather today is Normal.");} else if (temperature > 20){
//alert("Today’s Weather is cool.");
//} else if (temperature > 10){
//  alert("OMG! Today’s weather is so Cool.");
//} else {
//  alert("It's freezing outside!");
//}

//-----QUESTION 11-------//

//var firstName = Number(prompt("Enter first number:"));
//var secondName = Number(prompt("Enter second number:"));
//var op = prompt("Choose an operation ( +, -, *, /, %):");
//if (op === "+"){
//  alert("Answer:" + (firstName + secondName));
//  }else if (op === "-"){
//  alert("Answer:" + (firstName - secondName));
//} else if (op === "*"){
//   alert("Answer:" + (firstName * secondName));
//} else if (op === "/"){
  //  if (secondNum !== 0){
   //   alert("Answer:" + (firstName / secondName));
   //}
//else {
//  alert("Error: Cannot divide by zero!");
//}    
//} else if (op === "%") {
  //if (secondName !== 0) {
//    alert("Answer:" + (firstName % secondName));
//  } else {
//    alert("Error: Cannot take modulus by zero!");
    //}
//}else{
 // alert("Invalid input! Use +, -, *, /, or %.");
//}

//------CHAPTER 12-13------//
//***Question 01 skip***

//****QUESTION 02****//

//var number1 = Number(prompt("Enter first integers:"));
//var number2 = Number(prompt("Enter second integers:"));
//if (number1 > number2){  document.write("Large number is: " + number1);
//} else if (number1 > number2) {
//  document.write("Large number is: " + number2);
//} else {
//  document.write("Both numbers are equal.");
//}

//------*QUESTION 03*------//

//var num = Number(prompt("Enter a number:"));
//if (num > 0){
//  document.write("Positive.");
//} else if (num < 0){
//  document.write("Negative.");
//}else {
//  document.write("Zero.");
//}

//------*QUESTION 04*------//

//var char = prompt("Enter an alphabet:");
//if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u" ||
//char === "A" || char === "E" || char === "I" || char === "O" || char === "U" ){
//  document.write("true");
//} else {
//document.write("false");
//}

//------*QUESTION 05*-------//

//var correctPassword = "Amna94285";
//var userPassword = prompt("Enter your password:");
//if (userPassword === "" || userPassword === null){
//  document.write("Please enter your password");
//}else if (userPassword === correctPassword){
//  document.write("Correct! the password you entered matches the original password.");
//}else {
//  document.write("Incorrect Password");
//}

//-------*QUESTION 06*-------//

//var greeting;
//var hour = 13;
//if (hour < 18){
//  greeting = "Good day";
//} else {
//  greeting = "Good evening ";
//}
//document.write(greeting);

//-----*QUESTION 07*-----//

//var time = Number(prompt("Enter time in 24-hour format:"));
//if (time >= 0 && time < 1200){
   // alert("Good morning!");
//}
//else if (time >= 1200 && time < 1700){
   // alert("Good afternoon!");
//}
//else if (time >= 1200 && time < 2100){
  //  alert("Good evening!");
//}
//else if (time >= 2100 && time <= 2359){
//    alert("Good night!");
//}
//else{
   // alert("Invalid time! Please enter between 0000 and 2359");
//}

//**(⁠◔⁠‿⁠◔⁠)----END---(⁠◔⁠‿⁠◔⁠)**//