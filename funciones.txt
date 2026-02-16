"use strict";
//1
function mostrarSaludo(){
    let n1= prompt("Estas ahi ?");
     if(n1=="si")
        alert("Bienvenido");
    }
    mostrarSaludo();
//2
function getFecha(){
    let fecha= Number(prompt('ingresa la fecha a consultar'));
    return fecha
}

// 3
function mostrarSaludo(){
    let nombre= prompt('Como te llamas ?');
    alert("Bienvenido " + nombre);
} 
    mostrarSaludo();
// sumar 
function sumarNumeros(){
    let numero1= Number(prompt('Ingrese el primer digito'));
    let numero2= Number(prompt('Ingrese el segundo numero que desea sumar  '));
    let sumaDelosnumeros= numero1+numero2;
    alert(sumaDelosnumeros);
    return sumaDelosnumeros;
}
