import { useTranslations } from 'next-intl';
import { DRIVE_FOLDER_ROOT } from '@/lib/drive';
import { ENSAYO_PUBLICO } from '@/lib/ensayo';
import { Link } from '@/navegacion';

const EQUIPO = ['Prof. Cecilia Guterman', 'Fabián Mareco', 'Malena Palet', 'Lic. Mariana Zourarakis'];

export default function Pie() {
  const t = useTranslations('sitio');
  const f = useTranslations('footer');
  const roles = t.raw('pie.roles') as string[];

  return (
    <footer className="pie">
      <div>
        <p className="t pie-marca" translate="no">El Estilo Vallejos</p>
        <p className="medida">{f('description')}</p>
        <p className="s">{f('patrimony')}</p>
      </div>
      <div className="s">
        <h2>{t('pie.equipo')}</h2>
        <ul>
          {EQUIPO.map((nombre, i) => (
            <li key={nombre}>
              <strong>{nombre}</strong>
              <br />
              {roles[i]}
            </li>
          ))}
        </ul>
      </div>
      <div className="s">
        <h2>{t('pie.mas')}</h2>
        <ul className="pie-enlaces">
          <li><Link href="/fondo">{t('nav.fondo')}</Link></li>
          <li><Link href="/transmision#seminarios">{t('pie.seminarios')}</Link></li>
          {ENSAYO_PUBLICO && <li><Link href="/ensayo">{t('pie.ensayo')}</Link></li>}
          <li>
            <a href={`https://drive.google.com/drive/folders/${DRIVE_FOLDER_ROOT}`} target="_blank" rel="noopener noreferrer">
              {t('pie.drive')}
            </a>
          </li>
          <li><a href="mailto:equipoestilovallejos@gmail.com">{t('pie.contacto')}</a></li>
        </ul>
      </div>
      <p className="s pie-derechos">© 2025–2026. {f('rights')}</p>
    </footer>
  );
}
