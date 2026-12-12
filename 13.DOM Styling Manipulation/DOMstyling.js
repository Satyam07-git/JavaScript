let paraElement = document.getElementById('spara');
paraElement.style.backgroundColor= 'blue'; // only handle single thing with it....

// Handle multiple things..
let secondElement=document.getElementById('sdiv');
secondElement.style.cssText = "background-color:orange; color: white; padding:0.5rem"


// setAttributes..use to set id,class...
let firstElement=document.querySelector('fdiv');
firstElement.setAttribute('class','divClass');

// firstElement.setAttribute('style',"padding:0.1rem" ); // remove all the initial styling written..



// className..
firstElement.className="DivPara";


// .classList..
let fpara = document.querySelector('#fpara')
fpara.classList.add('thirdclass');
fpara.classList.remove('fpara');
fpara.classList.toggle(spraa); // add
fpara.classList.toggle(spraa); // remove
fpara.classList.contains('firstpara') // print this class present or not in True or False..
