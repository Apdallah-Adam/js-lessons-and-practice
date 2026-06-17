
//  button clicked !

let btn = document.getElementById('btn')

btn = document.addEventListener('click', myfunction)

function myfunction(){
    alert('button clicked')
}


//  hover Events Example

let element = document.getElementsByClassName('element')

// mouseover event

element = document.addEventListener('mouseover', function(){
    element.style.backgroundcolor = "green"
})

//  mouseout event

element = document.addEventListener('mouseout', function () {
    element.style.backgroundcolor = 'blue'
})

