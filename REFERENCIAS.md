# Referencias del cliente — análisis

Los cuatro sitios que BTL de Venezuela envió el 2026-08-21. Este documento es **evidencia
para `DESIGN.md`**, no autoridad: describe qué hacen las referencias, no qué vamos a hacer
nosotros.

**Fecha del análisis:** 2026-08-21
**Método:** fetch del HTML + scrape del contenido renderizado. **No se revisó el motion en
vivo con navegador** — las notas de animación se infieren del stack y la estructura, y
conviene confirmarlas mirando los sitios.

| Sitio | Qué es | Stack |
|---|---|---|
| [experiencenve.com](https://experiencenve.com/) | NVE Experience Agency — agencia de experiencias, LA/NY/Londres | WordPress + jQuery + Foundation + Owl Carousel + Motion UI |
| [rga.com](https://www.rga.com/) | R/GA — consultora creativa, marcas y producto digital | Next.js + Craft CMS |
| [jackmorton.com](https://jackmorton.com/) | Jack Morton — agencia experiencial global, 85 años | WordPress + jQuery + lazyload |
| [antfood.com](https://www.antfood.com/) | Antfood — estudio de audio y sonic branding, NY/São Paulo/Ámsterdam | Nuxt + Sanity + Swiper + Lottie |

Tres de las cuatro son competencia directa o par aspiracional de BTL. La cuarta (Antfood)
es de otro rubro pero es la más ambiciosa en ejecución.

---

## El hallazgo principal

**Ninguna de las cuatro es espectacular por su tecnología.** Dos corren sobre WordPress con
jQuery. Ninguna usa WebGL, Three.js ni shaders. NVE usa Owl Carousel, una librería de 2013.

Lo que las hace verse caras es otra cosa:

1. **El trabajo real, mostrado grande.** Las cuatro son, estructuralmente, un portafolio.
   NVE muestra 11 proyectos con cliente y nombre. Jack Morton, 15. Antfood, 7. R/GA, 4.
   Cada pieza lleva marca reconocible: Netflix, Nike, Disney, Google, Amazon, Pinterest.
2. **Video y fotografía a sangre completa**, no ilustración ni gradientes.
3. **Una sola frase de posicionamiento** donde una web común pondría una lista de servicios.
4. **Contención.** Poco efecto, muy bien ejecutado, con mucho aire.

**La demo de BTL ya tiene más maquinaria de animación (GSAP + ScrollTrigger) que NVE o Jack
Morton.** La brecha con las referencias no es técnica. Es de contenido y de disciplina.

### La tensión que hay que resolver

El ADN estructural de las cuatro referencias es *mostrar el trabajo*. **BTL hoy no tiene ni
una imagen en la demo, ni un caso, ni un logo de cliente.** Se puede construir el chasis con
placeholders, pero una landing cuya dirección depende de fotografía se juzga mal sin
fotografía.

La buena noticia: BTL es una agencia BTL. **Tienen fotos de activaciones y eventos** — es
literalmente su negocio. El pedido más valioso que se les puede hacer no son los logos: son
**8 a 12 fotos de activaciones con el nombre del cliente y una línea de qué se hizo.** Eso
es lo que convierte la landing de plantilla a portafolio.

---

## Patrones comunes a las cuatro

Esto es lo replicable, y no requiere assets del cliente para prototiparse:

| Patrón | Dónde aparece | Nota para BTL |
|---|---|---|
| **Hero a sangre con video + una frase manifiesto** | Las cuatro | NVE: *"The right moment will transform someone forever."* Jack Morton: *"One partner. Endless possibilities."* Ninguna abre con lista de servicios |
| **Índice de trabajo numerado** | NVE (01–011), Antfood (01–07) | Da sensación de catálogo y volumen |
| **Carrusel horizontal arrastrable** | Las cuatro | Antfood lo etiqueta literalmente *"Drag"* |
| **Marquesina / ticker infinito** | NVE (servicios, varias filas en direcciones opuestas), Antfood (*"Heard 2B+ times a day"* y logos de clientes) | La demo de BTL **ya tiene marquesina**. Es el patrón que más barato sale y más rinde |
| **Taxonomía de capacidades expandible** | R/GA (7 áreas, cada una con subservicios y un caso dentro) | **La respuesta directa al problema de las "10 áreas de trabajo" de BTL** |
| **Sección de noticias / insights** | Las cuatro | R/GA fecha en formato `2025.12.17` |
| **Eyebrow apilado sobre el titular** | NVE (*Since 2005 / NVE EXPERIENCE AGENCY / We Believe*) | Barato y da textura editorial |

---

## Firmas propias de cada una

Lo que hace única a cada referencia. Estas son las que distinguen una variante de otra:

### NVE — el catálogo cultural

- Hero con video y botón Play explícito.
- Eyebrow de tres líneas antes del manifiesto.
- Carrusel de trabajo numerado con **cliente arriba, título grande, "Explore" abajo**.
- **Marquesina de servicios en múltiples filas moviéndose en direcciones opuestas**, con
  separadores `///`. Cinco servicios repetidos en desorden. Es su momento más memorable.
- Cierra con cultura interna y carreras.

### R/GA — el sistema

- La más contenida de las cuatro. Casi sin motion.
- **Acordeón de capacidades:** 7 áreas, cada una con su párrafo, su lista de subservicios y
  **un caso de estudio embebido** (Google/Android, Stone Island, Samsung, Moncler).
- Trabajo reducido a 4 piezas, no 15. Cura en vez de acumular.
- Noticias con fecha en formato numérico.
- CTA de carreras con **conteo en vivo**: *"9 open roles"*.

### Jack Morton — el caso único

- **Un solo proyecto héroe grande** (Amazon / CES 2026) antes de cualquier carrusel.
- Después sí, carrusel largo de 15 experiencias.
- Manifiesto largo dividido en párrafos cortos, con la historia de 85 años como prueba.
- Insignia de premio como sello de autoridad.
- Detalle de accesibilidad honesto: el carrusel trae un enlace *"saltar el carrusel"*.

### Antfood — la experiencia

La más ambiciosa, y la que más ideas transplantables tiene:

- **Hero con video, control de play/pausa, timecode `00:00` y toggle de sonido on/off.**
- **Relojes en vivo de las cuatro oficinas** (Nueva York, São Paulo, Ámsterdam, Los
  Ángeles), con la hora corriendo.
- Ticker de reivindicación: *"Heard 2B+ times a day"*, repetido.
- **Muro de imágenes** de cultura interna — más de 20 fotos en mosaico.
- Carrusel de artículos arrastrable.
- Marquesina de logos de clientes (el set duplicado, técnica clásica de loop infinito).
- Manifiesto largo, terminando en *"Welcome to the Age of Audio."*

**Los relojes de Antfood son el mejor hallazgo para BTL:** BTL ya tiene el bloque *"Dos
oficinas, un mismo equipo — Caracas y Miami"*. Dos relojes en vivo convierten un dato
muerto en un detalle que se siente vivo, y **no requiere ningún asset del cliente.**

---

## Qué se puede construir ya, sin esperar assets

Ordenado por relación valor/esfuerzo:

1. **Relojes en vivo Caracas / Miami** — el bloque de oficinas ya existe. Cero assets.
2. **Marquesina de las 10 áreas**, varias filas en direcciones opuestas al estilo NVE. El
   contenido ya existe y la demo ya tiene marquesina.
3. **Acordeón de capacidades al estilo R/GA** para las 3 unidades y las 10 áreas. Resuelve
   el problema de compresión de la landing única que quedó anotado en `CONTENT.md`.
4. **Hero con frase manifiesto** en vez de lista. El contenido para escribirla ya existe.
5. **Índice de trabajo numerado y arrastrable** — se construye con placeholders, y cuando
   lleguen las fotos sólo se sustituyen.
6. **Eyebrow apilado** sobre el titular del hero.

Lo que **no** se puede simular: el hero con video, el muro de fotos de cultura, y los casos
con marcas reconocibles. Ahí el placeholder se nota y juega en contra.

---

## Advertencia sobre la protección de la demo

Las cuatro referencias muestran logos de clientes reales. **Esa es exactamente la parte que
`CLAUDE.md` prohíbe inventar.** Ningún placeholder puede insinuar que BTL trabajó con marcas
que no confirmó. Si el índice de trabajo va con placeholders, que sean neutros y
evidentemente vacíos, nunca logos plausibles.
