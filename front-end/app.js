const API_BASE_URL = "http://localhost:8080";

const alertaEl = document.getElementById("mensaje-alerta");
const healthEl = document.getElementById("health-status");

// Pestañas
document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
});

function mostrarMensaje(texto, tipo = "exito") {
    alertaEl.textContent = texto;
    alertaEl.className = `alerta ${tipo}`;
    setTimeout(() => {
        alertaEl.classList.add("oculto");
    }, 5000);
}

async function manejarRespuesta(response) {
    if (response.ok) {
        if (response.status === 204) return null;
        return response.json();
    }

    let mensajeError = `Error HTTP ${response.status}`;
    try {
        const data = await response.json();
        if (data.detalles) {
            mensajeError = Object.values(data.detalles).join(" | ");
        } else if (data.mensaje || data.error) {
            mensajeError = data.mensaje || data.error;
        }
    } catch {
        // Sin cuerpo JSON
    }
    throw new Error(mensajeError);
}

async function verificarHealth() {
    try {
        const res = await fetch(`${API_BASE_URL}/health`);
        const data = await manejarRespuesta(res);
        healthEl.textContent = `Servidor: ${data.status} - ${data.message}`;
        healthEl.className = "status-badge ok";
    } catch (error) {
        healthEl.textContent = "Servidor desconectado";
        healthEl.className = "status-badge error";
    }
}

// ==================== APRENDICES ====================
const formAprendiz = document.getElementById("form-aprendiz");
const tablaAprendices = document.getElementById("tabla-aprendices");
const btnCancelarAprendiz = document.getElementById("btn-cancelar-aprendiz");
const tituloFormAprendiz = document.getElementById("titulo-form-aprendiz");
const inputBuscarAprendiz = document.getElementById("input-buscar-aprendiz");

async function cargarAprendices(textoBusqueda = "") {
    try {
        const url = textoBusqueda
            ? `${API_BASE_URL}/api/aprendices/buscar?texto=${encodeURIComponent(textoBusqueda)}`
            : `${API_BASE_URL}/api/aprendices`;
        const res = await fetch(url);
        const lista = await manejarRespuesta(res);
        renderizarAprendices(lista);
    } catch (error) {
        mostrarMensaje(`No se pudieron cargar los aprendices: ${error.message}`, "error");
    }
}

function renderizarAprendices(lista) {
    tablaAprendices.innerHTML = "";
    if (!lista || lista.length === 0) {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td colspan="10">No se encontraron aprendices.</td>`;
        tablaAprendices.appendChild(tr);
        return;
    }

    lista.forEach((a) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${a.id ?? ""}</td>
            <td>${a.documento ?? ""}</td>
            <td>${a.nombres ?? ""}</td>
            <td>${a.apellidos ?? ""}</td>
            <td>${a.correo ?? ""}</td>
            <td>${a.telefono ?? ""}</td>
            <td>${a.fechaNacimiento ?? ""}</td>
            <td>${a.ciudad ?? ""}</td>
            <td>${a.estado ?? ""}</td>
            <td class="acciones-tabla">
                <button type="button" class="btn-editar" onclick="editarAprendiz(${a.id})">Editar</button>
                <button type="button" class="btn-eliminar" onclick="eliminarAprendiz(${a.id})">Eliminar</button>
            </td>
        `;
        tablaAprendices.appendChild(tr);
    });
}

formAprendiz.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("aprendiz-id").value;
    const fechaNac = document.getElementById("aprendiz-fechaNacimiento").value;

    const payload = {
        documento: document.getElementById("aprendiz-documento").value.trim(),
        nombres: document.getElementById("aprendiz-nombres").value.trim(),
        apellidos: document.getElementById("aprendiz-apellidos").value.trim(),
        correo: document.getElementById("aprendiz-correo").value.trim(),
        telefono: document.getElementById("aprendiz-telefono").value.trim(),
        fechaNacimiento: fechaNac ? fechaNac : null,
        ciudad: document.getElementById("aprendiz-ciudad").value.trim(),
        estado: document.getElementById("aprendiz-estado").value
    };

    try {
        const url = id ? `${API_BASE_URL}/api/aprendices/${id}` : `${API_BASE_URL}/api/aprendices`;
        const method = id ? "PUT" : "POST";

        const res = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        await manejarRespuesta(res);

        mostrarMensaje(id ? "Aprendiz actualizado correctamente." : "Aprendiz creado correctamente.");
        limpiarFormAprendiz();
        cargarAprendices();
    } catch (error) {
        mostrarMensaje(`Error al guardar aprendiz: ${error.message}`, "error");
    }
});

window.editarAprendiz = async (id) => {
    try {
        const res = await fetch(`${API_BASE_URL}/api/aprendices/${id}`);
        const a = await manejarRespuesta(res);

        document.getElementById("aprendiz-id").value = a.id;
        document.getElementById("aprendiz-documento").value = a.documento ?? "";
        document.getElementById("aprendiz-nombres").value = a.nombres ?? "";
        document.getElementById("aprendiz-apellidos").value = a.apellidos ?? "";
        document.getElementById("aprendiz-correo").value = a.correo ?? "";
        document.getElementById("aprendiz-telefono").value = a.telefono ?? "";
        document.getElementById("aprendiz-fechaNacimiento").value = a.fechaNacimiento ?? "";
        document.getElementById("aprendiz-ciudad").value = a.ciudad ?? "";
        document.getElementById("aprendiz-estado").value = a.estado ?? "Activo";

        tituloFormAprendiz.textContent = `Editar Aprendiz #${a.id}`;
        btnCancelarAprendiz.classList.remove("oculto");
        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
        mostrarMensaje(`Error al cargar aprendiz: ${error.message}`, "error");
    }
};

