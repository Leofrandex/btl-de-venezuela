# BTL de Venezuela — proyecto

Rediseño de la landing de **BTL de Venezuela** (`btldevenezuela.com`, agencia BTL y
marketing experiencial, contacto Elías Asapchi). Salió de la campaña
[[2026-08_demos-web-caracas]] del Motor de Demos: Elías respondió que sí el 2026-08-19, la
reunión ocurrió el 2026-08-21 y **la demo les gustó**. El 2026-08-26 el cliente envió su
propio brief. **Contratado y pagado** (confirmado por el CEO el 2026-10-21).

> **Memoria del proyecto:** entrada del vault en `btl-vault/00-inicio.md` (estado, pendientes, mapa).

## Estructura

```
demo/                 La demo original del Motor de Demos. 4 páginas, sin build.
                      Congelada: es el respaldo de lo que el cliente ya aprobó. No se toca.
web/                  El proyecto real. Astro 7 + React 19. Aquí se trabaja.
                      Una sola página publicable: web/src/pages/index.astro.
BRIEF-CLIENTE.md      Volcado del Google Doc del cliente. Generado, no se edita a mano.
BRIEF.md              El brief de oito: objetivo, audiencia, alcance, decisiones abiertas.
REFERENCIAS.md        Análisis de las cuatro webs que el cliente mandó como referencia.
DESIGN.md CONTENT.md  Dirección visual y inventario de contenido.
SIGUIENTE-SESION.md   Traspaso entre sesiones. Se reescribe al cerrar.
```

## Control de versiones y repositorio

- **Repositorio oficial:** `https://github.com/Leofrandex/btl-de-venezuela.git` (`origin`).
- **Rama principal:** `main` (rastrea `origin/main`).
- **Regla de push:** Todo push se hace exclusivamente a este repo (`git push origin main`). No se vuelve a empujar al repositorio general de demos de oito; el sitio ya está en producción.

## Despliegue en producción (Vercel)

- **Alojamiento:** Vercel conectado al repositorio en GitHub.
- **Flujo de despliegue:** Automático por CI/CD. Todo cambio empujado a `main` (`git push origin main`) se compila y publica en producción de inmediato.
- **Configuración del servidor:** Centralizada en `web/vercel.json` (redirecciones 301 de rutas heredadas de WordPress, cabeceras de caché inmutable para `_astro/` y multimedia, y políticas de seguridad).
- **Bluehost / `.htaccess` / `despliegue/`:** **Obsoletos y descartados.** Pertenecen a un intento previo (2026-09-14) abandonado por problemas en Apache. No usar cPanel, ni FTPS, ni subida manual de ZIPs.

## Cómo correr el proyecto

```bash
cd web && npm run dev      # puerto 5212, el mismo del launch.json de V.O.L.T
cd web && npm run build    # genera web/dist
```

`demo/` sigue siendo estática sin build y autocontenida, pero **ya no es donde se
trabaja**.

## Una sola página

El 2026-09-01 Sebastián cerró la elección de línea y el equipo de BTL pidió una página por
área de trabajo. El 2026-09-08 esas ocho páginas se retiraron: BTL recortó cada área a una
foto, la lista de servicios y el botón, y para eso no hacía falta sacar a nadie de la
portada. El sitio quedó así:

```
web/src/pages/index.astro           La portada. Es la única página que se publica
web/src/components/TarjetasAreas.astro  La rejilla de ocho y la ficha que gira sobre ella
web/src/styles/pagina.css           El tema, bajo la clase .tema-btl
web/src/_archivo/                   Las seis líneas viejas. Ver su LEEME.md
```

`web/dist` debe traer **1 página**. Si el build reporta otra cifra, algo se movió y hay que
averiguar qué.

### Cómo funcionan las ocho áreas desde el 2026-09-08

La rejilla no lleva a ninguna parte: al pulsar una tarjeta, la ficha del área se abre encima
girando, y las ocho se recorren con las flechas o con el teclado sin salir de la portada.

