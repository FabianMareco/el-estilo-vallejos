import type { Metadata } from 'next';
import Fondo from '@/components/sitio/Fondo';
import Pagina, { Apertura } from '@/components/sitio/Pagina';

export const metadata: Metadata = {
  title: 'Fondo y remeras',
  description: 'Remeras del Fondo Legado Vallejos. Lo recaudado financia becas de capacitación.',
};

export default function FondoPage() {
  return (
    <Pagina parcial>
      <Apertura titulo="Vestí el legado. Impulsá a un bailarín.">
        Todo lo recaudado financia becas de capacitación. Sin carácter lucrativo. Las becas dan acceso a la formación
        en el Estilo Vallejos a quien no puede costearlo.
      </Apertura>
      <Fondo />
    </Pagina>
  );
}
