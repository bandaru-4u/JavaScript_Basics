let marks1 = [10,20,30]
let total = marks1.reduce((sum,mark)=>sum+mark,0)
console.log(total)

let scores = [1,2,3,4,5,6,7,8]
let evenScore = scores.filter(score=>score%2==0)
console.log(evenScore)

let oldArray=[1,2,3,4]
updatedArray=oldArray.map(i=>i*3)
console.log(updatedArray)
let multipliedArray = updatedArray.reduce((mul,k)=>mul*k,1)
console.log(multipliedArray)