//a) Crie um objeto pessoa com propriedades: nome, idade, profissão e uma função que diga uma frase com essas informações.
const pessoa = {
    nome: "Vinicius",
    idade: 34,
    profissao: "Desenvolvedor",
    apresentar: function(){
        console.log(`Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e sou ${this.profissao}`);
    }
}
pessoa.apresentar()

//b) Modifique o valor da propriedade idade.
pessoa.idade = 35;
pessoa.apresentar();
//c) Liste todas as chaves do objeto.
const chaves = Object.keys(pessoa);
console.log(`Chaves do objeto pessoa: ${chaves}`);
