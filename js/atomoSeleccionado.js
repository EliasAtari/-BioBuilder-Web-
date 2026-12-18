
"use strict";

const atomoSeleccionado = (() => {

    const boton = document.getElementById("posicion");

    let activo = false;
    let idCentral = null;

    function activar() {

        activo = true;

        boton.classList.add("activo");
        boton.setAttribute("aria-pressed", "true");
    }

    function desactivar() {

        activo = false;

        boton.classList.remove("activo");
        boton.setAttribute("aria-pressed", "false");
    }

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

    function obtener() {
        return idCentral;
    }

    function estaActivo() {
        return activo;
    }

    function limpiar() {

        idCentral = null;

        desactivar();
    }

    boton.addEventListener("click", () => {

        if (activo) {
            desactivar();
        } else {
            activar();
        }

    });

    document.addEventListener("click", evento => {

        if (!activo) return;

        const elementoAtomo =
            evento.target.closest("[data-atomo-id]");

        if (!elementoAtomo) return;

        evento.stopPropagation();

        seleccionar(elementoAtomo.dataset.atomoId);

    }, true);

    return {
        activar,
        desactivar,
        seleccionar,
        obtener,
        estaActivo,
        limpiar
    };

})();

window.atomoSeleccionado = atomoSeleccionado;
