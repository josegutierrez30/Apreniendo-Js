function crearUsuario(name, email) {
    return {
        email,
        name,
        activo: true,
        recuperarClave: function (){
            console.log('recuperando clave...');
        },
    };
};

let user1 = crearUsuario('Jose', 'jose@gmail.com');
let user2 = crearUsuario('Ignacio', 'Ignacio@gmail.com')

console.log(user1, user2);

/**
 * funciones para crear mulpliples objetos con la misma estructura en sus propiedades.
 * y evitar hacer un codigo gigante.
 * 
 * Si necesitamos que los valores cambien  
 * podemos pasarle los valores a las propiedades como arguemntos a las propiedades. 
 */