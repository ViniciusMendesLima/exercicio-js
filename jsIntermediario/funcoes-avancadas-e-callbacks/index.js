//a) Crie uma função que recebe outra função como parâmetro e chama ela depois de 3 segundos.
function executaDepoisDe3segundos(mensagem){
    setTimeout(mensagem, 3000)
}

function saudacao(){
    console.log("Olá, Vinicius!");
}

executaDepoisDe3segundos(saudacao);
//b) Faça uma função que recebe um array e uma função callback que filtra os elementos, e retorne o novo array filtrado.

function filtrarArray (array,callback){
    const resultado = [];
    for(let i = 0; i < array.length; i++){
        if(callback(array[i])){
            resultado.push(array[i])
        }
    }
    return resultado;
}

const numeros = [1,2,3,4,5,6];
function ehPar(num){
    return num % 2 === 0;
} 

const pares = filtrarArray(numeros, ehPar)

console.log(`Os números pares são:${pares}`);





