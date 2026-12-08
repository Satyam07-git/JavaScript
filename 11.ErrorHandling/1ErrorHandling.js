// Error..The event due to which normal flow execution get distrupt..
// Types..
// 1.Compile time error..(at parsing time(convert in machine understandable language..) time..)
// Error which we get to know before the execution of the code..
// eg..Syntax Error..

// 2.Run-Time error..
// At time of execution..
// eg..Reference error..



// Error Handling....

// 1.try-catch block....
// in try scope..write that lines of code..from which their will be a possibility that we get error..
// The error catch by the catch scope..e is a variable(name of the error)..
// In try scope..after the error line..code will not futher execute..
// If their is no error..catch block will not execute..


// try{
//     console.log("try block statrts here");
//     console.log(x);
//     console.log("try block ends here"); // not run..
// }
// catch(e){
//     // define krte hai, error ko kaise sahi krna chahte hai..kr skte hai..
//     // eg..retry logic,fallback mechanism,custom error..
//     console.log("Inside Catch block");
//     // error print..
//     console.log("Your Error: ",e);
// }


// finally block..this will run everytime..no defendency of error..

// try{
//     console.log("try block statrts here");
//     console.log(x); // Reference Error..x not defined..
//     console.log("try block ends here"); // not run..
// }
// catch(e){
//     // define krte hai, error ko kaise sahi krna chahte hai..kr skte hai..
//     // eg..retry logic,fallback mechanism,custom error..
//     console.log("Inside Catch block");
//     // error print..
//     console.log("Your Error: ",e);
// }
// finally{
//     console.log("Run EveryTime")
// }




// Show error/propogate/return error..by self..using throw keyword..

// try{
//     console.log(x); // Reference Error..x not defined..
// }
// catch(e){
//     throw new Error("Bhai x to define kro..")
// }

let errorCode = 100;
if(errorCode==100){
    throw new Error("Invalid Json");
}
