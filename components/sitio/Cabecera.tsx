'use client';
import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/navegacion';

const PAGINAS = ['maestro', 'lenguaje', 'archivo', 'transmision', 'investigacion'] as const;
const IDIOMAS = [
  { codigo: 'es', nombre: 'Español' },
  { codigo: 'en', nombre: 'English' },
  { codigo: 'pt', nombre: 'Português' },
];

export default function Cabecera() {
  const t = useTranslations('sitio');
  const locale = useLocale();
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => setAbierto(false), [ruta]);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAbierto(false);
      boton.current?.focus();
    };
    window.addEventListener('keydown', cerrar);
    return () => window.removeEventListener('keydown', cerrar);
  }, [abierto]);

  const actual = (p: string) =>
    ruta === `/${p}` || ruta.startsWith(`/${p}/`) || (p === 'investigacion' && ruta === '/ensayo');

  return (
    <header className="cab">
      <Link href="/" className="cab-marca" translate="no">
        El Estilo Vallejos
      </Link>
      <button
        ref={boton}
        type="button"
        className="cab-boton"
        aria-expanded={abierto}
        aria-controls="menu"
        onClick={() => setAbierto(!abierto)}
      >
        {t('menu')}
      </button>
      <div id="menu" className={abierto ? 'cab-menu abierto' : 'cab-menu'}>
        <nav aria-label={t('principal')}>
          {PAGINAS.map((p) => (
            <Link key={p} href={`/${p}`} aria-current={actual(p) ? 'page' : undefined}>
              {t(p === 'investigacion' ? 'nav.investigacion_corto' : `nav.${p}`)}
            </Link>
          ))}
          <Link href="/fondo" className="solo-movil" aria-current={actual('fondo') ? 'page' : undefined}>
            {t('nav.fondo')}
          </Link>
        </nav>
        <nav className="cab-idiomas" aria-label={t('idiomas')}>
          {IDIOMAS.map((i) => (
            <Link
              key={i.codigo}
              href={ruta}
              locale={i.codigo}
              hrefLang={i.codigo}
              lang={i.codigo}
              aria-label={i.nombre}
              aria-current={i.codigo === locale ? 'true' : undefined}
            >
              {i.codigo.toUpperCase()}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
