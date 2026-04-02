const agenda = [
    {
        id: 1,
        nombre: "maria",
        telefono: 111333999,
        email: "maria@maria.com",
        empresa: "Deloitte"
    },
    {
        id: 2,
        nombre: "Nombre",
        telefono: 123123123,
        email: "email@email.com",
        empresa: "empresa",
    },

    {
        id: Date.now(),
        nombre: "Funciones",
        telefono: 111555999,
        email: "funciones@email.com",
        empresa: "Funciones S.L.",
    },
    {
         nombre: document.getElementById("nombre").ariaValueText,
        telefono: document.getElementById("telefono").innerText,
        email: document.getElementById("email").innerText,
        empresa: document.getElementById("empresa").innerText,

    }
];

const formulario = document.getElementById("formulario")

formulario.addEventListener("submit",function(event){
    event.preventDefault();
})


agenda.forEach(contacto => {
    console.log(contacto.nombre, "|", contacto.telefono, "|", contacto.empresa);

});

agenda.push(agenda);//Lo coloca al final del array
console.log(agenda);


agenda.unshift(agenda);//Lo coloca al principio del array
console.log(agenda);


// agenda.pop();//Elimina el ultimo contacto creado
// console.log(agenda);

// agenda.shift();//Elimina el contacto mas antiguo
// console.log();

const index = agenda.findIndex(contacto => agenda.id === 1);
agenda.splice(index, 1);
console.log(agenda);

agenda.push();

if (agenda.id === 3) {
    console.log(agenda);
}

function añadirUsuario() {
    const campoNombre = document.getElementById("nombre").innerText = agenda.nombre;
    console.log(campoNombre);

}

añadirUsuario();
