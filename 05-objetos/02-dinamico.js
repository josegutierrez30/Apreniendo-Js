const user = { id: 1 };
/**
 * Anadimos propiedades al objeto aunque sea ya fueron declaradas como
 * una constante. Esto nos permite anadir propiedades nuevas pero no modificar las existentes.
 */
user.name = 'Ignacio';
user.guardar = function () {
    console.log('Guardando', user.name);
}

user.guardar();

// podemos eliminar propiedades de un objeto

delete user.name;
delete user.guardar;
console.log(user); 

// con este metodo no se puede modicar el objeto
// const user1 = Object.freeze({id:1});

// con esta propiedad de 'seal' podemos modificar los valores de las propiedades
const user1 = Object.seal({id:1});
 user1.name = 'Ignacio';
 user1.id = 2;
 console.log(user1);