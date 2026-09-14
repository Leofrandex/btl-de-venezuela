// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

/**
 * Prefijo de despliegue.
 *
 * En local no lleva ninguno. Para publicar en el repo de demos, que sirve cada demo en
 * demos.oitove.com/<slug>/, hay que construir con el slug por delante o todas las rutas
 * absolutas (/fuentes, /obra, /marca, /_astro) apuntan a la raiz del dominio y la pagina
 * sale sin estilos ni fotos:
 *
 *   BASE_DEMO=/btl-venezuela-2/ npm run build
 *
 * Desde el 2026-09-01 la pagina vive en la raiz, asi que lo que se publica es
 * `dist/index.html` y el contenido de `dist/` sube tal cual a la carpeta del slug. Antes
 * habia que subir `dist/directriz/index.html` a mano un nivel mas arriba; ese paso ya no
 * existe. Funciona porque todo lo que referencia va en rutas absolutas ya prefijadas y
 * los enlaces internos son anclas.
 */
const base = process.env.BASE_DEMO || undefined;

// https://astro.build/config
export default defineConfig({
  // Dominio de produccion. De aqui salen el canonical, las URL de Open Graph y el
  // sitemap. Si BTL publica en otro dominio, este es el unico sitio que hay que cambiar.
  site: 'https://btldevenezuela.com',
  integrations: [react()],
  base,
  // Puerto declarado como `btl` en el launch.json de V.O.L.T
  server: { port: 5212 },
  // Las rutas terminan en barra: asi un servidor estatico y el verificador
  // resuelven /catalogo/ a catalogo/index.html sin ambiguedad.
  trailingSlash: 'always',
});

