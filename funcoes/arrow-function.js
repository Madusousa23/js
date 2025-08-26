//arrow function - =>

let calArrow = (numero1, numero2, operador) => {
    resultado = eval(`${numero1}${operador}${numero2}`);
    return resultado
}
console.log("O resultado é: "+calArrow(10,20,"+"));
