# Integración de Logos Blancos en Marquesina Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Integrar los 27 logos de marcas aliadas en color blanco puro sobre fondo oscuro en la marquesina de BTL de Venezuela, desbloquear Farmatodo y retirar el andamio del probador de variantes.

**Architecture:** Se procesan los 26 PNGs entregados desde Google Drive mediante Python (Pillow) recortando el padding transparente hasta el bounding box de cada marca y escalando a altura estándar retina (160 px max height). Se adapta `avior.svg` a `#ffffff`. Se actualiza `brief.ts` para habilitar Farmatodo y mapear las rutas canónicas. Se limpia `index.astro` y `pagina.css` eliminando el probador y clases de prueba, consolidando la marquesina sobre fondo oscuro.

**Tech Stack:** Astro 7, React 19, CSS nativo, Python 3 (Pillow para procesamiento de assets).

## Global Constraints

- Cumplir con las tres capas de protección de demo (`CLAUDE.md`): noindex, descargo no oficial, robots.txt.
- Sin rayas largas en texto visible.
- El verificador oficial debe pasar: `python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" web/dist --slug btl-de-venezuela`.
- Preservar las 9 páginas del build de Astro (`web/dist`: index.astro y 8 áreas).

---

### Task 1: Procesamiento y exportación de logos a `web/public/marca/aliados/`

**Files:**
- Modify: `web/public/marca/aliados/avior.svg`
- Create/Overwrite: 26 PNGs en `web/public/marca/aliados/` (`cerveceria-regional.png`, `zulia.png`, `morena.png`, `cardenal.png`, `cardenal-ultra.png`, `malta-morena.png`, `coca-cola.png`, `bnc.png`, `seguros-venezuela.png`, `banco-plaza.png`, `laser.png`, `rutaca.png`, `mykonos.png`, `venezolana-de-aviacion.png`, `salty-snacks.png`, `pepsico-doritos.png`, `alimentos-mary.png`, `diablitos.png`, `galletas-caledonia.png`, `digitel.png`, `movistar.png`, `nestle.png`, `kitkat.png`, `toronto.png`, `farmatodo.png`, `munchy.png`).

**Interfaces:**
- Consumes: PNGs descargados en `scratch/downloaded_logos/`
- Produces: 27 archivos de logo en `web/public/marca/aliados/` en blanco puro y optimizados.

- [ ] **Step 1: Crear y ejecutar script de procesamiento de logos en Python**

Escribir y ejecutar `scratch/process_and_deploy_logos.py` con el mapeo explícito de las 26 imágenes:
```python
from PIL import Image
import os

source_dir = r"C:\Users\sebastian.castro\.gemini\antigravity-ide\brain\6c838ef4-d974-4728-a831-16fdaa3931c5\scratch\downloaded_logos"
dest_dir = r"c:\Users\sebastian.castro\Documents\oito\proyectos\btl\web\public\marca\aliados"

mapping = {
    "cerveceria-regional.png": "logos diapo pag web btl-26.png",
    "zulia.png": "logos diapo pag web btl-03.png",
    "morena.png": "logos diapo pag web btl-20.png",
    "cardenal.png": "logos diapo pag web btl-15.png",
    "cardenal-ultra.png": "logos diapo pag web btl-14.png",
    "malta-morena.png": "logos diapo pag web btl-12.png",
    "coca-cola.png": "logos diapo pag web btl-11.png",
    "bnc.png": "logos diapo pag web btl-06.png",
    "seguros-venezuela.png": "logos diapo pag web btl-07.png",
    "banco-plaza.png": "logos diapo pag web btl-18.png",
    "laser.png": "logos diapo pag web btl-02.png",
    "rutaca.png": "logos diapo pag web btl-08.png",
    "mykonos.png": "logos diapo pag web btl-21.png",
    "venezolana-de-aviacion.png": "logos diapo pag web btl-27.png",
    "salty-snacks.png": "logos diapo pag web btl-23.png",
    "pepsico-doritos.png": "logos diapo pag web btl_Mesa de trabajo 1.png",
    "alimentos-mary.png": "logos diapo pag web btl-13.png",
    "diablitos.png": "logos diapo pag web btl-04.png",
    "galletas-caledonia.png": "logos diapo pag web btl-19.png",
    "digitel.png": "logos diapo pag web btl-09.png",
    "movistar.png": "logos diapo pag web btl-17.png",
    "nestle.png": "logos diapo pag web btl-22.png",
    "kitkat.png": "logos diapo pag web btl-24.png",
    "toronto.png": "logos diapo pag web btl-25.png",
    "farmatodo.png": "logos diapo pag web btl-10.png",
    "munchy.png": "logos diapo pag web btl-05.png",
}

for dest_name, src_name in mapping.items():
    src_path = os.path.join(source_dir, src_name)
    dest_path = os.path.join(dest_dir, dest_name)
    with Image.open(src_path) as im:
        bbox = im.getbbox()
        if not bbox:
            print(f"Warning: no bbox for {src_name}")
            continue
        pad = 20
        w, h = im.size
        crop_box = (max(0, bbox[0]-pad), max(0, bbox[1]-pad), min(w, bbox[2]+pad), min(h, bbox[3]+pad))
        cropped = im.crop(crop_box).convert("RGBA")
        
        # Escalar proporcionalmente a max height 160 px
        target_h = 160
        target_w = int(cropped.width * (target_h / cropped.height))
        resized = cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)
        resized.save(dest_path, optimize=True)
        print(f"Deployed {dest_name} ({target_w}x{target_h}, {os.path.getsize(dest_path)} bytes)")
```

