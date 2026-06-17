// objects

// let info = {
//     name : "abdalla",
//     address : "dharkeyley",
//     job : "student",
//     id : 6007,
//     chapters :{
//         besic: "bilow",
//         intermedia : 'dhaxaad',
//         advanced : 'heersare'

//     }

// }

// console.log(info);

//  CLASS WORK

                // EXERCISE 1

// const student = { name : "abdalla", ID : 6007, cource : "js" };
// console.log(student.name);
// console.log(student.ID);

// console.log(student ["cource"])


                // EXERCISE 2

// function car (brand, model, year) {
//     this.brand = brand
//     this.model = model
//     this.year = year
// }

// const tesla = new car("tasla", "b5", 2026)

// function company (brand1,  year1) {
//     this.brand = brand1
//     // this.model = model1
//     this.year = year1
// }


// const  bmw = new company ("washing", 2023)

// console.log(tesla)
// console.log(bmw)
// console.log(Object.keys(car));
// console.log(Object.values(tasla));
// console.log(Object.entries(tasla));



                    // EXERCISE 3


// const student = { name : "abdalla", ID : 6007, cource : "js" ,email :  "cabdallaadam3@gmail.com"};
// console.log(student.name);
// console.log(student.ID);
// // const email = new student = "cabdallaadam3@gmail.com"
// console.log(student.email);



// const person = {
//     f_name: "aballa",
//     l_name: "adan",
//     age: 30,
//     ie_employee : true
// }

// const person2 = {
//     f_name: "aballa",
//     l_name: "adan",
//     age: 30,
//     ie_employee : true
// }

// console.log(person.f_name)
// console.log(person.l_name)



let studet = [{
    
    name: "abdalla",
    class: "bse3",

    Address: {
        distric: "dharkyley",
        street: "shanta geed",
        home: "fornada akteed"
    },

    habites: ['football', 'waching movies', 'Eating'],

    age: function () {
        console.log("25")
    },
    
    

    
    

},
    
{
    name: "adan",
    class: "bse2",
    Address: {
        distric: "hodan",
        street: "wandaha",
        home: "ilkaha"
    },

    habites : ['playing', 'mosic', 'runing'],

    age: function () {
        console.log("26")
    }
}

];

studet.forEach((student) => {
    console.log(`name : ${student.name} \nclass : ${student.class} \nhobies : ${student.habites}\n`)
})














