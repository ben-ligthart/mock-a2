// Define three variables using let, assigning them to a string, a boolean, and a number respectively.

let fullName = "benjamin ligthart"; //string 
let age = "21"; // number 
let student = "ture"; //boolean 

/* 2. [10] Write five different comparisons between two values that produce a boolean result, 
and then add a comment that gives the result and explains your answer (e.g., 5 > 3 / true; 5 is greater than 3). 
You must use at least three different comparison operators, and include at least one comparison using the strict
 equality operator (===).*/ 

 10 > 5;    // true 10 is greater than 5 
 3 < 10;    // true 3 is less tha 10 
 7 === 7;    // true 7 is strictly equal to 7
 4 !== 9;    // true 4 is not equal to 9 
 6 >= 6;    // true 6 is greater than or equal to 6 

 //  3. [2] Output the equation "5 * 4 = 20" by calculating the answer (20) and using a template literal for the result. 

 console.log('5 * 4 = ${ 5 * 4 }')

 // 4. [2] Provide two different ways of converting a number to a string. 

 srting(123);
 '${ 123 }';

 //5. [3] Write a boolean expression that uses all three of the logical operators (AND, OR, NOT). 
 // && AND 
 // ll OR 
 // ! NOT
 
 boolean canDrive ( age > 18 && hasLicense) ll !(age < 18);

 // 6. 5 Write a function that takes a single number as a parameter and
 //  returns a boolean depending on whether the input number is positive (true) or negative zero (false). 

function isPositive(number) {
    return num > 0; 
 }

 function isNegative(number){
    return num < 0;
 }


// 7. [10] Write two loops, one for loop, and one while loop which each output the numbers 1 through 10 inclusive. 

//while loop 

for(let i = 1; i<= 10; i++){
   console.log(i);
}

//for loop 
let J = 1;
while (j <=10){ 
   console.log(j);J++ 
}

// 8. [5] Prompt the user for a number, then using a single if statement, output a message if the input number
//  is either 5, or 13, or is divisible by 3. 

 if userNumber= number(prompt("enter a number"));
 if (userNumber === 5 ┃┃ userName === 13 ┃┃ userName % 3 === 0 { 

   console.log("the number meets the criteria!");

 }

 //9. [10] Prompt the user for their favourite season. You can assume they will only provide one of "summer", 
 // "winter", "autumn", and "spring". Use a chained if .. else if statement to output a different message
 // depending on their selection. Now write an alternative way of solving this problem using a switch statement 
 // instead of the if .. else if chain.

//solution
//chained if and else if statement 

let season = prompt("what is your favorite season?"); if season (season === "summer"){
   console.log("summer is great for the beach");}

   else if (season === "winter"){
      console.log("winter is great for skiing");
   }
   else if (season ==== "autumn"){
      console.log("Autumn has beautiful colors");
   }
   else if (season === "spring"){
      console.log("spring brings the flowers");
   }

// switch statement 

case "summer":
   console.log("summer is great for the beach!"); 
   break;
case "winter":
   console.log("Winter is great for skiing");
   break;
case "atumn":
   console.log("autumn has beautiful colors");
   break;
Case "spring":
   console.log("spring brings the flowers");
   break;


let season = prompt("what is your favourite season?"); 
if(season === "summer"){
   console.log{
      "summer brings the sun"
   }
}