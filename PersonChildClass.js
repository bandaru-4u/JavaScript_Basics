const Person=require("./PersonClass")
class Pet extends Person
{
    get location()
    {
        return "BlueCross"
    }
    constructor(firstName,lastName)
    {
            super(firstName,lastName)
    }
}

let pet = new Pet("Mark","Waugh")
pet.fullName()
console.log(pet.location)