import { useTranslations } from 'next-intl';
import Pagina from '@/components/sitio/Pagina';
import Workshop, { isWorkshopActive } from '@/components/sitio/Workshop';
import { Link } from '@/navegacion';

const CAMINOS = ['maestro', 'lenguaje', 'archivo', 'transmision', 'investigacion'] as const;

export default function Portada() {
  const t = useTranslations('sitio');
  const voces = useTranslations('interviews').raw('voices') as { quote: string }[];
  const workshop = isWorkshopActive();

  return (
    <Pagina>
      <section className="portada">
        <img src="/manuel-iconic.png" width={683} height={1000} fetchPriority="high" alt={t('portada.alt')} />
        <div>
          <h1 translate="no">El Estilo Vallejos</h1>
          <p>{t('portada.bajada')}</p>
          <div className="acciones">
            <Link href="/maestro" className="btn">{t('portada.cta')}</Link>
            {workshop && <a href="#workshop" className="enlace s">{t('portada.workshop')}</a>}
          </div>
        </div>
        <p className="s credito">{t('portada.credito')}</p>
      </section>

      <section className="banda papel dos">
        <h2>{t('portada.quien_t')}</h2>
        <div>
          <p className="grande">{t('portada.quien')}</p>
          <p className="s fuente">
            {t('portada.quien_f')} <Link href="/maestro">{t('portada.quien_l')}</Link>
          </p>
        </div>
      </section>

      <section className="banda telon">
        <h2 className="s caminos-t">{t('portada.caminos')}</h2>
        <ul className="caminos">
          {CAMINOS.map((c) => (
            <li key={c}>
              <Link href={`/${c}`}>
                <span className="t">{t(`nav.${c}`)}</span>
                <span className="s">{t(`portada.c.${c}`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="banda papel dos">
        <h2 className="gigante" lang="es">El Adagio de los Tiempos</h2>
        <div>
          <p className="grande">{t('portada.pieza')}</p>
          <Link href="/archivo/p24" className="btn bordo">{t('portada.pieza_l')}</Link>
        </div>
      </section>

      <section className="banda voz">
        <blockquote>“{voces[0].quote}”</blockquote>
        <p className="s">{t('portada.voz_n')}</p>
        <Link href="/transmision" className="enlace s">{t('portada.voz_l')}</Link>
      </section>

      {workshop && <Workshop />}
    </Pagina>
  );
}
