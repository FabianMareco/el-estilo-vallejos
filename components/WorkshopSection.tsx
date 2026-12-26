import { useTranslations } from 'next-intl';
import { Mail } from 'lucide-react';

const EMAIL = 'equipoestilovallejos@gmail.com';
const MEDIA = '/workshop/estilo-vallejos-febrero-2027';

// El anuncio se oculta solo al terminar febrero de 2027 (hora de Buenos Aires).
export const isWorkshopActive = () => Date.now() < Date.parse('2027-03-01T00:00:00-03:00');

export default function WorkshopSection() {
  const t = useTranslations('workshop');

  return (
    <section
      id="workshop"
      aria-labelledby="workshop-title"
      className="relative bg-black py-20 md:py-28 px-6 scroll-mt-12"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <p className="font-display italic text-2xl text-[#F5F0E8]/80 mb-4">{t('eyebrow')}</p>
          <h2
            id="workshop-title"
            className="font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.95] text-[#F5F0E8] mb-6"
          >
            {t('title')}
          </h2>
          <p className="font-display text-3xl text-[#D4A017] mb-8">
            {t('date')}
            <span className="block text-xl text-[#F5F0E8]/80 mt-1">{t('place')}</span>
          </p>
          <p className="font-body text-lg text-[#F5F0E8]/80 leading-relaxed max-w-md mb-4">
            {t('description')}
          </p>
          <p className="font-body text-base text-[#F5F0E8]/70 leading-relaxed max-w-md mb-8">
            {t('soon')}
          </p>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(t('mail_subject'))}`}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4A017] text-[#1A1612] font-body font-bold hover:bg-[#F0C842] transition-colors duration-300"
          >
            <Mail size={18} aria-hidden="true" />
            {t('cta')}
          </a>
          <p className="font-body text-base text-[#F5F0E8]/70 mt-4 break-words">{EMAIL}</p>
        </div>

        <video
          controls
          playsInline
          preload="none"
          poster={`${MEDIA}.jpg`}
          width={720}
          height={900}
          aria-label={t('video_label')}
          className="w-full h-auto max-w-[460px] mx-auto border border-[#F5F0E8]/15"
        >
          <source src={`${MEDIA}.mp4`} type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
