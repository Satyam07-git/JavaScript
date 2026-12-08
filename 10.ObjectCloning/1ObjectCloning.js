// Dynamic Nature of object....Objects propertise can change at run time....

// let obj={
//     age:12,
//     wt:34,
//     ht:140
// }
// console.log(obj);
// obj.color = "White";
// console.log(obj);


// Object Cloning..

// 1.By using spread operator(...)..

// let dest = src; // it's making copy not clone....

//Cloning..

// let src={
//     age:12,
//     wt:34,
//     ht:140
// };
// let dest={...src};
// console.log("src: ", src);
// console.log("dest: ", dest);


// 2. Assign Method....


// let src={
//     age:12,
//     wt:34,
//     ht:140
// };
// let dest = Object.assign({},src);
// src.age=90;  // To check clone hua hai ki nhi..
// console.log("src: ", src);
// console.log("dest: ", dest);

// Clone to  object..\

// let src={
//     age:12,
//     wt:34,
//     ht:140
// };
// let src2={
//     value:102,
//     name:"Satyam"
// };
// let dest = Object.assign({},src,src2);
// src.age=90;  // To check clone hua hai ki nhi..
// console.log("src: ", src);
// console.log("dest: ", dest);


// 3. By iteration method..

let src={
    age:12,
    wt:34,
    ht:140
};
let dest = {};
for(let key in src){
    let newKey = key;
    let newValue = src[key];
    //insert newKey and value in dest and create a clone..
    dest[newKey] = newValue;
}
src.age=90;
console.log("src: ", src);
console.log("dest: ", dest);

