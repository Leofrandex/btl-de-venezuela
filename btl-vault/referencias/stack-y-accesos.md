---
title: BTL — Stack y accesos
tags: [referencias, btl]
updated: 2026-10-21
---

> [!info] Resumen de `CLAUDE.md`. Sin secretos.

- **Stack:** Astro 7 + React 19, CSS en `web/src/styles/pagina.css` (tema `.tema-btl`).
- **Repo:** GitHub `Leofrandex/btl-de-venezuela`, rama `main`. Push solo a ese repo.
- **Despliegue:** Vercel, automático al empujar a `main`; config en `web/vercel.json`. Bluehost/cPanel/`.htaccess` descartados.
- **Correr:** `cd web && npm run dev` (puerto 5212) · `npm run build` (debe dar 1 página en `web/dist`).
- **Verificador:** `python V.O.L.T/motor-demos/kit/verificar.py web/dist --slug btl-de-venezuela` (corre sobre el build).
- **Fuente de verdad del contenido:** Google Doc del cliente (enlace en CLAUDE.md) → `BRIEF-CLIENTE.md` → `web/src/data/brief.ts`.
- **Claves:** Web3Forms pendiente (vacía en `brief.ts`); no hay otras credenciales documentadas.
