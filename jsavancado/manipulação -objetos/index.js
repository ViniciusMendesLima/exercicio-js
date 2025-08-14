//### Manipulação de Objetos Complexos
//a) Dado um array de objetos representando usuários, filtre os usuários maiores de 18 anos e crie uma lista com seus nomes.

const usuarios = [
    { nome: "Ana", idade: 25 },
    { nome: "Bruno", idade: 30 },
    { nome: "Carla", idade: 15 },
    { nome: "Diego", idade: 22 },
    { nome: "Eduarda", idade: 17 }
];
const usuariosMaior18 = usuarios.filter( user => user.idade > 18).map(user => user.nome)
console.log(`Os usuarios maiores de 18 anos são: [${usuariosMaior18.join(', ')}]`);


//b) Faça uma função que clona um objeto profundamente (deep clone).
function deepClone(obj){
    return JSON.parse(JSON.stringify(obj))
}

const usuariosClonados = deepClone(usuarios)
console.log("alterar o nome do primeiro usuário no clone");

usuariosClonados[0].nome = 'João'

console.log("Original:",usuarios);
console.log("Clone:",usuariosClonados);

