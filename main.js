var x = prompt("please enter your num")
console.log(x)
var y = prompt("please enter num can divide by 3")
if (y%2==0){
        console.log("no")
}else{
        console.log("yes")
}
var num1 = prompt("please enter n1 to print max with n2")
var num2 = prompt("please enter n2 to print max with n1")

if(num1>num2){
        console.log(`${num1} is max`)
}else{
        console.log(`${num2} is max`)
}

var a = prompt("enter num positive or negative")
if(a>0){
        console.log("num is positive")
}else{
        console.log("num is negative")

}
var i =prompt("enter all numbers separated by spaces")
var n =i.split(" ").map(Number)
var max =Math.max(...n)
var min =Math.min(...n)

console.log("max num is" + max)
console.log("min num is" + min)