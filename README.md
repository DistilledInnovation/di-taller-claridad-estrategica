# Claridad estratégica · Taller 2 de planeación con IA

Segundo taller de [Distilled Innovation](https://distilledinnovation.co) con los gerentes de TRONEX.

**Sitio:** https://distilledinnovation.github.io/di-taller-claridad-estrategica/
**Taller 1:** [Metas que se cumplen](https://distilledinnovation.github.io/di-taller-metas-ia/)

## Punto de partida

La sesión 1 dejó la MEGA 2030 de Industrial y de Consumo Masivo en cuatro focos: Rentabilidad, Sostenibilidad, Sistemas y procesos, y Personas.

El objetivo de la sesión 2 es salir con claridad estratégica para comunicarla a los equipos:

1. Los negocios dicen qué necesitan de cada proceso.
2. Cada área define sus hitos a marzo (y hasta junio o diciembre si se puede ver).

## Agenda (3 h 40 min)

| Momento | Minutos | Herramienta |
|---|---|---|
| 1 · Punto de partida | 30 | Tablero de MEGA e hitos y claridad por vertical |
| 2 · Lo que piden los negocios | 90 | Un pedido por fila: vertical, área, qué necesita, meta, fecha |
| Descanso | 15 | |
| 3 · Mis hitos | 60 | Mi área (nombre libre), lo que me piden y mis hitos |
| 4 · Conclusión | 25 | Seguimiento y documento de claridad |

## Estructura

- `index.html` y `assets/`: el sitio, en JavaScript sin dependencias de compilación.
- `prompts/*.md`: la fuente de los prompts. Después de editarlos, ejecuta:

  ```bash
  python3 scripts/build.py
  ```

  Ese comando regenera `assets/prompts.js`.
- `plantillas/`: guía del facilitador y canvas imprimibles.

## Cómo funcionan los prompts

Al copiar un prompt, el sitio inserta lo que ya se llenó: la ficha de planeación, el tablero, la claridad por vertical, los pedidos de los negocios, el área y sus hitos.

Todo se guarda solo en el navegador (`localStorage`, prefijo `dce.`). La sesión se exporta e importa como `.json` desde Caja de herramientas.

El sitio no incluye cifras de presupuesto. Los datos internos de la sesión se comparten aparte, como archivo de sesión.
