# Plan de implementación — Directriz como recorrido continuo

> **Documento histórico, del 2026-08-28.** El 2026-09-01 Directriz pasó a ser la única
> página del proyecto y se renombró: donde este plan dice `web/src/pages/directriz.astro`,
> hoy hay que leer `web/src/pages/index.astro`, y donde dice `styles/directriz.css`,
> `styles/pagina.css`. Las líneas que menciona como intocables están en `web/src/_archivo/`.

**Fecha:** 2026-08-28
**Alcance:** solo `web/src/pages/directriz.astro` y lo que cuelga de ella. **No se toca
Corriente ni ninguna de las cuatro líneas anteriores**, salvo donde este documento lo diga
explícitamente.
**Para:** el agente que implemente. Léelo entero antes de tocar nada.

---

## 0. Antes de empezar

### Lee primero

1. `CLAUDE.md` de la raíz. Las reglas de ahí mandan sobre este plan.
2. `BRIEF-CLIENTE.md`. Es el volcado del Google Doc del cliente y es la fuente del copy.
3. `web/ASSETS.md`. Qué archivos hay y cuáles no.

### Reglas que bloquean

- **Nada inventado.** Ni marcas, ni cifras, ni rótulos de fotos que el cliente no nombró.
  Todo el texto visible que añadas tiene que poder rastrearse a `BRIEF-CLIENTE.md`.
- **Sobre naranja el texto es siempre negro.** Blanco da 2.91:1 y falla.
- **Sin rayas largas en el texto visible.** El verificador bloquea.
- **Las tres capas de protección** (`noindex`, descargo, `robots.txt`) siguen vigentes.
- **PowerShell 5.1 corrompe acentos.** Usa las herramientas de edición o Python escribiendo
  UTF-8. Nunca `Get-Content | Set-Content`.

### Cómo verificar

```bash
cd web && npm run build
python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" web/dist --slug btl-de-venezuela
```

El aviso de "no hay media query" es un falso positivo conocido.

El servidor de desarrollo va en el **puerto 5212** (`cd web && npm run dev`). Si algo se ve
raro y el código parece correcto, **comprueba en qué puerto estás mirando**: un `astro dev`
que sobrevive entre sesiones acumula caché de Vite y lanza errores que no existen en el
código. Síntoma típico: `TypeError: _jsxDEV is not a function` y una isla que aparece
vacía. Se arregla matando el proceso, borrando `web/node_modules/.vite` y `web/.astro`, y
relanzando.

### Trampas ya pagadas, no las repitas

- `backdrop-filter` en una barra fija + una marquesina animada **congela el render**.
- El atributo `media` en `<source>` dentro de `<video>` no funciona.
- El subconjunto latin de Anybody **no trae U+2192 (→)**. Las flechas van en SVG.
- `import.meta.url` no sirve para resolver rutas en el build: Vite empaqueta el módulo bajo
  `dist/`. Ver el comentario en `web/src/utils/media.ts`.
- Una isla `client:visible` que pinte su contenido **solo dentro de un efecto** sale vacía
  del build. Si añades islas, que su primer render ya traiga el contenido.

### Estado de partida

Directriz mide unos **20.500px** de alto en escritorio a 1440px. Las secciones, en orden:

| # | Marcador | Qué es |
|---|---|---|
| 1 | `header.cab` | Barra fija: marca + CTA |
| 2 | `MenuEscalonado` | Menú lateral, panel naranja |
| 3 | `section.heroe` | Hero con foto y titular |
| 4 | `div.d-cinta` | Cinta reactiva al scroll, 3 filas |
| 5 | `section.trayectoria` | Las 6 cifras |
| 6 | `section.manifiesto` | Texto + 3 fotos |
| 7 | `section.hito` | Karina + formulario de patrocinio |
| 8 | `section.areas` | Carrusel WebGL arrastrable |
| 9 | `div.d-capitulos` | Los 8 capítulos del recorrido |
| 10 | `section.marcas` | Cinta de 27 nombres |
| 11 | `section.bases` | Caracas y Miami |
| 12 | `section.cierre` | CTA final |
| 13 | `section.pie-cliente` | Pie |

