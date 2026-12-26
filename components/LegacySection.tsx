'use client';
import { useTranslations } from 'next-intl';
import { Flame } from 'lucide-react';

export default function LegacySection() {
  const t = useTranslations('legacy');

  return (
    <section
      id="legacy"
      className="relative py-40 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #1A1612 0%, #1C1409 60%, #1A1612 100%)',
      }}
    >
      {/* Atmospheric glow */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 50% 60%, rgba(180,120,0,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Section label */}
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-6">
          06 — {t('title')}
        </p>

        {/* Flame icon */}
        <div className="flex justify-center mb-10">
          <Flame
            size={40}
            className="text-[#D4A017]"
            style={{ filter: 'drop-shadow(0 0 20px rgba(212,160,23,0.5))' }}
          />
        </div>

        {/* Title */}
        <h2 className="font-display text-[clamp(3rem,8vw,7rem)] font-light text-[#F5F0E8] leading-none mb-6">
          {t('subtitle')}
        </h2>

        <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#D4A017] to-transparent mx-auto mb-12" />

        {/* Intro text */}
        <p className="font-body text-base text-[#F5F0E8]/70 max-w-2xl mx-auto leading-relaxed mb-16">
          {t('intro')}
        </p>

        {/* UNA info */}
        <div className="inline-block border border-[#D4A017]/25 px-8 py-6 mb-20">
          <p className="font-display text-sm italic text-[#F5F0E8]/70 leading-relaxed max-w-xl">
            {t('una_text')}
          </p>
        </div>

        {/* Main quote */}
        <div className="max-w-3xl mx-auto">
          <div className="font-display text-7xl text-[#D4A017]/90 mb-4">"</div>
          <blockquote className="font-display text-[clamp(1.4rem,3vw,2.2rem)] italic text-[#F5F0E8]/85 leading-relaxed mb-8">
            {t('quote')}
          </blockquote>
          <cite className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 not-italic">
            {t('quote_attribution')}
          </cite>
        </div>

        {/* Bottom decorative rule */}
        <div
          className="mt-24 h-px mx-auto max-w-sm"
          style={{
            background: 'linear-gradient(90deg, transparent, #D4A017, transparent)',
          }}
        />
      </div>
    </section>
  );
}
