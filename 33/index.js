"use strict";


 function findSpaceWithFor (phrase){
    let indexFound = -1;
    for (let i=0 ; i< phrase.length;i++){
        if (phrase[i]== " "){
            indexFound = i 

        }
       
    }
    return indexFound;
 }

let frase= 'Adrian Munoz';
findSpaceWithFor (frase );
let primeraPalabra= frase.substring(0,findSpaceWithFor(frase))
let segundaPalabra=  frase.substring(findSpaceWithFor(frase),)
alert (primeraPalabra);
alert (segundaPalabra);
