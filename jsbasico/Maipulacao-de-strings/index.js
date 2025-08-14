//a) Dada uma string, faça uma função que retorne a mesma string em maiúsculas.
const frase = "estou estudando JavaScript";

function paraMaiusculo(texto){
    return texto.toUpperCase()
}
console.log(paraMaiusculo(frase));


//b) Conte quantos caracteres tem uma frase.
const quantidadeCaracteres = frase.length
console.log(`A frase "${frase}" tem ${quantidadeCaracteres} caracteres`);
