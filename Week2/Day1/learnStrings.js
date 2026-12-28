//strings -> sequence of characters, represented using '',"",``(back tick)

//string can be declared in 2 ways
//1. string literal 
//2. string objects

//string literal
//A string literal stores the string value directly as a primitive value.
//Ex:

// let companyName="Testleaf"
// let firmName="testleaf"
// let firmname="Testleaf"


// console.log(companyName===firmName)//false
// console.log(companyName===firmname)//True

//string object
// A string object is created using the String constructor with the new keyword.


// let companyName1=new String('Testleaf')
// let firmName1=new String('Testleaf')

// console.log(companyName1===firmName1)//false

//index starts from 0
//length strats from 1(index+1)
// let courseName="Playwrightg"  
//      //index    0123456789 


//length the string
 //console.log(courseName.length)//10

// //indexof() - index of the particular character

// console.log(courseName.indexOf('g'))//7
// console.log(courseName.indexOf('g',8))//10

// //charAt() -retrieves the character at particular index

// console.log(courseName.charAt(4))//w


//  let courseName="Playwright"

//slice() - extracts the portion of the string
 //console.log(courseName.slice(4,10))//wright
// console.log(courseName.slice(4))//wright

//substring() -extracts the portion of the string
// console.log(courseName.substring(0,4))//Play
// console.log(courseName.substring(-2,4))//-ve value is converted to 0=>(0,4)=same result(Play)
// console.log(courseName.substring(7,4))//swaps to(4,7)=wri

//split()-converts string into array

// let words="playwright learning is very interesting"

// console.log(words.split()) //[ 'playwright learning is very interesting' ]
// console.log(words.split('')) //split with character array

/* [
  'p', 'l', 'a', 'y', 'w', 'r', 'i',
  'g', 'h', 't', ' ', 'l', 'e', 'a',
  'r', 'n', 'i', 'n', 'g', ' ', 'i',
  's', ' ', 'v', 'e', 'r', 'y', ' ',
  'i', 'n', 't', 'e', 'r', 'e', 's',
  't', 'i', 'n', 'g'
] */
// console.log(words.split(' '))//[ 'playwright', 'learning', 'is', 'very', 'interesting' ]
// console.log(words.split('a'))//[ 'pl', 'ywright le', 'rning is very interesting' ]
// console.log(words.split('A'))//[ 'playwright learning is very interesting' ]


//program to reverse to string 

let string="Testleaf"
let len=string.length //8

//directly using in built method to reverse the string

//console.log(string.split('').reverse().join(''))  //faeltseT
//split() ->converts string into array
//reverse() ->reverses the string array
//join() ->converts array to string.

//using for loop to reverse the string
// Actual length=8
// initial condition(i)=length-1=8-1=7

let rev=""  
for(let i=len-1;i>=0;i--){
rev+=string[i]  //rev=rev+string[i]

}
console.log(rev)






