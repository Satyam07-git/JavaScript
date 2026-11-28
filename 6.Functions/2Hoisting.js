// Hoisting..It is a process which helps in shifting the variable declartaion[var keyword],
// fuction declaration to the top of their scope..

// function sayMyName(finalName){
//     console.log(finalName);
// }
// sayMyName("Satyam.")

// Shifted function call at top of the function..

// sayMyName("Satyam.")
// function sayMyName(finalName){
//     console.log(finalName);
// }

// At compilation time the function automaticall shifted
// over the function call and execute the code..(Function Hoisting..)


// Var(Variable) Hoisting....

// console.log(age);
// var age = 25;
// console.log(age);

// When statement(console.log(age);) moved at top(in their current scope..),code runs..Output:- Undefined..
// because in var hoisting only variable part or declaration part (var age) moved at top 
// at compilation time not the value....therefore..Output:- Undefined..

// but in case of function..whole function(with definition)..shifted at top..


// using let and const keyword hoisting....
// Gives error(reference error)..can't access before initialisation..


// Using function expression..
// Function hoisting..not possible..

// Normal Function..Possible..

// sayMyName("Satyam.")
// function sayMyName(finalName){
//     console.log(finalName);
// }

// Function Expression..not possible..reference error..
// Same for arrow function declaration..

// console.log(sayMyName("Satyam."));
// let sayMyName = function (finalName){
//     console.log(finalName);
// }

// console.log(getExp(2,5));
// let getExp = (x,y) => {
//     return x**y;
// }  // Reference error


// Expression and arrow Function hoisting is possible using var hoisting..

console.log(greet);
var greet = function(){
    console.log("Hello World!");
} // Output:- Undefined..

// Class Hoisting..not possible..reference error..
// Class..Blueprint..
// Object..Actuall Instance..

// const object1 = new Human();
// class Human{
// }


 
