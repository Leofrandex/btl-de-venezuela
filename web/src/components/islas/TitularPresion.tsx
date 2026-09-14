import { useEffect, useState } from 'react';
import TextPressure from '../bits/TextPressure/TextPressure';

/**
 * Titular que se deforma bajo el puntero.
 *
 * Bricolage Grotesque es variable en peso (200 a 800) y en ancho (75% a 100%), asi que
 * el titular puede engordar y estirarse de verdad, no fingirlo con transform. No tiene
 * eje de cursiva, por eso `italic` va en false: pedirselo produciria una oblicua falsa.
 *
 * La fuente se sirve desde el proyecto (public/fuentes/bricolage.css) porque TextPressure
 * inyecta un `@import` con la URL que reciba, y el valor por defecto apunta a Google.
 *
 * Sin puntero fino no hay deformacion posible, asi que en tactil se entrega el mismo
 * titular como texto normal: mismo contenido, mismo peso visual, cero JavaScript.
 *
 * Accesibilidad: TextPressure parte el texto en un `<span>` por letra dentro de un `<h1>`
 * propio, y varios lectores de pantalla lo deletrean. Por eso el arbol accesible ve un
 * unico encabezado con el texto entero, y la version por letras va oculta.
 */

/**
 * `familia` y `hoja` son parametros y no constantes porque la linea Corriente usa la
 * misma mecanica con Anybody, que tiene el doble de rango en el eje de ancho. Los valores
 * por defecto son los de Inmersion, para que esa pagina siga funcionando sin cambios.
 */
interface Props {
  texto: string;
  color?: string;
  familia?: string;
  hoja?: string;
  /** Peso minimo en px del titular. Sube si la linea quiere el titular mas grande. */
  minimo?: number;
}

export default function TitularPresion({
  texto,
  color = '#F2F0EC',
  familia = 'Bricolage Grotesque',
  hoja = '/fuentes/bricolage.css',
  minimo = 44,
}: Props) {
  const [interactivo, setInteractivo] = useState(false);

  useEffect(() => {
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fino = window.matchMedia('(pointer: fine)').matches;
    setInteractivo(fino && !quieto);
  }, []);

  if (!interactivo) {
    return (
      <h1 className="presion presion--fija">
        {texto}
      </h1>
    );
  }

  return (
    <div className="presion" role="heading" aria-level={1} aria-label={texto}>
      <div className="presion__caja" aria-hidden="true">
        <TextPressure
          text={texto}
          fontFamily={familia}
          fontUrl={hoja}
          width
          weight
          italic={false}
          alpha={false}
          flex
          stroke={false}
          scale={false}
          textColor={color}
          minFontSize={minimo}
          className="presion__texto"
        />
      </div>
    </div>
  );
}