---

## FASE 1 — Correcciones

Son cuatro, todas pequeñas y todas verificadas. Hazlas primero: dejan la página limpia
antes de meter movimiento encima.

### 1.1 La flecha del logo sale dos veces

**Causa confirmada.** No es el PNG, que trae un solo trazo. Son dos logos superpuestos: el
`<img class="cab__isotipo">` de `header.cab` y el que pinta `StaggeredMenu`, cuya cabecera
propia coloca `logoUrl` arriba a la izquierda con `justify-content: space-between`.

**Arreglo.** En `web/src/styles/directriz.css`, junto a las demás reglas
`.tema-directriz .menu-recorrido`:

```css
/* La página ya tiene su marca en la barra. El logo que pinta el componente cae justo
   encima y la flecha del isotipo se ve dos veces. */
.tema-directriz .menu-recorrido .sm-logo { display: none; }
```

**No** quites el `logo=` del componente en el `.astro`: la prop sigue alimentando el estado
abierto del menú.

**Verifica:** a 1440 y a 390, una sola flecha en la esquina superior izquierda.

### 1.2 El titular monta sobre la ficha, no solo sobre la foto

**Causa confirmada.** No es el `border-top`, aunque sea lo que más se ve. Es la rejilla.

`.d-rejilla` tiene doce columnas y colocación automática de filas:

```
fila 1   .d-capitulo__titulo    columnas 1-10  (3-12 en los pares)
fila 2   .d-capitulo__ficha     columnas 1-3   (10-12 en los pares)
fila 2   .d-capitulo__media     columnas 5-12  (1-8  en los pares)
```

El titular baja con `margin-bottom` negativo para morder la foto. Pero ese margen negativo
**encoge la fila 1 entera**, así que sube la fila 2 completa: la media *y* la ficha. La
media es lo que se quería que subiera. La ficha no, y por eso la regla naranja y el
`02 / 08` acaban justo debajo de las letras del titular.

En los capítulos **pares** es peor, porque ahí el titular va alineado a la derecha y la
ficha también está a la derecha: se solapan en el mismo sitio, y encima sobre fondo negro,
sin foto detrás que justifique el cruce.

**Arreglo.** Una sola variable gobierna cuánto monta el titular, y la ficha se compensa
exactamente para que no se mueva. En `web/src/styles/directriz.css`:

```css
.d-capitulo {
  /* Cuánto baja el titular sobre la media. Súbelo para que monte más; la ficha se
     compensa sola y no hay que tocar nada más. */
  --monta: clamp(2.5rem, 5.5vw, 8rem);
}

.d-capitulo__titulo { margin-bottom: calc(var(--monta) * -1); }

/* La ficha deshace el margen negativo del titular y añade su propio aire. Sin esto la
   fila entera sube y la regla naranja aterriza debajo de las letras. */
.d-capitulo__ficha {
  margin-top: calc(var(--monta) + clamp(1.25rem, 2.5vw, 2.5rem));
}
```

Con eso el titular monta **solo sobre la media**, que es lo que se buscaba, y subir el
solape es cambiar un número en un sitio.

**Además, el cliente pidió más solape.** El valor de arriba ya sube el máximo de 4.5rem a
8rem. Ajústalo mirando el resultado, no a ciegas: el límite es que las descendentes del
titular no lleguen a tapar nada de la foto que importe.

**Contraste.** A más solape, más titular sobre imagen. Hoy hay un `text-shadow` en
`.d-capitulo__titulo`. Compruébalo sobre la foto más clara de las doce, que es
`area-comunicacion-01.jpg` (la estación de servicio, cielo azul). Si el titular deja de
leerse, añade un degradado de oscurecimiento **solo en el borde superior de la primera
pieza**, nunca un velo sobre la foto entera:

```css
.d-capitulo__media > :first-child .pieza__caja::after {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 45%;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.55), transparent);
  pointer-events: none;
}
```

**Móvil.** El bloque `@media (max-width: 64rem)` que ya existe pasa la rejilla a una sola
columna. Ahí el titular **no debe montar**: a ese ancho el texto sobre la foto no se lee.
Basta con neutralizar la variable, en vez de repetir las dos reglas:

```css
@media (max-width: 64rem) {
  .d-capitulo { --monta: 0.5rem; }
}
```

Revisa que las reglas de `margin-bottom` del titular que hoy están dentro de ese bloque no
contradigan esto; si lo hacen, quítalas y deja que mande la variable.

**Verifica:** capítulos 1 a 8, a 1440, 768 y 390, y en los dos sentidos de la alternancia
par/impar. El titular monta sobre la foto y **nada** monta sobre la regla naranja, el
`NN / 08`, las viñetas ni el botón.

### 1.3 La flecha del hero no es la del logo

En `web/src/pages/directriz.astro`, `<p class="heroe__firma">` usa `<use href="#alza">`,
que es una flecha diagonal genérica dibujada a mano en el `<symbol>` de la línea 149.

**Arreglo.** Añade un `<symbol id="isotipo">` con el trazo del isotipo de BTL y úsalo en la
firma del hero. El PNG no sirve como símbolo, así que hay dos caminos:

- **Preferido:** si `web/public/marca/btl-provisional.svg` contiene el trazo bueno,
  extrae su `path` y móntalo como `<symbol>`. Compruébalo antes.
- **Si no:** deja el `<img src="/marca/btl-isotipo-512.png">` a 18px de alto dentro del
  `<p class="heroe__firma">`, con `alt=""`, en lugar del `<svg><use></svg>`.

**Ojo:** el PNG es un trazado de mapa de bits con los bordes dentados. A 18px no se nota,
pero **pide el vector** en el próximo contacto con el cliente y anótalo en `ASSETS.md` si
no está ya.

**No cambies** las flechas de `#alza` en el resto de la página: ahí funcionan como icono de
enlace, no como marca.

### 1.4 Fuera los avisos de fontanería

El cliente va a ver esta página. Los avisos que citan rutas de archivo internas
(`claveFormulario`, `src/data/brief.ts`) no son honestidad, son ruido.

**Quita de `directriz.astro`:**

