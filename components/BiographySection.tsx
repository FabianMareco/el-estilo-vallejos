'use client';
import { useTranslations } from 'next-intl';

const timelineData = [
  {
    year: 'Chaco',
    event: 'Nace en el Chaco. Sus primeros pasos en la danza bajo la guía de Beatriz De Herles.',
    highlight: false,
  },
  {
    year: 'Resistencia',
    event: 'Viaja a Resistencia a perfeccionarse. Su profesora gestiona contactos para que pueda crecer.',
    highlight: false,
  },
  {
    year: '70s–80s',
    event: 'Llega a Buenos Aires. Se forma con Noemí Coelho, pionera del Modern Jazz. Integra el Modern Jazz Ballet.',
    highlight: true,
  },
  {
    year: 'NY · París',
    event: 'Formación internacional en Nueva York, París y festivales de Brasil (Bento Gonçalves, Joinville).',
    highlight: false,
  },
  {
    year: '2001',
    event: 'Ingresa como docente fundacional de la Cátedra Técnica de Jazz I, II, III y IV en la UNA.',
    highlight: true,
  },
  {
    year: '2007',
    event: 'Dicta clases en la Fundación Julio Bocca. Jurado en festivales nacionales e internacionales.',
    highlight: false,
  },
  {
    year: '2021',
    event: 'Fallecimiento. Su legado continúa vivo en las cátedras Guterman y Zangari de la UNA.',
    highlight: true,
  },
];

const lineageItems = [
  { name: 'Matt Mattox', role: 'Precursor del Modern Jazz' },
  { name: 'Paul Steffens', role: 'Discípulo de Matt Mattox' },
  { name: 'Noemí Coelho', role: 'Pionera del Modern Jazz en Argentina' },
  { name: 'Rodolfo Olguín', role: 'Co-pionero en Argentina' },
  { name: 'Manuel Vallejos', role: 'Maestro · UNA', highlight: true },
  { name: 'Cecilia Guterman · Cleria Zangari', role: 'Continuadoras del legado · UNA' },
];

export default function BiographySection() {
  const t = useTranslations('biography');

  return (
    <section id="biography" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 60% at 80% 40%, rgba(44,24,8,0.6) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-4">
            01 — {t('title')}
          </p>
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-light text-[#F5F0E8] leading-none mb-4">
            {t('subtitle')}
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-[#D4A017] to-transparent" />
        </div>

        {/* Bio grid */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          <div className="space-y-10">
            {[
              { title: t('origin_title'), text: t('origin_text') },
              { title: t('formation_title'), text: t('formation_text') },
            ].map((item, i) => (
              <div key={i} className="border-l-2 border-[#D4A017]/30 pl-6">
                <h3 className="font-display text-xl font-light text-[#D4A017] mb-3 italic">
                  {item.title}
                </h3>
                <p className="font-body text-[#F5F0E8]/65 leading-relaxed text-sm">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="space-y-10">
            {[
              { title: t('international_title'), text: t('international_text') },
              { title: t('una_title'), text: t('una_text') },
            ].map((item, i) => (
              <div key={i} className="border-l-2 border-[#D4A017]/30 pl-6">
                <h3 className="font-display text-xl font-light text-[#D4A017] mb-3 italic">
                  {item.title}
                </h3>
                <p className="font-body text-[#F5F0E8]/65 leading-relaxed text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Lineage */}
        <div className="mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/60 mb-8">
            Linaje Técnico
          </p>
          <div className="flex flex-wrap items-center gap-0">
            {lineageItems.map((item, i) => (
              <div key={i} className="flex items-center">
                <div
                  className={`px-4 py-3 ${
                    item.highlight
                      ? 'bg-[#D4A017]/15 border border-[#D4A017]/40'
                      : 'border border-[#F5F0E8]/10'
                  }`}
                >
                  <div
                    className={`font-display text-sm ${
                      item.highlight ? 'text-[#F0C842]' : 'text-[#F5F0E8]/70'
                    }`}
                  >
                    {item.name}
                  </div>
                  <div className="font-mono text-[9px] tracking-widest uppercase text-[#F5F0E8]/30 mt-0.5">
                    {item.role}
                  </div>
                </div>
                {i < lineageItems.length - 1 && (
                  <div className="w-6 h-px bg-[#D4A017]/30" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/60 mb-10">
            {t('timeline_title')}
          </p>
          <div className="relative">
            <div className="absolute left-[90px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#D4A017]/20 to-transparent" />
            <div className="space-y-6">
              {timelineData.map((item, i) => (
                <div key={i} className="flex items-start gap-8">
                  <div className="w-[90px] flex-shrink-0 text-right">
                    <span
                      className={`font-mono text-xs tracking-widest ${
                        item.highlight ? 'text-[#D4A017]' : 'text-[#F5F0E8]/30'
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>
                  <div className="relative flex-shrink-0 mt-1.5">
                    <div
                      className={`w-2 h-2 rounded-full -translate-x-1/2 ${
                        item.highlight ? 'bg-[#D4A017]' : 'bg-[#F5F0E8]/20'
                      }`}
                    />
                  </div>
                  <p
                    className={`font-body text-sm leading-relaxed pb-6 ${
                      item.highlight ? 'text-[#F5F0E8]/80' : 'text-[#F5F0E8]/45'
                    }`}
                  >
                    {item.event}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
