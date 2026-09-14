import { useEffect, useMemo, useState } from 'react';
import CircularGallery from '../bits/CircularGallery/CircularGallery';

/**
 * Galeria curva y arrastrable del portafolio. Momento firma de la linea Inmersion.
 *
 * CircularGallery necesita una imagen por pieza, y BTL todavia no entrego ninguna. En vez
 * de meter fotos de banco, que serian una mentira sobre el trabajo de la agencia, cada
 * ranura se dibuja aqui en un canvas: fondo oscuro, reticula de medicion, una cruz de
 * registro y el rotulo de lo que va a ir ahi. El hueco se ve como hueco.
 *
 * Dos detalles del componente que obligan a esta forma:
 *   1. Con la fuente por defecto sale a buscar Figtree a Google. Pasandole una familia
 *      propia espera a `document.fonts` y no toca la red.
 *   2. Carga las imagenes con `new Image()`, asi que un data URL le sirve igual que un
 *      archivo, y evita seis peticiones mas.
 */

type Ranura = { tipo: string; formato: string };
type Pieza = { src: string; texto: string };

interface Props {
  /** Ranuras vacias, dibujadas en canvas. Lo que usa Inmersion. */
  ranuras?: readonly Ranura[];
  /**
   * Fotos reales del cliente. Cuando vienen, mandan sobre `ranuras`: la galeria deja de
   * dibujar huecos y muestra trabajo. Es la diferencia entre Inmersion, construida antes
   * de que BTL entregara nada, y Corriente, que ya tiene las fotos del brief.
   */
  piezas?: readonly Pieza[];
  /** Color del indice dentro de la ranura dibujada. */
  acento?: string;
}

const PROPORCION: Record<string, [number, number]> = {
  Retrato: [720, 960],
  Panoramico: [1120, 630],
  Cuadrado: [800, 800],
};

function dibujarRanura(indice: number, r: Ranura, acento: string): string {
  const [ancho, alto] = PROPORCION[r.formato] ?? [800, 800];
  const lienzo = document.createElement('canvas');
  lienzo.width = ancho;
  lienzo.height = alto;
  const c = lienzo.getContext('2d');
  if (!c) return '';

  c.fillStyle = '#111014';
  c.fillRect(0, 0, ancho, alto);

  /* Reticula de medicion, la misma que usa la ranura estatica de las otras dos lineas. */
  c.strokeStyle = 'rgba(242, 240, 236, 0.07)';
  c.lineWidth = 2;
  const paso = 80;
  for (let x = paso; x < ancho; x += paso) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, alto);
    c.stroke();
  }
  for (let y = paso; y < alto; y += paso) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(ancho, y);
    c.stroke();
  }

  /* Cruz de registro al centro. */
  const cx = ancho / 2;
  const cy = alto / 2;
  c.strokeStyle = 'rgba(242, 240, 236, 0.32)';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(cx - 34, cy);
  c.lineTo(cx + 34, cy);
  c.moveTo(cx, cy - 34);
  c.lineTo(cx, cy + 34);
  c.stroke();
  c.beginPath();
  c.arc(cx, cy, 22, 0, Math.PI * 2);
  c.stroke();

  c.strokeStyle = 'rgba(242, 240, 236, 0.22)';
  c.lineWidth = 2;
  c.strokeRect(24, 24, ancho - 48, alto - 48);

  c.fillStyle = acento;
  c.font = '600 26px Manrope, system-ui, sans-serif';
  c.textBaseline = 'top';
  c.fillText(String(indice + 1).padStart(2, '0'), 48, 48);

  c.fillStyle = 'rgba(242, 240, 236, 0.55)';
  c.font = '500 24px Manrope, system-ui, sans-serif';
  c.textBaseline = 'bottom';
  c.fillText('RANURA VACIA', 48, alto - 84);
  c.fillStyle = 'rgba(242, 240, 236, 0.3)';
  c.font = '400 22px Manrope, system-ui, sans-serif';
  c.fillText(r.formato.toUpperCase(), 48, alto - 48);

  return lienzo.toDataURL('image/png');
}

export default function GaleriaCircular({
  ranuras = [],
  piezas: fotos = [],
  acento = '#E27B34',
}: Props) {
  const [listo, setListo] = useState(false);

  useEffect(() => setListo(true), []);

  const piezas = useMemo(() => {
    /* Con fotos reales no hace falta esperar al montaje: no se dibuja nada en canvas. */
    if (fotos.length > 0) {
      return fotos.map((p) => ({ image: p.src, text: p.texto }));
    }

    if (!listo) return [];
    return ranuras.map((r, i) => ({ image: dibujarRanura(i, r, acento), text: r.tipo }));
  }, [listo, ranuras, fotos, acento]);

  return (
    <div className="galeria">
      {listo && piezas.length > 0 && (
        <CircularGallery
          items={piezas}
          bend={2.4}
          textColor="#F2F0EC"
          borderRadius={0.02}
          font="600 30px Manrope"
          scrollSpeed={1.6}
          scrollEase={0.06}
        />
      )}
      <p className="galeria__pista" aria-hidden="true">Arrastra</p>
    </div>
  );
}
