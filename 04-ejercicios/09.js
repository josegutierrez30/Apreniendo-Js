/**
 *  crear algoritmo que devuelva un 
 * array de objetos en base a pares
 */

let pairs = [
    [1, { name: "nicolas"}],
    [2, { name: " felipe"}],
    [3, { name: "jose"}],
];

let array = [{
    id: 1,
    name: 'nicolas',
}, {
    id: 2,
    name: 'felipe',
}, {
    id: 3,
    name: 'jose',
}];

function toColletion(arr) {
    let colletion = [];
    for (idx in arr) {
        let elemento = arr[idx];
        colletion[idx] = elemento[1];
        colletion[idx].id = elemento[0];
    }
    return colletion;
}

let resultado = toColletion(pairs);
console.log(resultado);