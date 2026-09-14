# Brief — BTL de Venezuela (rediseño de la demo)

> Marca cada campo que hayas **inferido** del repositorio en vez de confirmado con el
> usuario o el cliente. Un hueco honesto es utilizable; un dato inventado envenena todas
> las decisiones que vienen después.

**Estado:** borrador — **primera reunión hecha, feedback recibido, alcance formal todavía
sin cerrar**
**Fecha:** 2026-08-21 (actualizado el mismo día, después de la reunión)
**Fuente:** reunión presencial con BTL de Venezuela el 2026-08-21, más `CLAUDE.md` y el
código de `demo/`.

## Cliente

- **Organización:** BTL de Venezuela — `btldevenezuela.com`
- **Contacto:** Elías Asapchi
- **Sector:** Agencia BTL / marketing experiencial y comunicación 360
- **Ubicación / mercado:** Las Mercedes, Caracas + Miami *(inferido del contenido de la demo)*

**Estado comercial:** respondió que sí a la campaña de demos el 2026-08-19. **La reunión
ocurrió el 2026-08-21 y la demo les gustó.** Pidieron ajustes concretos y enviaron sitios
web de referencia. **Hay un segundo proyecto en juego** además de la web.

## Situación actual

- **Sitio actual del cliente:** `btldevenezuela.com` — existe, pero **no está en este repo
  ni fue inventariado**. Ver hueco en `CONTENT.md`.
- **Lo que sí está en el repo:** una demo no oficial de 4 páginas generada por el Motor de
  Demos de oito, sin build, HTML + CSS + GSAP local.

### Qué dijo el cliente en la reunión

- **La demo les gustó.** No hay que rehacerla desde cero ni pelear la dirección general.
- **Una sola landing page. Sin páginas secundarias.**
- **Showcase de marcas con las que han trabajado.**
- **Eventos realizados, tipo portafolio.**
- **Piden ajustes de elementos, logos y tipografía.** Los elementos **los van a entregar
  más adelante** — no bloquean el arranque. *(Hueco: falta el detalle exacto de qué
  querían de la tipografía.)*
