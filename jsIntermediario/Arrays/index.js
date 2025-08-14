//a) Crie um array com 5 frutas.
const frutas= ["banana","maça","laranja","pera","uva"]
console.log(`Lista de frutas: ${frutas}`);

//b) Imprima o primeiro e o último elemento do array.
const primeiroElemento = frutas[0];
const UltimoElemento = frutas[frutas.length - 1]
console.log(`Primeiro elemento: ${primeiroElemento}`);
console.log(`Ultimo elemento: ${UltimoElemento}`);

//c) Adicione uma fruta ao final e uma no início do array.

frutas.push("abacaxi")
console.log(`Adicionado abacaxi ao final: ${frutas}`);

frutas.unshift("kiwi");
console.log(`Adicionado kiwi ao início: ${frutas}`);

//d) Remova a segunda fruta do array.

frutas.splice(1, 1);
console.log(`Removido segunda fruta: ${frutas}`);
