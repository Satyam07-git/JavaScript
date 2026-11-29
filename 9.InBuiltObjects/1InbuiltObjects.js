// 1.Math....

// console.log(Math.PI);

// console.log(Math.max(60,56,89,15,99,412));

// console.log(Math.min(60,56,89,15,99,412));

// console.log(Math.round(60.79));

// console.log(Math.floor(7.98));

// console.log(Math.ceil(8.6));

// console.log(Math.abs(-7));

// console.log(Math.random()); // get any random number between 0 & 1..

// console.log(Math.sqrt(9));

// console.log(Math.pow(8,2));


// 2.Date..

// let curr = new Date();
// console.log(curr); // Print current date and time..

// let date = new Date('June 20 2005 07:56');
// console.log(date);

// let date = new Date(1998,5,20,7); // Months starts from 0 indexing..
// console.log(date);


let newDate = new Date();

console.log(newDate.getDate());    // Day of month (1-31)
console.log(newDate.getDay());     // Day of week (0-6)
console.log(newDate.getMonth());   // Month (0-11)
console.log(newDate.getFullYear());// Full year
console.log(newDate.getHours());   // Hours (0-23)
console.log(newDate.getMinutes()); // Minutes (0-59)
console.log(newDate.getSeconds()); // Seconds (0-59)