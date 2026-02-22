var a= 10
function print() 
    {var a = 1
        console.log("Var function level "+a)
    }
print()
console.log("Var global level "+a)


let b= 100
function print1() 
    {let b = 10
        console.log("Let block level "+b)
    }
 print1()   
console.log("Let global level "+b)
