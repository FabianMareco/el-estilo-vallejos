'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { DRIVE_DOCUMENTS } from '@/lib/drive';

export default function InterviewsSection() {
  const t = useTranslations('interviews');
  const voices = t.raw('voices') as Array<{ name: string; role: string; quote: string }>;
  const [activeVoice, setActiveVoice] = useState(0);

  const driveLinks = [
    { name: 'Cecilia Guterman', id: DRIVE_DOCUMENTS.entrevistaGuterman, type: 'doc' },
    { name: 'Cleria Zangari', id: DRIVE_DOCUMENTS.entrevistaZangariPDF, type: 'pdf' },
    { name: 'Laura Roatta', id: DRIVE_DOCUMENTS.entrevistaRoatta, type: 'doc' },
    { name: 'Valerio Cesio', id: DRIVE_DOCUMENTS.entrevistaValerio, type: 'doc' },
    { name: 'Noemí Coelho', id: DRIVE_DOCUMENTS.entrevistaCoelho, type: 'doc' },
    { name: 'Roxana Molinari', id: DRIVE_DOCUMENTS.entrevistaRoxana, type: 'pdf' },
    { name: 'Sandra Mirley', id: DRIVE_DOCUMENTS.entrevistaSandraMirley, type: 'doc' },
    { name: 'Susana Macri', id: DRIVE_DOCUMENTS.entrevistaSusanaMacri, type: 'doc' },
    { name: 'Mirtha Lima', id: DRIVE_DOCUMENTS.entrevistaTechi, type: 'doc' },
    { name: 'Compañeras del Chaco', id: DRIVE_DOCUMENTS.entrevistaCompaneras, type: 'doc' },
  ];

  return (
    <section id="interviews" className="relative py-32 overflow-hidden bg-[#141210]">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(212,160,23,0.2), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-4">
            03 — {t('title')}
          </p>
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-light text-[#F5F0E8] leading-none mb-4">
            {t('subtitle')}
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-[#D4A017] to-transparent mb-8" />
          <p className="font-body text-sm text-[#F5F0E8]/70 max-w-xl">{t('intro')}</p>
        </div>

        {/* Featured quote carousel */}
        <div className="mb-20 grid lg:grid-cols-5 gap-10">
          {/* Names list */}
          <div className="lg:col-span-2 space-y-1">
            {voices.map((v, i) => (
              <button
                key={i}
                onClick={() => setActiveVoice(i)}
                className={`w-full text-left px-4 py-3 transition-all duration-300 border-l-2 ${
                  activeVoice === i
                    ? 'border-[#D4A017] bg-[#D4A017]/10'
                    : 'border-transparent hover:border-[#D4A017]/30'
                }`}
              >
                <div
                  className={`font-display text-base ${
                    activeVoice === i ? 'text-[#F0C842]' : 'text-[#F5F0E8]/70'
                  } transition-colors`}
                >
                  {v.name}
                </div>
                <div className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 mt-0.5">
                  {v.role}
                </div>
              </button>
            ))}
          </div>

          {/* Quote display */}
          <div className="lg:col-span-3 flex flex-col justify-center">
            <div className="font-display text-6xl text-[#D4A017]/90 mb-4">"</div>
            <blockquote className="font-display text-[clamp(1.2rem,2.5vw,1.8rem)] italic text-[#F5F0E8]/80 leading-relaxed mb-6">
              {voices[activeVoice]?.quote}
            </blockquote>
            <div>
              <div className="font-display text-lg text-[#D4A017]">
                {voices[activeVoice]?.name}
              </div>
              <div className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 mt-1">
                {voices[activeVoice]?.role}
              </div>
            </div>
            <p className="font-body text-xs text-[#F5F0E8]/70 mt-6">{t('excerpt_note')}</p>
          </div>
        </div>

        {/* Documents grid */}
        <div>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-6">
            Entrevistas — Archivo Completo
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {driveLinks.map((doc, i) => (
              <a
                key={i}
                href={`https://drive.google.com/file/d/${doc.id}/view`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 border border-[#F5F0E8]/[0.08] hover:border-[#D4A017]/40 hover:bg-[#D4A017]/5 transition-all duration-300 group"
              >
                <div className="font-mono text-xs text-[#D4A017]/90 group-hover:text-[#D4A017] transition-colors">
                  {doc.type === 'pdf' ? '📄' : '📝'}
                </div>
                <div>
                  <div className="font-body text-xs text-[#F5F0E8]/70 group-hover:text-[#F5F0E8] transition-colors">
                    {doc.name}
                  </div>
                  <div className="font-mono text-xs uppercase tracking-widest text-[#F5F0E8]/70">
                    {doc.type.toUpperCase()}
                  </div>
                </div>
              </a>
            ))}
            <div className="flex items-center gap-3 p-4 border border-dashed border-[#F5F0E8]/[0.08]">
              <div className="font-mono text-xs text-[#F5F0E8]/70">+</div>
              <div className="font-body text-xs text-[#F5F0E8]/70 italic">
                Y 37+ entrevistas más en el archivo...
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
