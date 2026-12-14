# 02 · Lo que piden los negocios a los procesos

Conversación asistida con IA: cada vertical dice "mis metas son estas, por lo tanto necesito de este proceso tal cosa".

### [prompt] demandas-del-negocio · Mis metas son estas: ¿qué necesito de cada proceso?
> Para cada vertical. Inserta el tablero y la claridad. El resultado se pasa a la herramienta "Lo que piden los negocios".
```txt
Soy de la vertical [ESCRIBE: INDUSTRIAL O CONSUMO MASIVO] de TRONEX. Ayúdame a preparar lo que le voy a pedir a cada proceso de la compañía para cumplir nuestras metas.

Contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Tablero de MEGA e hitos:
[TABLERO DE MEGA E HITOS]

Claridad por vertical:
[CLARIDAD POR VERTICAL]

Las áreas y procesos que están en la sala son:
[ESCRIBE LAS ÁREAS O PROCESOS, UNO POR LÍNEA]

Entrega una tabla con estas columnas: área o proceso | qué necesito (concreto y verificable) | para qué meta o hito | para cuándo (marzo, junio o diciembre).
Reglas:
- Máximo tres pedidos por área: los que más mueven la meta.
- Un pedido es un resultado, no una actividad ("tener X funcionando", no "apoyar en X").
- Si una meta no tiene a nadie que la sostenga, dilo.
Termina con las tres preguntas que debo hacerle a cada área en la conversación.
```

### [prompt] preparar-conversacion · Preparo la conversación con un proceso
> Para el área que recibe pedidos. Pega lo que le piden las verticales.
```txt
Soy el responsable de [ESCRIBE TU ÁREA O LO QUE LIDERAS] en TRONEX. Las verticales me están pidiendo esto:

[LO QUE ME PIDEN]

Contexto:
[PEGA AQUÍ LA FICHA DE PLANEACIÓN]

Ayúdame a conversar bien con los negocios:
1. Para cada pedido, dime si está claro (qué, para cuándo, cómo se verifica). Si no, escribe la pregunta que debo hacer.
2. Señala pedidos de las dos verticales que compiten por los mismos recursos o se contradicen.
3. Dime qué necesito yo de otras áreas para poder cumplir.
4. Señala lo que no puedo asumir con mis recursos actuales y cómo decirlo con datos.
```

### [prompt] consolidar-demandas · Ordenar todos los pedidos por área
> Al final de la conversación. Inserta la lista completa de pedidos.
```txt
Esta es la lista de pedidos que las verticales de TRONEX le hicieron a los procesos en la sesión de hoy:

[PEDIDOS DE LOS NEGOCIOS]

Tablero de MEGA e hitos:
[TABLERO DE MEGA E HITOS]

1. Agrúpalos por área o proceso, en una tabla por área.
2. Marca los pedidos repetidos entre verticales: pueden ser un solo hito corporativo.
3. Marca los que compiten por recursos y propone cómo priorizarlos según la MEGA.
4. Señala metas o hitos del tablero que no tienen ningún pedido detrás.
5. Señala áreas que no recibieron pedidos: ¿cómo aportan?
```
