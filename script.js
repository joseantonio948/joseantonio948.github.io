const clock = document.getElementById("clock");
const date = document.getElementById("date");
const formatButton = document.getElementById("formatButton");

// Variable para controlar el formato de hora
let is24Hour = true;

// Función para actualizar el reloj
function updateClock() {

    const now = new Date();

    // Obtener la hora
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Formato de 12 horas
    if (!is24Hour) {
        hours = hours % 12 || 12;
    }

    // Añadir un cero delante si es necesario
    const formattedHours = String(hours).padStart(2, "0");
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    // Mostrar la hora
    clock.textContent =
        `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;

    // Mostrar la fecha
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    date.textContent = now.toLocaleDateString("es-ES", options);
}

// Cambiar el formato de hora
formatButton.addEventListener("click", function() {

    is24Hour = !is24Hour;

    if (is24Hour) {
        formatButton.textContent = "Cambiar a formato 12 horas";
    } else {
        formatButton.textContent = "Cambiar a formato 24 horas";
    }

    updateClock();
});

// Iniciar el reloj
updateClock();

// Actualizar cada segundo
setInterval(updateClock, 1000);



