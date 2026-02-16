
function desencriptar(){
let phone = "0877852635";
let celular= phone.split("");
let numeroReal = celular.map(nr=>Number(nr)+1);
let numerofinal= numeroReal.slice(1,10);
let textoNumero= numerofinal.join("");
return textoNumero
}
alert (desencriptar())
