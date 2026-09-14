import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import StickerPeel from '../bits/StickerPeel/StickerPeel';

/**
 * Mesa de trabajo con calcomanias despegables y arrastrables.
 *
 * Es el momento firma de la linea Taller: el material POP es literalmente el negocio de
 * BTL, asi que la pagina entrega una hoja de calcomanias en vez de hablar de ellas.
 *
 * Dos detalles que hay que respetar de StickerPeel:
 *
 *   1. Pide `inertia: true` a Draggable pero no registra el plugin. Sin registro, GSAP
 *      avisa por consola y el lanzamiento se pierde. Se registra aqui, una sola vez.
 *   2. Draggable toma como limite el nodo PADRE de la calcomania, asi que cada una tiene
 *      que colgar directamente de la mesa. Envolverlas rompe el arrastre: el limite
 *      pasaria a ser la envoltura. La posicion se pone por clase, en porcentajes, para
 *      que el pliego siga siendo responsivo.
 */

gsap.registerPlugin(InertiaPlugin);

const PEGATINAS = [
  { src: '/pegatinas/sello.svg', ancho: 200, giro: -8, sitio: 'mesa__pieza--a' },
  { src: '/pegatinas/pop.svg', ancho: 230, giro: 6, sitio: 'mesa__pieza--b' },
  { src: '/pegatinas/montaje.svg', ancho: 240, giro: -3, sitio: 'mesa__pieza--c' },
  { src: '/pegatinas/impacto.svg', ancho: 170, giro: 11, sitio: 'mesa__pieza--d' },
] as const;

export default function PliegoPegatinas() {
  const [listo, setListo] = useState(false);

  /* Se monta despues de la primera pintura: las cuatro imagenes y los filtros SVG no
     tienen por que competir con el resto de la seccion. */
  useEffect(() => setListo(true), []);

  return (
    <div className="mesa">
      <div className="mesa__regla" aria-hidden="true">
        <span>0</span><span>10</span><span>20</span><span>30</span>
        <span>40</span><span>50</span><span>60</span>
      </div>

      {listo &&
        PEGATINAS.map((p) => (
          <StickerPeel
            key={p.src}
            className={`mesa__pieza ${p.sitio}`}
            imageSrc={p.src}
            width={p.ancho}
            rotate={p.giro}
            peelDirection={0}
            peelBackHoverPct={22}
            peelBackActivePct={36}
            shadowIntensity={0.45}
            lightingIntensity={0.08}
          />
        ))}
    </div>
  );
}
