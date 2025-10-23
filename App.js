document.addEventListener('DOMContentLoaded', () => {
  // === ELEMENTOS DEL DOM ===
  const nivelSelect = document.getElementById('nivel');
  const cicloSelect = document.getElementById('ciclo');
  const areasContainer = document.getElementById('areasContainer');
  const temaInput = document.getElementById('temaEspecifico');
  const saberesContainer = document.getElementById('saberesContainer');
  const indicadoresList = document.getElementById('indicadoresList');
  const errorSaberes = document.getElementById('errorSaberes');
  const metodologiaSelect = document.getElementById('metodologia');
  const otraMetodologia = document.getElementById('otraMetodologia');
  const form = document.getElementById('moduloForm');
  const resultadoDiv = document.getElementById('resultado');
  const historialActividades = document.getElementById('historialActividades');
  const contadorNumero = document.getElementById('contadorNumero');
  let reflexionFunciono = document.getElementById('reflexionFunciono');
  let reflexionNoFunciono = document.getElementById('reflexionNoFunciono');
  let reflexionMejorar = document.getElementById('reflexionMejorar');
  let estrategiasContainer = null;
  let bloqueReflexionesMovido = null;
  const btnMatrizPDF = document.getElementById('btnMatrizPDF');
  const btnLimpiar = document.getElementById('btnLimpiar');
  const btnCopilot = document.getElementById('btnCopilot');
  const btnClassroom = document.getElementById('btnClassroom');
  const btnGuardarModulo = document.getElementById('btnGuardarModulo');
  const btnCargarModulo = document.getElementById('btnCargarModulo');
  const cargarModuloInput = document.getElementById('cargarModulo');
  const editorIA = document.getElementById('editorIA');
  const btnExportarHistorial = document.getElementById('btnExportarHistorial');
  let ultimaActividad = null;

  // === FUNCIONES AUXILIARES ===
  function getSelectedAreas() {
    return Array.from(areasContainer.querySelectorAll('.area-checkbox:checked')).map(cb => cb.value);
  }

  // === ACTUALIZAR CICLO AUTOMÁTICAMENTE ===
  nivelSelect.addEventListener('change', () => {
    const nivel = nivelSelect.value;
    if (nivel === 'Preescolar') cicloSelect.value = 'Preescolar';
    else if (['1°', '2°', '3°'].includes(nivel)) cicloSelect.value = 'I Ciclo';
    else if (['4°', '5°', '6°'].includes(nivel)) cicloSelect.value = 'II Ciclo';
    else if (['7°', '8°', '9°'].includes(nivel)) cicloSelect.value = 'III Ciclo';
  });

  // === OTRA METODOLOGÍA ===
  metodologiaSelect.addEventListener('change', () => {
    otraMetodologia.style.display = metodologiaSelect.value === 'Otra' ? 'block' : 'none';
  });

  // === CARGAR SABERES ===
  function cargarSaberes() {
    const nivel = nivelSelect.value;
    const areas = getSelectedAreas();
    saberesContainer.innerHTML = '';
    indicadoresList.innerHTML = '';
    document.getElementById('procedimentalSugerido').textContent = '—';
    document.getElementById('actitudinalSugerido').textContent = '—';
    errorSaberes.style.display = 'none';
    if (!nivel || areas.length === 0) return;

    // Aquí iría tu lógica de PNFT_DATA (asumimos que está en otro archivo o en línea)
    // Para este ejemplo, usamos un stub
    const saberesStub = {
      "5°": {
        "Programación y Algoritmos": [
          { nombre: "Variables", indicadores: ["Identifica una variable como contenedor de información..."] },
          { nombre: "Estructuras condicionales", indicadores: ["Aplica estructuras condicionales en pseudocódigo..."] }
        ]
      }
    };

    areas.forEach(area => {
      if (saberesStub[nivel] && saberesStub[nivel][area]) {
        saberesStub[nivel][area].forEach(saber => {
          const label = document.createElement('label');
          label.className = 'saber-item';
          label.innerHTML = `
            <input type="checkbox" data-indicadores='${JSON.stringify(saber.indicadores)}' value="${saber.nombre}">
            ${saber.nombre} <small>(${area})</small>
          `;
          saberesContainer.appendChild(label);
        });
      }
    });
  }

  areasContainer.addEventListener('change', cargarSaberes);
  nivelSelect.addEventListener('change', () => {
    areasContainer.querySelectorAll('.area-checkbox').forEach(cb => cb.checked = false);
    saberesContainer.innerHTML = '';
    cargarSaberes();
  });

  // === ACTUALIZAR INDICADORES Y CONTADOR ===
  saberesContainer.addEventListener('change', () => {
    indicadoresList.innerHTML = '';
    let todosLosIndicadores = [];
    const checkboxes = saberesContainer.querySelectorAll('input[type="checkbox"]:checked');
    const total = checkboxes.length;
    contadorNumero.textContent = total;
    checkboxes.forEach(cb => {
      const indicadores = JSON.parse(cb.dataset.indicadores);
      todosLosIndicadores = [...todosLosIndicadores, ...indicadores];
      indicadores.forEach(texto => {
        const li = document.createElement('li');
        li.textContent = texto;
        indicadoresList.appendChild(li);
      });
    });
    const procedimental = sugerirProcedimental(checkboxes);
    const actitudinal = sugerirActitudinal(checkboxes);
    document.getElementById('procedimentalSugerido').textContent = procedimental;
    document.getElementById('actitudinalSugerido').textContent = actitudinal;
  });

  // === FUNCIONES DE SUGERENCIA ===
  function sugerirProcedimental(checkboxes) {
    if (checkboxes.length === 0) return "—";
    const nombres = Array.from(checkboxes).map(cb => cb.value.toLowerCase());
    if (nombres.some(n => n.includes('variable') || n.includes('algoritmo'))) return "Formula algoritmos, programa, depura.";
    return "Reconoce patrones, abstrae, generaliza.";
  }

  function sugerirActitudinal(checkboxes) {
    if (checkboxes.length === 0) return "—";
    const nombres = Array.from(checkboxes).map(cb => cb.value.toLowerCase());
    if (nombres.some(n => n.includes('error') || n.includes('depura'))) return "Aprender del error, tolerancia a la frustración.";
    return "Gusto por la precisión, flexibilidad para manejar problemas.";
  }

  // === GENERAR ACTIVIDAD ===
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const checkboxes = saberesContainer.querySelectorAll('input[type="checkbox"]:checked');
    if (checkboxes.length < 2) {
      errorSaberes.style.display = 'block';
      return;
    }
    errorSaberes.style.display = 'none';
    const nivel = nivelSelect.value;
    const areas = getSelectedAreas();
    const tema = temaInput.value.trim();
    const saberesNombres = Array.from(checkboxes).map(cb => cb.value);
    const eje = document.querySelector('input[name="eje"]:checked')?.value || 'No especificado';
    const metodologia = metodologiaSelect.value === 'Otra' ? otraMetodologia.value : metodologiaSelect.value;
    const tecnologia = document.querySelector('input[name="tecnologia"]:checked')?.value || 'No especificado';
    const componenteEvaluacion = document.querySelector('input[name="componenteEvaluacion"]:checked')?.value || 'No especificado';

    let todosLosIndicadores = [];
    // Aquí iría tu lógica para extraer indicadores reales
    saberesNombres.forEach(s => {
      if (s === "Variables") todosLosIndicadores.push("Identifica una variable como contenedor de información...");
    });

    ultimaActividad = generarActividadConIA(nivel, areas, saberesNombres, eje, metodologia, tecnologia, tema, todosLosIndicadores, componenteEvaluacion, null);
    historialActividades.innerHTML = `
      <div class="actividad-item">
        <h3>📌 ${ultimaActividad.titulo}</h3>
        <p><strong>Objetivo:</strong> ${ultimaActividad.objetivo}</p>
        <p><strong>Duración:</strong> ${ultimaActividad.duracion}</p>
        <p><strong>Materiales:</strong> ${ultimaActividad.materiales}</p>
        <p><strong>Componente de evaluación:</strong> ${ultimaActividad.componenteEvaluacion}</p>
        <p><strong>Saberes conceptuales:</strong> ${saberesNombres.join(', ')}</p>
        <p><strong>Saberes sugeridos:</strong> 
          Procedimental: <em>${ultimaActividad.procedimental}</em> | 
          Actitudinal: <em>${ultimaActividad.actitudinal}</em>
        </p>
        <p><strong>Eje transversal:</strong> ${ultimaActividad.ejeTransversal}</p>
        <p><strong>Metodología:</strong> ${ultimaActividad.metodologia}</p>
        <h4>🎯 Indicadores de logro:</h4>
        <ul class="indicadores-actividad">
          ${ultimaActividad.indicadores.map(ind => `<li>${ind}</li>`).join('')}
        </ul>
        <h4>📝 Secuencia didáctica:</h4>
        <ol>${ultimaActividad.desarrollo.map(paso => `<li>${paso}</li>`).join('')}</ol>
        <p><strong>Evaluación:</strong> ${ultimaActividad.evaluacion}</p>
      </div>
    `;
    resultadoDiv.style.display = 'block';
    btnMatrizPDF.style.display = 'inline-block';
    btnLimpiar.style.display = 'inline-block';
    btnCopilot.style.display = 'inline-block';
    if (nivel.includes('°') && parseInt(nivel) >= 7) {
      btnClassroom.style.display = 'inline-block';
    }
    btnGuardarModulo.style.display = 'inline-block';

    // Guardar en historial del Agente
    guardarEnHistorial({
      nivel,
      areasSeleccionadas: areas,
      saberesSeleccionados: saberesNombres,
      componenteEvaluacion,
      ejeTransversal: eje,
      metodologia,
      reflexionNoFunciono: reflexionNoFunciono.value
    });

    // Mostrar sugerencias del Agente
    mostrarSugerenciasInteligentes();
  });

  // === LIMPIAR ===
  btnLimpiar.addEventListener('click', () => {
    historialActividades.innerHTML = '';
    resultadoDiv.style.display = 'none';
    editorIA.value = '';
    reflexionFunciono.value = '';
    reflexionNoFunciono.value = '';
    reflexionMejorar.value = '';
    if (estrategiasContainer && estrategiasContainer.parentNode) {
      estrategiasContainer.parentNode.removeChild(estrategiasContainer);
    }
    if (bloqueReflexionesMovido && bloqueReflexionesMovido.parentNode) {
      bloqueReflexionesMovido.parentNode.removeChild(bloqueReflexionesMovido);
    }
    document.querySelectorAll('input[name="componenteEvaluacion"]').forEach(r => r.checked = false);
    contadorNumero.textContent = '0';
    areasContainer.querySelectorAll('.area-checkbox').forEach(cb => cb.checked = false);
    saberesContainer.innerHTML = '';
    btnMatrizPDF.style.display = 'none';
    btnLimpiar.style.display = 'none';
    btnCopilot.style.display = 'none';
    btnClassroom.style.display = 'none';
    btnGuardarModulo.style.display = 'none';
    ultimaActividad = null;
  });

  // === COPILOT (ACTUALIZADO PARA 2025) ===
  btnCopilot.addEventListener('click', () => {
    if (!ultimaActividad) {
      alert("⚠️ Primero genera una actividad.");
      return;
    }
    const { nivel, areas, saberesConceptuales, indicadores, procedimental, actitudinal, metodologia, ejeTransversal, componenteEvaluacion, tema } = ultimaActividad;
    const prompt = `Diseña una actividad educativa para ${nivel} en las áreas: ${areas.join(', ')}. Integra los saberes conceptuales: ${saberesConceptuales.join(', ')}, con los indicadores: ${indicadores.slice(0,3).join('; ')}. Incluye el saber procedimental "${procedimental}" y el actitudinal "${actitudinal}". Usa la metodología "${metodologia}" y el eje transversal "${ejeTransversal}". Duración: 40-80 min. Estructura: 1) Objetivo, 2) Secuencia didáctica (inicio: activación; desarrollo: actividad práctica; cierre: reflexión), 3) Componente de evaluación MEP: "${componenteEvaluacion}", 4) Instrumentos de evaluación sugeridos según el Reglamento de Evaluación del MEP 2024. Tema: "${tema || 'No especificado'}".`;
    const url = `https://www.bing.com/search?q=${encodeURIComponent(prompt)}&showconv=1`;
    window.open(url, '_blank');
  });

  // === MATRIZ PDF (tu lógica original) ===
  btnMatrizPDF.addEventListener('click', () => {
    if (!ultimaActividad) return;
    const lecciones = parseInt(document.getElementById('leccionesPlanificadas').value) || 2;
    const semanas = lecciones / 2;
    const saberesStr = ultimaActividad.saberesConceptuales.join(', ');
    let filasSemanas = '';
    for (let i = 1; i <= semanas; i++) {
      const textarea = document.getElementById(`estrategia-semana-${i}`);
      const textoEstrategia = textarea ? textarea.value.trim() : '';
      filasSemanas += `<tr><td>${i}</td><td>${saberesStr}</td><td>${textoEstrategia}</td></tr>`;
    }
    const matrizHTML = `
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Matriz de Planeamiento PNFT 2026</title>
<style>
 body { font-family: 'Segoe UI', sans-serif; background: #fff; padding: 20px; color: #000; }
 .container { max-width: 1000px; margin: auto; }
 table { width: 100%; border-collapse: collapse; margin: 15px 0; table-layout: fixed; }
 th, td { border: 1px solid #000; padding: 8px; vertical-align: top; }
 th { background: #e6ecf3; font-weight: bold; }
 @media print {
   body { padding: 0; font-size: 10pt; }
   table { page-break-inside: avoid; }
   tr { page-break-inside: avoid; }
 }
</style>
</head>
<body>
<div style="text-align: center; margin-bottom: 15px;">
 <button onclick="window.print()" style="padding: 8px 16px; background: #45258F; color: white; border: none; border-radius: 5px; cursor: pointer;">
   <i class="fas fa-print"></i> Imprimir Matriz
 </button>
</div>
<div class="container">
<h1 style="background: #45258F; color: white; text-align: center; padding: 12px; margin: 0 0 15px 0;">
 Matriz de Planeamiento Didáctico<br>Programa Nacional de Formación Tecnológica
</h1>
<!-- Aquí iría el resto de tu matriz -->
<p>Matriz generada correctamente.</p>
</div>
</body>
</html>
    `;
    const win = window.open('', '_blank');
    win.document.open();
    win.document.write(matrizHTML);
    win.document.close();
  });

  // === GUARDAR MÓDULO ===
  btnGuardarModulo.addEventListener('click', () => {
    if (!ultimaActividad) {
      alert("⚠️ Primero genera una actividad.");
      return;
    }
    const lecciones = parseInt(document.getElementById('leccionesPlanificadas').value) || 2;
    const semanas = lecciones / 2;
    const datosModulo = {
      direccionRegional: document.getElementById('direccionRegional').value,
      codigoCentro: document.getElementById('codigoCentro').value,
      centroEducativo: document.getElementById('centroEducativo').value,
      nombreDocente: document.getElementById('nombreDocente').value,
      cursoLectivo: document.getElementById('cursoLectivo').value,
      leccionesPlanificadas: document.getElementById('leccionesPlanificadas').value,
      mesInicio: document.getElementById('mesInicio').value,
      mesFinal: document.getElementById('mesFinal').value,
      periodicidad: Array.from(document.querySelectorAll('input[name="periodicidad"]:checked')).map(cb => cb.value),
      componenteEvaluacion: document.querySelector('input[name="componenteEvaluacion"]:checked')?.value || '',
      reflexionFunciono: reflexionFunciono.value,
      reflexionNoFunciono: reflexionNoFunciono.value,
      reflexionMejorar: reflexionMejorar.value,
      estrategiasPorSemana: (() => {
        const estrategias = [];
        for (let i = 1; i <= semanas; i++) {
          const textarea = document.getElementById(`estrategia-semana-${i}`);
          estrategias.push(textarea?.value.trim() || '');
        }
        return estrategias;
      })(),
      fechaGuardado: new Date().toISOString(),
      nivel: nivelSelect.value,
      ciclo: cicloSelect.value,
      areasSeleccionadas: getSelectedAreas(),
      temaEspecifico: temaInput.value.trim(),
      saberesSeleccionados: Array.from(saberesContainer.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value),
      indicadores: ultimaActividad.indicadores,
      ejeTransversal: document.querySelector('input[name="eje"]:checked')?.value || '',
      metodologia: metodologiaSelect.value === 'Otra' ? otraMetodologia.value : metodologiaSelect.value,
      tecnologia: document.querySelector('input[name="tecnologia"]:checked')?.value || '',
      actividadGenerada: ultimaActividad,
      versionIA: editorIA.value || ''
    };
    const blob = new Blob([JSON.stringify(datosModulo, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Modulo_PNFT_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    alert("✅ ¡Módulo guardado!");
  });

  // === CARGAR MÓDULO ===
  btnCargarModulo.addEventListener('click', () => cargarModuloInput.click());
  cargarModuloInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const datos = JSON.parse(event.target.result);
        // Rellenar campos (tu lógica original)
        document.getElementById('direccionRegional').value = datos.direccionRegional || '';
        document.getElementById('codigoCentro').value = datos.codigoCentro || '';
        document.getElementById('centroEducativo').value = datos.centroEducativo || '';
        document.getElementById('nombreDocente').value = datos.nombreDocente || '';
        document.getElementById('cursoLectivo').value = datos.cursoLectivo || '2025';
        document.getElementById('leccionesPlanificadas').value = datos.leccionesPlanificadas || '2';
        document.getElementById('mesInicio').value = datos.mesInicio || '';
        document.getElementById('mesFinal').value = datos.mesFinal || '';
        document.querySelectorAll('input[name="periodicidad"]').forEach(cb => {
          cb.checked = datos.periodicidad?.includes(cb.value) || false;
        });
        if (datos.componenteEvaluacion) {
          document.querySelector(`input[name="componenteEvaluacion"][value="${datos.componenteEvaluacion}"]`)?.click();
        }
        reflexionFunciono.value = datos.reflexionFunciono || '';
        reflexionNoFunciono.value = datos.reflexionNoFunciono || '';
        reflexionMejorar.value = datos.reflexionMejorar || '';
        nivelSelect.value = datos.nivel || '';
        nivelSelect.dispatchEvent(new Event('change'));
        setTimeout(() => {
          areasContainer.querySelectorAll('.area-checkbox').forEach(cb => {
            cb.checked = datos.areasSeleccionadas?.includes(cb.value) || false;
          });
          cargarSaberes();
          datos.saberesSeleccionados?.forEach(nombre => {
            const cb = saberesContainer.querySelector(`input[value="${nombre}"]`);
            if (cb) cb.checked = true;
          });
          saberesContainer.dispatchEvent(new Event('change'));
          contadorNumero.textContent = datos.saberesSeleccionados?.length || 0;
          if (datos.estrategiasPorSemana) {
            // Generar campos (tu lógica)
          }
          document.querySelector(`input[name="eje"][value="${datos.ejeTransversal}"]`)?.click();
          metodologiaSelect.value = datos.metodologia || '';
          if (datos.metodologia === 'Otra') {
            otraMetodologia.style.display = 'block';
            otraMetodologia.value = datos.otraMetodologia || '';
          }
          document.querySelector(`input[name="tecnologia"][value="${datos.tecnologia}"]`)?.click();
          editorIA.value = datos.versionIA || '';
          ultimaActividad = datos.actividadGenerada;
          historialActividades.innerHTML = `<div class="actividad-item"><h3>📌 ${ultimaActividad.titulo}</h3><p><strong>Objetivo:</strong> ${ultimaActividad.objetivo}</p></div>`;
          resultadoDiv.style.display = 'block';
          btnMatrizPDF.style.display = 'inline-block';
          btnLimpiar.style.display = 'inline-block';
          btnCopilot.style.display = 'inline-block';
          btnGuardarModulo.style.display = 'inline-block';
          if (datos.nivel?.includes('°') && parseInt(datos.nivel) >= 7) {
            btnClassroom.style.display = 'inline-block';
          }
          alert("✅ Módulo cargado correctamente.");
        }, 300);
      } catch (err) {
        alert("❌ Error al cargar el archivo.");
      }
    };
    reader.readAsText(file);
  });

  // === GOOGLE CLASSROOM ===
  btnClassroom.addEventListener('click', () => {
    if (!ultimaActividad) return;
    const title = encodeURIComponent(ultimaActividad.titulo);
    const description = encodeURIComponent(`Objetivo: ${ultimaActividad.objetivo}\nEvaluación: ${ultimaActividad.componenteEvaluacion}`);
    window.open(`https://classroom.google.com/u/0/?action=CREATE_ASSIGNMENT&title=${title}&description=${description}`, '_blank');
  });

  // === AGENTE PNFT 2.0 ===
  function cargarHistorial() {
    return JSON.parse(localStorage.getItem('historialPNFT') || '[]');
  }

  function guardarEnHistorial(actividad) {
    const historial = cargarHistorial();
    historial.push({ ...actividad, fecha: new Date().toISOString() });
    localStorage.setItem('historialPNFT', JSON.stringify(historial));
  }

  function mostrarSugerenciasInteligentes() {
    const nivel = nivelSelect.value;
    const areas = getSelectedAreas();
    const mes = document.getElementById('mesInicio').value || 'Enero';
    const historial = cargarHistorial();

    if (!nivel || areas.length === 0) {
      document.getElementById('panelSugerenciasAgente').style.display = 'none';
      return;
    }

    const sugerencias = [];
    const esPreescolar = nivel === 'Preescolar';
    const proposito = esPreescolar ? 'Formativo (básico/óptimo)' : 'Trabajo cotidiano';
    sugerencias.push(`<strong>📌 Propósito sugerido:</strong> ${proposito}`);

    // Saberes del currículo
    const periodo = PNFT_CURRICULUM.periodos.I.includes(mes) ? 'I' : 'II';
    areas.forEach(area => {
      const saberes = PNFT_CURRICULUM.malla[nivel]?.[periodo]?.[area] || [];
      if (saberes && saberes.length > 0) {
        sugerencias.push(`<strong>📚 Saberes esperados:</strong> ${saberes.map(s => s.saber).join(', ')}`);
      }
    });

    document.getElementById('listaSugerenciasAgente').innerHTML = 
      sugerencias.map(s => `<li>${s}</li>`).join('');
    document.getElementById('panelSugerenciasAgente').style.display = 'block';
  }

  // Escuchar cambios
  nivelSelect.addEventListener('change', mostrarSugerenciasInteligentes);
  areasContainer.addEventListener('change', mostrarSugerenciasInteligentes);
  document.getElementById('mesInicio').addEventListener('change', mostrarSugerenciasInteligentes);

  // === EXPORTAR HISTORIAL ===
  btnExportarHistorial.addEventListener('click', () => {
    const historial = cargarHistorial();
    if (historial.length === 0) {
      alert("⚠️ No hay actividades en el historial.");
      return;
    }

    const docente = document.getElementById('nombreDocente').value || 'Docente';
    let html = `
      <html><head><title>Informe PNFT</title></head><body>
        <h1>Informe de Progreso Pedagógico - PNFT</h1>
        <p><strong>Docente:</strong> ${docente}</p>
        <hr>
    `;
    historial.forEach((act, i) => {
      html += `
        <h3>Actividad #${i+1}</h3>
        <p><strong>Nivel:</strong> ${act.nivel}</p>
        <p><strong>Saberes:</strong> ${act.saberesSeleccionados.join(', ')}</p>
        <p><strong>Propósito:</strong> ${act.componenteEvaluacion}</p>
        <hr>
      `;
    });
    html += `</body></html>`;

    const win = window.open();
    win.document.write(html);
    win.document.close();
  });

  // === GENERAR ACTIVIDAD CON IA ===
  function generarActividadConIA(nivel, areas, saberes, eje, metodologia, tecnologia, tema = '', indicadores = [], componenteEvaluacion = 'No especificado', desarrolloPersonalizado = null) {
    const procedimental = sugerirProcedimental(document.querySelectorAll('#saberesContainer input:checked'));
    const actitudinal = sugerirActitudinal(document.querySelectorAll('#saberesContainer input:checked'));
    const desarrollo = desarrolloPersonalizado || [
      "Inicio (10 min): Activación de conocimientos previos.",
      "Desarrollo (30-50 min): Actividad práctica o proyecto guiado.",
      "Cierre (10-20 min): Reflexión grupal y socialización."
    ];
    return {
      titulo: tema ? `"${tema}" - Actividad PNFT para ${nivel}` : `Actividad PNFT para ${nivel}`,
      objetivo: `Integrar y articular los saberes seleccionados (${saberes.join(', ')}) en una experiencia significativa que promueva el desarrollo de competencias mediante los indicadores de logro del pnft, tomando en cuenta los saberes procedimentales, actitudinales, una metodología de aprendizaje y el eje transversal de ${eje}.`,
      duracion: "40-80 minutos (tiempo de la lecciones)",
      materiales: tecnologia === 'Sí' ? "Dispositivos digitales, recursos didácticos, software educativo." : "Materiales físicos.",
      saberesConceptuales: saberes,
      procedimental: procedimental,
      actitudinal: actitudinal,
      ejeTransversal: eje,
      metodologia: metodologia,
      indicadores: indicadores,
      areas: areas,
      nivel: nivel,
      tema: tema,
      componenteEvaluacion: componenteEvaluacion,
      desarrollo: desarrollo,
      evaluacion: "Es un proceso que implica evidenciar la coherencia entre el conocer, el saber hacer y el saber ser de cada aprendizaje en estudio.",
    };
  }
});