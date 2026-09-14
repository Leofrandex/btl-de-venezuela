# Assets del cliente

Dónde va cada archivo que BTL entregó, y cuáles siguen pendientes.

**Última sincronización con Drive: 2026-08-27.** El Google Doc del cliente se mueve solo;
la lista de archivos sale de ahí. Ver `../BRIEF-CLIENTE.md`.

Todo lo de esta lista vive en `web/public/obra/`, salvo el logo, que va en
`web/public/marca/`. Los nombres son literales: las líneas los buscan así.

## Ya en el proyecto

### Marca

| Archivo | Origen en Drive | Estado |
|---|---|---|
| `marca/btl-isotipo-512.png` | carpeta `LOGO`, `carpeta btl-04.png` | Colocado. Es el original de 8030x8451 remuestreado. |

El naranja de marca se extrajo de ese PNG: **`#ED7620`**. El archivo es de un solo color
plano con transparencia, así que el valor es exacto, no una aproximación.

**Pedir el vector.** El PNG tiene los bordes dentados: viene de un trazado de mapa de
bits, no de una curva. A 30 px en la cabecera no se nota, pero cualquier uso grande sí.
Si BTL tiene el `.ai`, `.eps` o `.svg`, reemplaza al PNG y pesa una fracción.

### Fotografía

Las 17 se bajaron de Drive el 2026-08-27, se reorientaron según su EXIF, se limitaron a
2400 px de lado largo (1800 las de área) y se guardaron en JPEG progresivo al 82%.

| Archivo | Origen en Drive | Medidas | Qué se hizo |
|---|---|---|---|
| `obra/hero-portada.jpg` | `P1178160.jpg` | 1347x2400 | Remuestreada |
| `obra/manifiesto-01.jpg` | `P1402750.jpg` | 1600x2400 | Remuestreada |
| `obra/manifiesto-02.jpg` | `IMG_8299.HEIC` | 1800x2400 | **Convertida de HEIC a JPG** |
| `obra/manifiesto-03.jpg` | `IMG_4894.PNG` | 1168x2224 | Ya era JPEG pese al nombre |
| `obra/karina-hito.jpg` | `formato 1350 x 1080 karina.psd` | 1440x1800 | **Compuesto del PSD, aplanado.** El 2026-09-08 se le recortaron los bordes: ver la nota 2 |
| `obra/area-estrategia.jpg` | Foto de estrategia y conceptualización | 1600x954 | Remuestreada |
| `obra/area-experiencias-01.jpg` | Activación KitKat | 1800x1350 | Remuestreada |
| `obra/area-experiencias-02.jpg` | Activación Mykonos | 810x1080 | Sin tocar |
| `obra/area-espacios-01.jpg` | Diseño de espacios, foto 1 | 1800x1007 | Remuestreada |
| `obra/area-espacios-02.jpg` | Diseño de espacios, foto 2 | 1600x782 | Sin tocar |
| `obra/area-comunicacion-01.jpg` | Comunicación, foto 1 | 1680x1184 | Sin tocar |
| `obra/area-comunicacion-02.jpg` | Comunicación, foto 2 | 1040x780 | Sin tocar |
| `obra/area-comunicacion-03.jpg` | Comunicación, foto 3 | 720x1280 | Sin tocar |
| `obra/area-visualizacion.jpg` | Visualización creativa | 1280x790 | Sin tocar |
| `obra/area-ia-marketing.jpg` | IA aplicada al marketing | 1467x974 | **Convertida de PNG, aplanada sobre negro** |
| `obra/area-ia-produccion.jpg` | Producción creativa con IA | 898x1024 | Sin tocar |
| `obra/area-ia-experiencias.jpg` | Experiencias interactivas con IA | 992x1040 | Sin tocar |

Las ocho áreas tienen foto. La primera de cada área hace de fondo de su tarjeta en la
rejilla, y el conjunto se muestra en el bloque de detalle. Las doce fotos de área entran
además en la galería arrastrable de Corriente, porque el documento nombra el área de cada
una: eso basta para rotularlas sin inventar.

