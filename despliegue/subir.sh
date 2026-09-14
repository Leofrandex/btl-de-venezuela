#!/usr/bin/env bash
# Sube web/dist a Bluehost por FTPS. Uso:
#
#   FTP_HOST=ftp.btldevenezuela.com FTP_USER=usuario FTP_PASS='clave' ./subir.sh
#
# Las credenciales se pasan por entorno, no se escriben aqui: este archivo puede acabar
# en un repo y una clave de cPanel da acceso al hosting entero.
#
# Sube A public_html/ directamente. Antes de correrlo tiene que estar hecho el respaldo
# del WordPress y movido a wp-viejo/ (ver LEEME.md, pasos 1 y 2).
set -euo pipefail

: "${FTP_HOST:?falta FTP_HOST}"
: "${FTP_USER:?falta FTP_USER}"
: "${FTP_PASS:?falta FTP_PASS}"
REMOTO="${FTP_REMOTO:-/public_html}"
RAIZ="$(cd "$(dirname "$0")/../web/dist" && pwd)"

[ -f "$RAIZ/index.html" ] || { echo "No hay build en $RAIZ. Corre: cd web && npm run build"; exit 1; }

total=$(find "$RAIZ" -type f | wc -l)
echo "Subiendo $total archivos de $RAIZ a $FTP_HOST:$REMOTO"
n=0
while IFS= read -r archivo; do
  rel="${archivo#$RAIZ/}"
  n=$((n+1))
  printf '[%3d/%3d] %s\n' "$n" "$total" "$rel"
  # --ftp-create-dirs crea _astro/, obra/, fuentes/... sin tener que declararlas.
  # --ftp-ssl exige cifrado: sin el, la clave de cPanel viaja en claro.
  curl --silent --show-error --fail \
       --ftp-create-dirs --ftp-ssl --ftp-pasv \
       --user "$FTP_USER:$FTP_PASS" \
       --upload-file "$archivo" \
       "ftp://$FTP_HOST$REMOTO/$rel"
done < <(find "$RAIZ" -type f | sort)

echo
echo "Listo. Comprueba, en este orden:"
echo "  1. https://btldevenezuela.com/            -> la portada, con estilos y fotos"
echo "  2. https://btldevenezuela.com/robots.txt  -> debe decir Allow: /"
echo "  3. curl -sI https://btldevenezuela.com/lo-que-sea | head -3   -> 301 a /"
