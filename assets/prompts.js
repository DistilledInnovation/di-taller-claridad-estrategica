window.DI_PROMPTS = {
 "ficha-claridad": {
  "tipo": "prompt",
  "titulo": "Actualiza la ficha con lo acordado en la sesión 1",
  "nota": "Úsalo antes de la sesión o en los primeros minutos. Pega las notas del tablero y de la sesión 1 debajo.",
  "texto": "Eres el analista de planeación de TRONEX. Vamos a actualizar la ficha de planeación con lo que acordamos en la primera sesión.\n\nFicha actual:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nNotas de la sesión 1 (tablero, fotos transcritas, mensajes):\n[PEGA AQUÍ LAS NOTAS]\n\nReglas:\n- Desde la sesión 1 son cuatro pilares: Rentabilidad, Sostenibilidad, Sistemas y procesos, Personas. \"Enfoque de largo plazo\" salió como pilar.\n- Las verticales se llaman Industrial y Consumo Masivo.\n- Marca cada dato como ACORDADO (salió de la sesión), PLAN (presupuesto), SUPUESTO o POR DEFINIR. No inventes cifras.\n\nEntrega:\n1. La ficha actualizada, en el mismo formato, lista para pegar.\n2. Una lista de lo que cambió frente a la ficha anterior.\n3. Las celdas que siguen vacías (métricas, metas o hitos por vertical, pilar y año) en una tabla.",
  "archivo": "prompts/00-apertura.md",
  "modulo": "00-apertura"
 },
 "reglas-ia-claridad": {
  "tipo": "prompt",
  "titulo": "Las reglas de la IA en esta sesión",
  "nota": "Pégalo al inicio de cada conversación con la IA.",
  "texto": "Durante esta sesión vas a ayudar a un gerente de TRONEX a traducir la estrategia en compromisos de su área para el primer trimestre (Q1).\n\nReglas:\n1. Trabaja solo con la información que te doy. Si falta un dato, pregúntalo o márcalo como POR DEFINIR. Nunca inventes cifras ni líneas base.\n2. Usa el lenguaje común de TRONEX: MEGA (meta grande a 2030), meta (el número a lograr), métrica (cómo se mide), hito (un estado verificable con fecha), OKR (objetivo + resultados clave del trimestre), compromiso (lo que una persona se obliga a hacer y entregar).\n3. Hay cuatro pilares: Rentabilidad, Sostenibilidad, Sistemas y procesos, Personas.\n4. Muestra la cadena: cada compromiso debe explicar qué métrica mueve y qué meta de la vertical o MEGA ayuda a cumplir.\n5. Propón; no decidas. Señala tensiones y dependencias con otras áreas.\n6. Escribe claro y corto, en español de Colombia, sin jerga.\n\nConfirma que entendiste en una línea y espera mi información.",
  "archivo": "prompts/00-apertura.md",
  "modulo": "00-apertura"
 },
 "lenguaje-comun": {
  "tipo": "prompt",
  "titulo": "Ponernos de acuerdo en las palabras",
  "nota": "En la sesión 1 faltó lenguaje común. Úsalo con todo el grupo o con tu equipo.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nEn nuestra empresa usamos estas palabras de formas distintas: MEGA, foco, pilar, meta, métrica, indicador (KPI), hito, OKR, resultado clave, iniciativa, tarea, compromiso, renuncia.\n\n1. Define cada una en una frase sencilla.\n2. Da un ejemplo de TRONEX para cada una, usando solo datos de la ficha (si no hay dato, usa un ejemplo genérico y dilo).\n3. Muestra cómo se encadenan: MEGA 2030 → hito anual → meta del año → OKR del trimestre → compromiso de cada persona.\n4. Señala las tres confusiones más comunes (por ejemplo, confundir una actividad con un resultado) y cómo detectarlas.\nEntrega una tabla de una página que podamos imprimir.",
  "archivo": "prompts/00-apertura.md",
  "modulo": "00-apertura"
 },
 "sintesis-sesion-1": {
  "tipo": "prompt",
  "titulo": "Resume dónde estamos",
  "nota": "Inserta el tablero de MEGA e hitos que llenan en el sitio.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nTablero de MEGA e hitos por vertical (salió de la sesión 1):\n[TABLERO DE MEGA E HITOS]\n\nEscribe la síntesis \"dónde estamos\" para leerla en voz alta en 3 minutos:\n1. Qué acordamos en la sesión 1 (cuatro pilares, MEGA de cada vertical, renuncias).\n2. Qué está claro y qué sigue abierto en cada vertical, pilar por pilar.\n3. Las celdas vacías del tablero que más pesan para el primer trimestre.\nSin adornos. Cita cada cifra tal como está en el tablero.",
  "archivo": "prompts/01-donde-quedamos.md",
  "modulo": "01-donde-quedamos"
 },
 "hitos-por-completar": {
  "tipo": "prompt",
  "titulo": "Propón candidatos para los hitos que faltan",
  "nota": "Los hitos 2027 a 2029 no están completos. La IA propone; el grupo decide.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nTablero de MEGA e hitos por vertical:\n[TABLERO DE MEGA E HITOS]\n\nPara cada celda vacía (vertical × pilar × año), propone dos candidatos de hito:\n- Uno prudente y uno ambicioso.\n- Cada hito es un estado verificable al 31 de diciembre de ese año: qué queda funcionando, con qué evidencia y quién es el dueño.\n- Debe ser coherente con la MEGA 2030 de esa vertical y pilar (trabaja hacia atrás desde 2030).\nMarca todo como PROPUESTA. No inventes cifras: si un hito necesita un número que no está, escribe [DATO POR DEFINIR].\nEntrega una tabla por vertical.",
  "archivo": "prompts/01-donde-quedamos.md",
  "modulo": "01-donde-quedamos"
 },
 "coherencia-escalera": {
  "tipo": "prompt",
  "titulo": "Prueba la escalera de 2027 a 2030",
  "nota": "Para revisar que los años intermedios sean creíbles.",
  "texto": "Tablero de MEGA e hitos por vertical:\n[TABLERO DE MEGA E HITOS]\n\nRevisa la escalera de cada vertical y pilar:\n1. ¿El salto de un año al siguiente es creíble? Señala los saltos que exigen más de lo que el año anterior construye.\n2. ¿Los pilares se ayudan o compiten? (por ejemplo, crecer ventas consume caja; invertir en sistemas resta rentabilidad del año).\n3. ¿Qué hito de 2027 es el más riesgoso y qué tendría que pasar en el primer trimestre para que vaya bien encaminado?\nResponde con una tabla y tres conclusiones.",
  "archivo": "prompts/01-donde-quedamos.md",
  "modulo": "01-donde-quedamos"
 },
 "claridad-estrategica": {
  "tipo": "prompt",
  "titulo": "La claridad estratégica en una página",
  "nota": "Es el texto que el grupo lee antes de conversar. Inserta la ficha, el tablero y la claridad por vertical.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nTablero de MEGA e hitos:\n[TABLERO DE MEGA E HITOS]\n\nClaridad por vertical (negocios, por qué nos prefieren, renuncias):\n[CLARIDAD POR VERTICAL]\n\nEscribe una página por vertical (Industrial y Consumo Masivo) con este orden:\n1. En qué negocios queremos estar y por qué.\n2. Por qué nos prefieren los clientes en esos negocios (lo que tendríamos que demostrar).\n3. A qué renunciamos.\n4. Las métricas, metas e hitos acordados, por pilar (Rentabilidad, Sostenibilidad, Sistemas y procesos, Personas).\n5. Lo que todavía no está claro.\nAl final, tres preguntas para que cada área responda: ¿qué entendí?, ¿cómo aporta mi área? y ¿a qué me comprometo?\nNo agregues datos que no estén arriba.",
  "archivo": "prompts/02-claridad.md",
  "modulo": "02-claridad"
 },
 "por-que-nos-prefieren": {
  "tipo": "prompt",
  "titulo": "Pon a prueba la propuesta de valor",
  "nota": "Para cada negocio de la vertical.",
  "texto": "Claridad por vertical:\n[CLARIDAD POR VERTICAL]\n\nPara cada negocio en el que queremos estar:\n1. Escribe la razón por la que un cliente nos elegiría a nosotros y no a la alternativa, en una frase.\n2. Di qué evidencia la confirmaría (dato de clientes, recompra, margen, participación) y si la tenemos.\n3. Señala qué procesos internos sostienen esa razón: si fallan, el cliente deja de preferirnos.\n4. Termina con las dos razones más débiles y qué haríamos en el primer trimestre para comprobarlas.",
  "archivo": "prompts/02-claridad.md",
  "modulo": "02-claridad"
 },
 "preguntas-conversacion": {
  "tipo": "prompt",
  "titulo": "Prepara la conversación sin IA",
  "nota": "Para el facilitador, antes del bloque 3.",
  "texto": "Claridad estratégica que vamos a leer:\n[CLARIDAD POR VERTICAL]\n\nTablero:\n[TABLERO DE MEGA E HITOS]\n\nPrepara la conversación de 45 minutos en la que cada área responde \"¿qué entendiste y cómo te comprometes?\":\n1. Cinco preguntas que obliguen a tomar posición (no de sí o no).\n2. Dos preguntas para las áreas de soporte, que suelen pensar que la estrategia no es con ellas.\n3. Señales de que un área está repitiendo la estrategia sin haberla traducido a su trabajo, y cómo repreguntar.",
  "archivo": "prompts/02-claridad.md",
  "modulo": "02-claridad"
 },
 "ordenar-compromiso": {
  "tipo": "prompt",
  "titulo": "Ordena mis notas de la conversación",
  "nota": "Úsalo solo después de conversar. Inserta lo que escribiste en \"Mi compromiso\".",
  "texto": "Estas son mis notas de la conversación con el equipo directivo:\n[MI COMPROMISO]\n\nOrdénalas sin agregar contenido nuevo:\n1. Lo que entendí de la estrategia, en tres frases.\n2. Cómo aporta mi gerencia en cada pilar (Rentabilidad, Sostenibilidad, Sistemas y procesos, Personas) y en cada vertical.\n3. El liderazgo corporativo que asumo (el tema que lidero para toda la compañía, no solo para mi área) y qué entrega ese liderazgo este año.\n4. Mis compromisos, escritos como resultados (\"lograr X medido por Y para el 31 de marzo\"), no como actividades.\n5. Lo que necesito de otras áreas y a qué renuncio.\n6. Los huecos: lo que mis notas no dicen y debería decidir antes de armar la hoja de ruta Q1.",
  "archivo": "prompts/03-conversacion.md",
  "modulo": "03-conversacion"
 },
 "mapa-de-aportes": {
  "tipo": "prompt",
  "titulo": "Revisa el mapa de aportes del equipo directivo",
  "nota": "Inserta el mapa que llenaron en el sitio: quién es dueño y quién contribuye en cada pilar.",
  "texto": "Mapa de aportes del equipo directivo (D = dueño, C = contribuye), por gerencia y pilar:\n[MAPA DE APORTES]\n\nTablero de MEGA e hitos:\n[TABLERO DE MEGA E HITOS]\n\n1. ¿Cada pilar tiene un solo dueño y suficientes áreas que contribuyen para lograr las metas de las dos verticales?\n2. ¿Dónde falta articulación? Pilares en los que una gerencia depende de otra sin que esté escrito en su mapa.\n3. ¿Hay gerencias que no aportan a nada o que aportan a todo? (las dos son señales de alerta).\n4. Propón los ajustes al mapa y las tres conversaciones entre gerencias que hay que tener esta semana.",
  "archivo": "prompts/03-conversacion.md",
  "modulo": "03-conversacion"
 },
 "hoja-ruta-q1": {
  "tipo": "prompt",
  "titulo": "Mi hoja de ruta del primer trimestre",
  "nota": "El prompt principal del bloque. Inserta la ficha, el tablero, tu área y tu compromiso.",
  "texto": "Mi contexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nTablero de MEGA e hitos por vertical:\n[TABLERO DE MEGA E HITOS]\n\nMi área:\n[MI ÁREA]\n\nLo que entendí y a qué me comprometí en la conversación:\n[MI COMPROMISO]\n\nConstruye la hoja de ruta del primer trimestre (enero a marzo) de mi área:\n1. Cadena de impacto: qué métricas de mis procesos mueven qué metas e hitos de la vertical, pilar por pilar. Si mi área no aporta a un pilar, dilo.\n2. Entre 1 y 3 OKR del trimestre: objetivo cualitativo y 2 a 4 resultados clave con métrica, línea base, meta al 31 de marzo, dueño y si es comprometido o aspiracional. Si no hay línea base, escribe [LÍNEA BASE POR MEDIR] y propone cómo medirla en enero.\n3. Hitos del mes: qué debe estar listo al final de enero, de febrero y de marzo.\n4. Tareas para mi equipo: por jefe directo o equipo, qué hace cada uno, con qué entregable y fecha.\n5. Dependencias: qué necesito de otras áreas y qué me piden ellas.\n6. Riesgos del trimestre y la señal temprana de cada uno.\nUsa tablas. No inventes cifras.",
  "archivo": "prompts/04-hoja-de-ruta-q1.md",
  "modulo": "04-hoja-de-ruta-q1"
 },
 "impacto-en-resultados": {
  "tipo": "prompt",
  "titulo": "Cómo mis procesos mueven los resultados",
  "nota": "Para explicarle al equipo por qué su trabajo diario importa.",
  "texto": "Mi área:\n[MI ÁREA]\n\nTablero de MEGA e hitos:\n[TABLERO DE MEGA E HITOS]\n\nPara cada indicador de mis procesos:\n1. Explica en una frase qué resultado del negocio mueve (ventas, margen, caja, clientes, riesgo, capacidad).\n2. Ubícalo en el pilar y la meta de la vertical a la que aporta.\n3. Di si es un indicador de resultado o de actividad. Si es de actividad, propón el de resultado que lo acompaña.\n4. Señala los indicadores que hoy no conectan con ninguna meta: candidatos a dejar de medir.\nEntrega una tabla \"indicador → resultado → pilar → meta\".",
  "archivo": "prompts/04-hoja-de-ruta-q1.md",
  "modulo": "04-hoja-de-ruta-q1"
 },
 "okr-q1-area": {
  "tipo": "prompt",
  "titulo": "Solo los OKR del trimestre",
  "nota": "Versión corta, cuando ya tienes clara la cadena de impacto.",
  "texto": "Mi área:\n[MI ÁREA]\n\nMetas e hitos de la vertical a los que aporto:\n[TABLERO DE MEGA E HITOS]\n\nPropón entre 1 y 3 OKR para el primer trimestre:\n- Objetivo cualitativo, sin números, conectado a un pilar.\n- 2 a 4 resultados clave: métrica, línea base, meta al 31 de marzo, dueño, comprometido o aspiracional.\n- Una frase por resultado clave: por qué cumplirlo mueve la meta de la vertical.\n- La prueba de falso cumplimiento: ¿se puede cumplir el número sin mover la meta? Si sí, reformúlalo.",
  "archivo": "prompts/04-hoja-de-ruta-q1.md",
  "modulo": "04-hoja-de-ruta-q1"
 },
 "revisar-q1": {
  "tipo": "prompt",
  "titulo": "Revisa mis OKR antes de bajarlos al equipo",
  "nota": "Inserta los OKR que armaste en el sitio.",
  "texto": "Mis OKR del primer trimestre:\n[MIS OKR Q1]\n\nMi área:\n[MI ÁREA]\n\nRevísalos como un director exigente:\n1. ¿Miden resultados o actividades?\n2. ¿Tienen línea base, meta, fecha y un solo dueño?\n3. Prueba de suficiencia: si cumplo todos, ¿mi aporte a la meta de la vertical alcanza?\n4. Prueba de falso cumplimiento: ¿se pueden cumplir sin mover el negocio o perjudicando a otra área?\n5. ¿Son demasiados para un trimestre?\nDevuélveme la versión corregida y una lista de cambios.",
  "archivo": "prompts/04-hoja-de-ruta-q1.md",
  "modulo": "04-hoja-de-ruta-q1"
 },
 "agente-hoja-ruta": {
  "tipo": "agente",
  "titulo": "Agente de hoja de ruta trimestral por área",
  "nota": "Créalo en Copilot (Crear agente), como GPT o como proyecto de Claude. Sirve para repetir el ejercicio cada trimestre.",
  "texto": "Nombre: Hoja de ruta trimestral · TRONEX\n\nPropósito: ayudar a un líder de TRONEX a convertir las metas e hitos de su vertical en la hoja de ruta trimestral de su área y en compromisos para cada persona de su equipo.\n\nConocimiento: la ficha de planeación, el tablero de MEGA e hitos por vertical y la caracterización del área (propósito, subprocesos, indicadores).\n\nCómo trabajas:\n1. Pregunta primero: área, trimestre, qué se cumplió del trimestre anterior y qué cambió.\n2. Propón la cadena de impacto: indicador del proceso → meta de la vertical → MEGA.\n3. Propón 1 a 3 OKR con 2 a 4 resultados clave: métrica, línea base, meta, fecha, dueño, comprometido o aspiracional.\n4. Baja cada resultado clave a compromisos por persona o rol, hasta los cargos operativos, en lenguaje sencillo.\n5. Cierra con el ritmo de seguimiento: revisión semanal de 30 minutos, informe mensual de una página y cierre del trimestre.\n\nReglas: cuatro pilares (Rentabilidad, Sostenibilidad, Sistemas y procesos, Personas). No inventes cifras; marca POR DEFINIR. Propón, no decidas. Escribe corto y claro.",
  "archivo": "prompts/04-hoja-de-ruta-q1.md",
  "modulo": "04-hoja-de-ruta-q1"
 },
 "despliegue-personas": {
  "tipo": "prompt",
  "titulo": "Baja los OKR a cada rol de mi equipo",
  "nota": "Inserta tus OKR Q1 y la lista de roles de tu equipo.",
  "texto": "Mis OKR del primer trimestre:\n[MIS OKR Q1]\n\nMi área:\n[MI ÁREA]\n\nRoles de mi equipo (jefes directos, analistas, coordinadores, operativos):\n[PEGA AQUÍ LOS ROLES Y CUÁNTAS PERSONAS HAY EN CADA UNO]\n\nPara cada rol:\n1. Su compromiso del trimestre, en una frase que la persona entienda sin explicación.\n2. Una sola métrica que esa persona controla, con meta al 31 de marzo y frecuencia de medición.\n3. A qué resultado clave de mi área aporta.\n4. Qué hace distinto desde el lunes.\nIncluye todos los roles, también los operativos y de apoyo. Si un rol no aporta a ningún resultado clave, dilo y pregunta por qué existe esa función en el plan.\nEntrega una tabla lista para pegar en el sitio.",
  "archivo": "prompts/05-despliegue.md",
  "modulo": "05-despliegue"
 },
 "compromisos-operativos": {
  "tipo": "prompt",
  "titulo": "Compromisos en lenguaje de todos los días",
  "nota": "Para los cargos operativos y de apoyo: portería, servicios generales, operarios, conductores, auxiliares.",
  "texto": "Mi área:\n[MI ÁREA]\n\nCompromisos del equipo:\n[DESPLIEGUE A MI EQUIPO]\n\nReescribe el compromiso de cada cargo operativo o de apoyo:\n1. En lenguaje sencillo y concreto, de no más de 20 palabras.\n2. Con un ejemplo de lo que la persona ve o hace en su turno.\n3. Con la respuesta a \"¿cómo ayuda mi trabajo a que a TRONEX le vaya bien?\", sin frases de cartelera.\n4. Con una señal que su jefe pueda revisar cada semana.",
  "archivo": "prompts/05-despliegue.md",
  "modulo": "05-despliegue"
 },
 "conversacion-1a1": {
  "tipo": "prompt",
  "titulo": "Guion para acordar el compromiso con cada persona",
  "nota": "Para la conversación individual de 20 minutos.",
  "texto": "Compromiso propuesto para esta persona:\n[PEGA AQUÍ EL COMPROMISO Y LA MÉTRICA]\n\nPrepara un guion de 20 minutos para acordarlo con la persona:\n1. Cómo explicar en dos minutos la estrategia y por qué su trabajo importa.\n2. Tres preguntas para que la persona proponga cómo cumplirlo (que no sea una orden).\n3. Cómo acordar la meta, la métrica y la fecha de revisión.\n4. Qué hacer si la persona dice que no puede.\n5. El cierre: lo que queda escrito.",
  "archivo": "prompts/05-despliegue.md",
  "modulo": "05-despliegue"
 },
 "mensaje-equipo": {
  "tipo": "prompt",
  "titulo": "Mensaje para contarle al equipo",
  "nota": "Para el correo o la reunión de arranque del trimestre.",
  "texto": "Claridad estratégica de mi vertical:\n[CLARIDAD POR VERTICAL]\n\nMis OKR del trimestre:\n[MIS OKR Q1]\n\nEscribe el mensaje que le envío a mi equipo para arrancar el trimestre (máximo 250 palabras):\n- Hacia dónde vamos y por qué.\n- Lo que nos toca a nosotros en este trimestre, con los números.\n- Cómo vamos a hacer seguimiento.\nEscribe como yo hablaría: directo, cercano, sin frases hechas.",
  "archivo": "prompts/05-despliegue.md",
  "modulo": "05-despliegue"
 },
 "ritual-semanal": {
  "tipo": "prompt",
  "titulo": "Agenda de la revisión semanal de 30 minutos",
  "nota": "",
  "texto": "Mis OKR del trimestre:\n[MIS OKR Q1]\n\nCompromisos del equipo:\n[DESPLIEGUE A MI EQUIPO]\n\nDiseña la revisión semanal de 30 minutos de mi área:\n1. Agenda minuto a minuto.\n2. Qué se mira: avance de cada resultado clave en semáforo (verde, amarillo, rojo) y compromisos de la semana.\n3. Qué preguntas se hacen cuando algo está en rojo.\n4. Qué queda escrito al terminar.\n5. Qué no se hace en esta reunión.",
  "archivo": "prompts/06-seguimiento.md",
  "modulo": "06-seguimiento"
 },
 "informe-mensual": {
  "tipo": "prompt",
  "titulo": "Informe mensual de una página",
  "nota": "Pega los datos reales del mes debajo.",
  "texto": "Mis OKR del trimestre:\n[MIS OKR Q1]\n\nDatos reales del mes:\n[PEGA AQUÍ LOS DATOS DEL MES]\n\nArma el informe de una página:\n- Resumen: principal resultado, desviación y perspectiva de cierre del trimestre.\n- Tabla por resultado clave: línea base, meta, esperado a la fecha, real, pronóstico al 31 de marzo y estado.\n- Avance = (real − base) ÷ (meta − base). Verde ≥ 95 % de lo esperado; amarillo 80 a 95 %; rojo < 80 %.\n- Riesgos y desviaciones con causa y tratamiento.\n- Compromisos y decisiones con dueño y fecha.\nNo completes datos que no te di.",
  "archivo": "prompts/06-seguimiento.md",
  "modulo": "06-seguimiento"
 },
 "protocolo-rojo": {
  "tipo": "prompt",
  "titulo": "Cuando un resultado clave está en rojo",
  "nota": "",
  "texto": "Resultado clave en rojo:\n[PEGA AQUÍ EL RESULTADO CLAVE, LA META, EL REAL Y LO QUE SABEMOS]\n\n1. Separa causas internas de externas; di cuáles están comprobadas y cuáles son supuestos.\n2. Propón un plan de recuperación con acciones, dueño y fecha (máximo 10 días hábiles para tenerlo).\n3. Di qué decisión o recurso necesita el gerente.\n4. Di si la meta debería ajustarse y con qué evidencia. Una meta solo se ajusta por un supuesto invalidado, un cambio material del entorno, un cambio estratégico o un error de medición.",
  "archivo": "prompts/06-seguimiento.md",
  "modulo": "06-seguimiento"
 },
 "cierre-q1": {
  "tipo": "prompt",
  "titulo": "Cierre del trimestre y arranque del siguiente",
  "nota": "",
  "texto": "Mis OKR del trimestre y su resultado final:\n[MIS OKR Q1]\n[PEGA AQUÍ LOS RESULTADOS FINALES]\n\n1. Califica cada resultado clave: comprometido (cumplió o no) y aspiracional (70 a 99 % satisfactorio, 50 a 69 % parcial, menos de 50 % insuficiente).\n2. Lo que aprendimos: qué funcionó, qué no y por qué.\n3. Qué cambia en la hoja de ruta: qué sigue, qué se ajusta y qué se deja.\n4. Propuesta de OKR para el segundo trimestre, conectados al mismo tablero de MEGA e hitos.",
  "archivo": "prompts/06-seguimiento.md",
  "modulo": "06-seguimiento"
 },
 "documento-claridad": {
  "tipo": "prompt",
  "titulo": "Redacta el documento de claridad estratégica",
  "nota": "Inserta el borrador que compila el sitio.",
  "texto": "Borrador del documento de claridad estratégica de la sesión:\n[DOCUMENTO DE CLARIDAD]\n\nRedáctalo como documento para el comité de presidencia:\n1. Conserva cada cifra, hito, dueño y fecha tal como están.\n2. Organízalo así: claridad por vertical, tablero de MEGA e hitos, compromisos por área, hoja de ruta Q1, ritmo de seguimiento y pendientes.\n3. Señala con [POR DEFINIR] lo que está vacío.\nMáximo cuatro páginas.",
  "archivo": "prompts/06-seguimiento.md",
  "modulo": "06-seguimiento"
 }
};
