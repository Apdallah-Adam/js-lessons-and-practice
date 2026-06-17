// function

function abdalla(){
    console.log("asalamu alaykum")


}

// abdalla()


// function return

function math(a,b){
    return a*b
}

// console.log(math(10,10))


// function scope

function age(){
    console.log("this is function")

    let num = 5 
    console.log(num)
}

// age()



// function global

const num = 7

function tiro(){
    console.log(num)
}

// tiro()

//--------------------------------------------------------------------------------------------------------------//

// ARROW FUNCTION
    
    //CALLBACK

function dosomething(Callback) {
    console.log("Dosomething")
    Callback()
} 

function oncomplate() {
    console.log("opration complate!")
}

// dosomething(oncomplate)


// Anouymoun callback

// TIME OUT 

setTimeout(function () {
    console.log("this is callback excuted after 5 seconds")
}, 5000)








