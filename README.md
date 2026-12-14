# Claridad estratégica · Taller 2 de planeación con IA

Segundo taller de [Distilled Innovation](https://distilledinnovation.co) con los gerentes de TRONEX.

**Sitio:** https://distilledinnovation.github.io/di-taller-claridad-estrategica/
**Taller 1:** [Metas que se cumplen](https://distilledinnovation.github.io/di-taller-metas-ia/)

## Punto de partida

La sesión 1 la llevaron los líderes de Industrial y de Consumo Masivo. Cada uno aportó la MEGA 2030 de su vertical en cuatro focos: Rentabilidad, Sostenibilidad, Sistemas y procesos, y Personas. "Enfoque de largo plazo" salió.

Esa es la única claridad estratégica, y todo el equipo corporativo la conoce. La sesión 1 también mostró que hace falta articularse mejor y tener un lenguaje común.

La sesión 2 la llevan los demás gerentes, con sus aportes y reflexiones. Cada uno define cómo aporta, desde su gerencia y desde el liderazgo corporativo que asume. Después lo baja a OKR del primer trimestre, hasta la última persona de su equipo, con seguimiento disciplinado.

## Agenda (8:00 a 12:00)

| Bloque | Minutos | Herramienta |
|---|---|---|
| 0 · Apertura | 15 | Ficha de planeación |
| 1 · Acuerdos de la sesión 1 | 30 | Lenguaje común y tablero de MEGA e hitos (editable) |
| 2 · La claridad hasta hoy | 15 | Claridad por vertical |
| 3 · Cómo aporto (sin IA) | 45 | Mi compromiso y mapa de aportes |
| Descanso | 15 | |
| 4 · Hoja de ruta Q1 de mi área | 70 | Mi área (16 procesos con preguntas propias) y OKR Q1 |
| 5 · OKR hasta la última persona | 30 | Compromisos por rol |
| 6 · Seguimiento y cierre | 20 | Ritmo, semáforo y documento de claridad |

## Estructura

- `index.html` y `assets/`: el sitio, en JavaScript sin dependencias de compilación.
  - `assets/areas.js`: las áreas del mapa de procesos y las preguntas propias de cada una.
- `prompts/*.md`: la fuente de los 25 prompts y agentes. Después de editarlos, ejecuta:

  ```bash
  python3 scripts/build.py
  ```

  Ese comando regenera `assets/prompts.js`.
- `plantillas/`: guía del facilitador, plantillas en Markdown y canvas imprimibles.

## Cómo funcionan los prompts

Al copiar un prompt, el sitio inserta automáticamente lo que el gerente ya llenó:

- la ficha de planeación;
- el tablero de MEGA e hitos;
- la claridad por vertical;
- su compromiso y su área;
- sus OKR Q1;
- los compromisos de su equipo.

Todo se guarda solo en el navegador (`localStorage`, prefijo `dce.`). La sesión se exporta e importa como `.json` desde Caja de herramientas.

El sitio no incluye cifras de presupuesto. Los datos internos de la sesión se comparten aparte, como archivo de sesión.
