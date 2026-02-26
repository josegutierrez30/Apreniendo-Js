// Operadores logicos AND, OR, NOT 

// AND &&
// evalua lo que se encuetra a la izquierda y a la derecha  y con eso nos da otro valor 
// si ambos son iguales es true si alguno es diferente es false

let mayor = true;
let suscrito = false;
// console.log(true && true);
// console.log(false && true);
console.log('operador AND', mayor && suscrito);

// OR ||
// SI alguno de los dos es true lanzara true como valor final
// si los dos son false sera false como resultado final
console.log('operador OR', mayor || suscrito);

// NOT !
// invierte el valor 
console.log('operador NOT', !mayor);

let catalogoInfantil = !mayor; 
// sirve para negar una variable 