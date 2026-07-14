//What is function ?
// => A function is a block of code which performs specific tasks

//Types:
// name function and Anonymous Function

function sayHello() {
  console.log("Hello world");
}
sayHello();

//IIFE
//Imidately Invoke Functional Expression ()()
//this is anynomous function
(function () {
  console.log("Hello man");
})(); // () lea call garxa

//function with parameter
function sayHelloWithName(name) {
  //receive huni is parameter ie name is parameter 
  console.log("Hello", name);
}
sayHelloWithName("Ramu"); // pass huni is argument . argument is value to parameter 

//anynomous function with parameter 
(function(name){
    console.log("ByeBye",name);
})("Ram");




// note : 
// JavaScript bujna : Objecct
// Node bujna callback function 
//Express bujna : Middleware
//React bujna : component 


//name function with parameter return Type
function sumOfTwoWord(num1,num2){
    let sum = num1 + num2;
    return sum;
}
let totalSum = sumOfTwoWord(10,15);
console.log(totalSum);


var result2 = (function(num_1,num_2){
    let sum = num_1 + num_2;
    return sum;
})(11,22);
console.log(result2); 