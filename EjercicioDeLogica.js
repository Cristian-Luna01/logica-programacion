//  Solicitar los números
let input1 = prompt("Ingresa el primer número:");
let input2 = prompt("Ingresa el segundo número:");
let input3 = prompt("Ingresa el tercer número:");

//  Convertir a tipo number
let num1 = Number(input1);
let num2 = Number(input2);
let num3 = Number(input3);

// Validar que sean números
if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    console.error("Error: Al menos uno de los valores ingresados no es un número válido.");
} else {
    
    //  Verificar si todos son iguales
    if (num1 === num2 && num2 === num3) {
        console.log(`Los tres números son iguales: ${num1}, ${num2}, ${num3}`);
    } else {
        
        // La logica
        let mayor;
        let menor;
        let centro;

        
        if (num1 >= num2 && num1 >= num3) {
            mayor = num1;
        } else if (num2 >= num1 && num2 >= num3) {
            mayor = num2;
        } else {
            mayor = num3;
        }

        
        if (num1 <= num2 && num1 <= num3) {
            menor = num1;
        } else if (num2 <= num1 && num2 <= num3) {
            menor = num2;
        } else {
            menor = num3;
        }

        
        centro = (num1 + num2 + num3) - mayor - menor;

        // Imprimir los resultados usando variables en lugar de arreglos
        console.log(`Números ordenados de mayor a menor: ${mayor}, ${centro}, ${menor}`);
        console.log(`Números ordenados de menor a mayor: ${menor}, ${centro}, ${mayor}`);
    }
}