import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * ¿Existe ya este archivo en public/?
 *
 * Se resuelve durante el build, no en el navegador. Sirve para el problema concreto de
 * este proyecto: el cliente entregó una parte de las fotos y el resto va llegando, y una
 * etiqueta <img> apuntando a un archivo que todavía no está deja el icono de imagen rota
 * con el texto alternativo colgando. Eso se lee como un error de la página, cuando en
 * realidad es una ranura pendiente.
 *
 * Con esto cada plantilla decide: si la foto está, la muestra; si no, dibuja la ranura y
 * dice que está vacía, que es la regla de CLAUDE.md. Y en cuanto se deje el archivo en
 * public/obra/, el siguiente build lo recoge solo, sin tocar código.
 *
 * CUIDADO CON `import.meta.url`. La primera versión de este archivo resolvía la carpeta
 * así, y durante el build Vite empaqueta este módulo en un entrypoint de servidor bajo
 * `dist/`, con lo que `import.meta.url` apuntaba a `dist/` y `PUBLICO` terminaba siendo
 * `web/dist/public`, que no existe. `hayMedia` devolvía false para todo y `soloPresentes`
 * devolvía siempre una lista vacía: las fotos que sí estaban en el proyecto salían como
 * ranuras pendientes. Solo se veían las que las plantillas referencian por URL directa.
 *
 * Se resuelve desde el directorio de trabajo, que es donde corre `astro build`, y se sube
 * por el árbol por si alguna vez se invoca desde otro sitio.
 */

function raizPublica(): string {
  let dir = process.cwd();
  for (let i = 0; i < 4; i += 1) {
    const candidato = path.join(dir, 'public');
    if (existsSync(candidato)) return candidato;
    const padre = path.dirname(dir);
    if (padre === dir) break;
    dir = padre;
  }
  /* Sin public/ el sitio no se puede construir; que reviente aquí y no en silencio. */
  throw new Error(`No se encontró public/ partiendo de ${process.cwd()}`);
}

const PUBLICO = raizPublica();

export function hayMedia(ruta: string): boolean {
  /* Las rutas del contenido son URL absolutas del sitio: /obra/foo.jpg */
  const relativa = ruta.replace(/^\/+/, '').split('/').join(path.sep);
  return existsSync(path.join(PUBLICO, relativa));
}

/** Devuelve solo las piezas cuyo archivo ya está en el proyecto. */
export function soloPresentes<T extends { src: string }>(piezas: readonly T[]): T[] {
  return piezas.filter((p) => hayMedia(p.src));
}

/**
 * Antepone el prefijo de despliegue a una ruta absoluta del sitio.
 *
 * Hace falta porque el repo de demos sirve cada demo en demos.oitove.com/<slug>/ y se
 * construye con `BASE_DEMO=/<slug>/`. Vite reescribe solo lo que pasa por su grafo: las
 * `url()` de las hojas de estilo y los archivos que importa el código. Las rutas que salen
 * de `data/brief.ts` o escritas a mano en una plantilla son cadenas corrientes, nadie las
 * toca, y en el subdirectorio apuntan a la raíz del dominio: la página se despliega sin
 * fotos, sin logos y sin la trama. Pasó exactamente eso en el despliegue del 2026-08-31.
 *
 * En local `BASE_URL` es "/" y esta función devuelve la ruta igual que entró.
 *
 * OJO CON EL ORDEN: `hayMedia` y `soloPresentes` miran el disco, así que se llaman ANTES
 * de prefijar. Prefijar primero rompe la comprobación y todo sale como ranura vacía.
 */
export function conBase(ruta: string): string {
  if (!ruta.startsWith('/')) return ruta;
  const base = import.meta.env.BASE_URL || '/';
  return (base.endsWith('/') ? base.slice(0, -1) : base) + ruta;
}
