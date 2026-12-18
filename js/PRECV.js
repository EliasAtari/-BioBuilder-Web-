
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

// Obtener dominios
function obtenerDominiosElectronicos(atomo) {

    if (!atomo || !elementos[atomo.elemento]) {
        return null;
    }

    const simbolo = atomo.elemento;
    const electrones = electronesValencia[simbolo];

    if (electrones === undefined) return null;

    const enlacesReales = enlaces.filter(enlace =>
        enlace.atomoA === atomo.id ||
        enlace.atomoB === atomo.id
    );

    const enlacesH = enlacesImplicitos.filter(enlace =>
        enlace.atomoA === atomo.id ||
        enlace.atomoB === atomo.id
    );

    const dominiosEnlace =
        enlacesReales.length + enlacesH.length;

    // La valencia sí considera el orden del enlace.
    const valenciaUsada = enlacesReales.reduce(
        (total, enlace) => total + enlace.orden,
        0
    ) + enlacesH.reduce(
        (total, enlace) => total + enlace.orden,
        0
    );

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
    
function calcularPosiciones() {

    const posiciones = new Map();
    
    atomos.forEach(atomo => {
    const dominios = PRECV.obtenerDominiosElectronicos(atomo);

    alert(
        "Átomo: " + atomo.elemento +
        "\nEnlaces: " + dominios.dominiosEnlace +
        "\nPares libres: " + dominios.paresLibres +
        "\nDominios totales: " + dominios.dominiosTotales +
        "\nGeometría electrónica: " + dominios.geometriaElectronica
    );
});
    
    const visitados = new Set();

    if (!atomos.length) return posiciones;
    
    const direcciones = [
            [1, 0, 0],
            [-1, 0, 0],
            [0, 1, 0],
            [0, -1, 0],
            [0, 0, 1],
            [0, 0, -1]
        ];

    function recorrer(atomo, posicion) {

            if (visitados.has(atomo.id)) return;

            visitados.add(atomo.id);
            posiciones.set(atomo.id, posicion);

            const conexiones = enlaces.filter(enlace =>
                enlace.atomoA === atomo.id ||
                enlace.atomoB === atomo.id
            );

            let indiceDireccion = 0;

            for (const enlace of conexiones) {

                const idVecino =
                    enlace.atomoA === atomo.id
                        ? enlace.atomoB
                        : enlace.atomoA;

                if (visitados.has(idVecino)) continue;

                const vecino = atomos.find(a => a.id === idVecino);
                if (!vecino) continue;

                const distancia = calcularDistancia(
                    atomo.elemento,
                    vecino.elemento,
                    enlace.orden
                );

                if (distancia === null) continue;

                const direccion =
                    direcciones[indiceDireccion % direcciones.length];

                indiceDireccion++;

                const nuevaPosicion = {
                    x: posicion.x + direccion[0] * distancia,
                    y: posicion.y + direccion[1] * distancia,
                    z: posicion.z + direccion[2] * distancia
                };

                recorrer(vecino, nuevaPosicion);
            }
    }

        for (const atomo of atomos) {

            if (visitados.has(atomo.id)) continue;

            recorrer(atomo, { x: 0, y: 0, z: 0 });
        }

        return posiciones;
    }

    return {
        obtenerGeometria,
        calcularDistancia,
        obtenerDominiosElectronicos,
        calcularPosiciones
    };

})();

window.PRECV = PRECV;
