// short-circuit

/**
 * Valores que evaluean en falso:
 * fase
 * 0
 * ''
 * null
 * undefined
 * NaN
 */

let nombre = '';
let username = nombre || 'Anonimo';
console.log(username);

// si estamos en una pagina web y no temos ususrio registrado este asugnara por defecto 
// al usuario como anonimo para que pueda acceder. 

function fn1() {
    console.log('soy funtion 1');
    return false;
}

function fn2() {
    console.log('soy funcion 2');
    return true;
}

let x = fn1() && fn2();

// Nos ayudo a poder utilizar funciones en caso de que una sea false y otro true con el operador AND