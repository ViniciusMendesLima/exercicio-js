//### Closures
//a) Crie uma função que retorna outra função que adiciona um número específico a um número passado.
//Exemplo: const soma5 = criarSomador(5); soma5(3) // 8

function criarSomador(numero){
    return function(soma){
        return numero + soma
    }
}

const soma5 = criarSomador(5);
console.log(`Soma de 5 + 3 = ${soma5(3)}`);
console.log(`Soma de 5 + 5 = ${soma5(5)}`);
