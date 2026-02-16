"use strict"

const wallet  = {
    material: 'cafe',
    color: 'cafe',
    precio: 1.2,
    esNueva: true,

}
alert ('el color de la billetera es ' + wallet.color);

const vehiculos = [
    {marca:'honda',cilindraje: 1.5, puertas: 5,matricula:'LBB0143',propietario: 'MARCELO'},
    {marca:'ford',cilindraje: 2.5, puertas: 5,matricula:'AB2543',propietario:  'ADRIAN'},
    {marca:'mitsubushi',cilindraje: 1, puertas: 3,matricula:'GQ0143',propietario: 'KEVIN'},

]
vehiculos.forEach((vehiculo) => {
  alert(' pertenece a ' + vehiculo.propietario );
});

//filtral los mayores cilindrajes 
const vehiculospequenos= vehiculos.filter (vehiculos => vehiculos.cilindraje < 2);

vehiculospequenos.forEach((vehiculos)=> {
    alert ('los vehiculos de menor cilindraje son' + vehiculos.propietario );
});