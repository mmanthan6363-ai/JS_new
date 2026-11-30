let name="Manthan";
let repo=50

// console.log(name+repo+"Value")
console.log(`My name is ${name.toLowerCase()} and repo id ${repo}`)

let str = "  Hello JavaScript Developer, Welcome to JavaScript!  ";

console.log("Length:- "+str.length) 
console.log("Upper:- "+str.toUpperCase())
console.log("Lower:- "+str.toLowerCase())
console.log("Remove Space:- "+str.trim())
console.log("Remove Space Start:- "+str.trimStart())
console.log("Remove Space End:- "+str.trimEnd())
console.log(str.indexOf("JavaScript"))
console.log(str.lastIndexOf("JavaScript"))
console.log(str.includes("Developer")) // developer che ke nathi string ma return true or false
console.log(str.startsWith("Hello"))
console.log(str.endsWith("!"))
console.log(str.slice(0,4)) //  He 0,1,2,3 index parni value ape 4 ni ni ape
console.log(str.substring(0,7))//  Hello
console.log(str.slice(0,4))
console.log(str.slice(-5,-1))
console.log(str.substr(0,7)) // same as substring
console.log(str.replace("JavaScript","Python"))
console.log(str.replaceAll("JavaScript","Python"))
console.log(str.split(' ')) // chuti pe string ne

console.log(str.charAt(6)) // 6 postion par kai value chhe
console.log(str.charCodeAt(6)) 
console.log(str[5]) // 5 postion par kai value chhe
let a=str.substring(2,8)
console.log(a.repeat(3))
let b="welcome"
console.log(b+str.concat())
















