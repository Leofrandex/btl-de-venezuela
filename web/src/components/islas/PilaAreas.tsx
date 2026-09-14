import ScrollStack, { ScrollStackItem } from '../bits/ScrollStack/ScrollStack';

/**
 * Las ocho áreas de trabajo apiladas, momento firma de Directriz.
 *
 * POR QUÉ EXISTE. El detalle de las áreas eran ocho bloques uno debajo de otro: 6.056px,
 * el 40% de la página, para contenido que el visitante recorre en diagonal. Aquí cada
 * área es una ficha que sube, se frena arriba y deja que la siguiente se le monte encima
 * escalada. Se ve una a la vez, a pantalla casi completa, y las anteriores quedan
 * asomando detrás como una pila que crece. No se pierde nada del brief: las viñetas, la
 * pregunta, el botón con su asunto de correo y las fotos siguen en la ficha.
 *
 * `useWindowScroll` con `suave` en false: un área de scroll anidada dentro de una landing
 * atrapa la rueda del ratón, y el Lenis global que trae ScrollStack por defecto cambiaría
 * el tacto de toda la página y se pelearía con los ScrollTrigger que ya animan el resto.
 * Ver la nota en bits/ScrollStack/ScrollStack.tsx.
 *
 * Las fotos llegan ya filtradas desde la plantilla: `soloPresentes` resuelve en el build
 * si el archivo está en public/, y eso no se puede hacer desde el navegador.
 */

interface Foto {
  src: string;
  alt: string;
}

export interface AreaFicha {
  id: string;
  titulo: string;
  puntos: string[];
  pregunta: string;
  boton: string;
  /** Ya montado como mailto en la plantilla, con el asunto que definió el brief. */
  enlace: string;
  /** Trazado del icono del área, el mismo que usa la tarjeta de la rejilla. */
  icono: string;
  fotos: Foto[];
}

interface Props {
  areas: AreaFicha[];
}

export default function PilaAreas({ areas }: Props) {
  return (
    <ScrollStack
      className="pila-areas"
      useWindowScroll
      suave={false}
      itemDistance={70}
      itemScale={0.026}
      itemStackDistance={22}
      stackPosition="22%"
      scaleEndPosition="10%"
      baseScale={0.86}
      blurAmount={0}
    >
      {areas.map((a, i) => (
        <ScrollStackItem key={a.id} itemClassName="ficha-area">
          <article id={`area-${a.id}`}>
            <header className="ficha-area__alto">
              <p className="ficha-area__clave cifras">
                {String(i + 1).padStart(2, '0')}
                <span> / {String(areas.length).padStart(2, '0')}</span>
              </p>
              <svg className="ficha-area__icono" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d={a.icono}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </header>

            <div className="ficha-area__cuerpo">
              <div className="ficha-area__texto">
                <h3>{a.titulo}</h3>

                <ul className="ficha-area__puntos">
                  {a.puntos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>

                <p className="ficha-area__pregunta">{a.pregunta}</p>

                <a className="control ficha-area__boton" href={a.enlace}>
                  {a.boton}
                </a>
              </div>

              {a.fotos.length > 0 && (
                <div className="ficha-area__fotos" data-piezas={a.fotos.length}>
                  {a.fotos.map((f) => (
                    <img key={f.src} src={f.src} alt={f.alt} loading="lazy" decoding="async" />
                  ))}
                </div>
              )}
            </div>
          </article>
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}
