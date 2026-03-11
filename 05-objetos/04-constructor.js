// obejo a crear  { id: 1, recuperarClave: Funtion(){} }
function Usuario() {                      // Usamos Upper Camel Case para nombrar la funcion construtora
    this.id = 1;
    this,recuperarClave =  function () {  /// Esto es un metodo
        console.log('recuperando clave...');
    };
};

let usuario = new Usuario();

console.log(usuario);