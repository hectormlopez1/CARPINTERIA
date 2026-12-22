
const formulario = document.getElementById("formulario-presupuesto");
const resultado = document.getElementById("resultado-formulario");

// TELÉFONO DE LA EMPRESA (PENDIENTE)
const telefonoEmpresa = "";

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const servicio = document.getElementById("servicio").value;
    const mensaje = document.getElementById("mensaje").value.trim();

    // Crear el mensaje de WhatsApp
    const texto = 
        "SOLICITUD DE PRESUPUESTO\n\n" +
        "Nombre: " + nombre + "\n" +
        "Teléfono: " + telefono + "\n" +
        "Servicio: " + servicio + "\n" +
        "Descripción: " + mensaje;

    // Comprobar si tenemos el teléfono de la empresa
    if (telefonoEmpresa === "") {

        resultado.textContent =
            "El formulario funciona correctamente. " +
            "Estamos pendientes de configurar el WhatsApp de la empresa.";

        return;
    }

    // Abrir WhatsApp con la solicitud preparada
    const url = "https://wa.me/" + telefonoEmpresa +
                "?text=" + encodeURIComponent(texto);

    window.location.href = url;

});



// MENÚ DESPLEGABLE

const botonMenu = document.getElementById("menu-movil");
const navegacion = document.getElementById("navegacion");

botonMenu.addEventListener("click", function() {

    navegacion.classList.toggle("activo");

    const abierto = navegacion.classList.contains("activo");

    botonMenu.setAttribute("aria-expanded", abierto);

    botonMenu.textContent = abierto ? "✕" : "☰";

});

// CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN

const enlaces = navegacion.querySelectorAll("a");

enlaces.forEach(function(enlace) {

    enlace.addEventListener("click", function() {

        navegacion.classList.remove("activo");

        botonMenu.textContent = "☰";

        botonMenu.setAttribute("aria-expanded", "false");

    });

});
