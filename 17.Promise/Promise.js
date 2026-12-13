// Promise is an object represents the eventual completion(or failure) of an asynchronous operation and its resulting variable
// Check the state of asynchronous code..
// States..Pending,Fulfilled,Rejected..
// Pending: initial state, neither fulfilled nor rejected.
// Fulfilled: meaning that the operation was completed successfully.
// Rejected: meaning that the operation failed.
// This lets asyn methods return values like synch methods..(at same time or on the spot..)
// Instead of immediately returning the final value, the asynchronous method returns a promise to supply the value at some point in the future.

// Try to write the asyn code in promise..
// Syntax..
// new Promise((resolve,reject)=>{
//     // statement..  
// });

// let firstPromise=new Promise((resolve,reject)=>{
//     console.log("Satyam"); //Sync code..
//     resolve(100);// output in browser console..
//     reject(new Error("Server Error"));
// });


// let firstPromise=new Promise((resolve,reject)=>{
//     setTimeout(function sayName(){
//        console.log("Satyam Chaurasiya")
//     },15000);
//     resolve(1);
// });


// Promise --> Fulfilled --> then()
// Promise --> Reject/failure --> catch()
// finally block..always run..
// we can also use multiple then,catch block..
// let promise1 = new Promise((resolve,reject)=>{
//     let success =true;
//     if(success){
//         resolve("Promise Fulfilled");
//     }
//     else{
//         reject("Promise Rejected");
//     }
// });

// promise1.then((message)=>{
//     console.log("The Message is" + message);
// }).catch((error)=>{
//     console.log("Error: " + error);
// }).finally((message)=>{
//     console.log("Always run")
// });\


// Multiple promise..

let promise1=new promise((resolve,reject)=>{
    setTimer(resolve,1000,"First");
})
let promise2=new promise((resolve,reject)=>{
    setTimer(resolve,2000,"Second");
})
let promise3=new promise((resolve,reject)=>{
    setTimer(resolve,3000,"Third");
})

promise.all([promise1,promise2,promise3]) // execute when all upper promise fullfilled
.then((values)=>{
    console.log(values);
}).catch((error)=>{
    console.log("Error: " + error)
});



