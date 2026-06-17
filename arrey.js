// arrey methord

const num = ["1","2","3"];

num.push(22);
num.unshift(33);
num.pop();

// make copy for num

const new_num = num.slice()

console.log(new_num);



// EXAMPLES OF AREYS


const peaple = ["Ayan", "Layla", "Hani"]
console.log(peaple)

const engineer = []
engineer[0] = "civil"

engineer[1] = "electrical"
engineer[2] = "machanical"
engineer[3] = "design"
engineer[4] = "chemical"
console.log(engineer)

const cities = Array.of("Mogadisho", "Hargeysa", "Garowe")
console.log(cities)

const country = Array.from("Somalia")
console.log(country)


const Animal = ["Lion", "Elephent"]
const Forest = Animal.push("Tiger")
console.log(Animal)







