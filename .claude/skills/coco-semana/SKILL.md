---
name: coco-semana
description: Arma los 6 posteos de Instagram de COCO de lunes a sábado para que Juan los apruebe. Usala cuando Juan escriba /coco-semana o pida "los posteos de la semana", "el contenido de la semana" o "qué publico esta semana".
---

# /coco-semana — los 6 posteos de la semana

Prepara la semana completa. Juan solo lee, corrige y aprueba. Esta skill nunca publica.

## Antes de escribir

1. Leé la skill `coco-marca` completa y las fuentes de datos que indica.
2. Definí la semana: si Juan no dice cuál, es la próxima que empieza en lunes. Escribí las fechas exactas.
3. Mirá qué ya se publicó, para no repetir modelo ni tema:
   - carpeta `marketing/PUBLISHED` del Drive (ruta abajo),
   - la última entrega de /coco-semana,
   - el último informe de /coco-auditoria, si existe: lo que funcionó se repite, lo que no se cambia.
4. Revisá qué material real hay. Si para un día no hay foto o video que sirva, no lo inventes: marcá ese día como "FALTA MATERIAL" y decí exactamente qué hay que filmar o fotografiar (y sugerí correr /coco-guion).

## Calendario fijo (estrategia aprobada el 11/11/2026)

Ajustado el 11/11/2026 para priorizar ventas (desde la semana del 23/11):

| Día | Tipo de contenido | Formato |
|---|---|---|
| Lunes | Proceso en taller: vaciado, desmolde, lijado | Reel |
| Martes | **Juan a cámara**: un consejo o error común al elegir bacha | Reel |
| Miércoles | Bacha instalada en un baño real, con crédito al fotógrafo | Foto o carrusel |
| Jueves | Guía para decidir: colores, cuidado, grifería, cómo elegir | Carrusel |
| Viernes | **Juan a cámara**: respuesta a una pregunta real de un cliente, o una obra contada por él | Reel |
| Sábado | Modelo de la semana o detrás de escena | Carrusel o reel + historia con caja de preguntas |

Los renders y las fotos de catálogo quedan como apoyo (martes o sábado como mucho), nunca más de uno por semana como pieza principal. Para los días de Juan a cámara, entregá un guion corto de 3 a 5 frases y pedí la filmación con /coco-guion. Las preguntas que entran por la caja del sábado y por WhatsApp alimentan los viernes y los jueves.

Objetivo que ordena todo: pasar de 5 o 6 consultas por mes a 15. El problema de COCO es el alcance, no el cierre: priorizá lo que llega a gente que todavía no sigue la cuenta (reels de proceso y de producto).

El modelo de la semana rota por los modelos de `data/products.ts` sin repetir hasta completar la vuelta; empezá por los best sellers.

**Un tema por día, sin repetir en la semana** (regla de Juan, 12/11/2026). Antes de entregar, listá el tema de cada día y verificá que ninguno pise a otro. Limpieza, cuidado, sellado y variaciones de tono van en un solo día. Los reels del taller se miran cuadro por cuadro antes de describirlos: no inventar qué muestra un video (el .10 era lijado, no limpieza). Si un tramo no se entiende, marcarlo como "a confirmar" en vez de suponerlo.

## Dónde está el material

Carpeta de Drive `CONTENIDO COCO` (en esta computadora: `G:\.shortcut-targets-by-id\1WX3FBl3HkIrmS5K8zDZ3VwTxlKlQ-Poh\CONTENIDO COCO`):

