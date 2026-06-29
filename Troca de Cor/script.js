function TrocaCor(cor){
          document.body.style.backgroundColor = cor
}



function CorAleatoria(){
    const red = Math.floor( Math.random() * 255)
    const green = Math.floor( Math.random() * 255)
    const blue = Math.floor( Math.random() * 255)
    document.body.style.backgroundColor = `rgb(${red},${green},${blue})`
}

function AplicaCor(){
    const cor = document.querySelector('.input-cl') .value
    TrocaCor(cor)
}

function Trocarimagem(imagem){
    const img= new FileReader()

    reader.onload =function(evento){
        const url = evento.target.result
        document.body.style.backgroundImage = `url('${url})`

    }

      
    
    reader.readAsDataURL(img)
}