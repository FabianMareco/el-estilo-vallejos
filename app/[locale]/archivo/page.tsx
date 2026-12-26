import { getTranslations } from 'next-intl/server';
import Catalogo from '@/components/sitio/Catalogo';
import Pagina from '@/components/sitio/Pagina';
import { PIEZAS } from '@/lib/archivo';
import { metadatos } from '@/lib/metadatos';

export const generateMetadata = metadatos('archivo');

export default async function Archivo({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const { tipo } = await searchParams;
  const t = await getTranslations('sitio');

  return (
    <Pagina parcial>
      <div className="banda archivo">
        <h1>{t('nav.archivo')}</h1>
        <p className="grande medida">{t('archivo.bajada')}</p>
        <p className="s">{t('archivo.reserva')}</p>
        <Catalogo key={tipo} piezas={PIEZAS} inicial={tipo} />
      </div>
    </Pagina>
  );
}
