//calculadora
let numero1, numero2, resultado,operador;

function calcular(numero1 , numero2, operador){
    resultado = eval(`${numero1}${operador}${numero2}`);
    console.log("O resultado da soma é: "+resultado)
}
calcular(10, 20, "+");

numero1 = 10;
numero2 = 20;
operador = "+"
eval = (`10 + 20`)
//30