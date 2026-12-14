// It is an entity..
// when a function is bind with their requred data called as closure..
// Closure --> {fuction + req. data/lexical scope/surrounding state}
// It doesn't make copy..reference is shared..

function outerFunction() {
  let name = "Satyam"; 
  function innerFunction() {
    console.log(name); 
  }
  return innerFunction;
}
let inner = outerFunction();
inner();