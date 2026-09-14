import MagnetLines from '../bits/MagnetLines/MagnetLines';

/**
 * Campo de lineas que se orientan hacia el puntero.
 *
 * En la linea Sistema es la unica pieza del hero que se mueve, y no es decoracion
 * suelta: dice lo que dice la pagina, que hay un orden y que todo el orden apunta al
 * mismo sitio.
 *
 * Se monta siempre, tambien con puntero grueso. Sin puntero que seguir la reticula queda
 * quieta en su angulo base, y quieta sigue siendo el grafico que equilibra el hero: si
 * no se montara, la columna derecha quedaria vacia en tactil y el hero se caeria de un
 * lado. No hay movimiento continuo que desactivar, solo reaccion al puntero.
 */

interface Props {
  filas?: number;
  columnas?: number;
  color?: string;
}

export default function CampoMagnetico({ filas = 11, columnas = 11, color = '#1B26D6' }: Props) {
  return (
    <div className="campo" aria-hidden="true">
      <MagnetLines
        rows={filas}
        columns={columnas}
        containerSize="100%"
        lineColor={color}
        lineWidth="0.1rem"
        lineHeight="2.4rem"
        baseAngle={-15}
        className="campo__rejilla"
      />
    </div>
  );
}
