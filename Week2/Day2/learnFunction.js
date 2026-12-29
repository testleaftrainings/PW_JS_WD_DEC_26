//function is a reusable block of code

//1. Named function or function declaration

// console.log(greet("Team"));
// function greet(x){ //parameter-temp placedholder value

//     //console.log("welcome to JS functions")
//     //console.log("welcome",x);
//     //console.log(`welcome ${x}`);  //template literal `${}`
//     return "hello"
// }

//greet("Team")  //argument
//console.log(greet("Team"));


//2.function expression or anonymous function
//console.log(add())
// let add = function (){
// let a=10
// let b=20
// console.log(a+b);
// //return a+b

// }

// add()
//console.log(add());//with return keyword


//3. arrow function -provides the shorter syntax for writing a function

// let sum=(x,y,z)=>(x+y+z)
// console.log(sum(50,20,30))

// let print=()=> console.log("Welcome");

    
// print()


//4. callback function - when 1 function is passed as an argument to other function



function login(cb1,cb2){  //parameter
    console.log("login was successful");
    cb1(cb2)
    //cb2()


}

function username(w){
    console.log("enetered username");
    w()
    
}

function password(){
    console.log("enetered password");

}

login(username,password)// username and password are passed as an argument to main function login








