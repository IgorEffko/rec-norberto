function calcular(){
    let num1

    divisor1 =  1
    divisor2 =  2
    divisor3 =  3
    
  
    soma = divisor1 + divisor2 + divisor3
     
    num1 = Number (document.getElementById("num1").value);
    
    console.log(num1);


    if(soma == num1){

        console.log("Esse número é um número perfeito: " + soma);
    } else {

        console.log("O número é imperfeito");
    }
   
   

};