let imagens = [
    '../img/NovembroAzul.jpg',
    '../img/NovembroAzul1.jpg',
    '../img/NovembroAzul2.jpg'
]

let indiceAtualListaImagens = 0

function exibirImagem() {
    let imagemCarrosel = document
        .getElementById('img-carrosel')
    imagemCarrosel.src = imagens[indiceAtualListaImagens]
}

setInterval(function() {
    exibirImagem()
    indiceAtualListaImagens++

    if (indiceAtualListaImagens > 2) {
        indiceAtualListaImagens = 0
    }

}, 5000);

 exibirImagem()
indiceAtualListaImagens++