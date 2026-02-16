"use strcit";
let nums =[9,5,6,2,4,1];
let aux
for (let i=0; i<nums.length; i++){

    for (let j=(i+1); j<nums.length; j++){
        if (nums[i]<nums[j]){
         aux = nums [i];
         nums [i]= nums[j];
         nums[j]= aux;
        }
     } 
     
}
     alert (nums)
