myobject={
    'js':'javascript',
    'cpp':'C++',
    'rb':'ruby',
    'py':'python',
}

for (const key in myobject){
    // console.log(`${key} and its pair is ${myobject[key]}`)
}

const mypro=['a','b','c','d','e']
for(const key in mypro){
    console.log(mypro[key])
    console.log(key)//the key here is indexes of the array 
}

//the forin loop doesnt work for map datastructure