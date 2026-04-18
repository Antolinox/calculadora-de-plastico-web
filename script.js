let DENSIDAD = 1; // Expresada en g/cm3
const TAULLA_A_M2 = 1118; // 1 taulla murciana = 1118 m2

const MENSAJE_PESO_ROLLO_NO_INDICADO = 'No se ha indicado el peso del rollo'

// Botón para limpiar todos los campos
const limpiarTodoBtn = document.getElementById('limpiar-todo');

// Características del plástico
const galgaInput = document.getElementById('galga');
const anchoInput = document.getElementById('ancho');
const kgPorRolloInput = document.getElementById('kg_por_rollo');

// --- Elementos de la modal de densidad ---
const toggleButton = document.getElementById('toggle-densidad');
const modal = document.getElementById('densidad-modal');
const densidadInput = document.getElementById('densidad-imput');
const cancelarBtn = document.getElementById('cancelar-densidad');
const aplicarBtn = document.getElementById('aplicar-densidad');

// Pestaña metros a kg
const metrosLongitudInput = document.getElementById('metros_longitud');
const resultadoKgInput = document.getElementById('resultado_kg');
const resultadoRollosInput = document.getElementById('resultado_rollos');
const resultadoPesoRedondeadoInput = document.getElementById('resultado_peso_redondeado');

// Pestaña kg a metros
const kgInput = document.getElementById('kg');
const resultadoMetrosInput = document.getElementById('resultado_metros');

// Pestaña Superficie a kg/m²/m
const superficieInput = document.getElementById('superficie');
const unidadSuperficieSelect = document.getElementById('unidad_superficie');
const corteInput = document.getElementById('corte');
const resultadoMetrosDesdeTerrenoInput = document.getElementById('resultado_metros_desde_terreno');
const resultadoMetrosCuadradosDesdeTerrenoInput = document.getElementById('resultado_metros_cuadrados_desde_terreno');
const resultadoKgDesdeTerrenoInput = document.getElementById('resultado_kg_desde_terreno');
const resultadoRollosDesdeTerrenoInput = document.getElementById('resultado_rollos_desde_terreno');
const resultadoPesoRedondeadoDesdeTerrenoInput = document.getElementById('resultado_peso_redondeado_desde_terreno');

// Pestañas
const tabButtons = document.querySelectorAll('.tab-buttons button');
const tabs = document.querySelectorAll('.tab');

// Botón para descargar en PDF un informe del cálculo
const descargarPdfBtn = document.getElementById('descargar-pdf');

// Función para generar el PDF
descargarPdfBtn.addEventListener('click', function() {
    // Obtener la pestaña activa
    const tabActiva = document.querySelector('.tab.active').id;

    // Verificar si hay resultados para mostrar
    let hayResultados = false;

    if (tabActiva === 'tab-metros') {
        hayResultados = !!resultadoKgInput.value;
    }
    else if (tabActiva === 'tab-kg') {
        hayResultados = !!resultadoMetrosInput.value;
    }
    else if (tabActiva === 'tab-terreno') {
        hayResultados = !!resultadoMetrosDesdeTerrenoInput.value;
    }

    if (!hayResultados) {
        alert('No hay resultados para mostrar.');
        return;
    }
    generarPDF(
        galgaInput,
        anchoInput,
        kgPorRolloInput,
        metrosLongitudInput,
        kgInput,
        superficieInput,
        corteInput,
        unidadSuperficieSelect,
        resultadoKgInput,
        resultadoRollosInput,
        resultadoPesoRedondeadoInput,
        resultadoMetrosInput,
        resultadoMetrosDesdeTerrenoInput,
        resultadoMetrosCuadradosDesdeTerrenoInput,
        resultadoKgDesdeTerrenoInput,
        resultadoRollosDesdeTerrenoInput,
        resultadoPesoRedondeadoDesdeTerrenoInput,
        DENSIDAD,
        MENSAJE_PESO_ROLLO_NO_INDICADO
    );
});

// Función para cambiar de pestaña
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabs.forEach(tab => tab.classList.remove('active'));

        button.classList.add('active');
        const tabId = button.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Función para calcular
