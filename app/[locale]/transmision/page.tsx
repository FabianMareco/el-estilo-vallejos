import { useTranslations } from 'next-intl';
import Pagina, { Apertura } from '@/components/sitio/Pagina';
import Seminarios from '@/components/sitio/Seminarios';
import Workshop, { isWorkshopActive } from '@/components/sitio/Workshop';
import { DRIVE_DOCUMENTS, getDriveViewUrl } from '@/lib/drive';
import { metadatos } from '@/lib/metadatos';
import { Link } from '@/navegacion';

export const generateMetadata = metadatos('transmision');

const ENTREVISTAS = [
  { nombre: 'Cecilia Guterman', id: DRIVE_DOCUMENTS.entrevistaGuterman },
  { nombre: 'Cleria Zangari', id: DRIVE_DOCUMENTS.entrevistaZangariPDF },
  { nombre: 'Laura Roatta', id: DRIVE_DOCUMENTS.entrevistaRoatta },
  { nombre: 'Valerio Cesio', id: DRIVE_DOCUMENTS.entrevistaValerio },
  { nombre: 'Noemí Coelho', id: DRIVE_DOCUMENTS.entrevistaCoelho },
  { nombre: 'Roxana Molinari', id: DRIVE_DOCUMENTS.entrevistaRoxana },
  { nombre: 'Sandra Mirley', id: DRIVE_DOCUMENTS.entrevistaSandraMirley },
  { nombre: 'Susana Macri', id: DRIVE_DOCUMENTS.entrevistaSusanaMacri },
  { nombre: 'Mirtha Lima', id: DRIVE_DOCUMENTS.entrevistaTechi },
  { nombre: 'Compañeras del Chaco', id: DRIVE_DOCUMENTS.entrevistaCompaneras },
];

export default function Transmision() {
  const t = useTranslations('sitio');
  const v = useTranslations('interviews');
  const l = useTranslations('legacy');
  const voces = v.raw('voices') as { name: string; role: string; quote: string }[];

  return (
    <Pagina parcial>
      <Apertura titulo={t('nav.transmision')}>{t('transmision.bajada')}</Apertura>

      <section id="testimonios" className="banda papel">
        <h2>{v('subtitle')}</h2>
        <p className="medida bajada">{v('intro')}</p>
        <div className="voces">
          {voces.map((x) => (
            <figure key={x.name}>
              <blockquote>“{x.quote}”</blockquote>
              <figcaption className="s"><strong>{x.name}</strong>{x.role}</figcaption>
            </figure>
          ))}
        </div>
        <p className="s">{v('excerpt_note')}</p>
        <h3 className="sub">{t('transmision.completas')}</h3>
        <p>{t('transmision.completas_n')}</p>
        <ul className="fichitas s">
          {ENTREVISTAS.map((e) => (
            <li key={e.nombre}>
              <a href={getDriveViewUrl(e.id)} target="_blank" rel="noopener noreferrer">{e.nombre}</a>
            </li>
          ))}
        </ul>
        <p className="s">{t('transmision.mas')}</p>
      </section>

      <section className="banda dos">
        <h2>{t('transmision.catedras')}</h2>
        <div>
          <p className="grande">{l('intro')}</p>
          <p className="medida">{l('una_text')}</p>
        </div>
      </section>

      {isWorkshopActive() && <Workshop />}
      <Seminarios />

      <section className="banda dos">
        <h2>{t('transmision.ccc_t')}</h2>
        <div>
          <p className="grande">{t('archivo.ccc_n')}</p>
          <Link href="/archivo?tipo=ccc" className="btn">{t('transmision.ccc_l')}</Link>
        </div>
      </section>
    </Pagina>
  );
}
