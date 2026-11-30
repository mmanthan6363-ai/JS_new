let num1 = 123.4567;
let num2 = "250";
let num3 = "25.75";
let num4 = "Hello";
let num5 = -45.678;

let num6=Number(num2)
console.log(typeof num6)
console.log(num6)


console.log(parseInt(num3)) // parseInt . pachi ni value ni pae
console.log(parseFloat(num3))
console.log(Number(num4)) // hello ne number ma convert kare to NaN ave
console.log(Number.isNaN(num4)) //num4 ae NaN chhe
console.log(Number.isFinite(num1)) 
console.log(Number.isInteger(num1))


console.log(num1.toString()) // nummer ne string ma convert kari
console.log(num1.toFixed(2)) // toFixed ma jeti value ape aetli ae . pacchi ni value ape
console.log(num1.toPrecision(5)) // total 5 value thavi joye
console.log(num1.toExponential(2)) 
console.log(isNaN(num1))
console.log(isFinite(num1))

let a = 25.7;
let b = 4.3;
let c = -15.8;
let d=64;
let f=2;


console.log(Math.abs(c)) // - ne + kari de
console.log(Math.round(a)) // 26
console.log(Math.ceil(a)) // ceil ma pachhi ni value j ape
console.log(Math.floor(a)) // . paachhi kadhi de
console.log(Math.sqrt(d))
console.log(Math.cbrt(d))
console.log(Math.pow(f,3))
console.log(Math.max(a,b,c,d,f))
console.log(Math.min(a,b,c,d,f))
console.log(Math.random())
console.log(Math.floor(Math.random()*100))
console.log(Math.sign(d))
console.log(Math.trunc(c))

console.log(Math.PI)
console.log(Math.E)
console.log(Math.log(10))
console.log(Math.log10(100))
console.log(Math.sin(90))
console.log(Math.cos(0))
















