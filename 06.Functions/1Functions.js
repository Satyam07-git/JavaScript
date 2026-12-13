// Block of code that perform specific task..that can use repeatedly..
// Make code modular,increase readebility..reuse code..

// Syntax..
//function function_name(){
      //statement..
// }

// function sayMyName(){
//     console.log("Satyam Chaurasiya.")
// }
// // function call..
// sayMyName();

// function printCount(){
//     for(let i = 0;i<=100;i++){
//         console.log(i);
//     }
// }
// printCount();

// Parametric function..

// function printNumber(num){  // num is a parameter..
//     console.log("Number:-",num);
// }
// printNumber(5);  // 5 is an argument..

// function getAverage(num1,num2){
//     let avg=(num1+num2)/2;
//     console.log(avg);
// }
// getAverage(6,9);


// Returns Functions..

// function getSum(a,b,c){
//     let sum = a+b+c;
//     return sum;
// }
// let ans = getSum(1,2,3);
// console.log(ans);

//Note: Code written below return statement never runs..


//Store function in a variable..

// function getMulti(a,b){
//     return a*b;
// }
// console.log(getMulti(5,6));

// let getMulti=function(a,b){
// const getMulti=function(a,b){ // Best to use..const to overcome while debugging..
//     return a*b;
// }
// console.log(getMulti(5,6));

// const squareNumber=function(num){
//     return num**2;
// }
// console.log(squareNumber(5));


// Arrow function creation..(recommended..)

// const squareNumber=function(num){
//     return num**2;
// }
// console.log(squareNumber(5));

// const squareNumber=(num) => {
//     return num**2;
// }
// console.log(squareNumber(5));

// let getExp = (x,y) => {
//     return(x**y);
// }
// console.log(getExp(2,5));


// Default Parameter..

// function sayName(myName = "Satyam"){ // "Satyam act as default parameter.."
//     console.log(myName)
// }
// sayName(); // Output:- Satyam

// function sayName(myName = "Satyam"){ 
//     console.log(myName)
// }
// sayName("Satyam Chaurasiya"); // If we pass value..passed value will be output..
// // Output:- Satyam Chaurasiya


// Passing object as default parameter..

// function solve(value={age:15,wt:90,ht:190}){
//     console.log("Hello",value);
// }
// solve();


// Passing arrays as default parameter..

// function solve(value = ["Satyam","Rahul","Shivam"]){
//     console.log("Hello",value);
// }
// solve();


// null and undefined..

// function solve(value = "Rahul"){
//     console.log("Hello",value);
// }
// solve(null); // Output:- Null

// function solve(value = "Rahul"){
//     console.log("Hello",value);
// }
// solve(undefined); // Output:- Rahul


// Function as default parameter....

function getAge(){
    return 24;
}
function utility(name="Satyam", age=getAge()){
    console.log(name," ",age);
}
utility();