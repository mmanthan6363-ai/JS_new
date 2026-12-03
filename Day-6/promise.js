// then,catch,finallyPromise

// let promiseone=new Promise(function(resolve,reject)
// {
//     setTimeout(function()
// {
//     console.log("Hello Manthan")
//     resolve() // connect to then
// },1000)
// })

// promiseone.then(function()
// {
//     console.log("JS is Best")
// })


// let promisetwo=new Promise(function(resolve,reject)
// {
//     setTimeout(function()
// {
//     resolve({
//         username:"Manthan",
//         age:20
//     })
// },1000)
// }).then(function(user)
// {
//     // console.log(user)
//     console.log(user.username)
// })


// let promisethree=new Promise(function(resolve,reject) // resolve and reject parameter chhe
// {
//     setTimeout(function()
// {
//     // resolve({
//     //     username:"Manthan",
//     //     age:20
//     // })

//     reject(); // reject hoi to catch
// },1000)
// }).then(function(user) // resolev hoi to j run thai
// {
//     // console.log(user)
//     console.log(user.username)
// }).catch(function() // reject hoi to j run thai
// {
//     console.log("Hiii")
// }).finally(function() // finally to thai run j chhe resolve and reject hoi to pan
// {
//     console.log("Success")
// })


// // async await

// let promisefour=new Promise(function(resolve,reject)
// {
//     let error=true

//     setTimeout(function()
// {
//     if(!error)
//     {
//         resolve({
//             username:"Manthan",
//             age:20
//         })
//     }
//     else
//     {
//         console.log("Error")
//     }
// },2000)
// })

// async function resultpromise() {

//     try
//     {
//         let response=await promisefour()
//         console.log(response)
//     }
//     catch(error)
//     {
//         console.log("Sorry")
//     }
// }

// resultpromise()


// async function getuser() {
//     try
//     {
//         let response= await fetch("https://randomuser.me/api/")
//         let result=await response.json();
//         console.log(result)
//     }
//     catch(error)
//     {
//         console.log("Sorry not found")
//     }
    
// }

// getuser()

// async function getuser(params) {
//     try
//     {
//         let response= await fetch("https://randomuser.me/api/")
//         console.log(response) // string ma ave

//         let result=await response.json(); // aene json ma convert karyu
//         console.log(result)
//     }
//     catch(error)
//     {
//         console.log("Sorry not found")
//     }
    
// }

// getuser()


fetch("https://randomuser.me/api/").then(function(data1)
{
    return data1.json()
}).then(function(data2)
{
    console.log(data2)
})
.catch(function()
{
    console.log("Sorry failed")
})
