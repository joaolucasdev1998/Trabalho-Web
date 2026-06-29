//Variavél +IF // APRENDER A PENSAR EM DECISÂO!
let nota = 7
if(10<=nota){
    console.log("APROVADO")
}else{
    console.log("REPROVADO")
}



const idade = 60 // = GUARDA UM VALOR
if(60===idade){ // === COMPARA UM VALOR
    console.log("Aprovado")
}else{
    console.log("Reprovado") // == (igual ou "flexível")  ELE SÓ COMPARA O VALOR (e pode converter tipo) console.log(5 === "5"); // True
}                             // AQUI ELE CONVERTE STRING -> NÚMERO 

const ano = 1998 
if(1998===ano){
    console.log("Aprovado")
}else{                         // IGUAL E DO MEDSMO TIPO
    console.log("Reprovado")  // === (igual "estrito") compara valor + tipo console.log(5==="5;") // false   Porque: 5->number "5" -> string
}

// RESUMO SIMPES == -> COMPARA SÓ O VALOR (PODE DAR ERRO ESCONDIDO)
// === -> COMPARA VALOR +TIPO (CORRETO)


// math.randoon vai gerar numeros aleatórios
// math.floor vai arredondar numeros quebrados  cor rgba de 0 a 255 *


const nome = ['Joao', 'Lucas', 'Viana']
for(let i = 0; i<4503; i++){
    console.log(i)
}

// Usamos for quando sabemos quantas veses queremos repetir algo
// let i = 0 -> È uma variável de controle (contador)
// i < 10; -> É uma consiçâo(enquanto for verdadeiro,continua)
// i++ È um incremento (vai somando 1 a cada volta)

// O for tem 3 partes obrigatórias:
// 1. Início -> let i = 0
// 2. Condiçâo -> i < 10
// 3. Atualizaçâo -> i++

    