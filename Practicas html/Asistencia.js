function cargarRegistros() {
  const registros = JSON.parse(localStorage.getItem("asistencias")) || [];
  const tabla = document.getElementById("tabla");
  tabla.innerHTML = "";
  registros.forEach(r => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${r.nombre}</td><td>${r.tipo}</td><td>${r.fecha}</td>`;
    tabla.appendChild(tr);
  });
}

function marcar(tipo) {
  const nombre = document.getElementById("nombre").value.trim();
  if (!nombre) {
    document.getElementById("msg").textContent = "Ingrese el nombre.";
    return;
  }

  const fecha = new Date().toLocaleString();
  const nuevoRegistro = { nombre, tipo, fecha };

  let registros = JSON.parse(localStorage.getItem("asistencias")) || [];
  registros.unshift(nuevoRegistro); // agrega arriba
  localStorage.setItem("asistencias", JSON.stringify(registros));

  document.getElementById("msg").textContent = `${tipo} registrada para ${nombre}`;
  cargarRegistros();
  document.getElementById("nombre").value = "";
}

cargarRegistros();
