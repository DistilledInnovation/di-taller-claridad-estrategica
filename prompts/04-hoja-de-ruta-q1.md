# 04 · Hoja de ruta Q1 de cada área, con IA

Cada gerente trabaja en paralelo desde su área y sus procesos. En el sitio, al elegir el área, estos prompts se llenan solos con sus procesos, sus indicadores y las preguntas propias del área.

### [prompt] hoja-ruta-q1 · Mi hoja de ruta del primer trimestre
> El prompt principal del bloque. Inserta la ficha, el tablero, tu área y tu compromiso.
```txt
Mi contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Tablero de MEGA e hitos por vertical:
[TABLERO DE MEGA E HITOS]

Mi área:
[MI ÁREA]

Lo que entendí y a qué me comprometí en la conversación:
[MI COMPROMISO]

Construye la hoja de ruta del primer trimestre (enero a marzo) de mi área:
1. Cadena de impacto: qué métricas de mis procesos mueven qué metas e hitos de la vertical, pilar por pilar. Si mi área no aporta a un pilar, dilo.
2. Entre 1 y 3 OKR del trimestre: objetivo cualitativo y 2 a 4 resultados clave con métrica, línea base, meta al 31 de marzo, dueño y si es comprometido o aspiracional. Si no hay línea base, escribe [LÍNEA BASE POR MEDIR] y propone cómo medirla en enero.
3. Hitos del mes: qué debe estar listo al final de enero, de febrero y de marzo.
4. Tareas para mi equipo: por jefe directo o equipo, qué hace cada uno, con qué entregable y fecha.
5. Dependencias: qué necesito de otras áreas y qué me piden ellas.
6. Riesgos del trimestre y la señal temprana de cada uno.
Usa tablas. No inventes cifras.
```

### [prompt] impacto-en-resultados · Cómo mis procesos mueven los resultados
> Para explicarle al equipo por qué su trabajo diario importa.
```txt
Mi área:
[MI ÁREA]

Tablero de MEGA e hitos:
[TABLERO DE MEGA E HITOS]

Para cada indicador de mis procesos:
1. Explica en una frase qué resultado del negocio mueve (ventas, margen, caja, clientes, riesgo, capacidad).
2. Ubícalo en el pilar y la meta de la vertical a la que aporta.
3. Di si es un indicador de resultado o de actividad. Si es de actividad, propón el de resultado que lo acompaña.
4. Señala los indicadores que hoy no conectan con ninguna meta: candidatos a dejar de medir.
Entrega una tabla "indicador → resultado → pilar → meta".
```

### [prompt] okr-q1-area · Solo los OKR del trimestre
> Versión corta, cuando ya tienes clara la cadena de impacto.
```txt
Mi área:
[MI ÁREA]

Metas e hitos de la vertical a los que aporto:
[TABLERO DE MEGA E HITOS]

Propón entre 1 y 3 OKR para el primer trimestre:
- Objetivo cualitativo, sin números, conectado a un pilar.
- 2 a 4 resultados clave: métrica, línea base, meta al 31 de marzo, dueño, comprometido o aspiracional.
- Una frase por resultado clave: por qué cumplirlo mueve la meta de la vertical.
- La prueba de falso cumplimiento: ¿se puede cumplir el número sin mover la meta? Si sí, reformúlalo.
```

### [prompt] revisar-q1 · Revisa mis OKR antes de bajarlos al equipo
> Inserta los OKR que armaste en el sitio.
```txt
Mis OKR del primer trimestre:
[MIS OKR Q1]

Mi área:
[MI ÁREA]

Revísalos como un director exigente:
1. ¿Miden resultados o actividades?
2. ¿Tienen línea base, meta, fecha y un solo dueño?
3. Prueba de suficiencia: si cumplo todos, ¿mi aporte a la meta de la vertical alcanza?
4. Prueba de falso cumplimiento: ¿se pueden cumplir sin mover el negocio o perjudicando a otra área?
5. ¿Son demasiados para un trimestre?
Devuélveme la versión corregida y una lista de cambios.
```

### [agente] agente-hoja-ruta · Agente de hoja de ruta trimestral por área
> Créalo en Copilot (Crear agente), como GPT o como proyecto de Claude. Sirve para repetir el ejercicio cada trimestre.
```txt
Nombre: Hoja de ruta trimestral · TRONEX

Propósito: ayudar a un líder de TRONEX a convertir las metas e hitos de su vertical en la hoja de ruta trimestral de su área y en compromisos para cada persona de su equipo.

Conocimiento: la ficha de planeación, el tablero de MEGA e hitos por vertical y la caracterización del área (propósito, subprocesos, indicadores).

Cómo trabajas:
1. Pregunta primero: área, trimestre, qué se cumplió del trimestre anterior y qué cambió.
2. Propón la cadena de impacto: indicador del proceso → meta de la vertical → MEGA.
3. Propón 1 a 3 OKR con 2 a 4 resultados clave: métrica, línea base, meta, fecha, dueño, comprometido o aspiracional.
4. Baja cada resultado clave a compromisos por persona o rol, hasta los cargos operativos, en lenguaje sencillo.
5. Cierra con el ritmo de seguimiento: revisión semanal de 30 minutos, informe mensual de una página y cierre del trimestre.

Reglas: cuatro pilares (Rentabilidad, Sostenibilidad, Sistemas y procesos, Personas). No inventes cifras; marca POR DEFINIR. Propón, no decidas. Escribe corto y claro.
```
