
// problem one

let width = 15
let height = 8
let area = width * height
let primeter = 2*(width*height)
// console.log("the total area is:", area)
// console.log("the total of primeter is:", primeter)


// problem two

let clcius = 20
let fahrenheit = 50
let F = (clcius*9/5)+32
let C = (fahrenheit - 32) * 5/9
// console.log("the fahrenheit is :",F)
// console.log("the calcius is :", C)

// problem three

let  grade  = prompt ("enter the grade of the last yaer: ")
let Attendence = prompt("enter the atendence number: ")

if (grade >= 85 && Attendence >= 70) {
    // console.log("Eligible")
}
else {
    // console.log("Not Eligible")
}

// problem four

let age = prompt("enter your age: ")

let result = age >= 18 ? `yes ,you can vote` : `No, you are too young`
// console.log(result)


// problem five

for( let i=1;i<=10;i++){
    while (i==11){
        break;
    }

    // console.log(i)
}

// problem six

let table = [23,18,32,15,28]

let user = prompt ("enter (0-4):")

if (user ==0 ) {
    console.log("the temprature is :",table[0])
    console.log("so hot")
}
else if (user == 1) {
    console.log("the temprature is %:",table[1])
    console.log("so cold")
    
} 

else if (user == 2) {
    console.log("the temprature is %:",table[2])
    console.log(" so hot")
    
} 
    
else if (user == 3) {
    console.log("the temprature is %:",table[3])
    console.log("so cold")
    
} 

else if (user == 4) {
    console.log("the temprature is %:",table[4])
    console.log("so hot")
    
} 

else {
console.log("invalid not found")
}
    
    
    













