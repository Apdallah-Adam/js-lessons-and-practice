    
// // Assignment ch(2)


//     let name = "abdalla"
//     let math = 40
//     let computer = 30
//     let eng = 50
//     let total = eng + math + computer
//     let average = total / 3
//     console.log("the avarage is:",average,)
//     console.log("the total is:",total)




//  assignment chap(3)


//      let num1 = prompt("enter your first_num:")
//      let num2 = prompt("enter your last_num:")


//      console.log("before swapping")
//      console.log("number1",num1)
//      console.log("number2",num2)

//      let temp = num1
//      num1 = num2
//      num2 = temp

//      console.log("After swapping")
//      console.log("num1",num1)
//  console.log("num2",num2)
    


// TEST

//  function with return

// function add(a,b) {
//     return a+b
// }

// let result = (6+5)

// console.log(result)


//  Arrow functin

// const multipy = (number) => number * 2
// console.log(multipy(6))


// HOME WORK

// A setTimeout

// setTimeout(function () {
//     // console.log("this is callback excuted after 10 seconds")
// }, 10000)


// B count

function countdown(n) {
    if (n > 0) {
        console.log(n);
        setTimeout(function () {
            countdown(n - 1);
        }, 1000);
    }
}

countdown(10)
