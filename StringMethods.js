let name ="Hello World"
console.log(name.length) //length of a string

let subName = name.slice(0,4) //substing of a string
console.log(subName)

console.log(subName[1]) //char at index 1

let splittedName = name.split(" ") // to split a string
console.log(splittedName[0])
console.log(splittedName[1])

let a =" tr  "
console.log(a.length)        //trim leading and traiing spaces
console.log(a.trim().length)

let previousDay = "23"
let nextDay = '25'
let diff=parseInt(previousDay) - parseInt(nextDay)  //String to Integer
console.log("difference is "+ diff.toString())      //Integer to String

let org1 ="Tuesday "
let org2 ="Is Funday"
let newQuote = org1+org2
let value= newQuote.indexOf("day")
console.log("Index of first occurence of day "+value)
value= newQuote.indexOf("day",5)
console.log("Index of last occurence of day "+value)


//determine number of occurence's of a word in a string
let original ="RAD1RAD2RAD"
let n= original.indexOf("RAD")
let count= 0
while(n!=-1)
{
    count++
n=original.indexOf("RAD",n+3)
}
console.log(count)
