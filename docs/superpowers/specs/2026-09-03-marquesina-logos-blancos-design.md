# Diseño: Integración de logos blancos y consolidación de la marquesina

## Contexto y Objetivo
El cliente entregó a través de Google Drive un paquete de 26 logos vectorizados/calados en tinta blanca plana sobre transparencia (exportados desde Illustrator en lienzos cuadrados de 2954×2954 px). Esta entrega atiende el bloqueo previo donde varios logos contenían fondos de color macizos o fondos blancos de foto que no permitían aplicar un tratamiento monocromo limpio.

El objetivo de este diseño es:
1. Optimizar, recortar y ubicar los logos monocromos en blanco en `web/public/marca/aliados/`.
2. Completar la marca faltante (Avior Airlines) ajustando `avior.svg` existente a blanco puro (`#FFFFFF`) para cubrir las 27 marcas del brief.
3. Desbloquear **Farmatodo** (ahora cuenta con logo transparente útil sin marco de foto).
4. Retirar el probador temporal de la portada (`.marcas__probador`) y consolidar el estilo de la sección de marcas sobre fondo oscuro con desvanecido en extremos.

---

## 1. Procesamiento y Mapeo de Archivos

### 1.1 Optimización de PNGs
Los archivos del Drive contienen gran cantidad de espacio transparente sobrante debido al tamaño del artboard (2954×2954 px). Para evitar desproporciones visuales en la marquesina y optimizar el tiempo de carga:
- Se recortará cada imagen exactamente a su *bounding box* con un padding uniforme de 20 px.
- Se redimensionarán proporcionalmente a una altura retina estándar (~160 px de alto, preservando aspecto).
- Peso objetivo: < 30 kB por logo (carga total de la cinta < 500 kB).

### 1.2 Mapeo Canónico de Marcas (27 marcas)

| Marca Brief | Archivo Origen (Drive / Repo) | Destino en `web/public/marca/aliados/` |
| :--- | :--- | :--- |
| Cervecería Regional | `logos diapo pag web btl-26.png` | `cerveceria-regional.png` |
| Zulia | `logos diapo pag web btl-03.png` | `zulia.png` |
| Morena | `logos diapo pag web btl-20.png` | `morena.png` |
| Cardenal | `logos diapo pag web btl-15.png` | `cardenal.png` |
| Cardenal Ultra | `logos diapo pag web btl-14.png` | `cardenal-ultra.png` |
| Malta Morena | `logos diapo pag web btl-12.png` | `malta-morena.png` |
| Coca-Cola | `logos diapo pag web btl-11.png` | `coca-cola.png` |
| BNC | `logos diapo pag web btl-06.png` | `bnc.png` |
| Seguros Venezuela | `logos diapo pag web btl-07.png` | `seguros-venezuela.png` |
| Banco Plaza | `logos diapo pag web btl-18.png` | `banco-plaza.png` |
| Avior | `web/public/marca/aliados/avior.svg` (ajustado a fills `#fff`) | `avior.svg` |
| Laser | `logos diapo pag web btl-02.png` | `laser.png` |
| Rutaca | `logos diapo pag web btl-08.png` | `rutaca.png` |
| Mykonos | `logos diapo pag web btl-21.png` | `mykonos.png` |
| Venezolana de Aviación | `logos diapo pag web btl-27.png` | `venezolana-de-aviacion.png` |
| Salty Snacks | `logos diapo pag web btl-23.png` | `salty-snacks.png` |
| PepsiCo (Doritos) | `logos diapo pag web btl_Mesa de trabajo 1.png` | `pepsico-doritos.png` |
| Alimentos Mary | `logos diapo pag web btl-13.png` | `alimentos-mary.png` |
| Diablitos | `logos diapo pag web btl-04.png` | `diablitos.png` |
| Galletas Caledonia | `logos diapo pag web btl-19.png` | `galletas-caledonia.png` |
| Digitel | `logos diapo pag web btl-09.png` | `digitel.png` |
| Movistar | `logos diapo pag web btl-17.png` | `movistar.png` |
| Nestlé | `logos diapo pag web btl-22.png` | `nestle.png` |
| KitKat | `logos diapo pag web btl-24.png` | `kitkat.png` |
| Toronto | `logos diapo pag web btl-25.png` | `toronto.png` |
| Farmatodo | `logos diapo pag web btl-10.png` | `farmatodo.png` |
| Munchy | `logos diapo pag web btl-05.png` | `munchy.png` |

---

## 2. Cambios en Datos (`web/src/data/brief.ts`)

- **Desbloqueo de Farmatodo:**
  `export const marcasSinArchivoUtil: readonly string[] = [];`
  (Farmatodo ya tiene archivo recortado en blanco limpio y sin fondo de foto).
- **Rutas de logos:**
  Actualizar `logosAliados` para que `Movistar` y `Nestlé` apunten a sus respectivos `.png` en vez de `.svg`.
- **Tratamiento:**
  Documentar que los logos ya vienen en tinta blanca nativa.

---

## 3. Cambios en Componentes y Estilos

### 3.1 `web/src/pages/index.astro`
- Eliminar el contenedor `.marcas__probador` (andamio temporal para comparar franjas blancas/naranjas/negras).
- Mantener la marquesina de dos pistas (`aliadosFilaA` y `aliadosFilaB`).

### 3.2 `web/src/styles/pagina.css`
- Eliminar las reglas de clases de variantes temporales:
  - `.marcas.v-blanco ...`
  - `.marcas.v-naranja ...`
  - `.marcas.v-tinta ...`
  - `.marcas__probador ...`
- Consolidar `.tema-btl .marcas__cinta` con su máscara lineal en los bordes (`mask-image`) y fondo oscuro original de la página.

### 3.3 `web/src/components/MarquesinaLogos.astro`
- Simplificar estilos de casillas y logos: como los archivos son ahora transparentes con arte blanco puro, no requieren filtros forzados (`brightness(0) invert(1)`).
- Comportamiento visual:
  - Opacidad base: `0.75` (blanco sobrio y elegante).
  - Opacidad hover: `1.0` con transición suave (`transition: opacity 0.3s ease`).

---

## 4. Plan de Verificación

1. **Build de Astro:**
   `cd web && npm run build`
   Verificar que genere las 9 páginas esperadas sin errores de build ni assets faltantes.
2. **Verificador de Motor de Demos:**
   `python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" web/dist --slug btl-de-venezuela`
   Garantizar que no haya bloqueos, enlaces rotos ni rayas largas.
3. **Inspección visual:**
   Confirmar que las 27 marcas aparecen correctamente en la marquesina sobre fondo oscuro y que ninguna marca se muestra recortada o deformada.
