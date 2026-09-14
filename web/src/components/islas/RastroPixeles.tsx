import { useEffect, useState } from 'react';
import PixelTrail from '../bits/PixelTrail/PixelTrail';

/**
 * Rastro de puntos que sigue al puntero, detras del titular del hero de Taller.
 *
 * Es una trama de puntos, no una nube: el mundo de la linea es impresion, y una trama
 * es como se imprime un tono en serigrafia.
 *
 * Dos guardas antes de montar WebGL:
 *   1. `prefers-reduced-motion` lo desactiva por completo.
 *   2. Un puntero grueso (tactil) no puede producir rastro, asi que no se paga el canvas.
 */

interface Props {
  color?: string;
  rejilla?: number;
}

export default function RastroPixeles({ color = '#E4572E', rejilla = 52 }: Props) {
  const [montar, setMontar] = useState(false);

  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fino = window.matchMedia('(pointer: fine)').matches;
    setMontar(!quieto && fino);
  }, []);

  /**
   * El lienzo de react-three-fiber se mide a si mismo al montar. Con `client:idle` la
   * isla monta cuando el hilo ya esta libre y esa primera medicion sale en 300x150, el
   * tamano por defecto de un canvas, en vez del tamano del hero. Un evento de resize en
   * el cuadro siguiente lo obliga a medirse de nuevo, ya con el contenedor colocado.
   */
  useEffect(() => {
    if (!montar) return;
    const id = requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    return () => cancelAnimationFrame(id);
  }, [montar]);

  if (!montar) return null;

  return (
    <div className="rastro" aria-hidden="true">
      <PixelTrail
        gridSize={rejilla}
        trailSize={0.1}
        maxAge={320}
        interpolate={5}
        color={color}
        gooeyFilter={{ id: 'rastro-goo', strength: 4 }}
      />
    </div>
  );
}
