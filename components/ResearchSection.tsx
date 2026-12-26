'use client';
import { useTranslations } from 'next-intl';
import { DRIVE_DOCUMENTS } from '@/lib/drive';

const researchDocs = [
  {
    title: 'Proyecto 2026 — Manuel Vallejos: su legado metodológico del Modern Jazz Dance',
    id: DRIVE_DOCUMENTS.mainResearch2026,
    year: '2026',
    type: 'Proyecto Principal',
    authors: 'Guterman, Mareco, Palet',
  },
  {
    title: 'Proyecto 2025 — Manuel Vallejos: su legado metodológico',
    id: DRIVE_DOCUMENTS.research2025,
    year: '2025',
    type: 'Proyecto',
    authors: 'Zourarakis, Guterman',
  },
  {
    title: 'La Clase de Técnica de Jazz I y II',
    id: DRIVE_DOCUMENTS.classJazzI_II,
    year: '2026',
    type: 'Material Pedagógico',
    authors: 'Palet, Mareco',
  },
  {
    title: 'Textos Soportes para Redacción — Manuel Vallejos 2025–2026',
    id: DRIVE_DOCUMENTS.textSupports,
    year: '2026',
    type: 'Marco Teórico',
    authors: 'Zourarakis',
  },
  {
    title: 'Pregunta de Investigación Madre',
    id: DRIVE_DOCUMENTS.researchQuestion,
    year: '2026',
    type: 'Metodología',
    authors: 'Palet',
  },
];

export default function ResearchSection() {
  const t = useTranslations('research');
  const objectives = t.raw('objectives') as string[];

  return (
    <section id="research" className="relative py-32 overflow-hidden">
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 100% 50%, rgba(139,58,42,0.15) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-4">
            04 — {t('title')}
          </p>
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-light text-[#F5F0E8] leading-none mb-4">
            {t('subtitle')}
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-[#D4A017] to-transparent mb-8" />
          <p className="font-body text-sm text-[#F5F0E8]/50 max-w-xl">{t('intro')}</p>
        </div>

        {/* Research question */}
        <div className="mb-20 p-8 border border-[#D4A017]/30 relative">
          <div className="absolute -top-3 left-6 bg-[#1A1612] px-3">
            <span className="font-mono text-xs tracking-widest uppercase text-[#D4A017]">
              {t('question_title')}
            </span>
          </div>
          <p className="font-display text-2xl italic text-[#F5F0E8]/80 leading-relaxed">
            "{t('question')}"
          </p>
        </div>

        {/* Objectives + Documents two-column */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Objectives */}
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/60 mb-8">
              {t('objectives_title')}
            </p>
            <ul className="space-y-5">
              {objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#D4A017]/40 mt-1 flex-shrink-0">
                    0{i + 1}
                  </span>
                  <p className="font-body text-sm text-[#F5F0E8]/65 leading-relaxed">{obj}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* CCC Context */}
          <div className="space-y-6">
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/60">
              Contexto Institucional
            </p>
            <div className="space-y-4">
              {[
                {
                  label: 'Marco',
                  value: 'Investigaciones en Residencia — Centro Cultural de la Cooperación',
                },
                { label: 'Duración', value: '6 meses (2025–2026)' },
                { label: 'Área', value: 'Danza / Artes del Movimiento' },
                {
                  label: 'Equipo',
                  value: 'Prof. Cecilia Guterman · Fabián Mareco · Malena Palet',
                },
                { label: 'Institución', value: 'Universidad Nacional de las Artes (UNA)' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 border-b border-[#F5F0E8]/5 pb-4">
                  <span className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/25 w-24 flex-shrink-0">
                    {item.label}
                  </span>
                  <span className="font-body text-sm text-[#F5F0E8]/65">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Documents */}
        <div>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/60 mb-8">
            {t('documents_title')}
          </p>
          <div className="space-y-2">
            {researchDocs.map((doc, i) => (
              <a
                key={i}
                href={`https://docs.google.com/document/d/${doc.id}/view`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-6 p-5 border border-[#F5F0E8]/8 hover:border-[#D4A017]/40 hover:bg-[#D4A017]/5 transition-all duration-300 group"
              >
                <span className="font-mono text-xs text-[#D4A017]/30 w-8 flex-shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-body text-sm text-[#F5F0E8]/75 group-hover:text-[#F5F0E8] transition-colors truncate">
                    {doc.title}
                  </div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-[#F5F0E8]/25 mt-1">
                    {doc.authors}
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="font-mono text-xs text-[#D4A017]/50 border border-[#D4A017]/20 px-2 py-1">
                    {doc.type}
                  </span>
                  <span className="font-mono text-xs text-[#F5F0E8]/25">{doc.year}</span>
                  <span className="font-mono text-xs text-[#D4A017]/40 group-hover:text-[#D4A017] transition-colors">
                    →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Essay CTA */}
        <div className="mt-16 border border-[#D4A017]/20 bg-[#D4A017]/4 p-8 grid sm:grid-cols-3 gap-6 items-center">
          <div className="sm:col-span-2">
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#D4A017]/60 mb-2">
              Análisis filosófico · Lectura académica
            </p>
            <h3 className="font-display text-2xl font-light text-[#F5F0E8]/90 mb-2">
              Después de la orgía y antes del cuerpo
            </h3>
            <p className="font-body text-sm text-[#F5F0E8]/45 leading-relaxed">
              Baudrillard, el simulacro y la resistencia de la técnica Vallejos. Un ensayo que debate
              por qué el Estilo Vallejos es la respuesta filosófica más contundente al diagnóstico
              posmoderno.
            </p>
          </div>
          <div className="flex sm:justify-end">
            <a
              href="/ensayo"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4A017] text-[#1A1612] font-mono text-[10px] tracking-widest uppercase hover:bg-[#F0C842] transition-colors group"
            >
              Leer ensayo
              <span className="group-hover:translate-x-0.5 transition-transform">→</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
