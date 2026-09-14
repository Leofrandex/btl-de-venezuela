import { useEffect, useState } from 'react';
import { oficinas } from '../data/contenido';

/**
 * Relojes en vivo de las dos oficinas.
 *
 * Isla React, montada con client:visible: no se hidrata hasta que la seccion entra en
 * pantalla, asi el resto de la pagina no paga por ella.
 *
 * El render inicial (servidor y primera pintura) sale sin hora, y la hora aparece cuando
 * el efecto corre en el cliente. Eso evita el desajuste de hidratacion que produciria
 * calcular una hora distinta en el build y en el navegador.
 */

type Lectura = {
  hora: string;
  minuto: string;
  segundo: string;
  periodo: string;
  desfase: string;
};

function leer(zona: string): Lectura {
  const ahora = new Date();

  const partes = new Intl.DateTimeFormat('es', {
    timeZone: zona,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(ahora);

  const buscar = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? '';

  /**
   * Desfase respecto a UTC, mostrado a proposito.
   *
   * Caracas es UTC-4 todo el año y Miami es UTC-4 de marzo a noviembre, asi que la mayor
   * parte del año los dos relojes marcan la misma hora. Sin el desfase a la vista, eso se
   * lee como un reloj roto en vez de como el dato real que es.
   */
  const desfase =
    new Intl.DateTimeFormat('en', { timeZone: zona, timeZoneName: 'shortOffset' })
      .formatToParts(ahora)
      .find((p) => p.type === 'timeZoneName')?.value ?? '';

  return {
    hora: buscar('hour'),
    minuto: buscar('minute'),
    segundo: buscar('second'),
    periodo: buscar('dayPeriod').replace(/\./g, '').toUpperCase(),
    desfase,
  };
}

export default function Relojes() {
  const [lecturas, setLecturas] = useState<Lectura[] | null>(null);

  useEffect(() => {
    const tic = () => setLecturas(oficinas.map((o) => leer(o.zona)));
    tic();
    const id = window.setInterval(tic, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <ul className="relojes">
      {oficinas.map((oficina, i) => {
        const l = lecturas?.[i];
        return (
          <li className="reloj" key={oficina.ciudad}>
            <h3 className="reloj__ciudad">{oficina.ciudad}</h3>
            <p className="reloj__pais">{oficina.pais}</p>

            {l ? (
              <>
                <p className="reloj__hora cifras">
                  <span>{l.hora}</span>
                  <span className="reloj__dos-puntos">:</span>
                  <span>{l.minuto}</span>
                  <span className="reloj__segundo">{l.segundo}</span>
                  <span className="reloj__periodo">{l.periodo}</span>
                </p>
                <p className="reloj__desfase cifras">{l.desfase}</p>
              </>
            ) : (
              /* Estado inicial: la caja ya ocupa su sitio, asi nada salta al llegar la hora. */
              <p className="reloj__hora reloj__hora--espera cifras" aria-hidden="true">
                <span>00</span>
                <span className="reloj__dos-puntos">:</span>
                <span>00</span>
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
