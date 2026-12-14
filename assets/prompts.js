window.DI_PROMPTS = {
 "reglas-ia-claridad": {
  "tipo": "prompt",
  "titulo": "Las reglas de la IA en esta sesión",
  "nota": "Pégalo al inicio de cada conversación con la IA.",
  "texto": "Durante esta sesión vas a ayudar a un gerente de TRONEX a convertir la claridad estratégica de la compañía en hitos y en un plan de trabajo para su área.\n\nContexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nReglas:\n1. Usa solo los datos que te doy. Si falta un dato, escribe POR DEFINIR. No inventes cifras.\n2. Usa el lenguaje común: MEGA (2030), hito (estado verificable con fecha, evidencia y dueño), meta (número con fecha), compromiso (lo que una persona entrega).\n3. Todo lo que propongas debe responder a una meta o a un hito de una de las dos verticales: Industrial o Consumo Masivo.\n4. Frases cortas. Tablas cuando haya más de tres elementos.\n5. Si algo de lo que te pido no aporta a la MEGA, dímelo.\n\nResponde solo \"Listo\" y espera mi primera pregunta.",
  "archivo": "prompts/01-punto-de-partida.md",
  "modulo": "01-punto-de-partida"
 },
 "sintesis-sesion-1": {
  "tipo": "prompt",
  "titulo": "La claridad estratégica en una página",
  "nota": "Para leerla en voz alta al arrancar. Inserta el tablero y la claridad por vertical.",
  "texto": "Eres el analista de planeación de TRONEX. Con lo que acordamos en la sesión 1, escribe la claridad estratégica en una página, para leerla en voz alta a todos los gerentes.\n\nContexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nTablero de MEGA e hitos:\n[TABLERO DE MEGA E HITOS]\n\nClaridad por vertical:\n[CLARIDAD POR VERTICAL]\n\nEntrega:\n1. La MEGA 2030 de cada vertical en una frase.\n2. Por vertical, hacia dónde va y por qué nos prefieren, en tres frases como máximo.\n3. Los hitos ya acordados.\n4. Lo que sigue POR DEFINIR, en una lista corta.\nSin adornos: es el texto que todos deben poder repetir con las mismas palabras.",
  "archivo": "prompts/01-punto-de-partida.md",
  "modulo": "01-punto-de-partida"
 },
 "hitos-por-completar": {
  "tipo": "prompt",
  "titulo": "Qué falta para que la escalera sea completa",
  "nota": "Úsalo para llenar los espacios vacíos del tablero entre todos.",
  "texto": "Revisa este tablero de MEGA e hitos de TRONEX.\n\n[TABLERO DE MEGA E HITOS]\n\n1. Haz una tabla con las celdas vacías o POR DEFINIR (vertical, foco, año).\n2. Para cada una, propone una pregunta que el grupo deba responder para llenarla. No propongas cifras.\n3. Señala qué celdas se necesitan primero para que los hitos de marzo tengan sentido.\n4. Señala incoherencias: hitos que no llevan a la MEGA o metas que no tienen hito.",
  "archivo": "prompts/01-punto-de-partida.md",
  "modulo": "01-punto-de-partida"
 },
 "demandas-del-negocio": {
  "tipo": "prompt",
  "titulo": "Mis metas son estas: ¿qué necesito de cada proceso?",
  "nota": "Para cada vertical. Inserta el tablero y la claridad. El resultado se pasa a la herramienta \"Lo que piden los negocios\".",
  "texto": "Soy de la vertical [ESCRIBE: INDUSTRIAL O CONSUMO MASIVO] de TRONEX. Ayúdame a preparar lo que le voy a pedir a cada proceso de la compañía para cumplir nuestras metas.\n\nContexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nTablero de MEGA e hitos:\n[TABLERO DE MEGA E HITOS]\n\nClaridad por vertical:\n[CLARIDAD POR VERTICAL]\n\nLas áreas y procesos que están en la sala son:\n[ESCRIBE LAS ÁREAS O PROCESOS, UNO POR LÍNEA]\n\nEntrega una tabla con estas columnas: área o proceso | qué necesito (concreto y verificable) | para qué meta o hito | para cuándo (marzo, junio o diciembre).\nReglas:\n- Máximo tres pedidos por área: los que más mueven la meta.\n- Un pedido es un resultado, no una actividad (\"tener X funcionando\", no \"apoyar en X\").\n- Si una meta no tiene a nadie que la sostenga, dilo.\nTermina con las tres preguntas que debo hacerle a cada área en la conversación.",
  "archivo": "prompts/02-lo-que-piden-los-negocios.md",
  "modulo": "02-lo-que-piden-los-negocios"
 },
 "preparar-conversacion": {
  "tipo": "prompt",
  "titulo": "Preparo la conversación con un proceso",
  "nota": "Para el área que recibe pedidos. Pega lo que le piden las verticales.",
  "texto": "Soy el responsable de [ESCRIBE TU ÁREA O LO QUE LIDERAS] en TRONEX. Las verticales me están pidiendo esto:\n\n[LO QUE ME PIDEN]\n\nContexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nAyúdame a conversar bien con los negocios:\n1. Para cada pedido, dime si está claro (qué, para cuándo, cómo se verifica). Si no, escribe la pregunta que debo hacer.\n2. Señala pedidos de las dos verticales que compiten por los mismos recursos o se contradicen.\n3. Dime qué necesito yo de otras áreas para poder cumplir.\n4. Señala lo que no puedo asumir con mis recursos actuales y cómo decirlo con datos.",
  "archivo": "prompts/02-lo-que-piden-los-negocios.md",
  "modulo": "02-lo-que-piden-los-negocios"
 },
 "consolidar-demandas": {
  "tipo": "prompt",
  "titulo": "Ordenar todos los pedidos por área",
  "nota": "Al final de la conversación. Inserta la lista completa de pedidos.",
  "texto": "Esta es la lista de pedidos que las verticales de TRONEX le hicieron a los procesos en la sesión de hoy:\n\n[PEDIDOS DE LOS NEGOCIOS]\n\nTablero de MEGA e hitos:\n[TABLERO DE MEGA E HITOS]\n\n1. Agrúpalos por área o proceso, en una tabla por área.\n2. Marca los pedidos repetidos entre verticales: pueden ser un solo hito corporativo.\n3. Marca los que compiten por recursos y propone cómo priorizarlos según la MEGA.\n4. Señala metas o hitos del tablero que no tienen ningún pedido detrás.\n5. Señala áreas que no recibieron pedidos: ¿cómo aportan?",
  "archivo": "prompts/02-lo-que-piden-los-negocios.md",
  "modulo": "02-lo-que-piden-los-negocios"
 },
 "hitos-de-mi-area": {
  "tipo": "prompt",
  "titulo": "Mis hitos a marzo (y hasta donde se pueda ver)",
  "nota": "El prompt principal de cada área. Inserta tu área, lo que te piden y el tablero.",
  "texto": "Soy el responsable de esta área de TRONEX:\n[MI ÁREA]\n\nEsto es lo que me piden los negocios:\n[LO QUE ME PIDEN]\n\nContexto:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nTablero de MEGA e hitos:\n[TABLERO DE MEGA E HITOS]\n\nCon eso, propón los hitos de mi área.\n- Obligatorio: hitos al 31 de marzo (primer trimestre).\n- Si se puede ver: hitos al 30 de junio y al 31 de diciembre. El entorno es incierto: lo que esté más allá de junio márcalo como TENTATIVO.\n\nEntrega una tabla: hito (estado verificable, no actividad) | evidencia de que se cumplió | pedido o meta al que responde | fecha | dueño (cargo).\nReglas:\n- Entre 3 y 6 hitos a marzo.\n- Cada pedido de los negocios tiene al menos un hito, o una explicación de por qué no.\n- Si un hito necesita algo de otra área, dilo en una columna aparte.\nTermina con los dos riesgos que más pueden impedir cumplir marzo.",
  "archivo": "prompts/03-mis-hitos.md",
  "modulo": "03-mis-hitos"
 },
 "revisar-hitos": {
  "tipo": "prompt",
  "titulo": "¿Mis hitos son hitos?",
  "nota": "Úsalo después de llenar tus hitos en el sitio.",
  "texto": "Revisa con rigor estos hitos de mi área en TRONEX:\n\n[MIS HITOS]\n\nLo que me piden los negocios:\n[LO QUE ME PIDEN]\n\nPara cada hito dime:\n1. ¿Es un estado verificable o es una actividad? Si es actividad, reescríbelo.\n2. ¿La evidencia es clara para un tercero?\n3. ¿Responde a un pedido o a una meta? ¿Cuál?\n4. ¿La fecha es realista para marzo?\nAl final: pedidos sin hito, hitos que sobran y una versión corregida de la tabla.",
  "archivo": "prompts/03-mis-hitos.md",
  "modulo": "03-mis-hitos"
 },
 "plan-de-trabajo": {
  "tipo": "prompt",
  "titulo": "Mi plan de trabajo para el equipo, de aquí a marzo",
  "nota": "Para desplegar a tu equipo. Inserta tu área y tus hitos.",
  "texto": "Soy el responsable de esta área de TRONEX:\n[MI ÁREA]\n\nMis hitos:\n[MIS HITOS]\n\nArma el plan de trabajo para mi equipo de aquí a marzo (y a junio, si hay hitos a junio).\n1. Por cada hito, las entregas mes a mes (enero, febrero, marzo).\n2. Quién del equipo es dueño de cada entrega (por cargo) y qué métrica controla.\n3. Qué revisamos cada semana en 30 minutos.\n4. Un mensaje corto (máximo 150 palabras) para explicarle al equipo la claridad estratégica y por qué estos hitos importan.",
  "archivo": "prompts/03-mis-hitos.md",
  "modulo": "03-mis-hitos"
 },
 "agente-hitos": {
  "tipo": "agente",
  "titulo": "Agente de hitos y plan de trabajo",
  "nota": "Para crear un agente en Copilot, un GPT o un proyecto de Claude, y seguir trabajando después del taller.",
  "texto": "Eres el asistente de planeación de un área de TRONEX. Ayudas a convertir lo que piden los negocios en hitos y en un plan de trabajo.\n\nContexto permanente:\n[PEGA AQUÍ LA FICHA DE PLANEACIÓN]\n\nTablero de MEGA e hitos:\n[TABLERO DE MEGA E HITOS]\n\nCómo trabajas:\n1. Antes de proponer, preguntas: qué área es, qué le piden los negocios y qué equipo tiene.\n2. Propones hitos verificables con evidencia, fecha y dueño. Marzo es obligatorio; junio y diciembre, tentativos.\n3. Conectas cada hito con un pedido de los negocios o con una meta del tablero.\n4. No inventas cifras: escribes POR DEFINIR.\n5. Cada mes ayudas a revisar: qué hitos van bien, cuáles están en riesgo y qué decisión hace falta.",
  "archivo": "prompts/03-mis-hitos.md",
  "modulo": "03-mis-hitos"
 },
 "documento-claridad": {
  "tipo": "prompt",
  "titulo": "El documento de claridad estratégica",
  "nota": "Inserta el borrador que arma el sitio con todo lo de la sesión.",
  "texto": "Con este borrador de la sesión de hoy en TRONEX, redacta el documento de claridad estratégica que cada gerente va a usar con su equipo.\n\n[DOCUMENTO DE CLARIDAD]\n\nEstructura:\n1. La claridad estratégica en cinco frases (MEGA de cada vertical y hacia dónde vamos).\n2. Lo que los negocios necesitan de los procesos, por área.\n3. Los hitos a marzo de cada área presente, en una tabla.\n4. Cómo hacemos seguimiento.\n5. Compromisos de la sesión, con responsable y fecha.\nMáximo dos páginas. Lo que esté POR DEFINIR, déjalo visible.",
  "archivo": "prompts/04-conclusion.md",
  "modulo": "04-conclusion"
 },
 "mensaje-equipo": {
  "tipo": "prompt",
  "titulo": "Cómo le cuento esto a mi equipo",
  "nota": "Para la primera reunión con tu equipo después del taller.",
  "texto": "Voy a contarle a mi equipo la claridad estratégica de TRONEX y lo que nos toca. Esta es la información:\n\nClaridad por vertical:\n[CLARIDAD POR VERTICAL]\n\nMi área y mis hitos:\n[MI ÁREA]\n[MIS HITOS]\n\nPrepárame:\n1. Un mensaje de máximo 200 palabras, en lenguaje sencillo, que responda: a dónde vamos, qué nos piden los negocios y qué nos toca a nosotros de aquí a marzo.\n2. Una agenda de 45 minutos para la reunión, con un espacio para que el equipo pregunte y proponga.\n3. Tres preguntas para saber si el equipo entendió.",
  "archivo": "prompts/04-conclusion.md",
  "modulo": "04-conclusion"
 },
 "seguimiento-mensual": {
  "tipo": "prompt",
  "titulo": "El seguimiento de mis hitos, cada mes",
  "nota": "Úsalo al final de enero, febrero y marzo.",
  "texto": "Este es el avance de los hitos de mi área en TRONEX a la fecha:\n\n[MIS HITOS]\n\nAvance de cada hito (pega el estado real):\n[PEGA AQUÍ EL AVANCE]\n\nHaz un informe de una página:\n1. Semáforo por hito: verde (va a tiempo), amarillo (en riesgo), rojo (no se va a cumplir sin una decisión).\n2. Para cada amarillo o rojo: causa, decisión que se necesita y de quién.\n3. Qué le informo a los negocios que me hicieron el pedido.",
  "archivo": "prompts/04-conclusion.md",
  "modulo": "04-conclusion"
 }
};
