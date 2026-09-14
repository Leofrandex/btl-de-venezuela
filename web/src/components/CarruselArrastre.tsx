import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Carrusel horizontal arrastrable.
 *
 * Construido sobre scroll nativo con scroll-snap. El arrastre con el mouse es una mejora
 * encima, no un reemplazo: asi el teclado, el tactil y los lectores de pantalla siguen
 * funcionando sin codigo extra, que es lo que se rompe en los carruseles a base de
 * transform.
 *
 * Jack Morton ofrece un enlace para saltar su carrusel. Aqui el contenedor es un region
 * enfocable con instrucciones, que resuelve lo mismo sin agregar un enlace de escape.
 */

interface Props {
  children: ReactNode;
  etiqueta: string;
}

export default function CarruselArrastre({ children, etiqueta }: Props) {
  const pista = useRef<HTMLDivElement>(null);
  const [arrastrando, setArrastrando] = useState(false);
  const [puede, setPuede] = useState({ atras: false, adelante: false });

  const gesto = useRef({ activo: false, movido: false, inicioX: 0, inicioScroll: 0 });

  const medir = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPuede({ atras: el.scrollLeft > 1, adelante: el.scrollLeft < max - 1 });
  }, []);

  useEffect(() => {
    medir();
    const el = pista.current;
    if (!el) return;
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [medir]);

  const alBajar = (e: React.PointerEvent<HTMLDivElement>) => {
    // Solo mouse. El tactil ya tiene scroll nativo y secuestrarlo lo empeora.
    if (e.pointerType !== 'mouse') return;
    const el = pista.current;
    if (!el) return;
    gesto.current = {
      activo: true,
      movido: false,
      inicioX: e.clientX,
      inicioScroll: el.scrollLeft,
    };
    setArrastrando(true);
  };

  const alMover = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = pista.current;
    if (!gesto.current.activo || !el) return;
    const delta = e.clientX - gesto.current.inicioX;
    if (Math.abs(delta) > 3) gesto.current.movido = true;
    el.scrollLeft = gesto.current.inicioScroll - delta;
  };

  const alSoltar = () => {
    if (!gesto.current.activo) return;
    gesto.current.activo = false;
    setArrastrando(false);
  };

  /**
   * Si el gesto fue un arrastre y no un clic, cancela el clic que el navegador dispara
   * al soltar. Sin esto, arrastrar sobre una pieza abre su enlace.
   */
  const alHacerClic = (e: React.MouseEvent) => {
    if (gesto.current.movido) {
      e.preventDefault();
      e.stopPropagation();
      gesto.current.movido = false;
    }
  };

  const desplazar = (direccion: 1 | -1) => {
    const el = pista.current;
    if (!el) return;
    el.scrollBy({ left: direccion * Math.round(el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <div className="carrusel">
      <div
        ref={pista}
        className={`carrusel__pista${arrastrando ? ' carrusel__pista--activo' : ''}`}
        role="region"
        aria-label={`${etiqueta}. Desplazable en horizontal.`}
        tabIndex={0}
        onScroll={medir}
        onPointerDown={alBajar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerLeave={alSoltar}
        onPointerCancel={alSoltar}
        onClickCapture={alHacerClic}
      >
        {children}
      </div>

      <div className="carrusel__mandos">
        <button
          type="button"
          className="control"
          onClick={() => desplazar(-1)}
          disabled={!puede.atras}
        >
          <span aria-hidden="true">&#8592;</span>
          <span className="oculto-visual">Anterior</span>
        </button>
        <button
          type="button"
          className="control"
          onClick={() => desplazar(1)}
          disabled={!puede.adelante}
        >
          <span aria-hidden="true">&#8594;</span>
          <span className="oculto-visual">Siguiente</span>
        </button>
      </div>
    </div>
  );
}
