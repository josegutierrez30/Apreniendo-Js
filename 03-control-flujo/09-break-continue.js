let i = 0;
/**
 * estos nos ayuda a continuar o deneter loops parametros especificos
 */

while (i < 6) {
    i++;
    if (i === 2){    
        continue;
    }
    if (i === 4) {
        break
    }
    console.log(i);
}

// el brake ignora todo lo que le indiquemos en la condicion 
// funciona en bucles for
