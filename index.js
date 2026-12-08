let tareas = [];

const formulario = document.querySelector("#formulario");
const campoTitulo = document.querySelector("#titulo");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");
const lista = document.querySelector("#lista-tareas");

async function cargarTareas() {
    try {
        aviso.textContent = "Cargando tareas...";

        await new Promise(resolve => setTimeout(resolve, 3000));
        const respuesta = await fetch("Actividades/datos.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar");
        }

        tareas = await respuesta.json();

        renderTareas();

        aviso.textContent = "";

    } catch (error) {
        aviso.textContent =
            "No se pudieron cargar las tareas. Intenta recargar.";
    }
}

function esTituloValido(titulo) {
    return titulo.length >= 3 && titulo.length <= 80;
}

function crearTarea(titulo, prioridad) {
    if (!esTituloValido(titulo)) {
        console.log("Título no válido");
        return false;
    }

    tareas.push({
        titulo: titulo,
        prioridad: prioridad,
        estado: "pendiente"
    });

    return true;
}

function contarPendientes() {
    return tareas.filter(t => t.estado === "pendiente").length;
}

function listar() {
    for (const t of tareas) {
        console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
    }

    return true;
}

// Mostrar las tareas
function renderTareas() {
    lista.innerHTML = "";

    if (tareas.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No hay tareas. Crea la primera.";
        lista.appendChild(li);
        return;
    }

    for (let i = 0; i < tareas.length; i++) {
        const tarea = tareas[i];

        const li = document.createElement("li");
        li.classList.add("tarjeta-actividad");

        if (tarea.estado === "completada") {
            li.classList.add("hecha");
        }

        li.dataset.indice = i;

        li.textContent = tarea.titulo + " ";

        const badge = document.createElement("span");
        badge.classList.add("badge-prioridad");
        badge.textContent = tarea.prioridad;

        li.appendChild(badge);

        // Botón Completar
        const completar = document.createElement("button");
        completar.textContent = "Completar";
        completar.classList.add("completar");

        // Botón Borrar
        const borrar = document.createElement("button");
        borrar.textContent = "Borrar";
        borrar.classList.add("borrar");

        li.append(completar, borrar);

        lista.appendChild(li);
    }
}

// Crear tareas
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    aviso.textContent = "";

    const titulo = campoTitulo.value.trim();
    const prioridad = campoPrioridad.value;

    if (!esTituloValido(titulo)) {
        aviso.textContent =
            "El título debe tener entre 3 y 80 caracteres.";
        return;
    }

    if (crearTarea(titulo, prioridad)) {
        renderTareas();
        formulario.reset();
    }
});

// Completar y borrar tareas
lista.addEventListener("click", function(e) {
    const li = e.target.closest("li");

    if (!li || li.dataset.indice === undefined) {
        return;
    }

    const indice = Number(li.dataset.indice);

    // Completar tarea
    if (e.target.classList.contains("completar")) {
        tareas[indice].estado = "completada";
        renderTareas();
    }

    // Borrar tarea
    if (e.target.classList.contains("borrar")) {
        tareas.splice(indice, 1);
        renderTareas();
    }
});

// Iniciar la carga
cargarTareas();