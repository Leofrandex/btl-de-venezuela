---
title: BTL de Venezuela — Inicio
tags: [vault, btl, moc]
updated: 2026-10-21
---

# BTL de Venezuela — Inicio

> [!info] Memoria del proyecto
> Punto de entrada del vault. Reglas, stack y trampas técnicas: `CLAUDE.md` (raíz del proyecto). Estado agregado en la Bóveda: `volt_brain/oito/proyectos/btl/btl-tracker.md`.

## Qué es
Rediseño de la landing de **BTL de Venezuela** (`btldevenezuela.com`, agencia BTL y marketing experiencial, contacto Elías Asapchi). Nació de la campaña Demos Web Caracas (corrida 6); hoy es una portada única en Astro 7 + React 19, desplegada en Vercel desde `origin/main` (repo `Leofrandex/btl-de-venezuela`).

## Estado actual (2026-10-21)
- **Fase:** sitio construido y publicado (portada única, ocho áreas en fichas giratorias). Contratado y pagado (CEO, 2026-10-21).
- **Bloqueo más serio:** la tipografía del cliente (HeadingNow + Black Cluster) llegó en versión trial y no se puede publicar.
- **Abierto:** formularios (patrocinio de la gira de Karina e "Impulsa tu marca") sin clave de Web3Forms; 12 fotos de las áreas entregadas pero sin colocar.
- Último movimiento de código: 2026-09-17. Detalle y pendientes: [[pendientes]].

## Mapa del vault
- [[bitacora]] — historial del vault (lo más nuevo arriba).
- [[pendientes]] — lo vivo y abierto.
- [[decisiones/index|decisiones/]] — ADR del proyecto (vacío por ahora; las decisiones vigentes están en `CLAUDE.md`, sección "Decisiones vigentes").
- [[referencias/stack-y-accesos]] — stack, repo, despliegue, comandos.

## Mapa de carpetas importantes del proyecto
- `web/` — el proyecto real (Astro). Portada: `web/src/pages/index.astro`; contenido del cliente: `web/src/data/brief.ts`; líneas viejas archivadas en `web/src/_archivo/`.
- `demo/` — demo original del Motor de Demos, congelada.
- `BRIEF-CLIENTE.md` (volcado del Google Doc, no se edita), `BRIEF.md`, `REFERENCIAS.md`, `DESIGN.md`, `CONTENT.md`.
- `SIGUIENTE-SESION.md` — traspaso entre sesiones (última escritura 2026-08-27, vencido en parte; manda `CLAUDE.md`).
- `despliegue/` y `web/public/.htaccess` — obsoletos según CLAUDE.md (intento Bluehost abandonado); el `.htaccess` es un archivo sin versionar de otra sesión: por confirmar con el CEO.

## Historial / equivalentes viejos
- Estado comercial y bitácora históricos viven en la Bóveda: `btl-tracker.md` y `btl-bitacora.md`.
- Traspaso entre sesiones previo: `SIGUIENTE-SESION.md`.
