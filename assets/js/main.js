// 1. ARRAY DE OBJETOS INICIAL (Paso 2)
const agenda = [
    {
        id: 1,
        nombre: "Maria",
        telefono: "111333999",
        email: "maria@maria.com",
        empresa: "Deloitte"
    },
    {
        id: 2,
        nombre: "Carlos Pérez",
        telefono: "699456456",
        email: "carlos@mail.com",
        empresa: "Innova"
    }
];

// 2. FUNCIÓN PARA MOSTRAR EN TABLA (Paso 3)
function mostrarContactos() {
    const tbody = document.getElementById("tablaContactos");
    tbody.innerHTML = ""; // Limpiar tabla antes de redibujar

    agenda.forEach(contacto => {
        tbody.innerHTML += `
            <tr>
                <td>${contacto.nombre}</td>
                <td>${contacto.telefono}</td>
                <td>${contacto.email}</td>
                <td>${contacto.empresa}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="eliminarContacto(${contacto.id})">
                        Eliminar
                    </button>
                </td>
            </tr>`;
    });
}

// 3. OBTENER Y VALIDAR DATOS (Pasos 9 y 10)
function obtenerDatosFormulario() {
    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const email = document.getElementById("email").value.trim();
    const empresa = document.getElementById("empresa").value.trim();

    if (!nombre || !telefono || !email || !empresa) {
        alert("Todos los campos son obligatorios");
        return null;
    }

    return {
        id: Date.now(), // Genera un ID único basado en el tiempo
        nombre,
        telefono,
        email,
        empresa
    };
}

// 4. OPERACIONES CRUD (Pasos 4, 5, 6, 7 y 8)
function agregarContacto() {
    const nuevo = obtenerDatosFormulario();
    if (nuevo) {
        agenda.push(nuevo); // Añade al final
        mostrarContactos();
    }
}

function agregarUrgente() {
    const nuevo = obtenerDatosFormulario();
    if (nuevo) {
        agenda.unshift(nuevo); // Añade al inicio
        mostrarContactos();
    }
}

function deshacerUltimo() {
    agenda.pop(); // Elimina el último
    mostrarContactos();
}

function atenderPrimero() {
    agenda.shift(); // Elimina el primero
    mostrarContactos();
}

function eliminarContacto(id) {
    const index = agenda.findIndex(c => c.id === id);
    if (index !== -1) {
        agenda.splice(index, 1); // Elimina posición específica
        mostrarContactos();
    }
}

// Inicializar la vista al cargar
mostrarContactos();