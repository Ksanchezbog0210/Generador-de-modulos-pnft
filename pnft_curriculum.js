// pnft_curriculum_2026.js
const PNFT_CURRICULUM = {
    periodos: {
      I: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio"],
      II: ["Julio", "Agosto", "Setiembre", "Octubre", "Noviembre", "Diciembre"]
    },
    ciclos: {
      "Preescolar": {
        niveles: ["Preescolar"],
        evaluacion: "formativa"
      },
      "I Ciclo": ["1°", "2°", "3°"],
      "II Ciclo": ["4°", "5°", "6°"],
      "III Ciclo": ["7°", "8°", "9°"]
    },
    areas: {
      "Apropiación tecnológica y Digital": "A1",
      "Programación y Algoritmos": "A2",
      "Computación física y Robótica": "A3",
      "Ciencia de datos e Inteligencia Artificial": "A4"
    },
    rdaPorCiclo: {
      "Preescolar": "Interactúa con dispositivos digitales de forma segura y responsable...",
      "I Ciclo": "Selecciona conceptos de programación como dato, secuencia, evento y variable...",
      "II Ciclo": "Aplica estructuras algorítmicas (condicionales, ciclos) y gestiona datos...",
      "III Ciclo": "Diseña soluciones tecnológicas autónomas que integran programación, sensores..."
    },
    ejesTransversales: [
      "Pensamiento computacional",
      "Ciudadanía ética y digital",
      "Emprendimiento e innovación"
    ],
    instrumentosEvaluacion: {
      "Diagnóstico": ["Rúbrica diagnóstica", "Entrevista guiada"],
      "Trabajo cotidiano": ["Lista de cotejo", "Bitácora de observación"],
      "Tarea": ["Rúbrica de desempeño"],
      "Prueba de ejecución": ["Lista de verificación"],
      "Proyecto": ["Rúbrica holística"],
      "Preescolar": ["Registro anecdótico", "Rúbrica descriptiva (básico/óptimo)"]
    },
    malla: {
      "5°": {
        "I": {
          "A2": [
            {
              "saber": "Variables",
              "tipo": "conceptual",
              "indicadorLogro": "Identifica una variable como un contenedor de información...",
              "verticalidad": { "6°": "Estructuras condicionales con variables" },
              "horizontalidad": ["A4: Organización de datos"]
            }
          ]
        }
      }
    }
  };