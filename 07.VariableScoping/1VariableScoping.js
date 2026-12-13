//Global Scoping..Created variable can use anywhere..

// var age =15;  // for const and let as well..
// console.log(age);
// {
//     console.log(age);
// }
// if(true){
//     console.log(age);
// }



// Function Scope Variable..only accessible within function scope..

// function sayHello(){
//     var name = "Hello."  // Function scoped..
//     console.log("Satyam" ,name);
// }
// sayHello();
// // console.log(name); //Give error.. 


// Block Scope..

// {
//     var height = 180; //var is not a block scoped..accessible outside the block.. 
// }
// console.log(height);


// {
//     let height = 180; //let is a block scoped..can't accessible outside the block.. 
// }
// console.log(height); // Error..


// {
//     const height = 180; //const is a block scoped..can't accessible outside the block.. 
// }
// console.log(height); // Error..