import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import Estado from '@/components/sitio/Estado';
import Pagina from '@/components/sitio/Pagina';
import { buscarPieza, SIN_CATALOGAR, type Pieza } from '@/lib/archivo';
import { getViewUrl } from '@/lib/gallery-data';
import { Link } from '@/navegacion';

type Props = { params: Promise<{ locale: string; id: string }> };

async function titulo(p: Pieza) {
  const t = await getTranslations('sitio.archivo');
  if (p.id === 'escena') return t('escena');
  return p.sinCatalogar ? t('sincat_i', { n: SIN_CATALOGAR.indexOf(p) + 1 }) : p.titulo;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = buscarPieza((await params).id);
  return p ? { title: await titulo(p) } : {};
}

export default async function Ficha({ params }: Props) {
  const p = buscarPieza((await params).id);
  if (!p) notFound();

  const t = await getTranslations('sitio');
  const nombre = await titulo(p);
  const sin = t('archivo.sin');
  const campos: [string, string][] = [
    [t('archivo.campo.tipo'), t(`archivo.tipo.${p.tipo}`)],
    [t('archivo.campo.personas'), p.personas ?? sin],
    ...(p.otros ?? []),
    [t('archivo.campo.fecha'), p.fecha ?? sin],
    [t('archivo.campo.lugar'), p.lugar ?? sin],
    [t('archivo.campo.autoria'), sin],
    [t('archivo.campo.procedencia'), sin],
    [t('archivo.campo.derechos'), sin],
  ];

  return (
    <Pagina parcial={p.id !== 'escena'}>
      <article className="ficha">
        {p.imagen ? (
          <img src={p.imagen} width={683} height={1000} alt={t('portada.alt')} />
        ) : (
          <div className="reserva s"><p>{t('archivo.imagen')}</p></div>
        )}
        <div>
          <Link href="/archivo" className="enlace s">{t('archivo.volver')}</Link>
          <h1>{nombre}</h1>
          {p.descripcion && <p className="medida" lang="es">{p.descripcion}</p>}
          {p.id === 'escena' && <p>{t('archivo.provisorio')}</p>}
          <dl className="ficha-datos">
            {campos.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
            <div>
              <dt>{t('archivo.campo.estado')}</dt>
              <dd><Estado clave="ver">{t('estados.ver')}</Estado></dd>
            </div>
          </dl>
          {p.pista && (
            <div className="pista">
              <h2>{t('archivo.pista')}</h2>
              <p lang="es">{p.pista}</p>
            </div>
          )}
          <div className="acciones">
            <a className="btn" href={`mailto:equipoestilovallejos@gmail.com?subject=${encodeURIComponent(`Dato sobre: ${nombre} (${p.id})`)}`}>
              {t('archivo.aportar')}
            </a>
            {p.driveId && (
              <a className="enlace s" href={getViewUrl(p.driveId)} target="_blank" rel="noopener noreferrer">{t('archivo.drive')}</a>
            )}
          </div>
        </div>
      </article>
    </Pagina>
  );
}
