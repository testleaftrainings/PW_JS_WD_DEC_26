//control statements-> controls the execution flow of the code
//1. conditional statements -> if,if_else, if_else if_else, switch
//2. looping statements-> for,while,do_while
//3. Jump statements-> break and continue


//conditional statements

//if-> condition is true, executes one set of block of code

// function report(marks){

// //let marks=60

// if(marks===40){
//     console.log("passed");

// }else if(marks>40){
//     console.log("passed in first class");

// }else {
//     console.log("failed");

// }

// }

// report(60)
// report(30)
// report(40)



//switch 

// switch (key) {
//     case value:

//         break;

//     default:
//         break;
// }

function browserStatus(browserVersion){

//let browserVersion = 160

switch (browserVersion) {

    case 160:
        console.log("edge browser is launched",browserVersion)
        break

    case 140:
        console.log("chrome browser is launched")
         break

    case 120:
        console.log("firefox browser is launched")
         break

    case 180:
        console.log("safari browser is launched")
        break

    default:
        console.log("invalid browserversion");
         break
}

}

browserStatus(160)
browserStatus(180)
browserStatus(200)