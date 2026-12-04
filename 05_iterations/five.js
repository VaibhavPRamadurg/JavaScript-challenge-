//for each loops

const myarr=[1,2,3,4,4,5]

myarr.forEach(function(item){
    // console.log(item)
})

myarr.forEach((item)=>{
    // console.log(item)
})

myarr.forEach(printme)

function printme(item){
    console.log(item)
}

const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    },
]

myCoding.forEach( (item) => {
    
    console.log(item.languageName);
} )