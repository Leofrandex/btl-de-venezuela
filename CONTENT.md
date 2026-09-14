# Inventario de contenido — BTL de Venezuela (demo)

Qué páginas existen hoy, qué pasa con cada una, y de dónde sale el contenido nuevo. Esta
tabla es la que evita volver a discutir en la sesión cuatro si tal página seguía o no.

**Fuente del inventario:** código del repo (`demo/`).
**Estado:** completo para la demo · **el sitio real `btldevenezuela.com` NO fue
inventariado** — no está en el repo y nadie lo ha recorrido.
**Fecha:** 2026-08-21

## Páginas

Decisión: **preservar** (contenido y propósito siguen igual) · **rehacer** (el propósito
sigue, la ejecución cambia) · **descartar** (desaparece) · **nueva** (no existe hoy).

**Decidido en la reunión del 2026-08-21: el cliente quiere únicamente landing page.** Las
tres páginas secundarias se descartan. Esto ya no es inferencia.

| Ruta | Propósito | Decisión | Notas |
|---|---|---|---|
| `demo/index.html` | Home → **la landing única**. Absorbe lo que valga la pena de las otras tres | **rehacer** | 46 KB. Ahora carga todo el peso: es la única página |
| `demo/unidad-de-negocios.html` | Unidad de Negocios | **descartar** | Su contenido se resume dentro de la landing |
| `demo/unidad-creativa.html` | Unidad Creativa | **descartar** | Ídem |
| `demo/social-marketing.html` | Social Marketing | **descartar** | Ídem |

### Qué pasa con el contenido de las páginas descartadas

No se pierde: se comprime. Las tres páginas ya compartían una estructura casi idéntica, así
que había menos contenido único del que sugiere el conteo de archivos.

Lo que ya existía en el home y **no cambia de sitio**:

- `De la idea al resultado, cinco pasos` — Concepto Creativo, Espacios, Legal, Producción,
  Resultados
- `Diez áreas de trabajo` — EndoMarketing, Green Marketing, Estrategias, POP, Marketing
  On Line, Medios, Booking, Conferencias, Eventos, Concepto
- `Tres frentes, una sola agencia` — las 3 unidades, ya resumidas en el home
- `Sabemos vender lo que creamos`, `Trabajando siempre al servicio de nuestros clientes`
- Cierre de contacto

Lo **único** que aportaban las páginas descartadas y no está en el home:

| Contenido | De dónde venía | Qué hacer |
|---|---|---|
| Posicionamiento de cada unidad en una línea: *"te acercamos a lo que piensa, siente y vive tu consumidor"* (Negocios), *"nos apasiona crear y demostrar nuestras ideas"* (Creativa), *"creamos canales de comunicación con contenido de interés y calidad"* (Social) | Los tres `<h2>`/descripciones de cada página | **Absorber** en el bloque de 3 unidades del home. Son buenas frases y cabe una por unidad |
| `Dos oficinas, un mismo equipo` — Caracas y Miami | Las tres páginas | **Absorber**. El home no lo tenía y es información real que vale |

Después de absorber esas dos cosas, las tres páginas no aportan nada más. Se pueden borrar
sin pérdida de contenido.

> **Ojo con el riesgo de la landing única:** todo lo anterior sumado es mucho para una sola
> página. Comprimir no es apilar — parte del trabajo de diseño es decidir qué se cuenta
> completo, qué se resume y qué se corta. Las 10 áreas y los 5 pasos son los candidatos más
> obvios a compresión visual.

## Contenido que falta

Lo que el sitio nuevo necesita y todavía no existe. Nada de esto se inventa: si el cliente
no lo entregó, va con placeholder neutro y aviso explícito hasta que llegue.

| Qué falta | Para qué página | Quién lo entrega | Estado |
|---|---|---|---|
| Cualquier imagen o fotografía | Todas — hoy la demo no tiene ni una | BTL de Venezuela | Pendiente, sin pedir (no hay llamada) |
| Casos, trabajos, portafolio | Home y unidades | BTL de Venezuela | Pendiente. **No inventar** |
| Logos de clientes | Home | BTL de Venezuela | Pendiente. **No inventar** |
| Logo de BTL en formato usable | Todas | BTL de Venezuela | Pendiente |
| Cifras, resultados, testimonios | Home | BTL de Venezuela | Pendiente. **No inventar** |
| Inventario del sitio real `btldevenezuela.com` | Contraste / benchmark | oito | No hecho — decisión abierta |

## Assets

- **Logos:** ninguno. La demo no incluye archivos de logo.
- **Tipografías:** Anton (display) y Epilogue (texto). Google Fonts, licencia abierta.
  Fallbacks declarados: Impact y Trebuchet MS.
- **Fotografía:** **ninguna.** Cero imágenes en `demo/`. Todo el peso visual lo lleva
  tipografía, color y motion. Si el rediseño quiere imágenes, hay que resolver de dónde
  salen antes de diseñar contra ellas.
- **Video:** ninguno.
- **JS de terceros:** `gsap.min.js` (73 KB) y `ScrollTrigger.min.js` (45 KB), servidos
  local desde `demo/assets/` con rutas relativas. No tocar el mecanismo: la carpeta tiene
  que seguir siendo autocontenida.

## Datos de contacto presentes en la demo

Salen de información pública y aparecen en el código actual. Si cambian, se cambian en las
cuatro páginas:

- WhatsApp: `https://wa.me/582129910306`
- Facebook, Twitter/X, Instagram: `/btldevenezuela`
- Correo de oito para el descargo: `hola@oitove.com`

## Redirecciones

No aplica. La demo no está publicada en un dominio indexado (`noindex, nofollow` en las
cuatro páginas, por diseño). Si algún día se publica, esta tabla se llena — pero antes hay
que revisar las tres capas de protección de `CLAUDE.md`.

| Ruta vieja | Ruta nueva | Tipo |
|---|---|---|
| — | — | — |
