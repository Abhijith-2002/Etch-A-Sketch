const container = document.getElementById('container')
const resizeBtn = document.getElementById('resizeBtn')
const clearBtn = document.getElementById('clearBtn')
let size;

function getRandomColor() {
    r = Math.floor(Math.random()*256)
    g = Math.floor(Math.random()*256)
    b = Math.floor(Math.random()*256)
    return `rgb(${r},${g},${b})`
}
function createGrid(size) {
    container.innerHTML = ''
    const squareSize = 960/size
    for(let i=0;i<size*size;i++) {
        const square = document.createElement('div')
        square.classList.add('square')
        square.style.width = `${squareSize}px`
        square.style.height = `${squareSize}px`
        square.addEventListener('mouseenter', () => {
            square.style.backgroundColor = getRandomColor()
        })
        container.appendChild(square)
    }
}
resizeBtn.addEventListener('click', () => {
    let newSize = parseInt(prompt('Enter grid size (max 100) : ','16'))
    if(isNaN(newSize) || newSize<=0 || newSize>100) {
        alert('Please enter a number between 1 and 100 !')
    }
    size = newSize;
    createGrid(size);
})

clearBtn.addEventListener('click', () => {
    let squares = document.querySelectorAll('.square')
    squares.forEach(square => {
        square.style.backgroundColor = ''
    })
})

createGrid(16)
