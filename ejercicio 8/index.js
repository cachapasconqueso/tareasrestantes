"use strict"
let totalKms= Number(prompt("ingresar los kilometros recorridos"));
 let precioxKm= 0.25;
 const arranque = 0.50;
let total = arranque + (totalKms*precioxKm);
if (total<1.50){
 alert ("valor a pagar  1.50")
}
else {
    alert(" su valor a pagar es " + total);




    
}