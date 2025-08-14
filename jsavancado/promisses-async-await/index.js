// Manipulação de Arrays com Métodos Avançados
//a) Usando .map(), crie um novo array com os quadrados dos números de um array original.
const numeros = [1,2,3,4,5];
const quadrados = numeros.map(num => num * num);

console.log(`O array original é: [${numeros}]`);
console.log(`O quadrado é: [${quadrados}]`);

//b) Usando .filter(), crie um novo array só com números pares.

const numerosPares = numeros.filter(num => num%2 ===0);
console.log(`Os pares são: [${numerosPares}]`);

//c) Usando .reduce(), calcule a soma de todos os números do array.
const totalSoma = numeros.reduce((acumulador, atual)=> acumulador + atual, 0)

console.log(`A soma dos números é: ${totalSoma}`);