- El `<p class="aviso-vacio">` del formulario de patrocinio ("El formulario todavía no
  envía. Falta la clave de Web3Forms...").
- El `<p class="aviso-vacio">` de WhatsApp en la sección de cierre.

**Conserva** el de la cinta de marcas ("Ranura de logos vacía"), pero **reescríbelo sin
detalle técnico**: que diga que los logos llegan pronto y que mientras tanto van los
nombres. Ese sí es información que el cliente necesita.

**Importante:** esto no rompe la regla de "nada inventado". La regla prohíbe **rellenar**
huecos con material falso, no obliga a explicar la fontanería en pantalla. La cinta sigue
mostrando nombres y no logotipos falsos; el formulario sigue sin enviar hasta que llegue la
clave, y eso hay que decírselo a Sebastián, no pintarlo en la página.

**Deja el botón de WhatsApp inerte** (sin `href` a un número inventado) pero sin el cartel.

---

## FASE 2 — Contenido y estructura

### 2.1 "Manifiesto" pasa a "Nuestra historia"

Toca tres sitios:

- `web/src/data/brief.ts` → `navegacion`, la entrada `{ nombre: 'Manifiesto' }`.
- `web/src/data/brief.ts` → `manifiesto.kicker`, hoy `'FILOSOFÍA DE AGENCIA'`.
- El ancla `#manifiesto` **no se toca**: la usan el menú, la navegación del pie y el enlace
  "Nosotros". Cambiar el id rompería cuatro enlaces.

**Decisión a registrar.** El brief del cliente titula esa sección "MANIFIESTO DE MARCA".
Cambiarlo es una decisión editorial de oito, no del cliente. Déjalo anotado en `BRIEF.md`
bajo decisiones abiertas, para preguntárselo a Elías. **No cambies el cuerpo del texto**,
que sí es suyo.

Propuesta concreta:

- Menú y pie: `Nuestra historia`
- Kicker de sección: `NUESTRA HISTORIA`
- El titular de la sección sigue siendo `Definimos la dirección.`, que es del cliente.

### 2.2 Titular del hero animado, con color por línea

**Referencia:** el hero de `/recorrido/`. Míralo antes de escribir nada
(`web/src/pages/recorrido.astro` líneas 109-114, `web/src/styles/recorrido.css` 307-320,
y el guion en `recorrido.astro` 267-283).

**Mecánica.** Cada línea es un `<span class="d-linea">` con `overflow: hidden` y dentro
otro `<span>` que sube desde `translate3d(0, 105%, 0)` hasta `0`, escalonadas 70ms. El
estado inicial lo pone **el guion, no el CSS**, para que sin JavaScript el titular se vea
entero. Cópiala tal cual: está resuelta y cumple la regla de no animar más que `transform`.

**Sobre ReactBits.** Se revisó lo que hay vendorizado en `web/src/components/bits/`:
`TextPressure` es de puntero, `ScrollReveal` es de scroll, `CountUp` es numérico. **Ninguno
hace una entrada por líneas enmascaradas al cargar.** El catálogo de ReactBits sí tiene
candidatos (`SplitText`, `BlurText`, `ScrollFloat`), pero traerlos significa vendorizar
código nuevo para conseguir algo que la línea Recorrido ya resuelve mejor y sin
dependencias. **Recomendación: usa la mecánica de Recorrido.** Si aun así se quiere probar
ReactBits, `SplitText` es el único que aporta algo distinto (partido por caracteres en vez
de por líneas) y va como decisión aparte, no dentro de este plan.

**Lo que sí añade Directriz sobre Recorrido.** El eje de ancho de Anybody es la firma de
esta línea. Anima **también** `font-stretch` de 80% a 150% en la misma transición. Es un
gesto que Recorrido no tiene y que hace la entrada inconfundiblemente de Directriz.

```
línea 1  "Haciendo que las cosas"   sólido, --papel, ancho 150%
línea 2  "pasen."                   contorno (-webkit-text-stroke 1px --papel), ancho 78%
                                    y desplazada a la derecha
```

El titular del brief es `Haciendo que las cosas pasen.` Pártelo en dos líneas en el
`.astro`, **no toques `marca.titular` en `brief.ts`**: ese dato lo consume Corriente
también.

Añade una tercera línea con `marca.direccion` (`Definimos la dirección.`) en naranja
`--fuego`, a tamaño menor, que hoy vive en `.heroe__firma`. Así el hero queda con las tres
voces de la paleta, como Recorrido.

**Accesibilidad:** el `<h1>` debe seguir leyéndose como una sola frase. Los `<span>` van sin
`aria-hidden` y sin texto añadido; si partes una palabra entre líneas, no lo hagas.

**Con `prefers-reduced-motion`:** el guion no registra nada y el titular sale entero.

### 2.3 Cinta: qué producimos

Sustituye `filasCinta` en `directriz.astro`. **Todas las palabras salen de las viñetas de la
sección 7 del brief**, verificables en `BRIEF-CLIENTE.md`:

```
fila 1 (→, velocidad  58, sólido, ancho 145%)
  Eventos corporativos / Activaciones de marca / Stands para ferias

fila 2 (←, velocidad -42, hueca, ancho 62%)
  Publicidad exterior / Arquitectura efímera / Renders 3D

fila 3 (→, velocidad  34, naranja, ancho 108%)
  Instalaciones interactivas / Experiencias de marca / Eventos especiales
```

Separador entre elementos: el mismo que hay hoy, `\u00A0\u00A0/\u00A0\u00A0`. Mantén los
tres tratamientos de ancho que ya están en `.tema-directriz .cinta__pista`: son lo que
distingue esta cinta de la de Corriente.

### 2.4 El carrusel pasa a ser "Nuestro trabajo"

Hoy la sección `#areas` es el carrusel y los capítulos vienen después sin presentación.
Queda así:

**Sección nueva `#trabajo` — "Nuestro trabajo"** (donde hoy está `section.areas`)

- Kicker: `NUESTRO TRABAJO`
- Titular: pendiente de decidir con Sebastián. **No lo inventes.** Hasta que haya uno, usa
  `Nuestro trabajo` como titular y déjalo anotado en `BRIEF.md`. El brief del cliente no
  trae copy para esta sección porque no existía.
- Carrusel con **las 12 fotos de área** (`piezasAreas` ya las calcula; hoy usa
  `soloPresentes(a.galeria)[0]`, cámbialo para que entren **todas** las fotos de todas las
  áreas, no solo la primera de cada una).
- **Sin rótulo debajo de las imágenes.** `CircularGallery` dibuja el texto de `items[].text`;
  pásalo vacío (`text: ''`). Comprueba en `CircularGallery.tsx` que un texto vacío no
  rompe el layout; si lo hace, añade una prop `mostrarTexto` al componente vendorizado y
  documéntalo con un comentario, como ya se hizo con `suave` en `ScrollStack.tsx`.
- Esto además resuelve el choque de rótulos que hoy se ve en las piezas de los extremos.

**Sección nueva de entrada al recorrido — "Áreas de trabajo"**

Entre el carrusel y `div.d-capitulos`, un bloque de presentación:

- Kicker: `ÁREAS DE TRABAJO`
- Titular: `Ocho áreas de trabajo` (es del cliente, sección 6 del brief)
- Debajo, la transición fluida hacia el capítulo 01. Ver 3.4.

El ancla `#areas` se queda en **este** bloque, no en el carrusel, porque es lo que el menú
del cliente llama "Áreas de trabajo". El carrusel recibe `#trabajo`, y hay que añadirlo a
`navegacion` en `brief.ts` **solo si Sebastián lo aprueba**: el menú del brief tiene seis
entradas y añadir una séptima es cambiar el brief.

---

## FASE 3 — El sistema de movimiento

Esta es la fase grande y es el motivo del plan. **Léela entera antes de escribir una línea.**

### 3.0 El principio

El cliente pide que la página "se sienta como una sola sección". Hoy no lo hace, y la causa
es concreta y medible: `.seccion` aplica `padding-block: clamp(4rem, 2rem + 9vw, 9rem)`, que
a 1440px son **144px arriba y 144px abajo**. Entre dos secciones eso son 288px de negro
vacío, siempre iguales, siempre a la misma altura. El ojo lee ese ritmo constante como una
lista de bloques.

Los capítulos del recorrido **no** tienen ese problema porque hacen cuatro cosas que el
resto de la página no hace:

1. No hay línea ni cambio de fondo entre uno y otro.
2. Se solapan con margen negativo, así que el corte nunca cae a la misma altura.
3. El número gigante en paralaje **ya se está moviendo** cuando entra el siguiente.
4. El titular monta sobre la media, cosiendo texto e imagen.

**El trabajo de esta fase es extender esas cuatro reglas a las once secciones restantes.**
No es añadir animaciones sueltas: es quitar los cortes y poner algo que cruce cada frontera.

### 3.1 Matar el ritmo constante

En `web/src/styles/directriz.css`:

```css
/* El relleno uniforme de `.seccion` es lo que hacía que la página se leyera como una
   lista de bloques: 288px de negro idéntico entre cada dos secciones, siempre a la misma
   altura. Cada sección declara el suyo, y ninguna coincide con la anterior. */
.tema-directriz .seccion { padding-block: 0; }

.trayectoria { padding-block: clamp(5rem, 10vw, 11rem) clamp(2rem, 4vw, 4rem); }
.manifiesto  { padding-block: clamp(2rem, 5vw, 5rem)  clamp(4rem, 8vw, 9rem); }
.hito        { padding-block: clamp(3rem, 6vw, 7rem)  clamp(1.5rem, 3vw, 3rem); }
/* etc. Valores distintos, deliberadamente. */
```

Y solapa cada sección con la anterior, como hacen los capítulos:

```css
.trayectoria,
.manifiesto,
.hito,
.marcas,
.bases,
.cierre { margin-top: clamp(-7rem, -5vw, -2rem); position: relative; }
```

**Quita todos los `border-top` entre secciones.** Busca `border-top: 1px solid var(--linea)`
en `directriz.css` y elimina los que separen secciones. Conserva los que dibujan cajas
(tarjetas, fichas, el pie).

### 3.2 Cosedores: algo que cruce cada frontera

Regla: **entre dos secciones consecutivas siempre hay un elemento que pertenece a las dos.**
Elige uno por frontera. No repitas el mismo dos veces seguidas o se vuelve plantilla.

| Frontera | Cosedor |
|---|---|
| hero → cinta | La cinta ya sangra a ancho completo. Añade que la última línea del hero quede parcialmente detrás de la banda. |
| cinta → trayectoria | El kicker "Nuestra trayectoria" sube y queda **medio dentro** de la banda de la cinta, con `z-index` por encima. |
| trayectoria → historia | La última cifra (`+100`) queda a la altura del titular de Historia, en la columna contraria. Un número gigante en contorno, como el de los capítulos, cruzando el límite. |
| historia → Karina | La tercera foto del manifiesto sangra por abajo y entra en la sección de Karina. |
| Karina → nuestro trabajo | El afiche sale por la derecha y el carrusel arranca por debajo de él. |
| trabajo → áreas | El titular "Ocho áreas de trabajo" monta sobre la última fila del carrusel. |
| áreas → capítulo 01 | Ver 3.4. |
| capítulo 08 → marcas | El número "08" en paralaje sigue visible cuando entra el titular de Marcas. |
| marcas → bases | La cinta de nombres pasa por detrás del titular "Hablemos de ejecución". |
| bases → cierre | Sin corte: el cierre comparte fondo y arranca sin kicker propio. |

**Implementación:** `margin-top` negativo + `position: relative` + `z-index` en el elemento
que cruza. Nada de esto necesita JavaScript.

### 3.3 El sistema de animaciones

El cliente nombró la skill de **Emil Kowalski**. Invócala (`emil-design-eng`) antes de
escribir el guion de movimiento y sigue sus criterios. Lo esencial que ya se sabe:

**Reglas duras del proyecto:**

- Anima **solo** `transform`, `opacity`, `clip-path` y `filter`. Nada de `top`, `height`,
  `margin` ni `width`.
- Toda animación de entrada es **de llegada, no de ida y vuelta**: `once: true`.
- `prefers-reduced-motion` desactiva el registro entero y deja todo en su estado final.
- No pongas un efecto en cada elemento. La instrucción de `BRIEF.md` sigue vigente:
  **audaz sí, disperso no.** Efectos grandes en dos o tres momentos firma y silencio
  alrededor.

**Inventario de lo que ya existe y hay que reutilizar, no reescribir:**

| Mecanismo | Dónde vive | Qué hace |
|---|---|---|
| `.sube` → `.visible` | `components/Entradas.astro` | IntersectionObserver único para toda la página, con `data-retraso` para escalonar. **Este es el caballo de batalla.** |
| `[data-marco]` → `.revelado` | guion de `directriz.astro` + CSS | Descubre fotos por `clip-path`. |
| `[data-paralaje]` | guion de `directriz.astro` | Números de capítulo a media velocidad. |

**Lo que hay que añadir**, en este orden de prioridad:

1. **Extender `Pieza.astro` a todas las fotos de la página.** Hoy solo la usan los
   capítulos. El manifiesto y el afiche de Karina siguen siendo `background-image` en
   `<div>`, que no se pueden revelar. Conviértelos a `<Pieza>` y heredan el descubrimiento
   por recorte gratis.

2. **Paralaje suave en toda foto grande.** Un `ScrollTrigger` con `scrub` que mueva la
   imagen dentro de su caja un 8-12% mientras cruza la pantalla. Es lo que hace que una
   página con fotos deje de sentirse estática. Aplícalo con un atributo `data-flota` para
   no acoplarlo a clases.

3. **Titulares que entran por líneas.** El mismo mecanismo del hero (2.2), reutilizado con
   un atributo `data-lineas` en los `<h2>` de trayectoria, historia, trabajo, áreas, marcas
   y bases. **Extrae la lógica del hero a una función compartida** en el guion de la página
   en vez de duplicarla siete veces.

4. **Las cifras.** Ya cuentan (`CifraDirectriz`). Añade que la tarjeta entre desde abajo con
   `.sube` escalonado, que ya está.

5. **Un solo momento de escala.** El intermedio de Recorrido crece mientras cruza la
   pantalla (`recorrido.astro`, guion, punto 3b). Trae ese gesto **una vez** en Directriz,
   en la frase de cierre del manifiesto ("Porque no se trata solo de imaginar el impacto").
   Una vez, no seis.

**Rendimiento.** Vas a tener a la vez: dos marquesinas, un contexto WebGL, ocho paralajes de
número, N paralajes de foto y una capa de fondo. Antes de dar la fase por buena:

- `contain: content` en toda banda que se mueva sin parar.
- `will-change` **solo** en lo que se está animando de verdad, nunca en reposo.
- Mide con las DevTools que el scroll se mantiene en 60fps a 1440px. Si no, lo primero que
  cae es el paralaje de fotos, no el de los números.

### 3.4 La entrada al recorrido

Es la frontera más importante porque es donde el cliente ya reconoce el efecto que quiere.

1. El bloque "Áreas de trabajo" (2.4) ocupa una pantalla, con el titular entrando por
   líneas y **sin nada más**: kicker, titular, y aire.
2. El número `01` del primer capítulo empieza a aparecer **antes** de que el titular del
   bloque de entrada salga de pantalla. Se consigue con el `margin-top` negativo del
   `div.d-capitulos` y el paralaje que ya está registrado.
3. Sin línea, sin cambio de fondo, sin kicker repetido en el capítulo 01.

---

## FASE 4 — Karina compacta con formulario en modal

### El problema

Hoy la sección mide unos 1.850px porque el formulario de siete campos vive desplegado en la
página. Rompe el ritmo y es la única sección con un formulario a la vista.

### La forma nueva

Una sola pantalla, dos columnas:

- **Izquierda:** el afiche (`/obra/karina-hito.jpg`), entero. **Es arte gráfico, no una
  foto:** trae la tipografía del espectáculo y la fecha. Va con `background-size: contain` o
  como `<img>` con `object-fit: contain`, **nunca recortado ni con texto encima**.
- **Derecha:** kicker, categoría, titular, los dos párrafos del brief y **un solo botón**:
  `QUIERO PATROCINAR`.

Al pulsar, se abre un **modal** con el formulario de siete campos.

### El modal

- Usa `<dialog>` nativo con `showModal()`. No traigas una librería.
- Cierre por: botón, tecla `Escape` (gratis con `<dialog>`) y clic en el fondo.
- **Foco:** al abrir, al primer campo. Al cerrar, de vuelta al botón que lo abrió.
- `<dialog>` ya atrapa el foco. No escribas una trampa de foco a mano.
- **Sin JavaScript el modal no abre.** Solución: que el botón sea un `<a href="#patrocinio">`
  apuntando a un `<section id="patrocinio">` con el formulario, colocado justo antes del
  pie, y que el guion lo convierta en modal al cargar. Así la página sigue siendo usable
  sin JS y no se pierde el formulario.
- Animación de entrada: opacidad y un `translateY` corto. Consulta `emil-design-eng` para la
  curva y la duración; el patrón de modal es exactamente su territorio.
- El `::backdrop` va en negro al 70%. **Nada de `backdrop-filter`.**

### Lo que se conserva

- Los siete campos exactos del brief: Nombre / Empresa / Cargo / Teléfono / Correo / ¿Cómo
  quieres participar? / Cuéntanos sobre tu marca.
- El `<input type="checkbox" name="botcheck" class="oculto-visual">` (trampa de bots de
  Web3Forms).
- Los `min-height: 48px` de los campos y el `width: 100%` / `min-width: 0` que arreglaron el
  desborde a 320px. **No los quites.**
- El botón de envío sigue `disabled` mientras `claveFormulario` esté vacía, pero **sin el
  cartel explicativo** (ver 1.4).

---

## FASE 5 — El fondo

Elegido: **grano + halo lento**. Sin WebGL y sin dependencias, porque la página ya tiene un
contexto WebGL en el carrusel y dos marquesinas animadas, y `CLAUDE.md` documenta un
congelado de render por acumular capas animadas.

**Dos capas, las dos en `Base.astro` o en un componente propio, detrás de todo:**

1. **Grano.** Un SVG `feTurbulence` en `background-image` como data URI, `opacity` entre
   0.03 y 0.05, `position: fixed`, `inset: 0`, `pointer-events: none`,
   `z-index: 0`. Estático, no animado: un grano que se mueve es ruido literal y cansa.

2. **Halo.** Un `radial-gradient` naranja muy tenue (`rgba(237, 118, 32, 0.06)` como
   máximo), grande, `position: fixed`, que se desplace despacio con el scroll mediante una
   sola variable CSS actualizada desde el `ScrollTrigger` que ya existe. Un `translate3d`,
   nada más.

**Comprobaciones obligatorias:**

- El contraste del texto **no puede bajar** de donde está. Mide `--papel` sobre el fondo con
  el halo encima en el punto de máxima intensidad. Si baja de 4.5:1, reduce la opacidad.
- Con `prefers-reduced-motion`, el halo se queda quieto. El grano se queda, que no se mueve.
- El halo **no** debe pasar por delante de ninguna foto ni del panel del menú.

---

## Orden de trabajo

Cada fase termina con build + verificador + revisión a 1440, 768 y 390. **No acumules dos
fases sin verificar.**

| Orden | Fase | Por qué ahí |
|---|---|---|
| 1 | Fase 1 completa | Son bugs. Arreglarlos después de meter movimiento es mucho más caro. |
| 2 | Fase 4 (Karina) | Quita ~1.200px y cambia el ritmo de la página. Hay que hacerlo **antes** de calibrar los solapes de la fase 3. |
| 3 | Fase 2 (contenido) | El texto define la altura de cada bloque, y la altura define el solape. |
| 4 | Fase 3.1 y 3.2 | La estructura del solape. Sin animación todavía. |
| 5 | Fase 3.3 y 3.4 | El movimiento, encima de una estructura ya estable. |
| 6 | Fase 5 (fondo) | Lo último: es una capa, no debe condicionar nada. |

---

## Verificación final

```bash
cd web && npm run build
python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" web/dist --slug btl-de-venezuela
```

Además, y esto no lo cubre el verificador:

- [ ] **Sin desborde horizontal** a 320, 390, 768, 1024 y 1440. Mide
      `document.documentElement.scrollWidth` contra `clientWidth`, no lo mires a ojo.
- [ ] **Objetivos táctiles** de 44px mínimo. Los conocidos y aceptados como excepción son
      los enlaces en línea dentro de un párrafo (WCAG 2.5.8 los exime).
- [ ] **Sin JavaScript**: el titular del hero se ve entero, las fotos se ven enteras, el
      formulario existe y es usable, las cifras muestran su número.
- [ ] **Con `prefers-reduced-motion`**: nada se mueve y todo está en su estado final.
- [ ] **En los ocho capítulos**, el titular monta sobre la foto y nada monta sobre la regla
      naranja ni sobre el texto de la ficha. Compruébalo en un capítulo impar y en uno par:
      la alternancia cambia de lado el titular y la ficha a la vez, y el par es el que
      falla.
- [ ] **Sin errores de consola** en las dos líneas.
- [ ] **60fps** al bajar la página entera a 1440.
- [ ] Corriente y las cuatro líneas anteriores **siguen funcionando**. Los cambios en
      `brief.ts` y en cualquier componente de `bits/` las afectan.

---

## Decisiones que quedan abiertas para Sebastián

Anótalas en `BRIEF.md`, no las resuelvas por tu cuenta:

1. **Titular de "Nuestro trabajo".** El brief del cliente no trae copy para esa sección.
2. **"Manifiesto" → "Nuestra historia"** contradice el título que puso el cliente.
3. **Séptima entrada en el menú** (`#trabajo`). El brief define seis.
4. **El vector del logo.** El PNG tiene los bordes dentados.
5. **La fecha del afiche de Karina** (27 de noviembre, Terraza del CCCT) aparece en el arte
   pero no en el texto del brief. Si va a la página, hay que confirmarla.
6. **El coste vertical.** Directriz mide ya 20.500px. La fase 4 quita ~1.200 y la fase 3 no
   añade altura, pero la página seguirá siendo larga. Es el precio del recorrido.
