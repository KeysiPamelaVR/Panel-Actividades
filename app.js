const lista = document.querySelector(".lista-tareas");

lista.innerHTML = "";

function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas.</li>";
    return;
  }

  for (const tarea of tareas) {
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} (${tarea.prioridad})`;
    li.classList.add("tarea");
    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }
    lista.append(li);
  }
}

tareas.push({
    titulo: "Nueva",
    prioridad: "media",
    estado: "pendiente"
})

tareas.length = 0;

console.log(renderTareas());
console.log(renderTareas());