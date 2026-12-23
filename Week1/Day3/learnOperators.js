//operators -> special symbols to perform operation on variable or value 

//Airthmetic operators(+,-,*,/,%)
//Binary operators-> operates on 2 operands

//let x=2, y=4

// console.log(x+y);//2+4=6
// console.log(x-y);//2-4=-2
// console.log(x*y);//2*4=8

// //division->returns Quotient
// console.log(x/y);// 2/4 = 0.5

// //modulus-> returns reminder
// console.log(y % x);// 4%2 =0

//Assignment operator(+=,-=,*=,/=,%=)
// let a=2

//addition + assigning the result to same variable

// console.log(a+=2)//a=a+2=>2+2=4
// console.log(a-=4)//a=a-4=>4-4=0
// console.log(a*=2)//a=a*2=>0*2=0



//conditional operators (<,>,=,!=,==,===)

//== (loose equality) => compares only the value and not the datatype
//type conversion takes place -coerction

// console.log(1=='1');//true
// console.log(1==true)//true
// console.log(null==undefined)//true



//===(strict equality)=> compares both the value and the datatype

// console.log(1==='1') //false
// console.log(1===true) //false
// console.log(null===undefined)//false


//logical operators(And-(&&)),(OR-||), not(!)

//And-> true && true=>true
//-> false && true=>false

//console.log(10>5 && 50<20);//true && false=false
// console.log(10>5 && 50>20);//true && true=true

// //OR-> true || false=>true
// console.log(1===1 || 0!==0);//true || false =true

// //NOT-> inverse operation (!)
// //ex: !true=false
// console.log(!(0!==0)) //!(false)=> true


//unary operators( works on single operand)

//pre-increment(++i) => increment the value first and then use it for computation
//post-increment(i++) => use the value first and then increment to new value

//pre-decrement(--i)
//post-decrement(i--)

//let s=9

// console.log(++s);//10
// console.log(s++);//10
// console.log(s++);//11

let s=4
console.log(--s);//3
console.log(s--);//3
console.log(s--);//2
console.log(s--);//1
console.log(s--);//0
