/* Fundamentos y casos del taller: qué se hizo, qué práctica sustenta y con qué fuente */
window.DI_GROUPS = [
  { k: 'metas', t: 'Metas que alinean', q: 'Pocas metas, medibles, y una cascada que conecta a cada equipo con el resultado.', c: '#00FFCC' },
  { k: 'ruta', t: 'Rutas que no son líneas rectas', q: 'Por qué el reparto año a año debe seguir la lógica del negocio.', c: '#469DE6' },
  { k: 'ia', t: 'IA con criterio en la planeación', q: 'Dónde ayuda la IA y dónde hay que verificar.', c: '#FECB28' }
];
window.DI_CASES = [
  {
    id: 'intel', etapa: 'metas', origen: 'publico', org: 'Intel · Operación Crush', anio: '1980',
    pasos: 'Bloques 3 y 5 · Una meta con foco y una cascada rápida',
    hicimos: 'Ante la amenaza del procesador de Motorola, la dirección de Intel reordenó sus prioridades en pocas semanas y fijó un resultado clave muy ambicioso: 2.000 "design wins" (clientes que diseñaran sus productos con el chip 8086) en un año. Ventas, mercadeo e ingeniería alinearon sus objetivos a esa meta.',
    evidencia: ['Meta de 2.000 design wins en un año', 'La meta se superó, según el relato de Bill Davidow en Measure What Matters'],
    demuestra: 'Una meta corporativa clara y medible permite que cada área fije sus propios objetivos en semanas. Es el origen de los OKR que usamos en la cascada.',
    herramientas: [['Mapa de aportes', '#aportes'], ['OKR hasta cada persona', '#b5']],
    fuentes: [['Doerr (2018), Measure What Matters', 'https://www.whatmatters.com/'], ['Resumen del caso', 'https://productify.substack.com/p/case-study-10-chip-wars-that-led']]
  },
  {
    id: 'google', etapa: 'metas', origen: 'publico', org: 'Google · OKR comprometidos y aspiracionales', anio: '1999 – hoy',
    pasos: 'Bloques 4 y 6 · Distinguir lo que se debe cumplir de lo que se aspira',
    hicimos: 'Google usa OKR desde sus primeros años y separa dos tipos: los comprometidos, que se espera cumplir al 100 %, y los aspiracionales, que apuntan alto y en los que un cumplimiento promedio cercano a 0,7 es normal. Su manual advierte que mezclarlos genera equipos a la defensiva.',
    evidencia: ['OKR comprometidos: se espera 1,0', 'OKR aspiracionales: promedio esperado cercano a 0,7'],
    demuestra: 'Las metas 2027 se escriben como compromisos; las del horizonte pueden ser aspiracionales. En la cascada, cada área marca qué tipo de OKR es.',
    herramientas: [['OKR Q1 de mi área', '#okr'], ['Seguimiento', '#b6']],
    fuentes: [['Google re:Work, guía de OKR', 'https://rework.withgoogle.com/en/guides/set-goals-with-okrs'], ['Manual de OKR de Google', 'https://www.whatmatters.com/resources/google-okr-playbook']]
  },
  {
    id: 'jcurve', etapa: 'ruta', origen: 'estudio', org: 'La curva J de la productividad', anio: '2021',
    pasos: 'Bloque 1 · Hitos de sistemas que rinden después de invertir',
    hicimos: 'Erik Brynjolfsson, Daniel Rock y Chad Syverson estudiaron cómo las tecnologías de propósito general (como el software y la IA) exigen inversiones complementarias poco visibles: rediseño de procesos, capacitación y nuevos modelos de trabajo. Mientras se hacen, la productividad medida parece estancarse; después acelera.',
    evidencia: ['Publicado en American Economic Journal: Macroeconomics, 2021', 'El efecto es más fuerte en software que en hardware'],
    demuestra: 'Por qué una meta de sistemas y procesos no se reparte en línea recta: los primeros años cuestan y los resultados llegan después. La forma de la ruta debe reflejarlo.',
    herramientas: [['Tablero de MEGA e hitos', '#tab'], ['Hoja de ruta Q1', '#area']],
    fuentes: [['AEJ: Macroeconomics', 'https://www.aeaweb.org/doi/10.1257/mac.20180386'], ['Versión NBER', 'https://www.nber.org/papers/w25148']]
  },
  {
    id: 'frontera', etapa: 'ia', origen: 'estudio', org: 'Harvard Business School y BCG · La frontera irregular', anio: '2023',
    pasos: 'Todo el taller · Primero conversar, la IA propone, los números se verifican',
    hicimos: 'Un experimento con 758 consultores de BCG midió el efecto de la IA en tareas reales. Dentro de lo que la IA hace bien, completaron 12,2 % más tareas, 25 % más rápido y con 40 % más calidad. En una tarea fuera de esa frontera, tuvieron 19 puntos porcentuales menos de probabilidad de llegar a la respuesta correcta.',
    evidencia: ['+40 % de calidad dentro de la frontera', '−19 puntos porcentuales fuera de ella'],
    demuestra: 'La IA acelera el ordenamiento, las opciones y la prueba de estrés de las metas. Los cálculos y los datos de base se verifican siempre: por eso cada prompt pide mostrar el procedimiento y marcar los supuestos.',
    herramientas: [['Reglas del taller', '#b0'], ['Conversación sin IA', '#b3']],
    fuentes: [['Dell\'Acqua y otros (2023), HBS Working Paper 24-013', 'https://mitsloan.mit.edu/sites/default/files/2023-10/SSRN-id4573321.pdf']]
  }
];