### Cuatro cosas que hay que mirar antes de entregar

1. **`hero-portada.jpg` es vertical (1347x2400).** Es la multitud de un concierto en
   Chacao, y como imagen es buena, pero en un hero a pantalla completa de escritorio se
   recorta a una franja. Vale como suplente hasta que llegue el showreel; **no vale como
   portada definitiva**. Si el showreel se retrasa, hay que pedir una foto apaisada.
2. **`karina-hito.jpg` no es una foto, es el afiche de la gira.** Trae la tipografía del
   espectáculo, "Estadios y Arenas Venezuela 2026" y una fecha concreta: 27 de noviembre,
   Caracas, Terraza del CCCT. Siendo arte gráfico, **se muestra entero y sin texto
   encima**; usarlo de fondo recortado lo destruye. Además el afiche dice una fecha que el
   texto del brief no menciona: si esa fecha va a la página, hay que confirmarla.
   **El aplanado del PSD dejó un filo casi blanco de un píxel en el borde izquierdo**, que
   en la página se veía como una raya clara pegada al canto del afiche. El 2026-09-08 se
   quitó recortando dos píxeles por la izquierda y uno por la derecha y devolviendo la
   imagen a 1440x1800. Si algún día se vuelve a exportar desde el PSD, revisa ese borde.
3. **`area-ia-marketing.jpg` está generada con IA y se le nota.** La cartelería del fondo
   tiene texto deformado ("COMMANDE EOSGIE ENEREI", "SALEIO"). A tamaño de tarjeta pasa
   desapercibido; ampliada no. Conviene no usarla a sangre completa.
4. **`manifiesto-03.jpg` es una proyección estereográfica** ("planeta diminuto") de un
   concierto, vertical y con mucho negro arriba y abajo. Es una imagen fuerte, pero solo
   funciona centrada y entera.

## Todavía no existen

Estas ranuras se muestran declaradas en la página, nunca rellenadas. **Las tres carpetas
de Drive que el documento enlaza para esto están vacías**, verificado el 2026-08-27.

- **Showreel del hero.** Lo produce Sebastián. MP4 H.264, bucle limpio de 20 s, sin audio,
  1920x1080, por debajo de 8 MB. Cuando esté, se cambia `showreel` de `null` a su ruta en
  `src/pages/index.astro` y el hero pasa de foto fija a video solo.
  Specs acordadas: 24-25 fps, `-movflags +faststart`, objetivo 6-8 MB (techo 12 MB), más un
  `hero-poster.jpg`. Archivo único para móvil y escritorio, igual que hace NVE: en vertical
  se ve el 26% central del cuadro, así que **lo que importe va en la franja central**.
- **Los 27 logos de marcas aliadas.** PNG con fondo transparente o SVG. Mientras tanto la
  cinta muestra los nombres en tipografía.
- **Material de la gira de Karina** más allá del afiche. La carpeta está vacía.
- **Logo en vector.**
- **Los ocho íconos naranjas** que el documento pide para las tarjetas de área.
- **Clave de Web3Forms** para el formulario de patrocinio, en `claveFormulario` de
  `src/data/brief.ts`.
- **Tipografía institucional o manual de marca.** Anybody + Schibsted Grotesk +
  Martian Mono son provisionales.

## Cómo volver a sincronizar

Los identificadores de Drive están en `../BRIEF-CLIENTE.md`. Un archivo compartido por
enlace se baja directo:

```bash
curl -sL -o salida.jpg "https://drive.google.com/uc?export=download&id=<ID>"
```

Después se normaliza con Pillow (`pillow-heif` para los HEIC; Pillow lee el compuesto de
los PSD sin ayuda). Nada de esto es parte del build: `src/utils/media.ts` solo comprueba
que el archivo esté, y si está lo muestra.
