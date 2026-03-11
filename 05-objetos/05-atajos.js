// atajos para llaamr a un constructor 

let obj = {};
let obj2 = new Object();

/**
 * new Array(); []
 * new String(); "" ''
 * new Number(); 12
 * new Boolean(); true false
 */


function Usuario(){
    this.name = "Jose Lopez";
};

let user = new Usuario();
console.log(user.constructor);