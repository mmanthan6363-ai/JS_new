// map ae operation perform karva mate j thase

let num=[1,2,3,4,5,6,7,8,9,10]

// let result=num.map(function(num){ // block kare to return mukvu
// return num*10
// } )

let result=num.map((num) => num*10).map((num) => num+1).filter((num)=> num>=41) // arrow thi

console.log(result)


