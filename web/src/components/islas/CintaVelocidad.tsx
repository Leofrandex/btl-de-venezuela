import ScrollVelocity from '../bits/ScrollVelocity/ScrollVelocity';

/**
 * Marquesina reactiva al scroll. Envuelve ScrollVelocity para que Astro solo tenga que
 * pasar datos serializables: el componente de ReactBits pide ReactNode[] y funciones,
 * y nada de eso cruza el limite de una isla.
 *
 * Cada fila corre a su propia velocidad y en su propio sentido: al bajar, las filas se
 * separan. Es el gesto de NVE, y aqui carga el contenido real de las diez areas.
 */

interface Props {
  /** `velocidad` negativa invierte el sentido de la fila. */
  filas: { texto: string; velocidad: number; clase?: string }[];
}

export default function CintaVelocidad({ filas }: Props) {
  return (
    <div className="cinta" aria-hidden="true">
      {filas.map((fila, i) => (
        <ScrollVelocity
          key={i}
          texts={[fila.texto]}
          velocity={fila.velocidad}
          damping={60}
          stiffness={320}
          numCopies={8}
          parallaxClassName="cinta__fila"
          scrollerClassName={`cinta__pista ${fila.clase ?? ''}`}
        />
      ))}
    </div>
  );
}
