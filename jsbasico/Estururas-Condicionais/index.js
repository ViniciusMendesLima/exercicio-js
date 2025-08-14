//a) Crie um código que verifica se uma pessoa pode dirigir (idade >= 18).
const idade = 17
if (idade >= 18) {
    console.log("Pode dirigir");
} else {
    //b) Se a pessoa não puder dirigir, mostre uma mensagem dizendo quantos anos faltam.
    console.log(`Não pode dirigir, faltam ${18 - idade} anos`);
}
