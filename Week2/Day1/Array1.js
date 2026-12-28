//slice-extract the portion of the Array.

     //index    0     1      2    3
   let array=[12, "read", null,"Good",4]
//-ve index    -4    -3     -2    -1 

//console.log(array.slice())//[ 12, 'read', null, 'good' ]

//start index should be lesser than end index

// console.log(array.slice(1,2))//[ 'read' ]
// console.log(array.slice(1,3))//[ 'read', null ]  
// console.log(array.slice(3,1)) //[] ->start index is greater than end index, then it returns empty []

//try adding length to the negative index to get converted positive index
//(array.slice(-2,-1)),  index+length=-2+4=2, -1+4=3,=>(2,3)
// console.log(array.slice(-2,-1));//(2,3)=> [ null ]
// console.log(array.slice(-2));//(2,3)=>[ null, 'good' ]


//sorting - arranging the numbers in ascending order based on the ASCII value

console.log(array.sort())//[12,"Good",null,read,4]

//number sorting using arrow function
let numArray=[12,45,1,9,30] //a=12, b=45,a-b=-32,result is negative, 1st number smaller,so it will be retained
                            //a=45, b=1,a-b=45-1=44, positive result, swap the numbers[12,1,24,9,30]

console.log(numArray.sort((a,b)=>a-b));//[1,9,12,30,45]-ascending order
console.log(numArray.sort((a,b)=>b-a));//[ 45, 30, 12, 9, 1 ]-descending order


