import { getTranslations } from 'next-intl/server';
import Datos from '@/components/sitio/Datos';
import Pagina, { Apertura } from '@/components/sitio/Pagina';
import { metadatos } from '@/lib/metadatos';

export const generateMetadata = metadatos('maestro');

const LINAJE = [
  'Matt Mattox',
  'Paul Steffens',
  'Noemí Coelho',
  'Rodolfo Olguín',
  'Manuel Vallejos',
  'Cecilia Guterman y Cleria Zangari',
];

export default async function Maestro({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  const { estado } = await searchParams;
  const t = await getTranslations('sitio');
  const b = await getTranslations('biography');
  const roles = t.raw('maestro.linaje_r') as string[];

  return (
    <Pagina>
      <Apertura titulo={t('nav.maestro')}>{t('maestro.bajada')}</Apertura>

      <section className="banda papel">
        <h2>{t('maestro.datos_t')}</h2>
        <Datos inicial={estado} />
      </section>

      <section className="banda telon">
        <h2>{b('subtitle')}</h2>
        <p className="s bajada">{t('maestro.bio_n')}</p>
        <div className="relato">
          {(['origin', 'formation', 'international', 'una'] as const).map((k) => (
            <div key={k}>
              <h3>{b(`${k}_title`)}</h3>
              <p>{b(`${k}_text`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="banda">
        <h2>{t('maestro.linaje')}</h2>
        <ol className="linaje">
          {LINAJE.map((n, i) => (
            <li key={n} className={n === 'Manuel Vallejos' ? 'eje' : undefined}>
              <span className="t">{n}</span>
              <span className="s">{roles[i]}</span>
            </li>
          ))}
        </ol>
      </section>
    </Pagina>
  );
}
