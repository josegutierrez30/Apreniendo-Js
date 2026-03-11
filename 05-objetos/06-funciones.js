function Usuario(nombre) {
    this.nombre = nombre;
}

console.log(Usuario.name);
console.log(Usuario.length);

const U = Usuario;
let user = new U('Jose');

console.log(user);

// son objetos de primera clase

function of(Fn, arg) {
    return new Fn(arg);
}

let user1 = of (Usuario, 'Ignacio');
console.log(user1);

/**
 * podemos pasar funciones a otras funciones como argumentos
 */


function returned() {
    return function() {
        console.log("hola mundo");
    };
};

let saludo = returned();
saludo();