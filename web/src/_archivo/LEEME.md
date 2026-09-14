# Archivo de líneas de diseño

Estas seis páginas **no se construyen ni se publican**. Astro solo enruta lo que está en
`src/pages/`, y esta carpeta es hermana de esa, no hija.

Se archivaron el **2026-09-01**, cuando Sebastián decidió que el proyecto tiene una sola
página. La que ganó era **Directriz** y hoy es `src/pages/index.astro`, servida en `/`.

| Archivo | Qué era |
|---|---|
| `index.astro` | El índice que listaba las seis líneas para elegir una. Ya no hay nada que elegir |
| `corriente.astro` | La otra candidata. Mismo brief y misma paleta que la página actual, pero recorrida en vez de leída |
| `taller.astro` | Anterior al brief del cliente |
| `sistema.astro` | Anterior al brief. Descartada por Sebastián antes de este archivado |
| `inmersion.astro` | Anterior al brief |
| `recorrido.astro` | Anterior al brief |

## Cómo restaurar una

Arrastrarla de vuelta a `src/pages/`. Nada más. Los `import` son relativos a `../` y esta
carpeta está a la misma profundidad que `pages/`, así que resuelven igual desde los dos
lados y no hay que tocar ninguna ruta.

Dos avisos si lo haces:

- **El pie ya no trae el conmutador de líneas.** Se quitó de `layouts/Base.astro` junto
  con la prop `activa` y la bandera `PUBLIC_SOLO_DIRECTRIZ`. Una página restaurada
  levanta bien, pero sin navegación entre líneas.
- **Las cuatro últimas se alimentan de `data/contenido.ts`**, no de `data/brief.ts`. No se
  mezclan: es material scrapeado, no lo que escribió el cliente.

## Lo que quedó fuera de la carpeta a propósito

Los componentes y las hojas de estilo que solo usan estas páginas siguen en
`src/components/` y `src/styles/` (`taller.css`, `sistema.css`, `inmersion.css`,
`recorrido.css`, `corriente.css`, `Relojes.tsx`, `Marco.astro`, `Ranura.astro`,
`Marquesina.astro`, buena parte de `bits/`). Vite no empaqueta lo que nadie importa, así
que no pesan nada en `dist`, y dejarlos donde están es lo que hace que restaurar una
página sea arrastrarla y ya.
