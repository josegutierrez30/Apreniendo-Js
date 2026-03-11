/**
 * crear un algoritmo que devuelva cantidad de nuemros
 * positivos de un array. 
 */

let array = [2, 5, 7, 15, -5, -100, 55, 69];

function cuantosPositivos(arr) {
    let cantidad = 0;
    for (elemento of arr) {
        if (elemento > 0) {
            cantidad++;
        }
    }
    return cantidad;
}

let resultado = cuantosPositivos(array);
console.log (resultado); 