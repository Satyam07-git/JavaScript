//Asyn-await..
// Using this we can execute async code like sync code..
// use to handle promise..
// always return promise..

// async function getData(){
//     setTimeout(function(){
//         console.log("I am inside timeout block")
//     },3000);
// }
// getData();

//fetch API....
// The Fetch API provides an interface for fetching resources (including across the network). 

// scenario..
// prepare url/api endpoint --> sync..
//await // fetch data --> network call --> asyn..
// process data --> sync

// due to await..untill the 2nd line will execute..the flow of execution doesn't move to the 3rd line..
// due to this async behave hai sync task..

// async function getData(){
//     // get request - async..
//     let response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
//     // parse json - async..
//     let data=await response.json();
//     console.log(response);
// }
// getData();


// Post..

const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
const url = "https://example.org/post";
const option={
  method: "POST",
  body: JSON.stringify({ username: "example" }),
  headers: myHeaders,
};
async function getData(){
    const url = "https://jsonplaceholder.typicode.com/comments?postId=1" ;
    const response=await fetch(url);
    let data = await response.json();
    console.log("Get data response: ", data);
}
async function postData(){
    const response=await fetch(url,option);
    let data = await response.json();
    console.log("Post data response: ",data);
}
async function processData(){
    getData();
    postData();
}
processData();

