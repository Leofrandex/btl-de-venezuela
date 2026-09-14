# Traspaso a la siguiente sesión

**Fecha:** 2026-08-27. Escrito al cerrar la sesión donde llegó el brief real de BTL y se
construyeron las dos primeras líneas sobre ese brief.

---

## Pega esto en la sesión nueva

> Retomo el rediseño de la landing de BTL de Venezuela. Lee primero `CLAUDE.md`, `BRIEF.md`,
> `REFERENCIAS.md`, `CONTENT.md`, `DESIGN.md` y `web/ASSETS.md`, y después este archivo.
>
> **Ojo con `CLAUDE.md` de la raíz: tiene datos vencidos.** Dice que no existe `web/` y que
> el sitio se sirve estático sin build. Las dos cosas son falsas desde el 21-ago. El
> proyecto real es `web/` (Astro 7 + React 19) y el verificador corre sobre `web/dist`.
>
> El cliente envió su propio brief el 26-ago y su contenido vive en `web/src/data/brief.ts`.
> Hay seis líneas de diseño en `web/src/pages/`; las dos que siguen el brief son
> **Directriz** y **Corriente**.

---

## En qué quedó

### Lo que llegó del cliente el 26-ago

Un brief redactado por ellos: 11 secciones con copy, métricas de trayectoria, 8 áreas de
trabajo (cuatro de IA), datos de las dos bases, 26 marcas aliadas y 12 archivos por Drive.
Además una línea comercial nueva: **el patrocinio de la gira de Karina**, con formulario.

Está transcrito completo en `web/src/data/brief.ts`. **No se mezcló con `contenido.ts`**,
que es el material scrapeado que alimenta a las cuatro líneas anteriores.

### Ya no hay seis líneas

**El 2026-09-01 Sebastián eligió.** Directriz ganó, se renombró y hoy es la única página
del proyecto: `web/src/pages/index.astro`, servida en `/`. Las otras cinco y el índice que
las listaba están en `web/src/_archivo/`, fuera del enrutado de Astro. No se borraron.

El nombre «Directriz» ya no se usa para nada. Corriente, que era la otra candidata, quedó
archivada con las demás.

### Decisiones de esta sesión

- **Naranja de marca: `#ED7620`**, extraído del PNG del logo (color plano, valor exacto).
  Sobre negro da 7.21:1 y con texto negro encima también. **Regla dura: sobre naranja el
  texto es siempre negro, nunca blanco** (blanco da 2.91:1 y falla).
- **Tipografía: Anybody + Schibsted Grotesk + Martian Mono.** Anybody se descargó y se alojó
  en `public/fuentes/`. Es variable en peso y **ancho (50-150%)**, y ese eje de ancho es la
  jerarquía de Directriz y el efecto del hero de Corriente. **Provisional hasta que BTL
  confirme si tiene tipografía institucional.**
- **Formularios sin cambiar de framework.** Los 8 botones de áreas son `mailto:` con el
  asunto que define el brief. El formulario de Karina está armado para Web3Forms y espera
  la clave en `claveFormulario` de `brief.ts`. **No hace falta migrar a Next.**
- **`src/utils/media.ts` decide en el build si una foto existe.** Si está, la muestra; si no,
  dibuja la ranura declarada. En cuanto se suban los archivos, el siguiente build los recoge
  solo. Se usa en las dos líneas nuevas.

### Trampas que costaron tiempo, para no repetirlas

- **`backdrop-filter` en una barra fija + marquesina animada congela el render.** Pasó de
  verdad, con capturas cayendo por timeout. Sobre fondo negro, un negro al 94% se ve igual.
- **El atributo `media` en `<source>` dentro de `<video>` no funciona.** Los navegadores lo
  ignoran para video. Si se sirven dos archivos, hay que hacerlo con JS o dos `<video>`.
- **El subconjunto latin de Anybody no trae U+2192 (→).** Las flechas van en SVG.
- **`<img>` apuntando a un archivo que no existe deja el icono roto con el alt colgando**, y
  se lee como error de la página. Por eso existe `utils/media.ts`.

---

## Lo que sigue

1. **Cotizar.** Es lo que de verdad bloquea. Hay alcance de sobra y el cliente no tiene número.
2. **Elegir línea** entre Directriz y Corriente, e injertarle lo que guste de las otras.
3. **Verificar el móvil de las dos líneas nuevas.** No se pudo en esta sesión: el navegador
   no redimensiona el viewport, solo la ventana. El CSS responsive está escrito con tres
   cortes pero **no se vio funcionando**. Corriente es la de más riesgo (menú a pantalla
   completa y galería WebGL).
4. **Pedirle a BTL:** tipografía institucional o manual de marca, el logo en vector, 5 fotos
   de áreas, los 26 logos, URLs de redes, WhatsApp y el teléfono de Caracas.

Todo lo pendiente de archivos, con su nombre y su destino, está en `web/ASSETS.md`.

### Specs del showreel del hero, ya acordadas

1920×1080, H.264, 24-25 fps, **sin pista de audio**, `-movflags +faststart`, objetivo 6-8 MB
(techo 12 MB), 20 s mejor que 30 s. Más un `hero-poster.jpg`. Va como archivo único para
móvil y escritorio, igual que hace NVE: en vertical se ve el 26% central del cuadro, así que
**lo que importe tiene que estar en la franja central**.

---

## Restricciones que siguen vigentes

1. **Las tres capas de protección.** `noindex`, descargo, `robots.txt`. BTL no ha contratado.
2. **Nada inventado.** Ni marcas, ni cifras, ni captions de fotos que el cliente no nombró.
   Las ranuras se declaran vacías.
3. **Sin rayas largas en texto visible.** El verificador bloquea.
4. **El verificador corre sobre el build:**
   ```bash
   cd web && npm run build
   python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" web/dist --slug btl-de-venezuela
   ```
   El aviso de "no hay media query" es un falso positivo conocido: Astro minifica a sintaxis
   de rango y el chequeo busca `max-width` literal.
5. **PowerShell 5.1 corrompe acentos** en round-trip de archivos. Usar las herramientas de
   edición, no `Get-Content | Set-Content`.
