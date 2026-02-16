// ej 24

function paroimpar(a){
    if (a%2==0){
        return true ;}
    else {
        return false;}
}

alert (paroimpar(5))

let paroimpar2= function(a){
       if (a%2==0){
        return true ;}
    else {
        return false;}
} 
alert (paroimpar2(2));

let paroimpar3= (a)=> a%2==0
alert (paroimpar3(6));