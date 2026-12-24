//array is collection of elements of similar or heterogeneous datatype.
//array is not fixed in size
//it is non-primitive-used defined and mutable

// using primitive dT

// let name="sachin"
// let age=32
// let id="L123"


let array=["sachin",32,"L123",null,undefined]
    //index-> 0      1   2     3     4
   //length-> 1      2   3     4     5 [index+1]


//length -> gives no. of elements present in the array
// console.log(array.length)//5

//print the array
// console.log(array);  //[ 'sachin', 32, 'L123', null, undefined ]

//access the specific element in the array-we use index
// console.log(array[1]);//32

//modify the element of the array
// array[2]=true
// console.log(array); //[ 'sachin', 32, true, null, undefined]


//index value is not present-it prints undefined
// console.log(array[5]);//undefined

//push-> add 1 or more elements to end of the array
array.push("hello","welcome") //7
console.log(array) //[ 'sachin', 32, true, null, undefined,'hello','welcome']

//pop-> remove 1 element at the end of the array
console.log(array.pop())//'welcome'
console.log(array)//[ 'sachin', 32, 'L123', null, undefined, 'hello']

//unshift ->add 1 or more elements to start of the array
//array.unshift(false,100) //8
console.log(array.unshift(false,100)) //8
console.log(array);//[false,100,'sachin', 32, 'L123', null, undefined, 'hello']

//shift-> removes 1 element at the start of the array
console.log(array.shift())//false
console.log(array);//[100,'sachin', 32, 'L123', null, undefined, 'hello']

//splice-> removes and adds element from an array
//first index=start index
//second index= delete count

console.log(array.splice(1,2,"good",'day'));//[ 'sachin', 32 ]
console.log(array);//[100,"good","day", 'L123', null, undefined, 'hello']








