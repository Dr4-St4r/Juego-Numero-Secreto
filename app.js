let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto){
 let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;   
return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById(`valorUsuario`).value);
    console.log(intentos);
    if(numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento(`p`, `Acertaste el numero en ${intentos} ${(intentos === 1) ? `intento` : `intentos`}`)
        document.getElementById(`reiniciar`).removeAttribute(`disabled`)
    } else {
        //usuario no acerto
        if(numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento(`p`, `El numero es menor`)
        } else {
            asignarTextoElemento(`p`, `El numero es mayor`)

        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja () {
    document.getElementById(`valorUsuario`).value = ``;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;


console.log(numeroGenerado);
console.log(listaNumeroSorteados);

if(listaNumeroSorteados.length == numeroMaximo) {
    asignarTextoElemento(`p`,`Ya se asignaron todos los numero posibles`)
}

else {

        if(listaNumeroSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumeroSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
  asignarTextoElemento(`h1`, `juego del numero secreto`);
asignarTextoElemento(`p`, `indica un numero del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1  
}

function reiniciarJuego() {
   //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros
    condicionesIniciales();
    //Deshabilitar boton de nuevo juego
    document.querySelector(`#reiniciar`).setAttribute(`disabled`,`true`);
}

condicionesIniciales();
