import ElectricBorder from '../bits/ElectricBorder/ElectricBorder';

/**
 * Marco vivo alrededor del cierre de la linea Sistema.
 *
 * Toda la pagina es hairlines quietas, asi que un solo borde que se mueve carga con todo
 * el enfasis del cierre sin que haga falta subir el tamano de nada.
 *
 * El contenido entra por slot desde Astro, no como prop: aqui si funciona, porque
 * ElectricBorder trata a `children` como un nodo cualquiera y no lo inspecciona.
 */

interface Props {
  color?: string;
  children?: React.ReactNode;
}

export default function BordeElectrico({ color = '#1B26D6', children }: Props) {
  return (
    <ElectricBorder color={color} speed={0.7} chaos={0.45} borderRadius={2} className="cierre-marco">
      {children}
    </ElectricBorder>
  );
}