- `CATALOGO COCO\CATÁLOGO\<n>_BACHA <CIUDAD>\` — fotos y video de cada modelo.
- `CATALOGO COCO\CATÁLOGO\COLORES CON SKU\` — cada modelo en cada color.
- `CATALOGO COCO\CATÁLOGO\BACHAS PRINCIPAL\` — fotos principales.
- `fotos\imagenes de obras\` — fotos REALES de bachas instaladas (profesionales con crédito "© Renato Duria" y fotos de clientes por WhatsApp). Es el material para miércoles y sábado. Se acredita al fotógrafo (Renato Duria es @renatoduria). El arquitecto no se nombra ni se etiqueta salvo que Juan lo pida.
- `CATALOGO COCO\CATÁLOGO\marketing\` — posteos por fecha; `PUBLISHED\` son los ya publicados. Los archivos de la semana se guardan como `SEMANA_<n>_<Tipo>_<Tema>.txt`. Los archivos `MODELO_*` y `APOYO_*` son de un plan anterior (3 posteos por semana): no se pisan ni se usan como fuente de datos.
- `Logos\`, `Plantillas\`, `Tipografía\`, `Manual de Marca - COCO.pdf` — identidad.

Muchas imágenes de esas carpetas son renders o están generadas con IA (nombres que empiezan con `freepik_` o `magnific_`). Sirven para martes, jueves y viernes. No sirven para miércoles ni sábado: ahí va solo obra real.

## Qué entregar por cada día

- **Fecha y tipo** (ej.: "Lunes 16/11 — Proceso en taller — Reel").
- **Material:** ruta exacta del archivo o archivos a usar. Para carruseles, el orden de las placas y el texto de cada una.
- **Texto del posteo:** solo en español, un solo llamado a la acción concreto (ver `coco-marca`), hashtags. Sin precios.
- **Historia del día:** qué subir y con qué sticker (encuesta, pregunta o enlace a WhatsApp).
- **Mejor hora:** la que indique el último informe de /coco-auditoria; si no hay, decí que todavía no hay dato.

## Cómo entregarlo

1. Guardá cada día en `marketing\<AAAA-MM-DD>_<Dia>\<TIPO>_<Tema>.txt`, con el mismo formato de los archivos que ya hay ahí (FORMATO / CAPTION / STORY / MATERIAL NECESARIO).
2. **Siempre** mostrale la semana como una página interactiva publicada como Artifact, en el panel lateral (pedido de Juan, 21/11/2026, repetido el 30/11/2026: "mostrame siempre así"). Un posteo por día como se ve en Instagram: el video de cada reel con sonido y play, los carruseles con flechas ‹ › y puntitos para pasarlos con el mouse (deslizar no anda en la compu), el texto completo con "… más", la historia del día y el estado (programado, listo, falta tu OK, falta filmar). Los días sin material muestran una placa "falta filmar" con el guion. Cada semana nueva es una página nueva con el mismo diseño: partí de la de la semana anterior (la última es "Semana COCO 30 nov–5 dic", https://claude.ai/artifact/TcEAuwsbMi4MVEw6uMoCTy; leela con la acción read del Artifact) y cambiá contenido y archivos. Republicá la misma página cada vez que cambie algo. No le muestres imágenes sueltas. En el chat, además, un resumen corto en tabla (día, tipo, estado). `vista_previa.py` (PNG fijo) queda solo para cuando no se pueda publicar la página.
3. Listá aparte: datos a confirmar y material que falta. Antes de preguntarle algo a Juan, verificalo vos: si un posteo ya se publicó o cuál es la cuenta de alguien se mira en Instagram (Claude in Chrome); qué muestra un video se mira sacándole cuadros. Preguntale solo lo que únicamente él sabe (nombres, permisos, decisiones), y si la pregunta es sobre una imagen, mostrásela.
4. Esperá su aprobación. Corregí lo que pida.

## Comprobación final, antes de mostrar nada

- [ ] Cada cifra y cada nombre de modelo fue leído hoy en `data/`.
- [ ] Ningún precio, ninguna mención a garantía, ningún "UHPC".
- [ ] Un solo llamado a la acción por posteo, a WhatsApp.
- [ ] Miércoles y sábado usan solo material real.
- [ ] Todo reel termina con la placa del logo (`contenido/logos/cierre-video-1080x1920.png`). Para agregarla con ffmpeg a un video de 1080x1920 (ajustá `offset` = duración del video − 0,5):
  `ffmpeg -i reel.mp4 -loop 1 -t 2.5 -framerate 30 -i cierre-video-1080x1920.png -filter_complex "[1:v]format=yuv420p,setsar=1,fps=30,settb=AVTB[c];[0:v]format=yuv420p,setsar=1,fps=30,settb=AVTB[v];[v][c]xfade=transition=fade:duration=0.5:offset=DURACION_MENOS_0.5[vo];[0:a]apad,atrim=0:DURACION_MAS_2,afade=t=out:st=DURACION_MENOS_0.4:d=2.4[ao]" -map "[vo]" -map "[ao]" -c:v libx264 -crf 20 -c:a aac -movflags +faststart reel-con-logo.mp4`
- [ ] No se repite un modelo ni un tema de las últimas 4 semanas.

## Cómo se programa en Business Suite (probado el 11/11/2026)

Con el OK explícito de Juan para programar, desde Claude in Chrome:

- **Reels:** `business.facebook.com/latest/reels_composer?business_id=597094367319105&asset_id=416261688390737`. Subir el video final (con música ya incrustada, menos de 10 MB) → pegar el texto → "Siguiente" dos veces SIN tocar nada en "Editar" (si se edita ahí, sale solo en Facebook) → en "Compartir" elegir "Programar" → fecha y hora para Facebook y para Instagram (zona America/Asuncion) → botón "Programar". Ojo: el botón de abajo dice "Compartir" (publica ya) hasta que se elige "Programar".
- **Carruseles:** `business.facebook.com/latest/composer?business_id=597094367319105&asset_id=416261688390737`. "Agregar foto/video" → subir las placas en orden (JPG 1080×1350) → pegar el texto → activar "Establecer fecha y hora" → fechas y horas → botón "Programar". Después aparece un aviso para promocionar: cerrarlo sin promocionar.
- **Detalles técnicos:** el selector de archivos se intercepta parcheando `HTMLInputElement.prototype.click` y se usa la herramienta de carga sobre el input oculto. El texto se pega con un evento `paste` sobre el editor (respeta los saltos de línea). Las fechas se escriben como `dd/mm/aaaa` + Enter; las horas, enfocando cada `[role=spinbutton]` (horas y minutos) con JS y escribiendo. Verificar valores con JS antes de programar.
- Al final, revisar el Planificador (`/latest/content_calendar`, semana siguiente): cada día tiene que tener dos tarjetas, Facebook e Instagram.
- Business Suite indicó el 11/11/2026 que los seguidores de Instagram están más activos a las 20:00; considerar pasar de 19:00 a 20:00 según la auditoría.

## Después de la aprobación

Juan publica desde el celular, o se deja programado en el Planificador de Meta Business Suite (portfolio "LC Company", activo "COCO Concrete Company"; nunca "Dolce Textura"). Solo se programa lo que Juan aprobó, con su OK explícito para cargarlo. Los reels se editan con FFmpeg (instalado) y se suben desde Business Suite; Juan no quiere armar nada en el celular. **Todo reel lleva música, sin excepción** (regla de Juan, 11/11/2026). OJO con la música: el composer de reels de Business Suite tiene una biblioteca con licencia, pero un reel editado ahí se publica SOLO en Facebook, no en Instagram (comprobado el 11/11/2026). Para que salga en Instagram, la música va incrustada en el archivo con FFmpeg, usando un tema con licencia libre para uso comercial y con el permiso de Juan para descargarlo. Proponer 2 o 3 temas instrumentales "con vida pero suaves" (folk acústico, acústico alegre, indie rock suave): Juan descartó la house por movida (12/11/2026) y lo ambient por apagado (26/11/2026). Pixabay, sin "Content ID Registered" ni IA, con su OK para bajarlos; que Juan los escuche antes de elegir (Claude no puede escuchar audio). Los reels de una misma semana no repiten tema. **Todo reel termina con la placa del logo** (ver la comprobación final: `contenido/logos/cierre-video-1080x1920.png`). Solo las historias con stickers quedan para el celular. El composer acepta archivos de hasta ~10 MB por la herramienta de carga: exportar el reel a ~3,4 Mbps. Cuando un día queda publicado, su carpeta se mueve a `marketing\PUBLISHED\`. Esta skill no publica ni programa nada por su cuenta.
