function suma(a, b) {  // aqui estamos usando (a) como parametros\
    console.log(arguments);  //la variable arguments nos permiete acceder a todos los valores de la funcion
    return a + b;
}

let resultado =suma(5, 6, 7, 8);  // el argumento es 5 
console.log(resultado);
console.log(typeof suma);

//las funciones pueden recibir multiples argumentos y multiples parametros