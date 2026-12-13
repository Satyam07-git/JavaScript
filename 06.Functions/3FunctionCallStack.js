// Function Call Stack....
// Stack..DS..stores data in LIFO(Last in first out)..format..

// In JS when the fuction/multiple functions are called..
// they stores in stack sequentially from bottom(PUSH)..
// and afte the fuction return/stop..they removed from the stack(POP)/their entries removed..
// in LIFO ordering..

// Function call stack is mentained..to keep tracking/record of the ordering of the function call/execution..

// Function :- First Class Citizens..
// Plays many roles in JS..
// assign variable..
// pass function as argument..
// return function..
// use functions in DS..
// use as property in objects..etc..

// 1.Assign variable..

// let greet = function(){
//     console.log("Hello World!");
// }
// greet();


// 2.Pass function as argument..

// function greetMe(greet,fullName){
//     console.log("Hello ",fullName);
//     greet();
// }
// function greet(){
//     console.log("Hello World!");
// }
// greetMe(greet,"Satyam");


// 3.Return function..

// function solve(num){
//     return function(num){
//         return num*num;
//     }
// }
// let ans = solve(5);
// let finalAns = ans(10);
// console.log(finalAns);


// 4.Use functions in DS..

// const arr = [
//     function(a,b){
//         return a+b;
//     },
//     function(a,b){
//         return a-b
//     },
//     function(a,b){
//         return a*b
//     }
// ];
// let  first = arr[0];
// let ans = first(5,10);
// console.log(ans);
// let  second = arr[1];
// let ans1 = second(5,10);
// console.log(ans1);
// let  third = arr[2];
// let ans2 = third(5,10);
// console.log(ans2)


// 5.Use as property in objects..

let obj = {
    age:25,
    wt:26,
    ht:180,
    greet: () => {
        console.log("Hello World!");
    }
}
console.log(obj);
console.log(obj.age);
obj.greet();