/**
 * Aca se crea un objeto
 */
let user = {
    email:'nacho@gmail.com',
    name: 'Ignacio',
    direccion: {
        calle: 'calle 1ra',
        numero: 44,
    },
    activo: true,
    recuperarClave: function () {
        console.log('Recuperando clave');
    },
};