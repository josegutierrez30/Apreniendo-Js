// nos sirve para poder iterar las porpiedades de un objeto
// ejemplo para conocerlas 

let user = {
    id:1,
    name: 'programdor feliz',
    age: 23,
};

for (let prop in user) {
    console.log(prop, user[prop])
}