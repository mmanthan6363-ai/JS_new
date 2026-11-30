// for of 


// let a=[0,1,2,3,4]

// for (const i of a) {
//     console.log(i)
    
// }

// let a=["Hello","hi"]

// for (const i of a) {
//     console.log(i)
    
// }

// let a="hello"

// for (const i of a) {
//     console.log(i)
    
// }

//Map

// let m=new Map()
// m.set("js","Java Script") // key and value ma apavani
// m.set("Html","Structure")
// m.set("css","design")

// console.log(m) // key and value ma avse

// for (const [i,j] of m) {
//     console.log(i) // array j apse
//     // console.log(i,":-",j)
// }


//error avse object par for of loop ni thase
// let student=
// {
//     name:"manthan",
//     age:20
// }

// for (const [i,j] of student) {
//     console.log(i,":-",j)
    
// }


let myobject=
{
    js:"Java Script",
    cpp:"c++",
    rb:"ruby"
}

// for (const i in myobject) {
    
//         console.log(i)
    
// }

// for (const i in myobject) {
    
//         console.log(myobject[i])
    
// }


// for (const i in myobject) {
    
//         console.log(i,"is shortcut for",myobject[i])
    
// }


//for in loop in array

// let a=["hello","hi","Manthan"]

// for (const key in a) {
//     console.log(key)
    
    
// }


// let a=["hello","hi","Manthan"] 

// for (const key in a) {
//     console.log(a[key]) // only key kare to to index avse
    
    
// }


// forEach  loop

// let coding=["js","php","java"]
// coding.forEach(function(value,index,array)
// {
//     console.log(value,index,array)
// })

// coding.forEach((value)=>
// {
//     console.log(value)
// })

// function greet(value)
// {
//     console.log(value)
// }

// coding.forEach(greet)


let coding=[
    {
        languagename:"Javascript",
        type:"js"
    },
    {
        languagename:"cpp",
        type:"c++"
    },
    {
        languagename:"rb",
        type:"ruby"
    }

]


// coding.forEach(function(value)
// {
//     console.log(value)
// })


coding.forEach(function(value)
{
    console.log(value.languagename)
})