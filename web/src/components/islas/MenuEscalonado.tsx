import { useEffect, useState } from 'react';
import StaggeredMenu from '../bits/StaggeredMenu/StaggeredMenu';

/**
 * Menu a pantalla completa, en lugar de barra de navegacion.
 *
 * La linea Recorrido no tiene cabecera: una barra fija le robaria borde superior a la
 * media, que es la protagonista. Queda un solo boton y, al abrirlo, el menu entra por
 * capas y los enlaces suben escalonados.
 *
 * Monta solo en el cliente a proposito. StaggeredMenu deja el panel en `opacity: 0` y lo
 * abre con GSAP; si Astro lo pintara en el servidor, quien navegue sin JavaScript se
 * quedaria con un panel invisible pegado a la derecha y sin forma de abrirlo. Sin
 * pintarlo, la pagina cae en la navegacion simple que el propio documento ya trae.
 */

type Enlace = { label: string; ariaLabel: string; link: string; activo?: boolean };
type Social = { label: string; link: string; icono?: string };

interface Props {
  enlaces: Enlace[];
  sociales: Social[];
  colores?: string[];
  acento?: string;
  /**
   * Marca del menu.
   */
  logo?: string;
  botonTexto?: [string, string];
  compacto?: boolean;
  retorno?: { label: string; link: string };
  onItemClick?: (item: Enlace) => void;
}

export default function MenuEscalonado({
  enlaces,
  sociales,
  colores = ['#161618', '#ED7620'],
  acento = '#ED7620',
  logo = '/marca/btl-trazo.png',
  botonTexto,
  compacto = false,
  retorno,
  onItemClick,
}: Props) {
  const [montado, setMontado] = useState(false);

  useEffect(() => setMontado(true), []);

  if (!montado) return null;

  return (
    <div className="menu-recorrido">
      <StaggeredMenu
        position="right"
        items={enlaces}
        socialItems={sociales}
        displaySocials
        displayItemNumbering
        colors={colores}
        accentColor={acento}
        logoUrl={logo}
        menuButtonColor="#EDEDE8"
        openMenuButtonColor="#0A0A0A"
        changeMenuColorOnOpen
        closeOnClickAway
        isFixed
        menuButtonText={botonTexto}
        compact={compacto}
        retorno={retorno}
        onItemClick={onItemClick}
      />
    </div>
  );
}
