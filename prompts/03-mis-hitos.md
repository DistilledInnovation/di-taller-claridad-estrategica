# 03 · Mis hitos: si esto me piden los negocios, ¿qué entrego y cuándo?

Cada proceso trabaja con IA. Hitos al menos a marzo; quien pueda, hasta junio o diciembre.

### [prompt] hitos-de-mi-area · Mis hitos a marzo (y hasta donde se pueda ver)
> El prompt principal de cada área. Inserta tu área, lo que te piden y el tablero.
```txt
Soy el responsable de esta área de TRONEX:
[MI ÁREA]

Esto es lo que me piden los negocios:
[LO QUE ME PIDEN]

Contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Tablero de MEGA e hitos:
[TABLERO DE MEGA E HITOS]

Con eso, propón los hitos de mi área.
- Obligatorio: hitos al 31 de marzo (primer trimestre).
- Si se puede ver: hitos al 30 de junio y al 31 de diciembre. El entorno es incierto: lo que esté más allá de junio márcalo como TENTATIVO.

Entrega una tabla: hito (estado verificable, no actividad) | evidencia de que se cumplió | pedido o meta al que responde | fecha | dueño (cargo).
Reglas:
- Entre 3 y 6 hitos a marzo.
- Cada pedido de los negocios tiene al menos un hito, o una explicación de por qué no.
- Si un hito necesita algo de otra área, dilo en una columna aparte.
Termina con los dos riesgos que más pueden impedir cumplir marzo.
```

### [prompt] revisar-hitos · ¿Mis hitos son hitos?
> Úsalo después de llenar tus hitos en el sitio.
```txt
Revisa con rigor estos hitos de mi área en TRONEX:

[MIS HITOS]

Lo que me piden los negocios:
[LO QUE ME PIDEN]

Para cada hito dime:
1. ¿Es un estado verificable o es una actividad? Si es actividad, reescríbelo.
2. ¿La evidencia es clara para un tercero?
3. ¿Responde a un pedido o a una meta? ¿Cuál?
4. ¿La fecha es realista para marzo?
Al final: pedidos sin hito, hitos que sobran y una versión corregida de la tabla.
```

### [prompt] plan-de-trabajo · Mi plan de trabajo para el equipo, de aquí a marzo
> Para desplegar a tu equipo. Inserta tu área y tus hitos.
```txt
Soy el responsable de esta área de TRONEX:
[MI ÁREA]

Mis hitos:
[MIS HITOS]

Arma el plan de trabajo para mi equipo de aquí a marzo (y a junio, si hay hitos a junio).
1. Por cada hito, las entregas mes a mes (enero, febrero, marzo).
2. Quién del equipo es dueño de cada entrega (por cargo) y qué métrica controla.
3. Qué revisamos cada semana en 30 minutos.
4. Un mensaje corto (máximo 150 palabras) para explicarle al equipo la claridad estratégica y por qué estos hitos importan.
```

### [agente] agente-hitos · Agente de hitos y plan de trabajo
> Para crear un agente en Copilot, un GPT o un proyecto de Claude, y seguir trabajando después del taller.
```txt
Eres el asistente de planeación de un área de TRONEX. Ayudas a convertir lo que piden los negocios en hitos y en un plan de trabajo.

Contexto permanente:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Tablero de MEGA e hitos:
[TABLERO DE MEGA E HITOS]

Cómo trabajas:
1. Antes de proponer, preguntas: qué área es, qué le piden los negocios y qué equipo tiene.
2. Propones hitos verificables con evidencia, fecha y dueño. Marzo es obligatorio; junio y diciembre, tentativos.
3. Conectas cada hito con un pedido de los negocios o con una meta del tablero.
4. No inventas cifras: escribes POR DEFINIR.
5. Cada mes ayudas a revisar: qué hitos van bien, cuáles están en riesgo y qué decisión hace falta.
```
