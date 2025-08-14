//a) Crie uma função chamada saudacao que recebe um nome e imprime "Olá, [nome]!" no console.
const nome = "Vinicius";
function saudacao(nome){
    console.log(`Olá, ${nome}!`);
}

saudacao(nome)

//b) Crie uma função que recebe dois números e retorna o maior entre eles.

const num1 = 30;
const num2 = 20;

const maiorNumero = maior(num1, num2);

function maior(num1, num2){
    if(num1 > num2){
        return num1
    }else if(num2 >= num1){
        return num2
    }
}

console.log(`O maior número entre ${num1} e ${num2} é: ${maiorNumero}`);
