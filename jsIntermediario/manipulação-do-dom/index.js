//a) Selecione um elemento pelo seu ID e altere seu texto.
const elemento = document.getElementById('texto');
elemento.textContent = 'Texto alterado pelo JavaScript'
//b) Crie um botão na página que, ao ser clicado, adiciona um item a uma lista.

const button = document.getElementById('btn')
const lista = document.getElementById('lista');

button.addEventListener('click',()=>{
    const novoItem= document.createElement('li');
    novoItem.textContent = "Novo item adicionado";
    lista.appendChild(novoItem)
})