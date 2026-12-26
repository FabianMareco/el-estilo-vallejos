import { useTranslations } from 'next-intl';

const EMAIL = 'equipoestilovallejos@gmail.com';
const MEDIA = '/workshop/estilo-vallejos-febrero-2027';

// El anuncio se oculta solo al terminar febrero de 2027 (hora de Buenos Aires).
export const isWorkshopActive = () => Date.now() < Date.parse('2027-03-01T00:00:00-03:00');

export default function Workshop() {
  const t = useTranslations('workshop');

  return (
    <section id="workshop" className="banda telon dos workshop" aria-labelledby="workshop-t">
      <div>
        <h2 id="workshop-t">{t('title')}</h2>
        <p className="grande">{t('date')}<br />{t('place')}</p>
        <p className="medida">{t('eyebrow')}. {t('description')}</p>
        <p className="medida">{t('soon')}</p>
        <a className="btn" href={`mailto:${EMAIL}?subject=${encodeURIComponent(t('mail_subject'))}`}>{t('cta')}</a>
        <p className="s">{EMAIL}</p>
      </div>
      <video controls playsInline preload="none" poster={`${MEDIA}.jpg`} width={720} height={900} aria-label={t('video_label')}>
        <source src={`${MEDIA}.mp4`} type="video/mp4" />
      </video>
    </section>
  );
}
