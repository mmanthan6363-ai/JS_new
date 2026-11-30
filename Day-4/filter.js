//filter only match karva mate use thase


let a=[0,1,2,3,4,5]

// let result=a.filter(function(num)
// {
//     return num>2
// })

// arrow function:-
let result=a.filter((num)=> num>2)

console.log(result)


// aa j forEach loop thi karvu hoi to

let b=[]

a.forEach((num)=>
{
    if(num>2){
        b.push(num)
    }
})
console.log(b)

const students = [
    {
        id: 1,
        name: "Aditya",
        age: 21,
        course: "BSCIT",
        marks: 85
    },
    {
        id: 2,
        name: "Rahul",
        age: 22,
        course: "BCA",
        marks: 78
    },
    {
        id: 3,
        name: "Priya",
        age: 20,
        course: "BSCIT",
        marks: 92
    },
    {
        id: 4,
        name: "Amit",
        age: 21,
        course: "BCA",
        marks: 65
    },
    {
        id: 5,
        name: "Neha",
        age: 22,
        course: "BBA",
        marks: 88
    },
    {
        id: 6,
        name: "Karan",
        age: 23,
        course: "BSCIT",
        marks: 72
    },
    {
        id: 7,
        name: "Sneha",
        age: 20,
        course: "BCA",
        marks: 95
    },
    {
        id: 8,
        name: "Jay",
        age: 21,
        course: "BBA",
        marks: 58
    },
    {
        id: 9,
        name: "Riya",
        age: 22,
        course: "BSCIT",
        marks: 81
    },
    {
        id: 10,
        name: "Vishal",
        age: 23,
        course: "BCA",
        marks: 69
    },
    {
        id: 11,
        name: "Pooja",
        age: 20,
        course: "BBA",
        marks: 90
    },
    {
        id: 12,
        name: "Harsh",
        age: 21,
        course: "BSCIT",
        marks: 76
    },
    {
        id: 13,
        name: "Meera",
        age: 22,
        course: "BCA",
        marks: 87
    },
    {
        id: 14,
        name: "Yash",
        age: 20,
        course: "BBA",
        marks: 62
    },
    {
        id: 15,
        name: "Krish",
        age: 23,
        course: "BSCIT",
        marks: 98
    }
];



// let filterage=students.filter((a) => a.age==23 && a.course=="BSCIT")
     // or
let filterage=students.filter((a)=> {
    return a.age==23 && a.course=="BSCIT" // jo block scope ma lakhiye to return lakhvu padse ni to [] avse
})

console.log(filterage)