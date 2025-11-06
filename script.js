const main_div = document.querySelector('.ebanat')
const button_left = document.querySelector('.button_left')
const button_right = document.querySelector('.button_right')
const flip = document.querySelector('.flip')
const row=20;
const col =10;
const default_figure = [
    [0,0],
    [0,1],
    [0,2],
    [0,3]
]
let  figure = []
for(let c of default_figure){
            figure.push([...c])
        }
const collision = []
flip.addEventListener('click',()=>{
    flipFigure()
}
)
button_left.addEventListener('click',()=>{
    if (figure.some(([r, c]) => c - 1 < 0)) return

    ClearFigure()
    for(let i =0 ;i<figure.length;i++){
        figure[i][1] -= 1
    }
     CreateFigure()
})
button_right.addEventListener('click',()=>{
    if (figure.some(([r, c]) => c + 1 >= col)) return

    ClearFigure()
    for(let i =0 ;i<figure.length;i++){
        figure[i][1] += 1
    }
     CreateFigure()
})
function CreatePlayground(){
    for(let i=0;i<row;i++){
        for(let j=0;j<col;j++){
             const cell_div = document.createElement('div')
            cell_div.classList.add('cell_div')
            cell_div.dataset.row = i;
            cell_div.dataset.col = j;
            main_div.appendChild(cell_div)
        }
    }

}
function isCollision(r,c){
    return collision.some(([cr,cc])=>cr === r && cc === c)
}
function CreateFigure(){
    for(let [r,c] of figure){
        const figure_part = document.querySelector(`.cell_div[data-row="${r}"][data-col="${c}"]`)
        figure_part.textContent = ''  
        figure_part.classList.add('figure')
    }
}
function ClearFigure(){
    for(let [r,c] of figure){
        const figure_part = document.querySelector(`.cell_div[data-row="${r}"][data-col="${c}"]`)
        figure_part.textContent = ''  
        figure_part.classList.remove('figure')
    }
}
function flipFigure(){
    if (figure.length===0)return
    const [pivotR,pivotC] = figure[1]
    const temp = []

    for(let [r,c] of figure){
        const relR = r - pivotR
        const relC = c - pivotC

        const newR = pivotR + relC
        const newC = pivotC - relR
        temp.push([newR,newC])
    }
    if(temp.some(([r,c])=> r<0 || r>=row || c<0 || c>=col))return
    ClearFigure()
    figure =temp
    CreateFigure()
}
function FigureDown(){
    if(figure.some(([r,c])=>r>=row-1 || isCollision(r+1,c))){
        figure.forEach(([eRow,eCol])=>collision.push([eRow,eCol]))
        figure = []
        for(let c of default_figure){
            figure.push([...c])
        }
        CreateFigure()
        return
    }

    ClearFigure()
    for(let i =0 ; i<figure.length ;i++){
        figure[i][0] += 1
    }
    CreateFigure() 
}

CreatePlayground()
setTimeout(()=>{
CreateFigure()
},2000)
setInterval(()=>{
    FigureDown();
},500)