// Code 1...
// JS --> standard way to know much time my code to run or execute..
// performance.now() --> gives timestan..

const t1 = performance.now();
for(let i=1;i<=100;i++){
    let para=document.createElement('p');
    para.textContent="This is para " + i;
    document.body.appendChild(para);
}
const t2=performance.now();
console.log("Total time by code 1: " (t2-t1)); // Output in browser console..


// Code 2..(Faster code..)

const t3 = performance.now();
let mydiv=document.createElement('div');
for(let i=1;i<100;i++){
    let para = document.createElement('p');
    para.textContent="This is para " + i;
    mydiv.appendChild(para);
}
document.body.appendChild(mydiv);
const t4 = performance.now();
console.log("Total time by code 2: " (t4-t2));


//Reflow..it is a process of calculating position/dimension of a particular element needed to show that element on window..
// it is a computaionally intensive task..

// Repait..process of displaying content pixel by pixel..
// It is faster than reflow..

//lower the reflow and repaint,faster the code..

// Code 1..requred 100 reflows and repaints while code 2 required only 1 reflow and repaint..
// that's why code 2 is faster than code 1..



// Good practice....

// Document Fragment....
// Light weight document object..
// when we add or append elements in it..
// it not get extra reflow and repaint..

let fragment = document.createDocumentFragment();
for(let i=1;i<100;i++){
    let para = document.createElement('p');
    para.textContent="This is para " + i;
    //No reflow and repaint for the below line..
    fragment.appendChild(para);
}
//the below line takes 1 reflow and 1 repaint..when added to the actual document..
document.body.appendChild(fragment);






