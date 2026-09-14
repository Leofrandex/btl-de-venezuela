import CountUp from '../bits/CountUp/CountUp';

/**
 * Un dato de la agencia, contado al entrar en pantalla.
 *
 * Todas las cifras que usa esta pagina salen de la estructura real de BTL (tres
 * unidades, diez areas, cinco pasos, dos oficinas). No hay ninguna metrica de resultado
 * inventada: CLAUDE.md lo prohibe y ademas se nota.
 */

interface Props {
  hasta: number;
  rotulo: string;
  nota?: string;
  retraso?: number;
}

export default function Cifra({ hasta, rotulo, nota, retraso = 0 }: Props) {
  return (
    <div className="cifra">
      <p className="cifra__valor cifras" aria-label={String(hasta)}>
        <CountUp to={hasta} from={0} duration={1.4} delay={retraso} />
      </p>
      <p className="cifra__rotulo">{rotulo}</p>
      {nota && <p className="cifra__nota">{nota}</p>}
    </div>
  );
}
