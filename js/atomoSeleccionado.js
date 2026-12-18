
"use strict";

const atomoSeleccionado = (() => {

    const boton = document.getElementById("atomo-seleccionado");

    let activo = false;
    let idCentral = null;

    // Activar el modo de selección
    function activar() {
        activo = true;
        boton.classList.add("activo");
        boton.setAttribute("aria-pressed", "true");
    }

    // Desactivar el modo de selección
    function desactivar() {
        activo = false;
        boton.classList.remove("activo");
        boton.setAttribute("aria-pressed", "false");
    }

    // Seleccionar el átomo central
    function seleccionar(id) {

        idCentral = Number(id);

        desactivar();

        document.dispatchEvent(
            new CustomEvent("biobuilder:atomo-central-cambiado", {
                detail: {
                    id: idCentral
                }
            })
        );
    }

    // Obtener el átomo central
    function obtener() {
        return idCentral;
    }

    // Obtener el Id central
    function obtenerId() {
        return idCentral
    }

    // Comprobar si está activo
    function estaActivo() {
        return activo;
    }

    // Evento del boton
    boton.addEventListener("click", () => {

        if (activo) {
            desactivar();
        } else {
            activar();
        }

    });

    // Evento de seleccion
    document.addEventListener("click", (evento) => {

        if (!activo) return;

        const elemento = evento.target.closest("[data-atomo-id]");

        if (!elemento) return;

        evento.stopPropagation();

        seleccionar(elemento.dataset.atomoId);

    }, true);

    return {
        activar,
        desactivar,
        seleccionar,
        obtener,
        obtenerId,
        estaActivo
    };

})();

window.atomoSeleccionado = atomoSeleccionado;
