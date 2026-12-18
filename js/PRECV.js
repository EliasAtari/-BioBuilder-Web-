
"use strict";

const PRECV = (() => {

    const geometrías = {
        1: "unica",
        2: "lineal",
        3: "trigonal",
        4: "tetraedrica",
        5: "bipiramidalTrigonal",
        6: "octaedrica"
    };

    const electronesValencia = {
        H: 1,
        C: 4,
        N: 5,
        O: 6,
        F: 7,
        Cl: 7,
        S: 6,
        P: 5
    };

    const radiosCovalentes = {
        H: 31,
        C: 76,
        N: 71,
        O: 66,
        S: 105,
        P: 107,
        F: 57,
        Cl: 102
    };

    function obtenerGeometria(cantidad) {
        return geometrías[cantidad] || null;
    }

    function calcularDistancia(elementoA, elementoB, orden = 1) {
        const radioA = radiosCovalentes[elementoA];
        const radioB = radiosCovalentes[elementoB];

        if (radioA === undefined || radioB === undefined) {
            return null;
        }

        const factores = {
            1: 1,
            2: 0.90,
            3: 0.82
        };

        const factor = factores[orden];

        if (factor === undefined) return null;

        return (radioA + radioB) * factor;
    }

    // Obtener dominios de un atomo
    function obtenerDominiosElectronicos(atomo) {

        if (!atomo || !elementos[atomo.elemento]) {
            return null;
        }

        const simbolo = atomo.elemento;
        const electrones = electronesValencia[simbolo];

        if (electrones === undefined) return null;

        const enlacesAtomo = enlaces.filter(enlace =>
            enlace.atomoA === atomo.id ||
            enlace.atomoB === atomo.id
        );

        const dominiosEnlace = enlacesAtomo.length;

        const valenciaUsada = enlacesAtomo.reduce(
            (total, enlace) => total + enlace.orden,
            0
        );

        // Estimación de libres
        const electronesRestantes = electrones - valenciaUsada;

        if (electronesRestantes < 0) return null;

        const paresLibres = Math.floor(electronesRestantes / 2);

        const dominiosTotales = dominiosEnlace + paresLibres;

        return {
            atomoId: atomo.id,
            dominiosEnlace,
            paresLibres,
            dominiosTotales,
            geometriaElectronica: obtenerGeometria(dominiosTotales)
        };
    }

    return {
        obtenerGeometria,
        calcularDistancia,
        obtenerDominiosElectronicos
    };

})();

window.PRECV = PRECV;