**El componente escribe las ocho fichas dos veces solo en apariencia.** Van en el documento
como una sección normal, `#areas-detalle`, debajo de la rejilla; con JavaScript el guion se
las lleva dentro de un `<dialog>` y esconde el depósito. Sin JavaScript la sección se queda
donde está y los enlaces de la rejilla son anclas que funcionan. Es la misma mecánica de
`montarModal` en la portada y por el mismo motivo: el contenido del cliente no puede
depender de que un guion cargue.

Trampas ya pagadas ahí dentro, todas anotadas en el propio archivo:

- El evento `close` del `<dialog>` **llega tarde y a veces no llega**. Las fichas se
  devuelven a mano; `recoger()` además no hace nada con el panel abierto.
- Con la pestaña en segundo plano el reloj de animaciones se congela: la animación se queda
  en `running` con el tiempo a cero, `finished` no resuelve nunca y el elemento se queda
  clavado en su primer fotograma. Por eso cada giro lleva temporizador y se cancela al
  vencer.
- `.areas-detalle[hidden]` necesita su propia regla: el `display: grid` del bloque le gana
  al `display: none` del navegador y las ocho fichas se pintaban debajo de la rejilla.

**Doce fotos del cliente quedaron fuera del sitio.** Son las `galeria` de las ocho áreas en
`brief.ts`, que solo se enseñaban en las páginas internas; los archivos siguen en
`public/obra/` (`area-*.jpg`) y los datos en `brief.ts`, pero hoy no se pinta ninguno. La
ficha solo usa la foto que el cliente eligió para representar el área (`hero`). **Esto es
material entregado sin colocar y hay que decidirlo con Sebastián**, no dejarlo enterrado
aquí.

La portada se llamó **Directriz** mientras compitió con otras cinco. **Ese nombre ya no se
usa**: ni en el código, ni en las rutas, ni al hablar de ella. Si aparece en un documento,
es residuo de antes del 2026-09-01.

Las seis líneas viejas (`corriente`, `taller`, `sistema`, `inmersion`, `recorrido` y el
índice que las listaba) están en `web/src/_archivo/`, hermano de `pages/` y por tanto fuera
del enrutado. **No se borran, no se construyen y no se tocan.** Solo se sacan de ahí si
Sebastián lo pide por su nombre.

### Lo que cambió el 2026-09-01, por si algo parece raro

El equipo de BTL mandó quince ajustes. Los que cambian estructura:

- **Se fue el recorrido de capítulos.** Las ocho áreas se contaban en la portada, con el
  número sangrando fuera de la página y la ficha pegada al scroll. Ahora la portada lleva
  una rejilla de ocho tarjetas. Los estilos `d-capitulo` **sí son código muerto desde el
  2026-09-08**: se conservan con un aviso encima (proveniente de cuando el proyecto no tenía repositorio git propio).
- **Se fue la sección "Nuestro trabajo"** y con ella el carrusel circular del portafolio.
- **El orden de las ocho áreas es el del documento del cliente**, no el de `areas` en
  `brief.ts`. Lo fija `areasEnOrden`, en ese mismo archivo.
- **Las 26 marcas aliadas van todas en color.** Monocromo no se puede con los archivos
  entregados; el porqué está en `tratamientoLogos` de `brief.ts`.
- ~~**El pie de oito recibe las redes por la propiedad `redesPie`.**~~ **Caducado el
  2026-09-08:** el pie de oito y su descargo salieron de `Base.astro`, y con ellos la
  propiedad. Las redes del cliente se pintan en su propio pie y en la barra lateral.

## De dónde sale el contenido

Dos archivos de datos que **no se mezclan**:

- `web/src/data/brief.ts` — el brief que escribió el cliente. **Alimenta la página.** Es el
  que se toca al cambiar contenido.
- `web/src/data/contenido.ts` — material público scrapeado. Alimenta las páginas
  archivadas. `Base.astro` todavía saca de aquí el contacto y las redes del pie.

Mezclarlos rompe el archivo.

### El brief del cliente se mueve

El cliente edita su Google Doc cuando quiere, así que la cadena es:

