const arr=[1,2,3,4,5,4,5,5]

for(const x of arr){
    // console.log(x)
}

const str="hello world!"

for(const greet of str){
    // console.log(greet)
}

//Maps

const mpp= new Map()
mpp.set('KA',"Karnataka")
mpp.set('TN',"TamilNadu")
mpp.set('UP',"UPradesh")
mpp.set('KA',"Karnataka")

console.log(mpp)
for(const [key,value] of mpp){
    console.log(key+":-"+value)
}

//for of loops doesnt work on objects