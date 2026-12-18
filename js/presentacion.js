
"use strict";

alert("Presentacion.js se está ejecutando");

const presentacion = (() => {

    const CLAVE = "biobuilder_no_mostrar_presentacion";

    let ventana = null;
    let marco = null;

    function crearVentana() {

        if (ventana) return;

        // Crear fondo
        ventana = document.createElement("div");
        ventana.id = "ventana-presentacion";

        Object.assign(ventana.style, {
            position: "fixed",
            inset: "0",
            background: "rgba(0, 0, 0, 0.8)",
            zIndex: "10000",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "15px"
        });

        // Crear marco
        marco = document.createElement("iframe");
        marco.src = "presentacion.html";
        marco.title = "Presentación de BioBuilder";

        Object.assign(marco.style, {
            width: "100%",
            maxWidth: "900px",
            height: "90vh",
            border: "none",
            borderRadius: "16px",
            background: "#091522"
        });

        ventana.appendChild(marco);
        document.body.appendChild(ventana);

        // Conectar los controles de presentacion.html
        marco.addEventListener("load", conectarControles);
    }

    function conectarControles() {

        const documento = marco.contentDocument;

        if (!documento) {
            alert("No se pudo cargar la presentación.");
            return;
        }

        const boton = documento.getElementById("continuar");
        const casilla = documento.getElementById("no-mostrar");

        if (!boton || !casilla) {
            alert("No se encontraron los controles de la presentación.");
            return;
        }

        // Mostrar la preferencia
        casilla.checked =
            localStorage.getItem(CLAVE) === "si";

        boton.addEventListener("click", () => {

            localStorage.setItem(
                CLAVE,
                casilla.checked ? "si" : "no"
            );

            cerrar();

        });
    }

    function abrir() {

        crearVentana();

        ventana.style.display = "flex";

    }

    function cerrar() {

        if (ventana) {
            ventana.remove();
            ventana = null;
            marco = null;
        }

    }

    function iniciar() {

        // Presentación autonoma
        if (localStorage.getItem(CLAVE) !== "si") {
            abrir();
        }

        // Presentación manual de Ajustes.js
        const botonBienvenida =
            document.getElementById("ver-bienvenida");

        if (botonBienvenida) {
            botonBienvenida.addEventListener("click", abrir);
        }

    }

    return {
        iniciar,
        abrir,
        cerrar
    };

})();

window.presentacion = presentacion;

document.addEventListener("DOMContentLoaded", () => {
    presentacion.iniciar();
});
