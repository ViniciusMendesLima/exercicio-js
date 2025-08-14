//a) Use um for para imprimir todos os números de 1 a 20.
console.log("imprimir todos os números de 1 a 20");

for (let i = 1; i <= 20; i++){
    console.log(i);
}
//b) Use um while para imprimir os números pares de 0 a 20.
console.log("imprimir os números pares de 0 a 20");
let contador= 0;
while(contador<= 20) {
    if(contador% 2 === 0){
        console.log(i);
    }
    contador++
}
//c) Percorra um array de números e imprima só os que são maiores que 10.

const numeros = [5, 12, 8, 20, 3, 15, 7];
console.log("imprimir os números maiores que 10");
for(let i = 0; i< numeros.length; i++){
    if(numeros[i] > 10){
        console.log(numeros[i]);
    }
}
