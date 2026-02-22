// object is a collection of properties

let person = {
    firstName: "Rahul",
   lastName: "Shetty",
    age: 24,
    fullName: function() {
       return this.firstName+this.lastName
    }
}

console.log(person.fullName())
console.log(person.firstName)
console.log(person["firstName"])
person.firstName = "Tim"
console.log(person.firstName)

person.Gender = "Male"
console.log(person)

delete person.Gender
console.log(person)

console.log('gender' in person)

for(let key in person)
{
    console.log(person[key])
}