/**
 * indica validar que no sea menor a cero y que el elemento exita en el array
 */

function getbyIdx(arr, idx) {
    if (idx < 0 || arr.lenght <= idx) {
        return 'elemento no existe';
    }

    return arr[idx];


}


let resultado = getbyIdx([1, 2], 0);
console.log(resultado);