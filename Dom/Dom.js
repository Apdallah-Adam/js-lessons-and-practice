let content = document.querySelector('h1')

content.style.background = "blue"
content.style.color = "white"

let main = document.querySelector ('.main')

let p2 = document.createElement('p2')

let values = document.createTextNode("HELLO MY NAME ")

p2.append(values)

main.append(p2)

console.log(p2)


// selecton element by class name 


let box = document.getElementsByClassName('box')

// modify content

for (let i = 0; i < box.length; i++) {
    box[i].style.border = '3px dashed black'
}

// selecton element by tag name 

let p = document.getElementsByTagName('p')


// modifying  content

for (i = 0; i < p.length; i++){
    p[i].style.fontStyle = 'italic'
    p[i].style.margin = '10px'

}