function calcular() {
    const galga = parseFloat(galgaInput.value) || 0;
    const ancho = parseFloat(anchoInput.value) || 0;
    const kgPorRollo = parseFloat(kgPorRolloInput.value) || null;

    if (galga <= 0 || ancho <= 0) {
        // Si galga o ancho no son válidos, limpiar resultados y salir
        limpiarResultados();
        return;
    }

    // Calcular densidad lineal
    const micras = galga * 0.25;
    const densidadSuperficial = micras * DENSIDAD;
    const densidadLineal = densidadSuperficial * ancho;

    // Pestaña Metros a kg
    const metrosLongitud = parseFloat(metrosLongitudInput.value) || 0;
    const kgPlastico = (metrosLongitud * densidadLineal) / 1000;
    resultadoKgInput.value = formatearNumero(kgPlastico)

    if (metrosLongitud <= 0 ) {
        // Si los datos no son válidos, limpiar resultados de esa pestaña
        limpiarResultadosPestañaMetrosAKg();
    } else { // Si los datos son válidos, se sigue adelante.
        if (kgPorRollo && kgPorRollo > 0) {
            const numeroRollos = Math.ceil(kgPlastico / kgPorRollo);
            resultadoRollosInput.value = numeroRollos;
            const pesoRedondeado = numeroRollos * kgPorRollo;
            resultadoPesoRedondeadoInput.value = formatearNumero(pesoRedondeado);
        } else {
            resultadoRollosInput.value = MENSAJE_PESO_ROLLO_NO_INDICADO;
            resultadoPesoRedondeadoInput.value = MENSAJE_PESO_ROLLO_NO_INDICADO;
        }}

    // Pestaña kg a metros
    const kgPlasticoEntrada = parseFloat(kgInput.value) || 0;
    if (kgPlasticoEntrada <= 0 ) {
        // Si los datos no son válidos, limpiar resultados de esa pestaña
        limpiarResultadosPestañaKgAMetros();
    } else {
        const metrosPlasticoResultado = (kgPlasticoEntrada * 1000) / densidadLineal;
        resultadoMetrosInput.value = formatearNumero(metrosPlasticoResultado);
    }

    // Pestaña Superficie a kg/m²/m
    const superficie = parseFloat(superficieInput.value) || 0;
    const corte = parseFloat(corteInput.value) || 0;
    const unidadSuperficie = unidadSuperficieSelect.value;

    let superficieEnM2 = superficie;
    if (unidadSuperficie === 'taullas') {
        superficieEnM2 *= TAULLA_A_M2;
    } else if (unidadSuperficie === 'hectareas') {
        superficieEnM2 *= 10000;
    }

    if (superficie <= 0 || corte <= 0) {
        limpiarResultadosPestañaSuperficie();
    } else {
        const metrosLongitudDesdeTerreno = superficieEnM2 / corte;
        const metrosCuadradosDesdeTerreno = metrosLongitudDesdeTerreno * ancho;
        const kgPlasticoDesdeTerreno = (metrosLongitudDesdeTerreno * densidadLineal) / 1000;

        resultadoMetrosDesdeTerrenoInput.value = formatearNumero(metrosLongitudDesdeTerreno);
        resultadoMetrosCuadradosDesdeTerrenoInput.value = formatearNumero(metrosCuadradosDesdeTerreno);
        resultadoKgDesdeTerrenoInput.value = formatearNumero(kgPlasticoDesdeTerreno);

        if (kgPorRollo && kgPorRollo > 0) {
            const numeroRollosDesdeTerreno = Math.ceil(kgPlasticoDesdeTerreno / kgPorRollo);
            resultadoRollosDesdeTerrenoInput.value = numeroRollosDesdeTerreno;
            const pesoRedondeadoDesdeTerreno = numeroRollosDesdeTerreno * kgPorRollo;
            resultadoPesoRedondeadoDesdeTerrenoInput.value = formatearNumero(pesoRedondeadoDesdeTerreno);
        } else {
            resultadoRollosDesdeTerrenoInput.value = MENSAJE_PESO_ROLLO_NO_INDICADO;
            resultadoPesoRedondeadoDesdeTerrenoInput.value = MENSAJE_PESO_ROLLO_NO_INDICADO;
        }
    }
}

function limpiarResultados() {
    limpiarResultadosPestañaMetrosAKg();
    limpiarResultadosPestañaKgAMetros();
    limpiarResultadosPestañaSuperficie();
}

function limpiarResultadosPestañaMetrosAKg() {
    resultadoKgInput.value = "";
    resultadoRollosInput.value = "";
    resultadoPesoRedondeadoInput.value = "";
}

function limpiarResultadosPestañaKgAMetros() {
    resultadoMetrosInput.value = "";
}

function limpiarResultadosPestañaSuperficie() {
    resultadoMetrosDesdeTerrenoInput.value = "";
    resultadoMetrosCuadradosDesdeTerrenoInput.value = "";
    resultadoKgDesdeTerrenoInput.value = "";
    resultadoRollosDesdeTerrenoInput.value = "";
    resultadoPesoRedondeadoDesdeTerrenoInput.value = "";
}

function formatearNumero(numero) {
    if (Number.isInteger(numero)) {
        return numero.toString(); // Si es entero, mostrar sin decimales
    } else {
        return numero.toFixed(2); // Si tiene decimales, mostrar con 2 decimales
    }
}

// Event listeners para calcular automáticamente
[galgaInput, anchoInput, kgPorRolloInput, metrosLongitudInput, kgInput, superficieInput, corteInput, unidadSuperficieSelect].forEach(input => {
    input.addEventListener('input', calcular);
});

// Mostrar la primera pestaña por defecto
document.getElementById('tab-metros').classList.add('active');

// Abrir ventana modal al hacer clic en el botón de densidad
toggleButton.addEventListener('click', function() {
    modal.style.display = 'block';
});

// Cerrar ventana modal al hacer clic en Cancelar
    cancelarBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Aplicar nueva densidad al hacer clic en Aplicar
aplicarBtn.addEventListener('click', function() {
    DENSIDAD = parseFloat(densidadInput.value);
    toggleButton.textContent = `⚙️ ${densidadInput.value} g/cm³`;
    modal.style.display = 'none';
    calcular();
});

// Cerrar modal al hacer clic fuera de ella
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Lista de todos los inputs que se pueden limpiar
const inputsParaLimpiar = [
    'galga', 'ancho', 'kg_por_rollo',
    'metros_longitud', 'resultado_kg', 'resultado_rollos', 'resultado_peso_redondeado',
    'kg', 'resultado_metros',
    'superficie', 'corte', 'resultado_metros_desde_terreno',
    'resultado_metros_cuadrados_desde_terreno', 'resultado_kg_desde_terreno',
    'resultado_rollos_desde_terreno', 'resultado_peso_redondeado_desde_terreno'
];

// Función para limpiar todos los campos
function limpiarCampos() {
    inputsParaLimpiar.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.value = '';
        }
    });
}

// Evento para limpiar al hacer clic en el botón
limpiarTodoBtn.addEventListener('click', limpiarCampos);