import { useTranslations } from 'next-intl';
import Estado from '@/components/sitio/Estado';
import Pagina, { Apertura } from '@/components/sitio/Pagina';
import { metadatos } from '@/lib/metadatos';

export const generateMetadata = metadatos('lenguaje');

export default function Lenguaje() {
  const t = useTranslations('sitio');
  const c = useTranslations('technique');
  const l = useTranslations('legacy');
  const rasgos = c.raw('characteristics') as { id: string; title: string; description: string }[];

  return (
    <Pagina>
      <Apertura titulo={t('nav.lenguaje')}>{c('subtitle')}</Apertura>

      <section className="banda voz">
        <h2>{t('lenguaje.cuaderno')}</h2>
        <blockquote>“{l('quote')}”</blockquote>
        <p className="s">{l('quote_attribution')}</p>
      </section>

      <section className="banda papel">
        <h2>{c('characteristics_title')}</h2>
        <p className="s bajada">
          <Estado clave="int">{t('estados.int')}</Estado> {t('lenguaje.lectura')}
        </p>
        <dl className="rasgos">
          {rasgos.map((r) => (
            <div key={r.id}>
              <dt>{r.title}</dt>
              <dd>{r.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="banda telon">
        <h2>{c('class_title')}</h2>
        <p className="medida bajada">{c('class_intro')}</p>
        <div className="clase">
          {(['c1', 'c2'] as const).map((k, i) => (
            <div key={k}>
              <h3>{i === 0 ? 'Jazz I' : 'Jazz II'}</h3>
              <ol>
                {(t.raw(`lenguaje.${k}`) as string[]).map((x) => <li key={x}>{x}</li>)}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="banda voz">
        <blockquote className="menor">“{t('lenguaje.frase')}”</blockquote>
        <p className="s">{t('lenguaje.frase_n')}</p>
      </section>
    </Pagina>
  );
}
