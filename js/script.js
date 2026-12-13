let a = 12;
let b = 13;
console.log("a+b:", a + b);

// const c = 15;
// c = 16;
// console.log(c);

var myName = "Pavani";
var myName = "Pavani Bandi";
console.log(myName);
console.log(Number(myName));

// JS File -> JS Engine

// JS Engine -> Parser->AST->Machine Code->Code Runs

if (true) {
  var text = "Hello";
  let myText = "Hello World";
  console.log(myText);
}

console.log(typeof text);

console.log(typeof a);

a = String(a);
console.log(a);
console.log(typeof a);

// console.log(myText);

// let const ="text";

// String, Number, Boolean, Object, undefined

// 0,Nan, undefined - false, 1- true

/* 
1
0
"1"
"0"
"ten"
true
false
null
undefined
''
""
*/

/*
Assignment Operators =, +=
Arithmetic +,-,*,/,%,++,--,**
Comparison >,<, ==,===, !=, !==
Logical &&, ||, !
Bitwise 
String 
*/

let x = 15;
let y = "15";
console.log((x -= y)); // true
console.log(x === y); // false

// console.log(x++);
// console.log(++x);

// x +=5 -> x=x+5

let age = 25;
if (age >= 18) {
  console.log("Eligible to Vote");
} else {
  console.log("Not eligible");
}

// if(){
//     if()

// }else if(){

// } else{

// }

// Check if number is divisible by 2
// Check if number is divisble by 3, 5 or both
// Grading based on Score
