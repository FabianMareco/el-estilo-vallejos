import { useLocale, useTranslations } from 'next-intl';
import Cabecera from './Cabecera';
import Pie from './Pie';

/** Marco común. `parcial` avisa cuando parte de la página existe solo en español. */
export default function Pagina({ children, parcial }: { children: React.ReactNode; parcial?: boolean }) {
  const t = useTranslations('sitio');
  const locale = useLocale();

  return (
    <div className="ev">
      <Cabecera />
      <main id="contenido" tabIndex={-1}>
        {parcial && locale !== 'es' && <p className="aviso s">{t('aviso')}</p>}
        {children}
      </main>
      <Pie />
    </div>
  );
}

export function Apertura({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="apertura telon">
      <h1>{titulo}</h1>
      <p>{children}</p>
    </div>
  );
}
