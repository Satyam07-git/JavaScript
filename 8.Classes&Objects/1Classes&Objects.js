// Classes..It a blueprint..which consist of data members,functions....
// In class scope..it consist of class state/property and behaviour/functionality..
// Objects..Actual Instance..
// We need object to access that data members or function from the classes..

// class human{
//     // Properties..
//     age = 13; // Default..Public..usable in and out the class..
//     #wt = 80; // Private..Only usable in class scope..
//     ht = 180;

//     // Behaviour..
//     walking(){
//         console.log("I am walking" , this.#wt);
//     }
//     running(){
//         console.log("I am running");
//     }
// }
// // Object Creation..
// let obj = new human();
// console.log(obj.age);
// obj.walking();


// Accessing Private data member outside the class..by the help of..
// getter..a function use to fetch the value..
// setter..which set/modifies the value..
// Purpose of use....Semantic clarity in code/Encapsulation/To provide data production..


// class human {
//     // Properties
//     age = 13;
//     #wt = 80;
//     ht = 180;

//     // Behaviour
//     walking() {
//         console.log("I am walking", this.#wt);
//     }

//     running() {
//         console.log("I am running");
//     }

//     // Getter
//     get fetchWeight() {
//         return this.#wt;
//     }

//     // Setter
//     set modifyWeight(val) {
//         this.#wt = val;
//     }
// }

// // Object Creation
// let obj = new human();
// console.log(obj.age);
// obj.walking();
// console.log(obj.fetchWeight); // Getter
// obj.modifyWeight = 75; // Setter
// console.log(obj.fetchWeight);


// Constructor..A special function used to initialise the uninitialised variable and modify the value of both
// public or private members..

class human {
    age;
    #wt = 80;
    ht = 180;
    constructor(newAge, newHeight, newWeight){
        this.age = newAge;
        this.ht = newHeight;
        this.#wt = newWeight;
    }
    get fetchWeight() {
        return this.#wt;
    }
}
let obj = new human(50,190,101);
console.log(obj.age, obj.ht, obj.fetchWeight);






