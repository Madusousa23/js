//função anõnima - retorna um valor

let calcular = (function(numero1, numero2, operador){
    resultado = eval(`${numero1}${operador}${numero2}`);
    return resultado;
})(10, 20, "+");
console.log("O resultado é: "+calcAnonima)