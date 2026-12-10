// Window object..global object..top most..create by browser..
// Everything is a subset of window object..

// DOM(Document Object Model)..

// eg.. 
// (htmlCode --> JS Object --> Document)...combinaly called DOM..
// In HTML..
// tags --> token(by tokeniser) --> nodes --> DOM 


// BOM(Browser Object Model)....
// All the interactions happening with the browser except the HTML content..
// eg..history,screen size,navigation..


// Changing HTML using JS..

// 1.Access Element..(fetch tags,ID,class,elements..)
// run on browser console window..

// Method 1..

// fetch using id name..
// document.getElementById("fpara");
// document.getElementById("fheading");

// //fetch using class name..
// document.getElementsByClassName("text");

// //fetch using tag name..
// document.getElementsByTagName('p');

// // Method 2..query selector..

// document.querySelector('#fpara');
// document.querySelector('.text'); //always dispaly the first object in multiple objects with text class..
// document.querySelector('p'); //always dispaly the first object in multiple objects with text class..

// document.querySelectorAll('.text') // show all
// document.querySelectorAll('p') // show all


// // update existing element....

// // 1.innerHTML..(get/set)

// let para=document.getElementById("fpara");
// para.innerHTML // Print tags..(Get)..
// para.innerHTML = '<p> Hello </p>' // (Set)..

// // 2.outerHTML..(homework..)

// // 3.text-content..(print same as writen in code..)

// let element=document.querySelector('#fdiv');
// element.textContent  // enter commamnd from keyboard is visible with text..


// // 4.innerText..(print or render as same as on UI)

// let ele=document.querySelector('#fdiv');
// ele.textContent // only text visible..give output same as the UI render on browser..



// // Adding element..(.appendchild()..)

// let head = document.createElement('h1');
// head.textContent="Satyam Chaurasiya"

// // want to make child of body..

// let bodyTag=document.querySelector('body');
// bodyTag.appendChild(head)
// child always add in last..


// Insert at any position..
// (give two value..position(beforebegin,afterbegin,beforeend,afterend) & HTMLcontent)

// let mydiv=document.querySelector('#mydiv')
// let newElement=document.createElement('span')
// newElement.textContent="This is me Satyam"
// mydiv.insertAdjacentElement('beforebegin',newElement)
// mydiv.insertAdjacentElement('afterbegin',newElement)
// mydiv.insertAdjacentElement('beforeend',newElement)
// mydiv.insertAdjacentElement('afterend',newElement)



// Removal....removeChild()....
// parent/child required..

let parent=document.querySelector('#mydiv')
let child=document.querySelector('#remove')
parent.removeChild(child);














