import ScrollStack, { ScrollStackItem } from '../bits/ScrollStack/ScrollStack';

/**
 * Portafolio que se apila al bajar. Momento firma de la linea Sistema.
 *
 * Cada ficha sube, se frena al llegar arriba y deja que la siguiente se le monte encima,
 * escalada. La pila que queda al final es la idea: un cuerpo de trabajo, no una lista.
 *
 * Las fichas van vacias a proposito y lo dicen. La regla de CLAUDE.md manda: hasta que
 * BTL entregue fotos y confirme que puede nombrar a sus clientes, la ranura declara el
 * hueco en vez de disimularlo.
 *
 * `useWindowScroll` en true: un area de scroll anidada dentro de una landing atrapa la
 * rueda del raton y es peor experiencia que el efecto que compra.
 */

type Ranura = { tipo: string; formato: string };

interface Props {
  ranuras: readonly Ranura[];
}

export default function PilaPortafolio({ ranuras }: Props) {
  return (
    <ScrollStack
      className="pila"
      useWindowScroll
      itemDistance={90}
      itemScale={0.028}
      itemStackDistance={22}
      stackPosition="22%"
      scaleEndPosition="12%"
      baseScale={0.86}
      rotationAmount={0}
      blurAmount={0.6}
    >
      {ranuras.map((r, i) => (
        <ScrollStackItem key={r.tipo} itemClassName="ficha">
          <div className="ficha__cuerpo">
            <div className="ficha__texto">
              <p className="ficha__clave">
                Pieza {String(i + 1).padStart(2, '0')} de {String(ranuras.length).padStart(2, '0')}
              </p>
              <h3 className="ficha__tipo">{r.tipo}</h3>
              <p className="ficha__estado">
                Ranura reservada. Espera fotografia, nombre del cliente y una linea de
                que se hizo.
              </p>
            </div>

            <div className="ficha__marco" data-formato={r.formato} aria-hidden="true">
              <span className="ficha__formato">{r.formato}</span>
            </div>
          </div>
        </ScrollStackItem>
      ))}
    </ScrollStack>
  );
}
