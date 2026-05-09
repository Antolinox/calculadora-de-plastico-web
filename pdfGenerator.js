function generarPDF(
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
) {
    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    // Colores
    const colorPrimario = [44, 62, 80];
    const colorLinea = [52, 152, 219]
    const colorTexto = [44, 62, 80];

    // Título del informe
    doc.setFontSize(20);
    doc.setTextColor(...colorPrimario);
    doc.setFont("helvetica", "bold");
    doc.text('Informe de cálculo de plástico', 105, 20, { align: 'center' });

    // Línea divisoria bajo el título
    doc.setDrawColor(...colorLinea);
    doc.setLineWidth(0.5);
    doc.line(20, 25, 190, 25);

    // Obtener la pestaña activa
    const tabActiva = document.querySelector('.tab.active').id;

    // Tipo de cálculo (según la pestaña activa)
    doc.setFontSize(14);
    doc.setTextColor(...colorPrimario);
    doc.setFont("helvetica", "italic");
    let tipoCalculoY = 35;
    if (tabActiva === 'tab-metros') {
        doc.text('Cálculo: De metros de plástico a kilogramos', 105, tipoCalculoY, { align: 'center' });
    }
    else if (tabActiva === 'tab-kg') {
        doc.text('Cálculo: De kilogramos de plástico a metros', 105, tipoCalculoY, { align: 'center' });
    }
    else if (tabActiva === 'tab-terreno') {
        doc.text('Cálculo: De superficie de terreno a plástico necesario', 105, tipoCalculoY, { align: 'center' });
    }
    tipoCalculoY += 7;

    // Fecha y hora del informe
    const fecha = new Date();
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    const horas = String(fecha.getHours()).padStart(2, '0');
    const minutos = String(fecha.getMinutes()).padStart(2, '0');

    const fechaHoraFormateada = `${dia}/${mes}/${anio} ${horas}:${minutos}`;

    doc.setFontSize(10);
    doc.setTextColor(...colorTexto);
    doc.setFont("helvetica", "normal");
    doc.text(`Fecha: ${fechaHoraFormateada}`, 105, tipoCalculoY, { align: 'center' });

    // Título de los datos de entrada
    let yPos = 50
    doc.setFontSize(14);
    doc.setTextColor(...colorPrimario);
    doc.text('Datos de entrada:', 20, yPos);

    // Línea divisoria bajo el título de datos de entrada
    doc.setDrawColor(...colorLinea);
    doc.setLineWidth(0.3);
    doc.line(20, yPos + 2, 190, yPos + 2);

    doc.setFontSize(14);

    // Datos de entrada
    doc.setFontSize(12);
    doc.setTextColor(...colorTexto);

    // Datos de entrada comunes a todas las pestañas
    yPos += 10
    doc.text(`- Espesor: ${galgaInput.value} galgas`, 20, yPos);
    yPos += 10
    doc.text(`- Ancho: ${anchoInput.value} m`, 20, yPos);
    yPos += 10;
    if (kgPorRolloInput.value) {
        doc.text(`- Peso por rollo: ${kgPorRolloInput.value} kg`, 20, yPos);
        yPos += 10
    }
    doc.text(`- Densidad del plástico: ${DENSIDAD} g/cm³`, 20, yPos);

    // Datos de entrada específicos de cada pestaña
    yPos += 10;
    if (tabActiva === 'tab-metros') {
        doc.text(`- Longitud de plástico: ${metrosLongitudInput.value} m`, 20, yPos);
        yPos += 10;
    }
    else if (tabActiva === 'tab-kg') {
        doc.text(`- Peso de plástico: ${kgInput.value} kg`, 20, yPos);
        yPos += 10;
    }
    else if (tabActiva === 'tab-terreno') {
        doc.text(`- Superficie: ${superficieInput.value} ${unidadSuperficieSelect.options[unidadSuperficieSelect.selectedIndex].text}`, 20, yPos);
        yPos += 10;
        doc.text(`- Corte: ${corteInput.value} m`, 20, yPos);
        yPos += 10;
    }

    // Resultados de la pestaña activa
    yPos += 5;
    doc.setFontSize(14);
    doc.setTextColor(...colorPrimario);
    doc.text('Resultados:', 20, yPos);

    // Línea divisoria antes de los resultados
    doc.setDrawColor(...colorLinea);
    doc.setLineWidth(0.3);
    doc.line(20, yPos + 2, 190, yPos + 2);

    yPos += 10;
    doc.setFontSize(12);
    doc.setTextColor(...colorTexto);

    if (tabActiva === 'tab-metros') {
        doc.text(`- Peso de plástico: ${resultadoKgInput.value} kg`, 20, yPos);
        yPos += 10;
        if (resultadoRollosInput.value !== MENSAJE_PESO_ROLLO_NO_INDICADO) {
            doc.text(`- Rollos necesarios: ${resultadoRollosInput.value}`, 20, yPos);
        }
        yPos += 10;
        if (resultadoPesoRedondeadoInput.value !== MENSAJE_PESO_ROLLO_NO_INDICADO) {
            doc.text(`- Peso redondeado: ${resultadoPesoRedondeadoInput.value} kg`, 20, yPos);
        }
    }
    else if (tabActiva === 'tab-kg') {
        doc.text(`- Longitud de plástico: ${resultadoMetrosInput.value} m`, 20, yPos);
    }
    else if (tabActiva === 'tab-terreno') {
        doc.text(`- Longitud de plástico: ${resultadoMetrosDesdeTerrenoInput.value} m`, 20, yPos);
        yPos += 10;
        doc.text(`- Área de plástico: ${resultadoMetrosCuadradosDesdeTerrenoInput.value} m²`, 20, yPos);
        yPos += 10;
        doc.text(`- Peso de plástico: ${resultadoKgDesdeTerrenoInput.value} kg`, 20, yPos);
        yPos += 10;
        if (resultadoRollosDesdeTerrenoInput.value !== MENSAJE_PESO_ROLLO_NO_INDICADO) {
            doc.text(`- Rollos necesarios: ${resultadoRollosDesdeTerrenoInput.value}`, 20, yPos);
        }
        yPos += 10;
        if (resultadoPesoRedondeadoDesdeTerrenoInput.value !== MENSAJE_PESO_ROLLO_NO_INDICADO) {
            doc.text(`- Peso redondeado: ${resultadoPesoRedondeadoDesdeTerrenoInput.value} kg`, 20, yPos);
        }
    }
    // Pie de página
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text('Calculadora de Plástico · calculadora.antolinos.eu', 105, 280, { align: 'center' });

    // Guardar el PDF
    doc.save(`Informe_Plastico_${dia}${mes}${anio}.pdf`);
}