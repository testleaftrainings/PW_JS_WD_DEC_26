//Promise is JS object to handle asynchronous operations
//3 stages
//1. pending-initially
//2. result is success-> resolved
//3. if any error-> rejected

//promise with .then() and .catch()

// let marks=50

// let studentRecord= new Promise((resolve,reject)=>{

//     if(marks>40){
//         resolve('passed')
//     }else{
//         reject('failed')
//     }


// })

// //console.log(studentRecord) //Promise { <pending> }

// studentRecord
// .then(result=>console.log(result))
// .catch(error=>console.log(error))



//promise with async and await keyword

let marks=30
function getResult(){

return new Promise((resolve,reject)=>{

    if(marks>40){
        resolve('passed')
    }else{
        reject('failed')
    }


})

}


async function progress(){

try{

   const result =await getResult()
   console.log(result);
   
}catch(error){
    console.log(error);
    
    
}

}


progress()



