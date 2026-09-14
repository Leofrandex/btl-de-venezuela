import { useEffect, useRef, useState } from 'react';

/**
 * Una cifra de la barra de trayectoria de Directriz.
 *
 * Las seis cifras salen del brief del cliente, no de una estimación nuestra, y por eso
 * este componente tiene dos reglas que pesan más que la animación:
 *
 * 1. EL NÚMERO SE PINTA EN EL SERVIDOR. La versión anterior delegaba en CountUp, que no
 *    escribe nada hasta que React hidrata: el HTML salía con el signo y el sufijo pero
 *    sin número, así que sin JavaScript, con el JavaScript aún cargando o si la isla
 *    fallaba, la sección se leía "+ AÑOS" y las otras cinco solo "+". La cifra que
 *    respalda la trayectoria del cliente desaparecía.
 * 2. LA CUENTA TERMINA EN SU VALOR Y EN SU TIEMPO. CountUp no anima por duración, anima
 *    con un muelle cuyo `duration` solo ajusta rigidez y amortiguación; salía tan
 *    sobreamortiguado que tardaba entre seis y ocho segundos en asentarse. Mientras
 *    tanto mostraba +457 donde el brief dice +500. Quien pasara rápido leía una cifra
 *    falsa. Aquí la interpolación va por tiempo real y el último fotograma asigna el
 *    valor exacto.
 *
 * El estado arranca en `valor` para que el primer render del cliente coincida con el del
 * servidor y no haya desajuste de hidratación. La animación empieza después, ya montado.
 * Como la isla es `client:visible`, hidrata justo cuando la cifra entra en pantalla, que
 * es cuando conviene que empiece a contar.
 */

interface Props {
  valor: number;
  prefijo: string;
  sufijo: string;
  /** Milisegundos de espera, para que las seis cifras no arranquen a la vez. */
  retraso?: number;
}

const DURACION = 1400;

/** Salida exponencial: arranca rápido y aterriza sin rebote. */
const suavizado = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export default function CifraDirectriz({ valor, prefijo, sufijo, retraso = 0 }: Props) {
  const [mostrado, setMostrado] = useState(valor);
  const cuadro = useRef<number>(0);
  const espera = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const caja = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    /* Con menos movimiento la cifra se queda como vino del servidor: ya es la correcta. */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const arrancar = () => {
      const inicio = performance.now();
      const paso = (ahora: number) => {
        const t = Math.min(1, (ahora - inicio) / DURACION);
        if (t >= 1) {
          setMostrado(valor); /* el valor exacto, no el redondeo de la interpolación */
          return;
        }
        setMostrado(Math.round(valor * suavizado(t)));
        cuadro.current = requestAnimationFrame(paso);
      };
      setMostrado(0);
      cuadro.current = requestAnimationFrame(paso);
    };

    const lanzar = () => {
      if (retraso > 0) espera.current = setTimeout(arrancar, retraso);
      else arrancar();
    };

    /**
     * En Directriz la seccion de cifras va anclada y el scroll las va sacando de una en
     * una: cada tarjeta recibe la clase `dentro` cuando le toca. Contar al montar dejaba
     * el numero ya asentado antes de que su tarjeta apareciera, asi que el conteo se
     * perdia entero.
     *
     * Si no hay una `.cifra` alrededor (Corriente usa `.c-cifra`) se cuenta al montar,
     * que es el comportamiento de siempre.
     */
    const tarjeta = caja.current?.closest('.cifra');

    if (!tarjeta || tarjeta.classList.contains('dentro')) {
      lanzar();
    } else {
      const vigia = new MutationObserver(() => {
        if (!tarjeta.classList.contains('dentro')) return;
        vigia.disconnect();
        lanzar();
      });
      vigia.observe(tarjeta, { attributes: true, attributeFilter: ['class'] });

      return () => {
        vigia.disconnect();
        if (espera.current) clearTimeout(espera.current);
        cancelAnimationFrame(cuadro.current);
      };
    }

    return () => {
      if (espera.current) clearTimeout(espera.current);
      cancelAnimationFrame(cuadro.current);
    };
  }, [valor, retraso]);

  return (
    <span ref={caja} className="cifra__valor cifras" aria-label={`${prefijo}${valor}${sufijo}`}>
      <span aria-hidden="true">
        <span className="cifra__signo">{prefijo}</span>
        {mostrado}
        {sufijo && <span className="cifra__sufijo">{sufijo}</span>}
      </span>
    </span>
  );
}