window.eliminarAprendiz = async (id) => {
    if (!confirm("¿Deseas eliminar este aprendiz?")) return;
    try {
        const res = await fetch(`${API_BASE_URL}/api/aprendices/${id}`, { method: "DELETE" });
        await manejarRespuesta(res);
        mostrarMensaje("Aprendiz eliminado correctamente.");
        cargarAprendices();
    } catch (error) {
        mostrarMensaje(`Error al eliminar aprendiz: ${error.message}`, "error");
    }
};

function limpiarFormAprendiz() {
    formAprendiz.reset();
    document.getElementById("aprendiz-id").value = "";
    tituloFormAprendiz.textContent = "Registrar Aprendiz";
    btnCancelarAprendiz.classList.add("oculto");
}

btnCancelarAprendiz.addEventListener("click", limpiarFormAprendiz);

document.getElementById("btn-buscar-aprendiz").addEventListener("click", () => {
    cargarAprendices(inputBuscarAprendiz.value.trim());
});

document.getElementById("btn-limpiar-busqueda").addEventListener("click", () => {
    inputBuscarAprendiz.value = "";
    cargarAprendices();
});

// ==================== PROGRAMAS ====================
const formPrograma = document.getElementById("form-programa");
const tablaProgramas = document.getElementById("tabla-programas");
const btnCancelarPrograma = document.getElementById("btn-cancelar-programa");
const tituloFormPrograma = document.getElementById("titulo-form-programa");

async function cargarProgramas() {
    try {
        const res = await fetch(`${API_BASE_URL}/api/programas`);
        const lista = await manejarRespuesta(res);
        renderizarProgramas(lista);
    } catch (error) {
        mostrarMensaje(`No se pudieron cargar los programas: ${error.message}`, "error");
    }
}

function renderizarProgramas(lista) {
    tablaProgramas.innerHTML = "";
    if (!lista || lista.length === 0) {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td colspan="7">No se encontraron programas.</td>`;
        tablaProgramas.appendChild(tr);
        return;
    }

    lista.forEach((p) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.id ?? ""}</td>
            <td>${p.nombre ?? ""}</td>
            <td>${p.codigo ?? ""}</td>
            <td>${p.nivel ?? ""}</td>
            <td>${p.duracion ?? ""}</td>
            <td>${p.estado ? "Activo" : "Inactivo"}</td>
            <td class="acciones-tabla">
                <button type="button" class="btn-editar" onclick="editarPrograma(${p.id})">Editar</button>
                <button type="button" class="btn-eliminar" onclick="eliminarPrograma(${p.id})">Eliminar</button>
            </td>
        `;
        tablaProgramas.appendChild(tr);
    });
}

formPrograma.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("programa-id").value;

    const payload = {
        nombre: document.getElementById("programa-nombre").value.trim(),
        codigo: document.getElementById("programa-codigo").value.trim(),
        nivel: document.getElementById("programa-nivel").value,
        duracion: Number(document.getElementById("programa-duracion").value),
        estado: document.getElementById("programa-estado").value === "true"
    };

    try {
        const url = id ? `${API_BASE_URL}/api/programas/${id}` : `${API_BASE_URL}/api/programas`;
        const method = id ? "PUT" : "POST";

        const res = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        await manejarRespuesta(res);

        mostrarMensaje(id ? "Programa actualizado correctamente." : "Programa creado correctamente.");
        limpiarFormPrograma();
        cargarProgramas();
    } catch (error) {
        mostrarMensaje(`Error al guardar programa: ${error.message}`, "error");
    }
});

window.editarPrograma = async (id) => {
    try {
        const res = await fetch(`${API_BASE_URL}/api/programas/${id}`);
        const p = await manejarRespuesta(res);

        document.getElementById("programa-id").value = p.id;
        document.getElementById("programa-nombre").value = p.nombre ?? "";
        document.getElementById("programa-codigo").value = p.codigo ?? "";
        document.getElementById("programa-nivel").value = p.nivel ?? "Técnico";
        document.getElementById("programa-duracion").value = p.duracion ?? 1;
        document.getElementById("programa-estado").value = String(Boolean(p.estado));

        tituloFormPrograma.textContent = `Editar Programa #${p.id}`;
        btnCancelarPrograma.classList.remove("oculto");
        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
        mostrarMensaje(`Error al cargar programa: ${error.message}`, "error");
    }
};

window.eliminarPrograma = async (id) => {
    if (!confirm("¿Deseas eliminar este programa?")) return;
    try {
        const res = await fetch(`${API_BASE_URL}/api/programas/${id}`, { method: "DELETE" });
        await manejarRespuesta(res);
        mostrarMensaje("Programa eliminado correctamente.");
        cargarProgramas();
    } catch (error) {
        mostrarMensaje(`Error al eliminar programa: ${error.message}`, "error");
    }
};

function limpiarFormPrograma() {
    formPrograma.reset();
    document.getElementById("programa-id").value = "";
    tituloFormPrograma.textContent = "Registrar Programa";
    btnCancelarPrograma.classList.add("oculto");
}

btnCancelarPrograma.addEventListener("click", limpiarFormPrograma);

// Inicialización
verificarHealth();
cargarAprendices();
cargarProgramas();
