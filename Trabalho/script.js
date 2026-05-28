var imgAtual = "p1.webp";
var imgAnterior = "perfil-trabalho-programaçao.jpeg";

function trocar() {
    // 1. buscar o item no html e guardar no 'img'
    var img = document.getElementById("figura");
    
    // 2. Mudar a imagem na tela para o valor que está guardado em 'imgAnterior'
    img.src = imgAnterior;
    
    // 3. inverte as variáveis usando a lógica da caixinha auxiliar
    let aux = imgAtual;
    imgAtual = imgAnterior;
    imgAnterior = aux;


    document.body.classList.toggle("modo-alternativo");

}

const botao =document.getElementById("meuBotao2")
botao.addEventListener("click", function () {
    alert("contato realizado");
});


