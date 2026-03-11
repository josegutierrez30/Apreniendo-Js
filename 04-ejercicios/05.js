/**
 * crear un algoritmo que devuleva numero 
 * menor y maoy de un array
 */

let array = [2, 5, 7, 15, -5, -100, 55];

function getMenorMayor(arr) {
    let menor;
    let mayor;
    for (numero of arr) {
        menor = menor < numero ? menor : numero;
        mayor = mayor > numero ? mayor : numero;
    }
    return [menor, mayor];
}

let numeros = getMenorMayor(array)
console.log(numeros);

// Ojo este ejercicio es de pregunta tecnica.