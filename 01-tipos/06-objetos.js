// Personaje de Tv 

let nombre = "Tanjiro";
let anime = "Demon slayer";
let edad = 16;


let Personaje = {
    nombre: "Tanjiro",
    anime: "Demon Slayer",
    edad: "16",
    // propiedad o par llave valor 
};

// para acceder a propiedades especificas
console.log(Personaje);
console.log(Personaje.nombre);
console.log(Personaje["anime"]);

// para modificar propiedades
Personaje.edad = 13;
//otra opcion
let llave = 'edad';
Personaje[llave] = 20;


//eliminar propiedades 

delete Personaje.anime;

console.log(Personaje);

 