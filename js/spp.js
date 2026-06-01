const selectEjemplo = document.getElementById('id-select-ejemplo');
const btnCargarEjemplo = document.getElementById('id-btn-cargar-ejemplo');
const btnPresentarEjemplo = document.getElementById('id-btn-presentar-ejemplo');
const listadoEjemplo = document.getElementById('id-listado-ejemplo');

let vectorNumerico = [];
let vectorCategorias = [];

// Datos base del ejercicio: 7 categorías fijas
const datosBase = {
    7: {
        categorias: ["arroz", "azúcar", "leche", "aceite", "pan", "bebidas", "galletas"],
        ventas: [120, 95, 140, 170, 210, 130, 105]
    }
};

// Caso 1: Cargar Ejemplo - carga los 2 vectores de 7 elementos
btnCargarEjemplo.addEventListener('click', function (e) {
    let dimension = parseInt(selectEjemplo.value);

    vectorCategorias = datosBase[dimension].categorias;
    vectorNumerico = datosBase[dimension].ventas.slice(); // slice para copiar

    listadoEjemplo.value = 'Datos cargados para ' + dimension + ' categorías\n';
});

// Caso 2: Presentar - calcula las 3 actividades solicitadas
btnPresentarEjemplo.addEventListener('click', function () {
    if (vectorNumerico.length === 0) {
        listadoEjemplo.value = 'Primero carga los datos con "Cargar Ejemplo"';
        return;
    }

    let textoResultado = `--- ANÁLISIS DE VENTAS POR CATEGORÍA ---\n\n`;

    // 1. Calcular total y promedio con acumulador
    let totalVentas = 0;
    for (let i = 0; i < vectorNumerico.length; i++) {
        totalVentas += vectorNumerico[i];
    }
    let promedio = totalVentas / vectorNumerico.length;

    // 2. Contar categorías > promedio y < 100 con contadores
    let categoriasSobrePromedio = 0;
    let categoriasCriticas = 0;

    for (let i = 0; i < vectorNumerico.length; i++) {
        if (vectorNumerico[i] > promedio) {
            categoriasSobrePromedio++;
        }
        if (vectorNumerico[i] < 100) {
            categoriasCriticas++;
        }
    }

    // 3. Mostrar % de cada categoría respecto al total
    textoResultado += `Ventas por categoría:\n`;
    for (let i = 0; i < vectorNumerico.length; i++) {
        let porcentaje = (vectorNumerico[i] / totalVentas) * 100;
        textoResultado += `${vectorCategorias[i]}: ${vectorNumerico[i]} = ${porcentaje.toFixed(2)}%\n`;
    }

    textoResultado += `\n--- RESULTADOS ---\n`;
    textoResultado += `Total de ventas: ${totalVentas}\n`;
    textoResultado += `Promedio por categoría: ${promedio.toFixed(2)}\n`;
    textoResultado += `Categorías superiores al promedio: ${categoriasSobrePromedio}\n`;
    textoResultado += `Categorías con ventas críticas <100: ${categoriasCriticas}\n`;

    listadoEjemplo.value = textoResultado;
});