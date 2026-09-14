import ScrollReveal from '../bits/ScrollReveal/ScrollReveal';

/**
 * Manifiesto que se enciende palabra por palabra al bajar.
 *
 * ScrollReveal solo divide en palabras si `children` es una cadena literal, y lo que
 * Astro pasa por slot es un elemento, no una cadena. Por eso el texto entra como prop.
 */

interface Props {
  texto: string;
  claseTexto?: string;
  claseContenedor?: string;
  rotacion?: number;
  opacidadBase?: number;
  desenfoque?: boolean;
}

export default function TextoRevelado({
  texto,
  claseTexto = '',
  claseContenedor = '',
  rotacion = 2,
  opacidadBase = 0.08,
  desenfoque = true,
}: Props) {
  return (
    <ScrollReveal
      containerClassName={`revelado ${claseContenedor}`}
      textClassName={`revelado__texto ${claseTexto}`}
      baseRotation={rotacion}
      baseOpacity={opacidadBase}
      enableBlur={desenfoque}
      blurStrength={5}
      rotationEnd="center center"
      wordAnimationEnd="center center"
    >
      {texto}
    </ScrollReveal>
  );
}