1. **[El Google Doc](https://docs.google.com/document/d/1NXy-cJpOdNyqkidggQHj-ArX9046-K86ZK0KRrVyWJ8/edit)**
   es la fuente de verdad. Se lee directo con las herramientas de Drive, no hace falta que
   Sebastián lo pegue.
2. **`BRIEF-CLIENTE.md`** es su volcado legible. Al regenerarlo, el `git diff` muestra qué
   tocó el cliente.
3. **`web/src/data/brief.ts`** es lo derivado de ahí, tipado, que consume la página.

**Al empezar una sesión, releer el doc y comparar contra `BRIEF-CLIENTE.md`.**

## Decisiones vigentes

- **Naranja de marca `#ED7620`**, extraído del PNG del logo. **Regla dura: sobre naranja el
  texto es siempre negro, nunca blanco.** Blanco da 2.91:1 y falla; negro da 7.21:1.
- **Tipografía.** BTL confirmó la suya el 2026-08-30: **HeadingNow + Black Cluster**,
  aplicadas en la página. Las seis archivadas siguen con Anybody + Schibsted Grotesk +
  Martian Mono, y da igual porque no se construyen. **Los archivos que llegaron son trial y
  no se pueden publicar**, y la trial de HeadingNow además trae los dígitos sustituidos por
  una marca de agua. **Este es el bloqueo abierto más serio del proyecto.** El apaño y lo
  que hay que pedirle a Elías están en `DESIGN.md`.
- **El logo es el trazo de pincel naranja** (`public/marca/btl-trazo.png`), no un logotipo
  con el nombre: la carpeta LOGO del cliente solo trae ese archivo.
- **Sin cambiar de framework para los formularios.** Los 8 botones de área son `mailto:`
  con el asunto que define el brief; los formularios por área que tenían las páginas
  internas se fueron con ellas el 2026-09-08. **Hay dos formularios y los dos usan la misma clave de Web3Forms en `claveFormulario`
  de `brief.ts`, que ya está puesta y envía**: el de próximos hitos (abre el botón de la
  sección 5; hasta el 2026-12-09 era el de patrocinio de Karina) y el de "Impulsa tu
  marca", que abre el botón de la cabecera. Si la clave se vacía, los dos se ven enteros,
  avisan que no envían y el botón queda inhabilitado.
- **`src/utils/media.ts` decide en el build si una foto existe.** Si está, la muestra; si
  no, dibuja la ranura declarada. Subir el archivo a `public/` basta: el siguiente build lo
  recoge solo.

## Reglas que no son cosméticas

Esta página lleva el nombre y el contenido de un negocio real que **no nos ha contratado**.
> **Corrección 2026-10-21 (verificada contra el código):** hoy **no queda ninguna de las tres capas**. El descargo se retiró el 2026-09-08 y el `noindex` y el `robots.txt` con `Disallow: /` se retiraron el 2026-09-14 para publicar en `btldevenezuela.com` (decisión del CEO; `robots.txt` hoy es `Allow: /`, solo bloquea `/wp-viejo/`). El sitio está público con el nombre, logo y fotos del cliente **sin contrato ni cotización**. Lo que sigue es el historial de las capas; los textos de abajo que dicen "quedan dos" o "siguen en pie" están vencidos.

Antes de tocarla o republicarla, estas eran las tres capas de protección:

1. ~~`<meta name="robots" content="noindex, nofollow">` en cada página.~~ **RETIRADO EL 2026-09-14.**
2. ~~El descargo al final: *"Demostración no oficial preparada por oito"* / *"no es el sitio
   oficial"*.~~ **RETIRADO EL 2026-09-08.** Sebastián pidió quitarlo, se le señaló lo que
   implica y lo confirmó; el 2026-09-08 confirmó además publicar sin él. La nota larga de
   `Base.astro`, donde estaba el bloque, explica qué se pierde. **Quedan dos capas, no
   tres, y el verificador bloquea por esto: no es una regresión que haya que arreglar.**
3. ~~(**ABIERTO EL 2026-09-14**, hoy `Allow: /`)~~ Si se publica en dominio propio: `robots.txt` con `Disallow: /` y cabecera
   `X-Robots-Tag: noindex`. En `demos.oitove.com` las dos las pone el repo de demos, en su
   `robots.txt` de la raíz y en `vercel.json`.

Más dos reglas de contenido:

4. **Nada inventado.** Ni marcas, ni cifras, ni captions de fotos que el cliente no nombró.
   Lo que no entregó va como ranura declarada, no rellenado.
5. **Sin rayas largas en el texto visible.** El verificador bloquea.

### El verificador corre sobre el build, no sobre el fuente

El fuente de Astro no contiene el HTML final, así que verificarlo no prueba nada.

```bash
cd web && npm run build
python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" web/dist --slug btl-de-venezuela
```

El aviso de "no hay media query" es un **falso positivo conocido**: Astro minifica a
sintaxis de rango y el chequeo busca `max-width` literal.

## Trampas ya pagadas

- **`<Directory>` dentro de un `.htaccess` devuelve 500 en todo el sitio.** Solo es valida
  en la configuracion del servidor (httpd.conf, vhost). Apache no puede interpretar el
  archivo y falla la peticion entera, incluida la pagina de error, asi que el sintoma es
  "Internal Server Error" en la portada y no un aviso sobre la carpeta que querias tapar.
  Para bloquear una carpeta desde `.htaccess`: `RedirectMatch 404 ^/carpeta/`. Pasó el
  2026-09-14 desplegando en Bluehost.
- **`backdrop-filter` en una barra fija + una marquesina animada congela el render.** Sobre
  fondo negro, un negro al 94% se ve igual y no cuesta nada.
- **El atributo `media` en `<source>` dentro de `<video>` no funciona.** Los navegadores lo
  ignoran para video. Dos archivos exigen JS o dos `<video>`.
- **El subconjunto latin de Anybody no trae U+2192 (→).** Las flechas van en SVG.
- **PowerShell 5.1 corrompe acentos** en round-trip de archivos. Usar las herramientas de
  edición o Python escribiendo UTF-8, nunca `Get-Content | Set-Content`.
- **Git Bash convierte `BASE_DEMO=/btl-venezuela-2/` en una ruta de Windows.** El build
  sale con `href="/C:/Users/.../btl-venezuela-2/_astro/..."` y la página se despliega sin
  estilos, sin fotos y sin fuentes. **Construir para publicar desde PowerShell:**
  `$env:BASE_DEMO = '/btl-venezuela-2/'; npm run build`. Se comprueba mirando el `<link>`
  del CSS en `dist/index.html`.
- **El verificador no lee el CSS de un build con prefijo si se le apunta al `dist` suelto.**
  Resuelve `/btl-venezuela-2/_astro/x.css` contra la raíz que le pasas, no la encuentra y
  declara ausentes el foco y los objetivos táctiles en las 9 páginas. No es una regresión:
  con el prefijo bien puesto pasa, porque el propio verificador prueba también quitando el
  primer segmento. Si sale ese par de fallas en todas las páginas a la vez, sospecha del
  prefijo antes que de la accesibilidad.

## Dónde vive el estado

Este directorio guarda el código y los documentos de trabajo. El estado comercial vive en
la Bóveda de oito (`V.O.L.T/volt_brain/oito/proyectos/btl/`):

- `btl-tracker.md` — fase, pendientes, bloqueos.
- `btl-bitacora.md` — historial de sesiones.

Al cerrar sesión sube a la Bóveda lo que sea dinero, alcance, fechas, compromisos con el
cliente, cambios de fase o bloqueos. **No sube detalle técnico.**

## Cierre de sesión (V.O.L.T.)

Al terminar una sesión que cambió el **estado** del proyecto (dinero, alcance, fechas, compromisos con el cliente, fase o bloqueos), corre la skill `cierre-sesion` (`C:/Users/sebastian.castro/.claude/skills/cierre-sesion/SKILL.md`; otros agentes: lean ese archivo y sigan sus pasos). La skill encuentra el tracker de este proyecto en la Bóveda por su `vault_local` y actualiza bitácora, tracker e índice del área.

- **Sube solo estado.** El detalle técnico (código, bugs, nodos, specs) **nunca** sube: se queda en este vault.
- El hook Stop de `.claude/settings.json` (`V.O.L.T/hooks/cierre-aviso.mjs`) solo **avisa** si el vault cambió hoy y la bitácora central no; no bloquea. Sesiones de solo lectura o de solo código sin cambio de estado terminan sin cierre.
