
"use strict";

const PRECV = (() => {

    // Geometrías
    const geometrías = {

        1: "unica",
        2: "lineal",
        3: "trigonal",
        4: "tetraedrica",
        5: "bipiramidalTrigonal",
        6: "octaedrica"

    };

    // Radios en picómetros (pm)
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
  
    // Obtener geometría
    function obtenerGeometria(cantidad) {

        return geometrías[cantidad] || null;

    }

  
  // Calcular longitud de un enlace
  function calcularDistancia(elementoA, elementoB, orden = 1) {

        const radioA = radiosCovalentes[elementoA];
        const radioB = radiosCovalentes[elementoB];

        if (radioA === undefined || radioB === undefined) {
            return null;
        }

        const distanciaBase = radioA + radioB;

        const factores = {
            1: 1,
            2: 0.90,
            3: 0.82
        };

        const factor = factores[orden];

        if (factor === undefined) {
            return null;
        }

        return distanciaBase * factor;
    }

    return {
        obtenerGeometria,
        calcularDistancia
    };

})();

window.PRECV = PRECV;
