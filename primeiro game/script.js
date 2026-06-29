const rato1 = 'andarparadireita'
const rato2 = 'andarparaesquerda'
let posicao = 0
function correr(){
    const ratinho =   document.querySelector('#ratinho')
    posicao = posicao + 50
    ratinho.style.marginLeft = posicao + 'px'
}
