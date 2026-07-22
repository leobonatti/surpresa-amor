const heart = document.getElementById("heart");
const inicio = document.getElementById("inicio");
const conteudo = document.getElementById("conteudo");
const mensagem = document.getElementById("mensagem");

const botaoFinal = document.getElementById("botaoFinal");
const final = document.getElementById("final");


const texto = `
Minha morena ❤️

Desde que você entrou na minha vida, tudo ficou mais especial.

Cada momento ao seu lado é uma lembrança que eu quero guardar para sempre.

Obrigado por estar comigo, por me fazer sorrir e por ser essa pessoa incrível.

Eu te amo muito ❤️
`;


let i = 0;


function escreverTexto(){

    if(i < texto.length){

        mensagem.innerHTML += texto.charAt(i);

        i++;

        setTimeout(escreverTexto, 50);

    }

}


heart.addEventListener("click", () => {

    inicio.style.display = "none";

    conteudo.style.display = "flex";

    escreverTexto();

});


botaoFinal.addEventListener("click", () => {

    conteudo.style.display = "none";

    final.style.display = "flex";

});