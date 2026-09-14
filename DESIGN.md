# DESIGN.md — pendiente

> **Este archivo está vacío a propósito. No lo llenes a mano ni improvisando.**

`DESIGN.md` es la autoridad visual del proyecto: tokens de color, escala tipográfica,
espaciado, carácter de los componentes, motion. Todo el trabajo de UI se mide contra él.
Precisamente por eso no lo escribe un scaffold — lo escribe `impeccable`, que corre una
entrevista real, deriva el sistema del producto y emite el archivo siguiendo el
[spec oficial de DESIGN.md](https://github.com/google-labs-code/design.md): frontmatter
YAML con tokens legibles por máquina, más las secciones canónicas en orden fijo.

## Cómo llenarlo

**Paso 1 — siempre primero:**

```
/impeccable init
```

Escribe `PRODUCT.md` con la verdad de producto: quién es el usuario, qué hace el producto,
qué lo diferencia, qué restricciones son durables. No toca nada visual, a propósito — el
sistema visual se deriva del producto, no al revés.

**Paso 2 — según el caso:**

- **Se conserva la identidad actual de la demo:**

  ```
  /impeccable document
  ```

  Extrae `DESIGN.md` del código existente: tokens reales, tipografía real, componentes
  reales. Es lo correcto si el rediseño preserva el look actual y cambia la ejecución.

- **La identidad visual se reemplaza por completo:**

  ```
  /impeccable
  ```

  Describe qué quieres rediseñar y entra al flujo *new-work*: deriva direcciones visuales
  del mundo cultural de la audiencia, te presenta opciones materialmente distintas, y
  escribe el `DESIGN.md` nuevo con la que elijas.

**Aplica el segundo.** Decidido el 2026-08-21 tras la reunión: el cliente envió sitios de
referencia y pidió cambiar la tipografía, así que la identidad se reencuadra. `/impeccable
document` serviría para preservar, y aquí no se preserva.

**Pero antes de correr nada, faltan dos insumos** (ver `BRIEF.md` → Decisiones abiertas):

1. **Las URLs de las webs de referencia.** Son el brief estético real. Sin ellas, el flujo
   *new-work* va a proponer direcciones que no tienen nada que ver con lo que el cliente ya
   demostró que le gusta.
2. **El detalle de qué pidieron sobre elementos, logos y tipografía.**

Con las referencias en mano, el orden recomendado es: extraer su sistema de diseño primero
(`firecrawl-website-design-clone` o `/impeccable extract` sobre cada una), y recién entonces
entrar al *new-work* con esa evidencia como insumo. La skill `frontend-design` gobierna la
decisión estética: úsala para que la dirección no termine siendo un default disfrazado.

## Mientras tanto

Cualquier decisión de UI que se tome antes de que este archivo exista se está inventando
el criterio, y se va a rehacer. Si necesitas avanzar igual, deja el trabajo aparte y anota
aquí abajo qué asumiste, para que el `DESIGN.md` real lo confirme o lo tumbe.

### Sistema visual que existe hoy en la demo

No es autoridad — es evidencia. Es lo que `/impeccable document` leería si se decide
preservar la identidad. Sale de `demo/estilo.css`:

| Token | Valor | Rol aparente |
|---|---|---|
| `--tinta` | `#0B0B0C` | Fondo base, casi negro |
| `--sup` | `#141416` | Superficie elevada |
| `--sup2` | `#1C1C20` | Superficie 2 |
| `--linea` | `#2E2E33` | Bordes |
| `--papel` | `#F1F1EF` | Texto principal sobre oscuro |
| `--tenue` | `#9C9C98` | Texto secundario |
| `--fuego` | `#E27B34` | Acento primario (naranja) |
| `--brasa` | `#B45F22` | Acento oscuro |
| `--display` | `'Anton', Impact, sans-serif` | Titulares |
| `--texto` | `'Epilogue', 'Trebuchet MS', sans-serif` | Cuerpo |
| `--ancho` | `min(92rem, 100% - 2.5rem)` | Contenedor |
| `--paso` | `clamp(1rem, 0.6rem + 1.8vw, 2rem)` | Escala de espaciado |
| `--curva` | `cubic-bezier(0.22, 1, 0.36, 1)` | Easing de salida |

Motion actual (`demo/movimiento.js`, GSAP + ScrollTrigger): hero con scroll pinneado,
listas en carrusel y marquesina.

### Supuestos provisionales

Las tres variantes de `web/` se construyeron el 2026-08-21 **antes** de que exista este
documento, por decisión explícita de Sebastián: BTL no había entregado insumos y no tenía
sentido bloquear el avance. Son una **demostración de mecánica**, no una propuesta de
identidad visual.

Lo que asumieron, y que este `DESIGN.md` debe confirmar o tumbar:

| Supuesto | Por qué se asumió | Riesgo si se tumba |
|---|---|---|
| Paleta heredada de la demo (tinta / fuego / papel) | Instrucción explícita: "no importa que usemos los mismos colores" | Bajo. Los tokens están centralizados en `web/src/styles/base.css` |
| Anton + Epilogue | Ídem. **Pero el cliente pidió cambiar la tipografía**, así que esto se cae casi seguro | Medio. Cambiar la familia altera el ritmo de toda la página |
| Modo del visitante: Persuade | Es una landing de captación, no un portafolio navegable | Bajo |
| Estructura de secciones por variante | Derivada de `REFERENCIAS.md` | Es justamente lo que el cliente debe elegir |
| Ranuras de portafolio vacías y declaradas | `CLAUDE.md` prohíbe inventar marcas | Ninguno. Es una regla, no un supuesto |

**Anton se está cargando desde Google Fonts con Impact como respaldo.** El piso de calidad
de `impeccable` pide alojar la fuente en el proyecto y prohíbe que una tipografía del
sistema sea la voz de display. Cuando se decida la tipografía real, hay que alojarla.

### Lo que el trabajo ya reveló y este documento debe resolver

- **Los relojes Caracas / Miami marcan la misma hora** de marzo a noviembre, porque las dos
  ciudades están en UTC-4 la mayor parte del año. Se resolvió mostrando el desfase
  (`GMT-4`) debajo de cada uno. Queda la pregunta de diseño: si el momento firma debe
  apoyarse en un dato que la mayor parte del año no muestra diferencia.
- **La escala tipográfica se consolidó a 0.75 / 0.875 / 1 / 1.125 rem.** Había seis pasos
  casi idénticos, que es ruido, no jerarquía.
- **`--brasa` no sirve como fondo de texto:** ni `--papel` (4.0:1) ni `--tinta` (4.3:1)
  alcanzan el piso AA de 4.5:1 sobre ese color. Se usa sólo como acento, nunca como
  superficie con texto encima.


## Los archivos de marca que BTL entregó (2026-08-30)

Cuatro carpetas de Drive: ELEMENTOS, LOGO, TIPOGRAFIA y ALIADOS. Aplicadas **solo a
Directriz**; las otras cinco líneas siguen como estaban.

| Archivo | Dónde quedó | Para qué |
|---|---|---|
| `carpeta btl-04.png` | `public/marca/btl-trazo.png` | El logo. Es el trazo de pincel naranja, sin nombre. Sustituye a `btl-isotipo-512.png` en cabecera, hero, menú y pie |
| `FONDOOO.png` | `public/obra/hero-audiencia.jpg` | El fondo del hero. Audiencia en contraluz con halo naranja. Sin pie ni atribución: es una imagen de la carpeta de marca, no un evento documentado de BTL |
| `trama btl-17.png` | `public/marca/trama.png` | Trama de pincel, blanco a opacidad muy baja. Textura de fondo de la sección de marcas |
| `btl frase-02/03.png`, `FRASE btl-03/04.eps` | `referencias/marca/` | Referencia de la frase. **No se publican**: el hero la reconstruye como texto |
| `Black Cluster DEMO.otf`, `HeadingNowTrial-*.ttf` | `public/fuentes/*.woff2` | La tipografía institucional |
| 27 logos de ALIADOS | `public/marca/aliados/` | La marquesina de marcas aliadas |

### La frase va como imagen (2026-09-01)

El cliente entregó "HACIENDO / QUE LAS COSAS / PASEN" en PNG y EPS. **Hasta el 2026-09-01
el hero la reconstruía con las tipografías; ahora pinta el PNG del cliente.** El motivo es
el de la sección de abajo: las tipografías que tenemos son de evaluación y no dibujan igual
que la marca, así que recomponerla daba una frase parecida pero no la suya.

- **Archivo:** `web/public/marca/btl-frase.png`, que es `btl frase-03.png` recortada a su
  contenido (1638 x 1552, 111 KB).
- **La 03 y no la 02.** La 02 lleva "HACIENDO QUE LAS COSAS" en negro, para fondo claro. La
  03 lo lleva en blanco, que es lo que pide este hero. Las dos quedan en
  `referencias/marca/`.
- **Recortar sí, reducir no.** Bajarla a 1200 px de ancho la dejaba en 139 KB, más pesada
  que el original: el remuestreo introduce degradados donde había bordes limpios y el PNG
  los comprime peor.
- **Sigue siendo el `<h1>`.** El texto va en el `alt`, así que ni el buscador ni un lector
  de pantalla pierden nada. Y si el archivo desaparece del disco, `hayMedia` devuelve el
  hero a la versión compuesta con tipografía, que sigue escrita en la página.
- **Sin entrada animada.** Llevaba una y el verificador la bloqueó: un fotograma que arranca
  en `opacity: 0` deja el titular dependiendo de que la animación corra. Además es el
  elemento más grande del primer pintado.

**Cuando lleguen las tipografías de pago se puede volver a texto**, que escala mejor y no
pesa. Mientras tanto, el archivo del cliente es la única forma de que la frase sea la suya.

### BLOQUEO: las tipografías son versiones de evaluación

Ninguna de las dos está licenciada para servirse en una web pública.

- **Heading Now Trial** (Zetafonts). Además de no estar licenciada, **los diez dígitos
  están sustituidos por un glifo con la leyenda "TRIAL ONLY / ZETAFONTS.COM"**. Se vio en
  la cinta del hero, donde el 3 de "Renders 3D" salía como el cartel. El corte woff2
  excluye `U+0030-0039` y los dígitos caen a Anybody, declarada bajo el mismo nombre de
  familia y acotada a ese rango. Es un apaño de maquetación, no una solución.
- **Black Cluster DEMO** (Hanoded / David Kerkhoff). Sin marca de agua, pero con 134
  glifos y sin `¿` ni `¡`. Solo se usa para "PASEN".

**Antes de publicar hay que pedirle a Elías la licencia web de las dos, o comprarla.** Con
la licencia: rehacer el corte de HeadingNow incluyendo los dígitos y borrar la declaración
de Anybody en `fuentes.css`.

#### Y además no son exactamente las de la marca (2026-09-01)

El equipo dijo que la letra de la página "se parece pero no es la misma". Tienen razón, y
la tabla de nombres de los propios archivos que servimos lo explica:

| Archivo servido | Nombre interno real |
|---|---|
| `headingnow-400.woff2` | **Heading Now Trial 54** Regular |
| `headingnow-700.woff2` | **Heading Now Trial 56** Bold |
| `blackcluster.woff2` | Black Cluster **DEMO** Regular, 135 glifos |

Dos cosas, las dos heredadas de la carpeta TIPOGRAFIA del cliente:

1. **Son las versiones de evaluación**, no las de pago. Una trial de Zetafonts no es el
   mismo dibujo terminado que la familia comprada.
2. **Están mezclados dos anchos distintos.** Heading Now es una superfamilia numerada por
   ancho; el corte regular que llegó es el **54** y el bold es el **56**. La página cambia
   de ancho al cambiar de peso, y eso solo se percibe como "parecida pero rara".

**Lo que hay que pedirle a Elías**, y es más preciso que "mándame la tipografía":

> Los archivos de Heading Now **de pago**, en **un solo ancho** (dinos cuál número usan:
> 54, 56, u otro) con los pesos regular y bold, y **Black Cluster completa**, no la DEMO.

Los originales no están en el repositorio: `referencias/` está vacía y solo quedaron los
`.woff2` derivados. Al llegar los nuevos, conviene guardar los `.otf`/`.ttf` ahí.

### Consecuencia de diseño: se cae la jerarquía por ancho

Directriz estaba montada sobre el eje de ancho de Anybody: cuanto más importaba algo, más
ancha era la letra. HeadingNow **no es variable** y los dos cortes que llegaron, 54 y 56,
tienen la misma anchura (`usWidthClass` 5 en los dos, la H mide 0.523 y 0.517 em). El eje
no existe. Las veintiuna declaraciones de `font-stretch` de `directriz.css` se quitaron y
la jerarquía pasa a peso, tamaño e interletraje. La cara ya es condensada de fábrica, así
que el carácter se mantiene; lo que se pierde es la gradación continua.

### Los logos aliados: blanco plano sobre el negro, color bajo el puntero (2026-08-31)

El brief pedía escala de grises que se enciende al pasar el puntero. Hasta el 2026-08-31 no
se aplicaba: cada logo iba sobre una placa clara y lo que respondía al cursor era la placa.
Sebastián eligió retirarla. Veintisiete tarjetas blancas pesaban más que el titular de la
sección y convertían la franja en el bloque más ruidoso de una página negra.

Ahora los logos van sin fondo, en blanco plano al 72% de opacidad, y recuperan su color
entero al pasar el puntero. El blanco se consigue con `brightness(0) invert(1)`, que aplasta
el archivo a un tono conservando el canal alfa: no se toca el archivo ni se repinta la marca,
y la lectura fiel está a un cursor de distancia.

**Once de los 27 no se tiñen.** Aplanar a un solo color no borra el fondo: borra todo dibujo
interior. Una marca que sea una forma maciza con el nombre PINTADO dentro (la cinta de
Cardenal, la de Toronto, el círculo de Regional) queda como una mancha con silueta, porque el
nombre no estaba recortado en el canal alfa. Esas once se muestran como llegaron. La lista
vive en `logosEnColor` de `web/src/data/brief.ts` y se comprobó una por una sobre una hoja de
contacto con los 27 teñidos, no por regla automática: una medición previa marcaba también a
Morena, Zulia y KitKat, y las tres aguantan. Coca-Cola, Galletas Caledonia y Malta Morena
traen bloque de color propio y se leen bien sobre el negro: los dos rojos pasan por tarjeta de
marca y el negro de Malta Morena se funde con la página.

La cinta además se desvanece en negro en los dos extremos en vez de cortarse contra el borde
de la pantalla, y se detiene mientras el puntero está encima.

**PENDIENTE, pedirle a Elías: el logo de Farmatodo sin fondo.** Es el único archivo que no
resuelve ninguno de los dos tratamientos. No trae un bloque de color de marca sino un fondo
blanco de foto: teñido queda como un rectángulo blanco a secas, y sin teñir es un rectángulo
blanco irregular sobre el negro. Hoy va sin teñir, que es lo menos malo. En cuanto llegue el
archivo con transparencia se sustituye y no hay que tocar código.


## El número de capítulo de las áreas usa otra tipografía

Los números gigantes que quedan detrás de las fotos de las ocho áreas
(`.d-capitulo__numero`) van en **Big Shoulders Display 900**, no en la tipografía de la
página. Siempre fueron texto contorneado, nunca un SVG: relleno transparente y
`-webkit-text-stroke`.

El motivo del cambio es que ese modo dibuja el perfil de **todos** los contornos del glifo,
también los que en un relleno normal quedan tapados unos por otros. En Anybody, que es la
que sirve los dígitos de la página, el remate del 6 se enrolla sobre el asta y el contorno
se cruza consigo mismo: el número sale como un garabato. Pasa en todos los pesos de la
familia. Big Shoulders resuelve el 6 con un contorno cerrado, es igual de estrecha y alta,
y ya estaba alojada.

Aquí el número es una marca de agua, no texto de marca, así que no tiene que ser la
tipografía de BTL. **Si algún día se cambia, la prueba es poner un 6 grande contorneado y
mirar si el trazo se cruza.**
