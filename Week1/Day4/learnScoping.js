//scoping means visibility or accessibility of a variable in the code
//let and const are block scoped variables
//var is function scoped variable

//global scoped variable
let genderType="female"


function scope(){

if(genderType==="female"){

//block scoped varaibles
    var eName="shruthi"
    let eAge=32
    const eOccupation="QA"

    console.log('the eName inside if block',eName);
    console.log('the eAge inside if block',eAge);
    console.log('the eOccupation inside if block',eOccupation);
    
}


console.log('the eName outside if block and inside function block',eName)
//console.log('the eAge outside if block',eAge);//ReferenceError: eAge is not defined
//console.log('the eOccupation outside if block',eOccupation)

}

scope()

console.log('the eName outside if block and outside function block',eName)