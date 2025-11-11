idLinha = 1;
let linha = document.getElementById("linha" + idLinha);
let certa = "ARTUR";
let botao = document.getElementById("btnTestar");
let input = document.getElementById("entrada");
botao.addEventListener("click", testarPalavra);
input.addEventListener("keydown", detectaEnter);
let acabou=false;

function detectaEnter(tecla) {
    if (tecla.key === "Enter") {
        testarPalavra();
    }
}

function testarPalavra() {
    let palavra = document.getElementById("entrada").value;
    certa = certa.toUpperCase();
    palavra = palavra.toUpperCase();
    if(acabou==true){
        alert("ACABOU");
    } else if (palavra.length==5) {
        linha = document.getElementById("linha" + idLinha);

        for (i = 0; i < 5; i++) {

            if (palavra[i] == certa[i] && palavra[i]) {
                addCerta(palavra[i]);
            } else if (certa.includes(palavra[i])) {
                addMeio(palavra[i])
            } else{
                addErrada(palavra[i]);
            }
        }
        idLinha++;
        if(palavra==certa){
            acabou=true;
        }
    }
    
    
}

function addCerta(letra) {
    console.log(letra);
    let item = document.createElement("div");
    item.classList.add("letra");
    item.classList.add("certa");
    item.textContent = letra;
    linha.appendChild(item);
}

function addMeio(letra) {
    console.log(letra);
    let item = document.createElement("div");
    item.classList.add("letra");
    item.classList.add("meio");
    item.textContent = letra;
    linha.appendChild(item);
}

function addErrada(letra) {
    console.log(letra);
    let item = document.createElement("div");
    item.classList.add("letra");
    item.classList.add("errada");
    item.textContent = letra;
    linha.appendChild(item);
}
