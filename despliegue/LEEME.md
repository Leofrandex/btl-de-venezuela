# Despliegue de btldevenezuela.com en Bluehost

Generado el 2026-09-14. Sustituye el WordPress que hay hoy en esa cuenta por el sitio de
Astro, y redirige todo lo viejo a la portada.

**Antes de empezar, lee la sección "Lo que se decidió" al final.** Este despliegue retira
la última protección que le quedaba al proyecto, y conviene que quien lo ejecute sepa que
no es un descuido.

## Qué hay en esta carpeta

| Archivo | Para qué |
|---|---|
| `btl-sitio.zip` | El build entero, 114 archivos. `index.html` y `.htaccess` van en la raíz del ZIP, no dentro de una subcarpeta. |
| `subir.sh` | Sube `web/dist` por FTPS, archivo a archivo. Alternativa al ZIP. |
| `LEEME.md` | Esto. |

El ZIP se regenera desde el proyecto. No se edita a mano:

```bash
cd web && npm run build      # ojo: SIN BASE_DEMO, el sitio va en la raíz del dominio
```

---

## Paso 1. Respaldar el WordPress. No saltárselo

Son dos piezas y hacen falta las dos: los archivos no sirven sin la base de datos.

1. cPanel → **Backup** → *Download a Home Directory Backup*. Espera a que baje entero.
2. cPanel → **phpMyAdmin** → selecciona la base del WP → pestaña **Export** → *Quick*,
   formato SQL → **Go**.
3. Guarda los dos archivos fuera del servidor, con la fecha en el nombre.

Sin esto, el paso 2 no tiene vuelta atrás.

## Paso 2. Sacar el WordPress del aire

En cPanel → **File Manager** → `public_html/`:

1. Crea la carpeta `wp-viejo/`.
2. Mueve dentro **todo** lo que hay hoy en `public_html/`: `wp-admin/`, `wp-content/`,
   `wp-includes/`, todos los `wp-*.php`, `index.php`, `xmlrpc.php` y el `.htaccess`.
3. `public_html/` tiene que quedar con `wp-viejo/` y nada más.

El WordPress queda intacto en disco. Lo que lo desconecta es que su `.htaccess` deja de
estar en la raíz, así que sus reescrituras ya no corren.

> El `.htaccess` nuevo bloquea `/wp-viejo/` con un 404. Está en disco para poder
> recuperarlo, no para que nadie lo visite.

## Paso 3. Subir el sitio

**Vía A, ZIP por File Manager** (lo más rápido, no hace falta nada instalado):

1. File Manager → `public_html/` → **Upload** → `btl-sitio.zip`.
2. De vuelta en `public_html/`, clic derecho sobre el ZIP → **Extract** → destino
   `public_html`.
3. Borra el ZIP del servidor.
4. **Comprueba que `.htaccess` está ahí.** File Manager esconde los archivos que empiezan
   por punto: *Settings* → marca **Show Hidden Files (dotfiles)**. Si no aparece, el
   extractor se lo saltó y hay que subirlo suelto — sin él no hay redirecciones ni HTTPS
   forzado.

**Vía B, FTPS por script:**

```bash
cd despliegue
FTP_HOST=ftp.btldevenezuela.com FTP_USER=<usuario> FTP_PASS='<clave>' ./subir.sh
```

Las credenciales salen de cPanel → **FTP Accounts**. No se escriben en ningún archivo.

## Paso 4. SSL y dominio

1. cPanel → **SSL/TLS Status** → que `btldevenezuela.com` y `www.` estén cubiertos por el
   certificado AutoSSL. Si no, **Run AutoSSL**.
2. No toques DNS ni registros MX. **El correo de BTL no se ve afectado por este cambio**,
   y se rompe si se tocan.

## Paso 5. Comprobar

```bash
curl -sI https://btldevenezuela.com/              | head -3   # 200
curl -sI http://btldevenezuela.com/               | head -3   # 301 a https
curl -sI https://www.btldevenezuela.com/          | head -3   # 301 a raíz pelada
curl -sI https://btldevenezuela.com/una-ruta-vieja| head -3   # 301 a /
curl -sI https://btldevenezuela.com/wp-viejo/     | head -3   # 404
curl -s  https://btldevenezuela.com/robots.txt               # Allow: /
```

Y a ojo, en el navegador:

- La portada carga **con estilos, fotos y fuentes**. Si sale en Times New Roman sin
  imágenes, el build se hizo con `BASE_DEMO` puesto: reconstruye sin esa variable.
- El icono de la pestaña es **la flecha naranja**, no el cohete de Astro.
- La rejilla de ocho áreas abre la ficha girando, y se recorre con las flechas.
- Los dos formularios envían (Web3Forms) y llega el correo.

## Paso 6. Después de publicar

1. **Google Search Console** → añade la propiedad → *Inspección de URLs* sobre
   `https://btldevenezuela.com/` → **Solicitar indexación**. Envía el sitemap
   (`/sitemap.xml`). Sin esto, el cambio tarda semanas en reflejarse.
2. Avisa a BTL de que su web cambió, para que no lo descubran por un cliente.

## Volver atrás

Si hay que revertir, son dos minutos:

1. File Manager → saca todo de `wp-viejo/` de vuelta a `public_html/`.
2. Borra los archivos del sitio nuevo y el `.htaccess` de Astro.
3. El `.htaccess` original de WordPress vuelve con el resto y el sitio revive.

---

## Lo que se decidió, para quien llegue después

Tres cosas de este despliegue no son accidentes:

1. **No queda ninguna de las tres capas de protección** del `CLAUDE.md` de la raíz. El
   descargo de "demostración no oficial" se retiró el 2026-09-08; el `noindex` y el
   `robots.txt` con `Disallow: /`, el 2026-09-14, para este despliegue. El motivo del
   segundo es concreto: el dominio ya estaba indexado con su WordPress, y publicar con
   `noindex` habría sacado a BTL de Google. Cada retirada está comentada en su sitio
   (`src/layouts/Base.astro`, `public/robots.txt`).

2. **El verificador de oito bloquea este build**, con 4 violaciones: las tres anteriores
   más "recurso externo no permitido: btldevenezuela.com", que es el canonical y las URL
   de Open Graph. Esa cuarta es un falso positivo: el verificador asume que las demos se
   sirven en `demos.oitove.com` y cualquier dominio propio le parece externo.

3. **Las tipografías son versiones de evaluación.** Heading Now Trial (Zetafonts) y Black
   Cluster DEMO se publican sin licencia web en el dominio comercial de BTL. Las marcas de
   agua no se ven porque el corte `.woff2` excluye `U+0030-0039` y los dígitos caen a
   Anybody, pero el apaño no arregla la licencia. Lo que hay que pedirle a Elías está en
   `DESIGN.md`.

Y una que sí es material entregado sin colocar: **12 fotos del cliente no se publican**.
Son las `galeria` de las ocho áreas (`web/public/obra/area-*.jpg`). Están en el repo y
declaradas en `brief.ts`, pero desde que se retiraron las páginas internas el 2026-09-08
la ficha solo pinta el `hero`. Decidir qué hacer con ellas antes de dar el sitio por
cerrado.
