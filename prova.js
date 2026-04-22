/*  COPIE E COLE ESTE ENUNCIADO NO VSCODE! (arquivo .js)
Prova prática de recuperação do nivelamento (AV1) + prova (AV2).
Pode consultar o seu GitHub ou o do professor: https://github.com/profpatrickoli
Cópia de outros colegas ou uso de outros sites na internet (Google, IA, etc) = zero na recuperação! */

/* 1) (0,5 p) Crie variáveis para armazenar seu nome, altura, série e turma. Após isso, mostre no terminal uma mensagem personalizada se apresentando. */

/* 2) (0,5 p) Crie uma lista com 3 esportes que você gosta */

/* 3) (1,0 p) Crie uma condição que verifica se você é maior que o professor Patrick, que possui 1.73 de altura */

/* 4) (1,0 p) Crie uma função que mostre os 3 esportes no terminal. Use o laço de repetição que preferir. */

/* 5) (1,0 p) Crie um código que verifica se o esporte "natação" existe na lista criada da questão 2. */

/* 6) (1,0 p) Crie um laço de repetição que conta de 0 até -10 */

const nome = "murilo"
const altura = 1.9
const serie = 3
const turma = "DS"

console.log("meu nome e", nome, "e minha altura e", altura, "estou na serie", serie, )
console.log("-------------------------------------------------------------------------")
const esportes =["basquete","nataçao","F1"]

function mostraresportes (){
    console.log("esportes que eu gosto!")
    esportes.forEach((esportes) =>{
      console.log(esportes )
    })}
    mostraresportes()


    if (altura > 1.71) {
        console.log("Você e mais alto que o professor!")
      }else{
        console.log("Você é um anão")
      }

      const contagem_minima = -10 
let contador = 0

while(contador >= contagem_minima){
  console.log(contador)
  contador--
}

esportes.forEach((esportes) =>{
    if(esportes == "nataçao"){
      console.log("Tem nataçao na lista")
    }
  })
  