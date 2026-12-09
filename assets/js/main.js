document.addEventListener("DOMContentLoaded", function () {
    // Función del botón Conoce Ecuador
    const boton = document.getElementById("btnMensaje");

    if (boton) {
        boton.addEventListener("click", function () {
            alert("¡Bienvenido! Descubre los destinos, la cultura, la gastronomía y las etnias del Ecuador.");
        });
    }

    // Función para validar el formulario de contacto
    const formulario = document.getElementById("formulario");
    const resultado = document.getElementById("resultado");

    if (formulario && resultado) {
        formulario.addEventListener("submit", function (event) {
            event.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();

            if (nombre === "" || correo === "") {
                resultado.style.color = "#b00020";
                resultado.textContent = "Por favor, complete todos los campos.";
                alert("Por favor, complete todos los campos.");
                return;
            }

            resultado.style.color = "#176b45";
            resultado.textContent = "¡Gracias " + nombre + "! Tu información (" + correo + ") fue ingresada correctamente.";

            formulario.reset();
        });
    }

    // Desplazamiento suave al navegar entre secciones
    const enlacesMenu = document.querySelectorAll('nav a[href^="#"]');

    enlacesMenu.forEach(function (enlace) {
        enlace.addEventListener("click", function (event) {
            const destinoId = enlace.getAttribute("href");
            const seccionDestino = document.querySelector(destinoId);

            if (seccionDestino) {
                event.preventDefault();
                seccionDestino.scrollIntoView({ behavior: "smooth" });

                enlacesMenu.forEach(function (item) {
                    item.classList.remove("activo");
                });
                enlace.classList.add("activo");
            }
        });
    });
});