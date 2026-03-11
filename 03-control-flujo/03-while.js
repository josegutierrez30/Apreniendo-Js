// los bucles while repiten cada itereacion hasta alcanzar la condicion indicada 

// cuales son los numeros pares? 

let i = 0;

while (i < 10) {   // en los parentesis se ponen las condiciones

    if (i % 2 == 0){  // aca indicamos que el la condicion que se realizara dentro del bucle
                      //  de manera que si el modulo de i 
        console.log('nuemro par',i);
    }
    
    i++;
}

console.log('fuera del while');