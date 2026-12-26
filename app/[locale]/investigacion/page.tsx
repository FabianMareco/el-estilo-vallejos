import { useTranslations } from 'next-intl';
import Pagina, { Apertura } from '@/components/sitio/Pagina';
import { DRIVE_DOCUMENTS, getDocsViewUrl } from '@/lib/drive';
import { ENSAYO_PUBLICO } from '@/lib/ensayo';
import { metadatos } from '@/lib/metadatos';
import { Link } from '@/navegacion';

export const generateMetadata = metadatos('investigacion');

const DOCUMENTOS = [
  { titulo: 'Proyecto 2026 — Manuel Vallejos: su legado metodológico del Modern Jazz Dance', id: DRIVE_DOCUMENTS.mainResearch2026, detalle: 'Proyecto principal, 2026. Guterman, Mareco, Palet' },
  { titulo: 'Proyecto 2025 — Manuel Vallejos: su legado metodológico', id: DRIVE_DOCUMENTS.research2025, detalle: 'Proyecto, 2025. Zourarakis, Guterman' },
  { titulo: 'La Clase de Técnica de Jazz I y II', id: DRIVE_DOCUMENTS.classJazzI_II, detalle: 'Material pedagógico, 2026. Palet, Mareco' },
  { titulo: 'Textos Soportes para Redacción — Manuel Vallejos 2025–2026', id: DRIVE_DOCUMENTS.textSupports, detalle: 'Marco teórico, 2026. Zourarakis' },
  { titulo: 'Pregunta de Investigación Madre', id: DRIVE_DOCUMENTS.researchQuestion, detalle: 'Metodología, 2026. Palet' },
];

export default function Investigacion() {
  const t = useTranslations('sitio');
  const r = useTranslations('research');

  return (
    <Pagina parcial>
      <Apertura titulo={t('nav.investigacion')}>{r('intro')}</Apertura>

      <section className="banda voz">
        <h2>{r('question_title')}</h2>
        <blockquote>{r('question')}</blockquote>
      </section>

      <section className="banda papel dos">
        <div>
          <h2>{r('objectives_title')}</h2>
          <ul className="objetivos">
            {(r.raw('objectives') as string[]).map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
        <div>
          <h2>{t('investigacion.contexto')}</h2>
          <dl className="ficha-datos">
            {(t.raw('investigacion.ctx') as string[][]).map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="banda archivo">
        <div className="lista">
          <div>
            <h2>{r('documents_title')}</h2>
            <p>{t('investigacion.docs_n')}</p>
          </div>
          <ul lang="es">
            {DOCUMENTOS.map((d) => (
              <li key={d.id}>
                <a href={getDocsViewUrl(d.id)} target="_blank" rel="noopener noreferrer">
                  <span className="t">{d.titulo}</span>
                  <span className="desc">{d.detalle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {ENSAYO_PUBLICO && (
        <section className="banda telon dos">
          <h2 lang="es">Después de la orgía y antes del cuerpo</h2>
          <div>
            <p className="grande" lang="es">
              Baudrillard, el simulacro y la resistencia de la técnica Vallejos. Un ensayo que debate por qué el Estilo
              Vallejos es la respuesta filosófica más contundente al diagnóstico posmoderno.
            </p>
            <Link href="/ensayo" className="btn">{t('investigacion.ensayo')}</Link>
          </div>
        </section>
      )}
    </Pagina>
  );
}
