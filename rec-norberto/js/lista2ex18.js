function calcular(){
    let num1
    
    num1 = Number (document.getElementById("num1").value);
    
    console.log(num1);

    if(num1 < 0){
        console.log("O numero é negativo");
    }else {

        resultado = num1 / 2
        console.log("O número é positivo e divisível por 2, e seu resultado é: " + resultado);
    }
   
   

};