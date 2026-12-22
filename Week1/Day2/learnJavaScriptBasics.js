//single line comment -> Ctrl+/
// console.log('JavaScript Basics'); 

/* paragraph comment-Shift+Alt+A

console.log('step1');
setTimeout(()=>{console.log('step2')},2000);
console.log('step3'); 

*/


/* Datatypes - specify the type of data the variable holds

 Primitive and Non-Primitive datatypes
 
 1. Primitive

 Inbuilt/ predefined DT
 it is immutable- once created, we cannot change it.

 ex:

 var name="krithika"

 string
 number
 boolean
 undefined
 null
 bigint
 symbol

 2. Non-Primitive datatypes

 user defined DT
 it is mutable 

arrays
objects
functions
            0  1  2  3
let array=[10,20,40,80]

array[1]=100
console.log(array)//[10,100,40,80]

 */


//string- represented '',"",``(back tick)-> the key above the tab key

//var is the keyword to declare the varaible
//email is the variable name
//= assign the value to the variable
//testleaf.com is the value been assigned

var email="testleaf.com"      //dynamic typing
console.log(email);
console.log(typeof email);  //typeof is the unary operator gives the type of data the variable holds

/* 
//ex: variable declaration in Java and C
//string email ="testleaf.com" 
// int phone=1234
 */

//number - integer, decimal

var phNumber="+91987987650"
console.log(phNumber, typeof phNumber);

//boolean -> true or false

var isJavaScriptIsInteresting=true
console.log(isJavaScriptIsInteresting, typeof isJavaScriptIsInteresting);


//undefined -> no value is assigned to the variable

var accountNumber
console.log(accountNumber);//undefined
console.log(typeof accountNumber);//undefined

//null -> intentional absence of the value

var middleName=null
console.log(middleName);//null
console.log(typeof middleName);//object


//bigint ->large number denoted with n at the end is an bigint number
//safe integer range 2^53-1,  16 digit.

var transactionID=12345678910111231678n
console.log(transactionID, typeof transactionID)


//symbol -> unique identifier

var emp1=Symbol("id1")
var emp2=Symbol("id1")

console.log(emp1===emp2);//false