- **Enviaron cuatro sitios de referencia:** [experiencenve.com](https://experiencenve.com/),
  [rga.com](https://www.rga.com/), [jackmorton.com](https://jackmorton.com/),
  [antfood.com](https://www.antfood.com/). Analizados en **`REFERENCIAS.md`**.

Los tres primeros puntos confirman lo que el análisis de referencias ya anticipaba: **esto
es un portafolio**. Las cuatro referencias son, estructuralmente, un portafolio. El pedido
del cliente coincide exactamente.

### Dirección de oito: be bold

Requisito propio de Sebastián, no del cliente:

> BTL es una agencia de marketing con la creatividad al máximo. Su página debería
> representar lo mismo. Al elegir componentes y animaciones, **no ir por lo estándar ni lo
> minimalista.**

**Matiz que vale registrar:** las cuatro referencias no son maximalistas. R/GA es la más
contenida de todas. Lo que las hace memorables es que **concentran la audacia en un solo
momento** — la marquesina de varias filas de NVE, los relojes en vivo de Antfood — y
mantienen el resto disciplinado y con mucho aire.

Así que la instrucción operativa es: **audaz sí, disperso no.** Efectos grandes y
arriesgados en dos o tres momentos firma, y silencio alrededor para que se noten. Un
efecto en cada sección se cancela solo y termina leyendo como plantilla de IA, que es
exactamente lo contrario de lo que se busca.

### Qué está mal — la lectura de oito, no del cliente

El cliente está conforme. **La ambición es de oito:** las referencias que enviaron marcan un
nivel muy por encima de la demo actual, y entregar sólo los ajustes pedidos deja valor
sobre la mesa. La decisión es **subir el nivel hasta el de las referencias**, no limitarse
al feedback literal.

Esto es una apuesta deliberada, y conviene decirlo así: se está invirtiendo trabajo no
solicitado para ganar un segundo proyecto. Si el tiempo se aprieta, **los ajustes que sí
pidieron (elementos, logos, tipografía) tienen prioridad sobre la ambición estética** — son
la única parte que el cliente puede notar que falta.

## Objetivo

- **Qué debe lograr el rediseño:** dos cosas, en orden.
  1. Resolver el feedback concreto de la reunión: elementos, logos, tipografía.
  2. Elevar la demo al nivel de los sitios de referencia que ellos mismos eligieron.
- **Por qué importa tanto:** **hay otro proyecto en juego.** La web no es el premio, es la
  prueba de capacidad. Que queden extremadamente satisfechos con esta pieza es lo que abre
  el segundo encargo.
- **Cómo se ve el éxito:** BTL recibe la entrega, reconoce el nivel de sus propias
  referencias en ella, y oito gana el segundo proyecto.

## Audiencia

> **Doble audiencia, y ahora sabemos cuál manda.** El sitio le habla a los clientes de BTL,
> pero la pieza le habla a BTL. Tras la reunión, el decisor pesa más: es quien adjudica el
> segundo proyecto.

- **Usuario primario del rediseño (a quién hay que convencer):** Elías Asapchi y su equipo.
  Ya vieron la demo, ya les gustó, y ya mostraron su gusto al mandar referencias. **Las
  referencias son el brief estético real** — más fiables que cualquier suposición nuestra.
- **Usuario primario del sitio (a quién le habla el contenido):** marcas y empresas que
  contratan activaciones BTL, eventos, POP y endomarketing en Venezuela. *(Inferido del
  contenido de la demo.)*
- **Qué necesita creer para actuar:** que oito ejecuta al nivel de las webs que admira, y
  que puede confiarle el segundo proyecto. *(Inferido.)*

## Alcance

**Cambio de alcance del 2026-08-21:** el cliente quiere **únicamente landing page**. Las
tres páginas secundarias salen del alcance.

**Dentro:**
- **Una sola landing page.** `demo/index.html` es el punto de partida.
- `estilo.css` y `movimiento.js`.
- **Varias versiones de la landing**, cada una explorando la funcionalidad, las animaciones
  y la estructura de una de las referencias del cliente.

**Fuera:**
- `unidad-de-negocios.html`, `unidad-creativa.html`, `social-marketing.html`. **Se
  descartan.** Ver `CONTENT.md` para qué pasa con su contenido.
- El sitio real de BTL (`btldevenezuela.com`). No se toca.
- Backend, CMS, formularios funcionales, analítica.
- Contenido nuevo que el cliente no entregó.

## Entregables

| Entregable | Descripción | Fecha |
|---|---|---|
| Versiones de la landing | Varias variantes de una sola página, cada una encarnando la estructura y el motion de una referencia distinta. Mismo stack sin build. Sirven para decidir dirección, no para entregar final | *(hueco — sin fecha acordada)* |
| Landing final | La variante elegida, ya con los elementos reales del cliente incorporados | Después de que lleguen los assets |

### Estrategia: no esperar a los assets

Los elementos (logos, imágenes) **quedaron en pasarlos más adelante**. La decisión es **no
bloquearse**: se construyen las versiones ahora con placeholders neutros, y los assets
reales entran después.

Esto tiene un costo que conviene tener presente: una landing cuya dirección visual depende
de fotografía se juzga mal sin fotografía. Al mostrar las versiones, decir explícitamente
qué es placeholder — si no, el cliente evalúa un hueco y concluye que la propuesta es
floja.

Y la regla de `CLAUDE.md` sigue en pie: **placeholder neutro, nunca contenido inventado.**
Nada de logos de clientes, cifras, casos ni testimonios que no hayan entregado.

## Restricciones

- **Marca:** el nombre, el logo y el contenido son de BTL de Venezuela, **no de oito**. Se
  usan sólo dentro de una demo explícitamente marcada como no oficial.
- **Técnicas:** **Astro 7 + React 19**, decidido el 2026-08-21. Vive en `web/`. `demo/`
  queda intacta como respaldo de lo que el cliente ya aprobó.

  **Por qué Astro y no Next ni Vite:** el requisito de SEO en producción descarta una SPA
  (Vite + React sin framework), porque le entrega al crawler un contenedor vacío. Astro
  genera HTML real en build y sólo hidrata como isla React lo que se marque. Así el
  contenido que importa para SEO llega como HTML, y los efectos pesados se cargan con
  `client:visible`, sin castigar las Core Web Vitals. Next quedó descartado por traer SSR,
  rutas y CMS que una sola landing no usa.

  **Verificado en el andamio:** el build genera una página que carga **cero JavaScript**.
  El runtime de React (187 KB) queda en `dist/` sin referenciar hasta que exista una isla.

  ReactBits entra como código fuente copiado al repo, no como dependencia: usa `ogl` y
  GSAP directamente, así que no hay lock-in y los componentes son editables.

  Puerto 5212 conservado en `astro.config.mjs` para seguir coincidiendo con el
  `launch.json` de V.O.L.T, pero **`npm run dev` reemplaza al servidor estático.**

### El verificador ahora corre sobre el build

`verificar.py` debe apuntar a **`web/dist`**, no a `web/`. El fuente de Astro no contiene el
HTML final, así que verificar el fuente no prueba nada:

```bash
cd web && npm run build
python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" web/dist --slug btl-de-venezuela
```

**Estado del gate al 2026-08-21:** las tres capas de protección **pasan** en el HTML
generado. Quedan dos violaciones abiertas que el diseño final tiene que resolver:

| Violación | Qué exige |
|---|---|
| `[pie]` | El pie necesita 4 o más enlaces: navegación completa y contacto real, no una línea de texto |
| `[a11y]` | Ningún objetivo táctil declara `min-height`/`min-width`. El mínimo es 44px (Apple HIG); Material pide 48 |

Más un aviso: todavía no hay ningún media query, así que el responsive está sin verificar.
- **Legales / compliance — bloqueantes, no cosméticas:**
  1. `<meta name="robots" content="noindex, nofollow">` en **cada** página.
  2. Descargo al final: *"Demostración no oficial preparada por oito"* / *"no es el sitio
     oficial"*.
  3. Si se publica en dominio propio: `robots.txt` con `Disallow: /` y cabecera
     `X-Robots-Tag: noindex`.
  4. Sin rayas largas (—) en el texto visible.

  Verificación obligatoria antes de tocar o publicar:

  ```bash
  python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" demo --slug btl-de-venezuela
  ```

- **De contenido:** el cliente **no ha entregado nada**. Todo el contenido de la demo salió
  de información pública. No se inventan cifras, casos, testimonios ni logos de clientes.

## Material disponible

- **Assets de marca:** ninguno entregado por el cliente. La demo no tiene logos ni
  fotografía propia — sólo `gsap.min.js` y `ScrollTrigger.min.js` en `demo/assets/`.
- **Contenido:** el texto actual de la demo (servicios, 3 unidades, 10 áreas, oficinas
  Caracas/Miami, redes sociales, WhatsApp). Origen: información pública. Sin imágenes.
- **Referencias que dio el cliente:** ninguna.

## Decisiones abiertas

| Pregunta | Quién decide | Bloquea a |
|---|---|---|
| **¿Cuáles son las URLs de las webs de referencia?** | Sebastián (ya las tiene) | **Todo.** Sin ellas no hay dirección visual, y todo lo demás espera |
| **¿Qué exactamente pidieron de elementos, logos y tipografía?** | Sebastián (estuvo en la reunión) | El bloque de ajustes obligatorios |
| ¿BTL entregó por fin logos y assets, o siguen pendientes? | Elías Asapchi | Poder ejecutar los ajustes de logo |
| ¿Cuál es el segundo proyecto en juego? | Sebastián | Calibrar cuánto invertir aquí |
| ¿Hay fecha de entrega comprometida? | Sebastián / Elías | Priorizar ajustes vs. ambición estética |
| ¿Se mantiene la arquitectura de 4 páginas o cambia? | Sebastián | `CONTENT.md`, estructura del rediseño |
| ¿Se inventaría el sitio real de BTL para contrastar? | Sebastián | `CONTENT.md` |
| ¿Esto sigue siendo demo protegida, o pasa a ser el sitio real? | Sebastián / Elías | Si las 3 capas de protección siguen aplicando |

> **Resuelta el 2026-08-21:** la identidad visual **no se preserva tal cual**. Las
> referencias del cliente marcan la dirección, así que el camino es el flujo *new-work* de
> `impeccable`, no `/impeccable document`. La paleta y tipografía actuales pasan a ser
> punto de partida, no restricción — y de hecho la tipografía la pidieron cambiar.

## Decisiones abiertas del rediseño de Directriz (2026-08-28)

Salieron de implementar `PLAN-DIRECTRIZ.md`. Ninguna se resolvió por cuenta propia porque
todas tocan el brief que escribió el cliente o material que no entregó.

| Pregunta | Quién decide | Por qué está abierta |
|---|---|---|
| **Titular de la sección "Nuestro trabajo"** | Sebastián / Elías | El brief no trae copy: esa sección no existía. Ahora mismo el titular repite el kicker |
| **"Manifiesto" pasa a "Nuestra historia"** | Elías | El brief lo titula "MANIFIESTO DE MARCA". El cambio es editorial de oito, no suyo |
| **Séptima entrada en el menú (`#trabajo`)** | Elías | El menú del brief define seis. El portafolio hoy no está en el menú |
| **El vector del logo** | Elías | El PNG tiene los bordes dentados. Se usa a 18px en el hero y a 30px en la barra, donde no se nota, pero cualquier uso grande sí |
| **La fecha del afiche de Karina** | Elías | El arte dice "27 de noviembre, Terraza del CCCT". El texto del brief no la menciona. Hoy no se transcribe a la página: solo se ve dentro del afiche |
| **Coste vertical** | Sebastián | Directriz mide 16.877px en escritorio. Bajó desde 20.494 al compactar Karina y quitar el ritmo de secciones, pero un recorrido es largo por definición |
