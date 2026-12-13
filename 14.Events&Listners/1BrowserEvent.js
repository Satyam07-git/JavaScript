// It just like an announcement..
// eg.scroll,click,key press....with all this an action is involved..

// Event-Target..entity..where an event received..
// and their may be an event-listner or event-handler may be applied..
// the action performed by it--> location..called as event listner..
// click(event) --> button(event-target) --> action --> list down at location what it perform..(event-listner)
// eg..button..or all html elements..


// add or remove event listner..
//syntax..
// <event-target>.addEventListner(<event_type> , <fuction->action>);

// add..

// function changeText(){
//     let fpara=document.getElementById('fpara');
//     fpara.textContent="Hello Satyam."
// }
// // let fpara=document.getElementById('fpara');
// fpara.addEventListener('click',changeText);

//remove..

// fpara.removeEventListener('click',changeText);



// Phase of Event..
// Up-to-down..Capturing Phase..At-target..
// Down-to-up..Bubbling Phase..Target to root hierarchy elemrnt..
// addEventListner()..by default applying in bubbling phase..
// for capturing phase..set usecapture value as true..


// Event Object....
// When any event happend it's objet stored in eventListner..
// Event(click)-->addEventListner(event..(object))..if we want we can use it..

// function changeText(event){
//     console.log(event);
//     let fpara=document.getElementById('fpara');
//     fpara.textContent="Hello Satyam."
// }
// // let fpara=document.getElementById('fpara');
// fpara.addEventListener('click',changeText);


// Default action..change default behaviour of any element or tag..
// eg..anchor tag..

// let anchorElement=document.getElementById('fanchor');
// anchorElement.addEventListener('click',function(event){
//     event.preventDefault();
//     anchorElement.textContent='click done'
// });



// Avoiding too many listners..


// let paras = document.querySelectorAll('p');
function alertPara(event) {
    alert("You have clicked on page: " + event.target.textContent);
}
// for (let i = 0; i < paras.length; i++) {
//     let para = paras[i];
//     para.addEventListener('click', alertPara);
// }

let myDiv=document.getElementById('wrapper');
document.addEventListener('click',alertPara);

// DOM content loaded..