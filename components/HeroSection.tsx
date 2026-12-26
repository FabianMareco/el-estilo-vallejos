'use client';
import { useTranslations } from 'next-intl';
import { ArrowDown, Flame } from 'lucide-react';

export default function HeroSection({ showWorkshop = false }: { showWorkshop?: boolean }) {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background: abstract dance silhouette + atmospheric gradients */}
      <div className="absolute inset-0 z-0">
        {/* Deep background gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 30% 60%, #2C1A08 0%, #1A1612 50%, #0D0B09 100%)',
          }}
        />
        {/* Gold atmospheric glow - upper right */}
        <div
          className="absolute top-0 right-0 w-[50vw] h-[60vh] opacity-10"
          style={{
            background: 'radial-gradient(ellipse at 80% 10%, #D4A017 0%, transparent 70%)',
          }}
        />
        {/* Rust atmospheric glow - lower left */}
        <div
          className="absolute bottom-0 left-0 w-[40vw] h-[40vh] opacity-8"
          style={{
            background: 'radial-gradient(ellipse at 20% 100%, #8B3A2A 0%, transparent 70%)',
          }}
        />
        {/* Diagonal lines texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, #F5F0E8 0px, #F5F0E8 1px, transparent 1px, transparent 60px)',
          }}
        />
      </div>

      {/* Animated vertical lines */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[15, 35, 65, 85].map((pos, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: `${pos}%`,
              background:
                'linear-gradient(180deg, transparent 0%, rgba(212,160,23,0.15) 40%, rgba(212,160,23,0.15) 60%, transparent 100%)',
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div
            className="flex items-center gap-3 mb-8"
            style={{ animation: 'fadeUp 0.8s ease 0.2s both' }}
          >
            <Flame size={14} className="text-[#D4A017]" />
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]">
              {t('eyebrow')}
            </span>
          </div>

          {/* Main title */}
          <h1>
            <span
              className="block font-display text-[clamp(4rem,12vw,10rem)] font-light leading-[0.9] tracking-[-0.02em] text-[#F5F0E8] mb-2"
              style={{ animation: 'fadeUp 0.8s ease 0.4s both' }}
            >
              Manuel{' '}
            </span>
            <span
              className="block font-display text-[clamp(4rem,12vw,10rem)] font-light leading-[0.9] tracking-[-0.02em] mb-8"
              style={{
                animation: 'fadeUp 0.8s ease 0.55s both',
                background: 'linear-gradient(135deg, #D4A017 0%, #F0C842 50%, #B8860B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Vallejos
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="font-display text-[clamp(1.2rem,3vw,2rem)] font-light italic text-[#F5F0E8]/70 mb-10 max-w-2xl leading-tight"
            style={{ animation: 'fadeUp 0.8s ease 0.7s both' }}
          >
            {t('subtitle')}
          </p>

          {/* Description */}
          <p
            className="font-body text-base text-[#F5F0E8]/70 mb-12 max-w-lg leading-relaxed"
            style={{ animation: 'fadeUp 0.8s ease 0.85s both' }}
          >
            {t('description')}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4"
            style={{ animation: 'fadeUp 0.8s ease 1s both' }}
          >
            <a
              href="#biography"
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#D4A017] text-[#1A1612] font-body font-700 text-sm tracking-widest uppercase hover:bg-[#F0C842] transition-colors duration-300"
            >
              {t('cta_primary')}
            </a>
            <a
              href="#interviews"
              className="inline-flex items-center gap-2 px-8 py-3 border border-[#F5F0E8]/20 text-[#F5F0E8]/70 font-body text-sm tracking-widest uppercase hover:border-[#D4A017]/60 hover:text-[#D4A017] transition-colors duration-300"
            >
              {t('cta_secondary')}
            </a>
          </div>

          {showWorkshop && (
            <a
              href="#workshop"
              className="inline-block mt-8 py-2 font-body text-lg text-[#F0C842] underline underline-offset-4 decoration-[#D4A017]/60 hover:text-[#F5F0E8] transition-colors"
              style={{ animation: 'fadeUp 0.8s ease 1.1s both' }}
            >
              {t('workshop_link')}
            </a>
          )}
        </div>

        {/* Stats bar */}
        <div
          className="mt-20 pt-8 border-t border-[#F5F0E8]/10 grid grid-cols-3 gap-8 max-w-xl"
          style={{ animation: 'fadeUp 0.8s ease 1.2s both' }}
        >
          {[
            { value: '40+', label: t('years') },
            { value: '47+', label: t('students') },
            { value: 'UNA', label: t('university') },
          ].map((stat, i) => (
            <div key={i}>
              <div className="font-display text-3xl text-[#D4A017] font-light">{stat.value}</div>
              <div className="font-mono text-xs text-[#F5F0E8]/70 tracking-widest uppercase mt-1 leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
        style={{ animation: 'fadeIn 1s ease 2s both' }}
      >
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#F5F0E8]">
          Scroll
        </span>
        <ArrowDown size={14} className="text-[#D4A017] animate-bounce" />
      </div>
    </section>
  );
}
