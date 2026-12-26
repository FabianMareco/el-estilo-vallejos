'use client';
import { useTranslations } from 'next-intl';

const icons = ['◈', '◎', '◐', '♩', '◢', '◇', '◉', '◆'];

export default function TechniqueSection() {
  const t = useTranslations('technique');
  const chars = t.raw('characteristics') as Array<{
    id: string;
    title: string;
    description: string;
  }>;

  const classStructure = [
    { level: 'Jazz I', items: ['Entrada en calor', 'Battement tendu – piqué', 'Rond de jambe', 'Plie', 'Grand Battement'] },
    { level: 'Jazz II', items: ['Entrada en calor', 'Battement tendu – piqué (ambos port de bras)', 'Rond de jambe', 'Plie', 'Plano secuencia', 'Grand Battement'] },
  ];

  return (
    <section
      id="technique"
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1A1612 0%, #1F1A14 50%, #1A1612 100%)' }}
    >
      {/* Accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(212,160,23,0.3), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-4">
            02 — {t('title')}
          </p>
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-light text-[#F5F0E8] leading-none mb-4">
            {t('subtitle')}
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-[#D4A017] to-transparent mb-8" />
          <p className="font-display text-xl italic text-[#F5F0E8]/70 max-w-2xl leading-relaxed">
            "{t('intro')}"
          </p>
        </div>

        {/* Characteristics grid */}
        <div className="mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-10">
            {t('characteristics_title')}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#F5F0E8]/5">
            {chars.map((char, i) => (
              <div
                key={char.id}
                className="bg-[#1A1612] p-6 hover:bg-[#221E18] transition-colors duration-300 group"
              >
                <div className="text-2xl text-[#D4A017]/90 mb-4 group-hover:text-[#D4A017]/70 transition-colors">
                  {icons[i]}
                </div>
                <h3 className="font-display text-lg font-light text-[#F0C842] mb-3">{char.title}</h3>
                <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">
                  {char.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Class structure */}
        <div className="mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-4">
            {t('class_title')}
          </p>
          <p className="font-body text-sm text-[#F5F0E8]/70 max-w-2xl leading-relaxed mb-10">
            {t('class_intro')}
          </p>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
            {classStructure.map((level) => (
              <div key={level.level} className="border border-[#D4A017]/20 p-6">
                <h3 className="font-mono text-sm tracking-widest uppercase text-[#D4A017] mb-4">
                  {level.level}
                </h3>
                <ul className="space-y-2">
                  {level.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-1 h-1 rounded-full bg-[#D4A017]/50 flex-shrink-0" />
                      <span className="font-body text-xs text-[#F5F0E8]/70">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Quote from Manuel's notebooks */}
        <div className="relative border-l-4 border-[#D4A017] pl-8 py-4 max-w-3xl">
          <div className="font-display text-5xl text-[#D4A017]/90 absolute -top-4 left-4">"</div>
          <p className="font-display text-2xl italic text-[#F5F0E8]/80 leading-relaxed mb-4">
            Las razones para bailar jazz pueden ser muy variadas, pero no podrán ser satisfechas si
            no es con un buen dominio de la técnica, que no es más que un buen dominio del cuerpo.
          </p>
          <span className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90">
            — Manuel Vallejos
          </span>
        </div>
      </div>
    </section>
  );
}
