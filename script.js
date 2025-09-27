
const entradaTarea = document.getElementById('entradaTarea');
const botonAgregar = document.getElementById('botonAgregar');
const listaTareas = document.getElementById('ListaTareas');
const totalTareas = document.getElementById('TotalTareas');


let tareas = [];


function actualizarListaTareas() {
  listaTareas.innerHTML = ""; // Limpiar la lista

    tareas.forEach((tarea, indice) => {
    const elemento = document.createElement("li");

    const textoTarea = document.createElement("span");
    textoTarea.textContent = `${indice + 1}. ${tarea}`;

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("botonEliminar");

    botonEliminar.addEventListener("click", function () {
        eliminarTarea(indice);
    });

    elemento.appendChild(textoTarea);
    elemento.appendChild(botonEliminar);

    listaTareas.appendChild(elemento);
    });

    totalTareas.textContent = tareas.length;
}

function agregarTarea() {
    const texto = entradaTarea.value.trim();

    if (texto !== "") {
    tareas.push(texto); // Guardar la tarea
    entradaTarea.value = ""; // Limpiar el campo de texto
    actualizarListaTareas(); // Actualizar la vista
    } else {
    alert("Por favor, escribe una tarea.");
    }
}

function eliminarTarea(indice) {
  tareas.splice(indice, 1); // Quitar la tarea del array
    actualizarListaTareas();
}

botonAgregar.addEventListener("click", agregarTarea);

entradaTarea.addEventListener("keypress", function (evento) {
    if (evento.key === "Enter") {
    agregarTarea();
    }
});

