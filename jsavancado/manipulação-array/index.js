//### Promises e Async/Await
//a) Crie uma Promise que resolve após 2 segundos com a mensagem "Promise resolvida".
const minhaPromise = new Promise((resolve)=> {
    setTimeout(()=> {
        resolve("Promise resolvida")
    },2000)
})

console.log("Aguardando a Promise...");
minhaPromise.then((mensagem) => {
    console.log(mensagem);
})

//b) Use async/await para aguardar a resolução dessa Promise e imprima a mensagem no console.

async function minhaFuncaoAsync(){
    console.log("Aguardando a Promise com async/await...");
    const mensagem = await minhaPromise
    console.log("Promise com async/await: " + mensagem);
}

minhaFuncaoAsync();