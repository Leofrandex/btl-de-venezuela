import { useEffect, useState } from 'react';
import LiquidEther from '../bits/LiquidEther/LiquidEther';

/**
 * Fluido en WebGL detras del hero de Inmersion.
 *
 * Es el momento firma de la linea: una activacion se siente antes de entenderse, y el
 * hero hace lo mismo. La paleta sale de la heredada de BTL (fuego, brasa) mas una tinta
 * fria que le da profundidad al remolino sobre negro.
 *
 * Tres guardas antes de montar three.js, porque esto no es barato:
 *   1. `prefers-reduced-motion` lo desactiva.
 *   2. Puntero grueso lo desactiva: sin puntero fino el efecto no responde a nada y en
 *      un movil ademas se come la bateria.
 *   3. Se monta despues de la primera pintura, para no competir con el titular.
 *
 * `autoDemo` deja el fluido en movimiento antes de que nadie toque el raton: sin eso, la
 * primera impresion del hero es un rectangulo negro.
 */

interface Props {
  /** Paleta del fluido. Por defecto, la del hero de Inmersión. */
  colores?: string[];
  /** Resolución de la simulación. Menos es más barato y más difuso. */
  resolucion?: number;
  /** Fuerza del movimiento automático, cuando nadie toca el ratón. */
  intensidad?: number;
  /** Clase de la envoltura, para que cada línea lo coloque como necesite. */
  clase?: string;
  /**
   * Modo barato, para cuando el fluido es fondo y no protagonista.
   *
   * Apaga las tres cosas que cuestan de verdad: la viscosidad (un solver iterativo),
   * BFECC (tres pases de advección en vez de uno) y la mitad de las iteraciones de
   * Poisson. Un fondo no necesita fidelidad, necesita ambiente.
   */
  barato?: boolean;
}

export default function EterLiquido({
  colores = ['#E27B34', '#8A2B1B', '#2C3E8F'],
  resolucion = 0.45,
  intensidad = 2.1,
  clase = 'eter',
  barato = false,
}: Props = {}) {
  const [montar, setMontar] = useState(false);

  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fino = window.matchMedia('(pointer: fine)').matches;
    if (quieto || !fino) return;
    const id = window.setTimeout(() => setMontar(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  if (!montar) return null;

  return (
    <div className={clase} aria-hidden="true">
      <LiquidEther
        colors={colores}
        mouseForce={barato ? 16 : 22}
        cursorSize={barato ? 150 : 110}
        isViscous={!barato}
        viscous={26}
        iterationsViscous={barato ? 8 : 26}
        iterationsPoisson={barato ? 10 : 26}
        resolution={resolucion}
        dt={barato ? 0.02 : 0.014}
        BFECC={!barato}
        isBounce={false}
        autoDemo
        autoSpeed={0.4}
        autoIntensity={intensidad}
        takeoverDuration={0.28}
        autoResumeDelay={2600}
        autoRampDuration={0.7}
        className="eter__lienzo"
      />
    </div>
  );
}