- [ ] **Step 2: Adaptar `web/public/marca/aliados/avior.svg` a blanco puro**

Actualizar `.fil0` y `.fil1` en `avior.svg` a `fill:#FFFFFF`:
```xml
    .fil1 {fill:#FFFFFF}
    .fil0 {fill:#FFFFFF}
```

- [ ] **Step 3: Verificar integridad de los 27 archivos**

Ejecutar un script de comprobación que verifique que los 27 archivos existen en `web/public/marca/aliados/`, son legibles y tienen tamaño > 1 kB.

---

### Task 2: Actualizar `web/src/data/brief.ts`

**Files:**
- Modify: `web/src/data/brief.ts:548-650`

**Interfaces:**
- Consumes: 27 archivos existentes en `public/marca/aliados/`
- Produces: Mapeo tipado `logosAliados`, desbloqueo de `marcasSinArchivoUtil: []`, y `tratamientoLogos: 'tinta'`

- [ ] **Step 1: Actualizar rutas de `logosAliados` en `brief.ts`**

Cambiar las rutas de Movistar y Nestlé a `.png`:
```typescript
  Movistar: '/marca/aliados/movistar.png',
  'Nestlé': '/marca/aliados/nestle.png',
```

- [ ] **Step 2: Desbloquear Farmatodo**

Cambiar `marcasSinArchivoUtil`:
```typescript
export const marcasSinArchivoUtil: readonly string[] = [];
```

- [ ] **Step 3: Ajustar `tratamientoLogos`**

```typescript
export const tratamientoLogos: 'tinta' | 'color' = 'tinta';
```

---

### Task 3: Limpiar UI y fijar fondo oscuro en marquesina

**Files:**
- Modify: `web/src/pages/index.astro:472-488`
- Modify: `web/src/styles/pagina.css:1404-1470`
- Modify: `web/src/components/MarquesinaLogos.astro:112-126`

**Interfaces:**
- Consumes: `aliadosFilaA`, `aliadosFilaB` desde `index.astro`
- Produces: Cinta limpia sin probador, con máscara de desvanecido y estilos nativos para logos en blanco

- [ ] **Step 1: Remover `.marcas__probador` de `web/src/pages/index.astro`**

Eliminar el bloque HTML del probador y el script inline asociado al probador en `index.astro`.

- [ ] **Step 2: Limpiar estilos de variantes en `web/src/styles/pagina.css`**

Eliminar los selectores `.marcas.v-blanco`, `.marcas.v-naranja`, `.marcas.v-tinta` y `.marcas__probador*`. Mantener `.tema-btl .marcas__cinta` con su `mask-image` original.

- [ ] **Step 3: Ajustar estilos de `MarquesinaLogos.astro`**

Actualizar `.marquesina-logos__logo` para que los logos en blanco carguen con `opacity: 0.75` y al hover pasen a `opacity: 1`, sin necesidad de filtros `brightness`/`invert` forzados ya que el archivo es blanco nativo.

---

### Task 4: Compilación y Verificación

**Files:**
- Run build and verification scripts.

- [ ] **Step 1: Ejecutar `npm run build` en `web/`**

Verificar que genere exitosamente las 9 páginas en `web/dist`.

- [ ] **Step 2: Ejecutar el verificador del Motor de Demos**

```bash
python "C:/Users/sebastian.castro/Documents/oito/V.O.L.T/motor-demos/kit/verificar.py" web/dist --slug btl-de-venezuela
```
Verificar que reporte 0 bloqueos y 9 páginas verificadas.
