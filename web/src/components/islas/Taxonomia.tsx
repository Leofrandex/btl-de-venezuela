import { useState } from 'react';

/**
 * Taxonomia desplegable de los tres frentes.
 *
 * Es la respuesta al problema que dejo anotado CONTENT.md: en una landing unica, tres
 * unidades mas diez areas mas cinco pasos son demasiado si se apilan. Desplegadas de a
 * una, el visitante ve la estructura completa sin pagar por leerla entera.
 *
 * La altura se anima con una transicion de CSS sobre `grid-template-rows: 0fr -> 1fr`,
 * que anima altura desconocida sin medir nada en JavaScript ni pelear con el reflow.
 *
 * Accesibilidad: cada cabecera es un boton real con `aria-expanded` y `aria-controls`.
 * El panel plegado se cierra con `visibility: hidden` en CSS al terminar la transicion,
 * asi el contenido oculto tampoco queda en el orden de tabulacion.
 */

type Unidad = {
  id: string;
  nombre: string;
  linea: string;
  areas: readonly string[];
};

interface Props {
  unidades: readonly Unidad[];
}

export default function Taxonomia({ unidades }: Props) {
  const [abierta, setAbierta] = useState<string>(unidades[0]?.id ?? '');

  return (
    <div className="taxo">
      {unidades.map((u, i) => {
        const activa = abierta === u.id;
        return (
          <section className={`taxo__fila ${activa ? 'taxo__fila--activa' : ''}`} key={u.id}>
            <h3 className="taxo__cabecera">
              <button
                type="button"
                className="taxo__boton"
                aria-expanded={activa}
                aria-controls={`taxo-${u.id}`}
                onClick={() => setAbierta(activa ? '' : u.id)}
              >
                <span className="taxo__clave">{String(i + 1).padStart(2, '0')}</span>
                <span className="taxo__nombre">{u.nombre}</span>
                <span className="taxo__cuenta">
                  {u.areas.length} {u.areas.length === 1 ? 'area' : 'areas'}
                </span>
                <span className="taxo__signo" aria-hidden="true" />
              </button>
            </h3>

            <div className="taxo__caja" id={`taxo-${u.id}`}>
              <div className="taxo__interior">
                <p className="taxo__linea">{u.linea}</p>
                <ul className="taxo__areas">
                  {u.areas.map((a) => (
                    <li key={a}>
                      <span className="taxo__punto" aria-hidden="true" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
