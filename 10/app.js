function fnMedia(){
    // criar variaveis
    let nome=(""),Media=0

    // pegar o ceonteudo digitado nos campos
    nome = document.getElementById("nome").value
    Media = document.getElementById("media").value
    // mostrar com uma mensagem amigavel as informações
    document.getElementById("resultado").innerText = `Olá seu nome é ${nome} e sua media é ${Media}`
     // limpar os campo
     document.getElementById("nome").value=""
     document.getElementById("Media").value=""

}