//what is datatypes
//-> Classification of datas is called datatypes

// Premitive data types
// -> string : "" or '' , number (int or decimal doesnt matter) , boolean (true ,false) , undefined : undefined , null

//Non-primitive (complex data type)
// -> Object :
//student {
//     key : value,
// }

// Array
//  students = ['Apple','ball']; //index

//fruits = ["Apple", "Banana", "Cat"];
//array of objects

Person = [
  //aarays of objects
  { name: "Ram", phone: 9800, email: "ram@gmail.com", isMarried: false },
  {
    name: "Shyam",
    phone: [9988, 9999],
    email: "ram@gmail.com",
    isMarried: false,
  },
  {
    name: "Hari",
    phone: {
      home: [99888, 99999],
      work: [9444, 9555],
    },
    email: "ram@gmail.com",
    isMarried: false,
  },
];

//variable
// ES5 (2014) , ES6 ECMA Script -> standarized scripting language
// -> var , const , let

var a = "ram";
var a = 9888; // this can be done

console.log(a);

let b = 555;
b = "apple";  // let b = "apple" ; garna paunna 
console.log(b); 


// camel Case : personName = "Appi";
// snake_case : total_amount = 100;

//object 

var student = {
    name : "Ram",
    roll : 26,
    phone : 999,
    email : 'ram@gmail.com',
    address : {
        tempAddress : "Kathmandu",
        permAddress : "Dolkha"
    },
    isMarried : false,
}
//notations : dot . , bracket []
console.log(student.address.tempAddress);
console.log(student["phone"]); 

// to add key to the object 
student.id = 'AC01';

//change 
student.phone = "7777";

console.log(student["id"]); 

//using bracket
student['age'] = 20;

console.log(student["age"]); 

//Array 

let fruits = ["Apple", "Banana", "Litchi"];

console.log(fruits[0]);
console.log(fruits.indexOf("Apple"));

//push 
fruits.push("Orange");
console.log(fruits);
//unshift 
fruits.unshift("Gauva");
//splice
fruits.splice(0,0,"Grapes");
console.log(fruits);
//pop() // shift()

