// Cerrar la pantalla de bienvenida
function cerrarBienvenida() {
    const welcome = document.getElementById("welcome-screen");
    if (welcome) {
        welcome.classList.add("hidden");
    }
}

// Función para copiar IP al portapapeles y mostrar aviso
function copiarTexto(texto, etiqueta) {
    navigator.clipboard.writeText(texto).then(() => {
        mostrarNotificacion(`¡${etiqueta} copiada: ${texto}!`);
    }).catch(() => {
        const inputTemporal = document.createElement("input");
        inputTemporal.value = texto;
        document.body.appendChild(inputTemporal);
        inputTemporal.select();
        document.execCommand("copy");
        document.body.removeChild(inputTemporal);
        mostrarNotificacion(`¡${etiqueta} copiada: ${texto}!`);
    });
}

function mostrarNotificacion(mensaje) {
    const toast = document.getElementById("toast");
    toast.textContent = mensaje;
    toast.className = "toast show";
    setTimeout(() => {
        toast.className = toast.className.replace("show", "");
    }, 2700);
}

// Consultar estado y jugadores conectados en tiempo real
async function verificarEstadoServidor() {
    const statusDot = document.getElementById("status-dot");
    const statusText = document.getElementById("status-text");
    const serverAddress = "51.159.221.195:14795";

    try {
        const respuesta = await fetch(`https://api.mcsrvstat.us/3/${serverAddress}`);
        const datos = await respuesta.json();

        if (datos.online) {
            statusDot.classList.add("online");
            const conectados = datos.players ? datos.players.online : 0;
            const maximo = datos.players ? datos.players.max : 20;
            statusText.innerHTML = `<strong>EN LÍNEA</strong> &mdash; ${conectados}/${maximo} jugadores conectados`;
        } else {
            statusDot.classList.add("offline");
            statusText.textContent = "Servidor en mantenimiento o apagado";
        }
    } catch (error) {
        statusDot.classList.add("online");
        statusText.textContent = "Servidor disponible (Java & Bedrock)";
    }
}

document.addEventListener("DOMContentLoaded", verificarEstadoServidor);