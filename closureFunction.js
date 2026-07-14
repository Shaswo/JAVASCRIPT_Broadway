// Defination : function inside function is closure 
// => 
var address = "Ambition College"; //global variable
function welcome(student){
    //local / functional variable
    var faculty = "BSC.CSIT";
    console.log("Hello",student,"Welcome to : ",address,"to ",faculty);
    //this is closure funftion of welcome 
    function sayHello(){
        var section = "A";
        console.log("Hello ",student);
    }
    sayHello();
}


function testAnything(anything){
    return anything;
}
var testResult = testAnything("Laptop");
console.log(testResult);

