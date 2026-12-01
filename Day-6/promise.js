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


let promisethree=new Promise(function(resolve,reject) // resolve and reject parameter chhe
{
    setTimeout(function()
{
    // resolve({
    //     username:"Manthan",
    //     age:20
    // })

    reject(); // reject hoi to catch
},1000)
}).then(function(user) // resolev hoi to j run thai
{
    // console.log(user)
    console.log(user.username)
}).catch(function() // reject hoi to j run thai
{
    console.log("Hiii")
}).finally(function() // finally to thai run j chhe resolve and reject hoi to pan
{
    console.log("Success")
})