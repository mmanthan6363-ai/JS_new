// redure ma 2 value ave aumelor and current value

let num=[1,2,3,4]

// let total=num.reduce(function(acc,curr)
// {
//     return acc+curr
// },0)

let total=num.reduce((acc,curr) => acc+curr,0)  // acc ma 0 jase and curr ma array ni current value aetle 0+1 pacchi acc ni value 1 and curr value 2 aetle 1 +2

console.log(total)


let shoppeingcart=[
    {
        course:"JS",
        price:100
    },

    {
        course:"PHP",
        price:1000
    },

    {
        course:"Java",
        price:500
    }
]

let totalprice=shoppeingcart.reduce((acc,curr)=> acc+curr.price,0)
console.log(totalprice)
