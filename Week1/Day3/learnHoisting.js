//hoisting-variable declaration alone will be hoisted to the top of the scope.

//variable with var keyword is hoisted with undefined
// var a=10
// console.log(a);//10

// console.log(a)
// var a=10 //undefined, due to hoisting


//internally

/* var a
console.log(a)
a=10 */


//let & const->variable with let and const keyword is hoisted with ReferenceError: Cannot access 'variable' before initialization

// let b=20
// console.log(b);//20


console.log(b);
const b=20   //ReferenceError: Cannot access 'b' before initialization

//internally

/* let b
console.log(b);
b=20 */

//Note: TDZ(temporal dead zone): time period between the variable declaration and value assignment
//to the variable









