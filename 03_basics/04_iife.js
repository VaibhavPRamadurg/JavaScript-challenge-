//Immediatley Invoked Function Exoression(IIFE)

(function chai(){
    //named iife
    console.log("Chai ka time")//iifes are basically used to prevent global scope pollution(many globally declared variables or anything may pollute the funcion that is why we use iife)
})();//when using two iifes dont forget to add semicolon to the first one cause it doesnt know when to end context

((name)=>{
    console.log(`Good morning,${name}`)
})("Vaibhav")

//the javascript execution context consists of "Global execution Context" this context will be stored in "this" variable
//in the browser the this variable/execution context refers to window object similarly each environments execution context will be different..
//javascript is single threaded
//there are other execution context such as function execution context and eval execution context
//mainly javascript executes the code in two phases
//1)Memory Creation Phase:
//2)Execution Phase: