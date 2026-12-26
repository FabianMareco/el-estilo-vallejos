'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/navegacion';
import type { Pieza } from '@/lib/archivo';

const FILTROS = ['todo', 'foto', 'documento', 'video', 'ccc'] as const;
type Filtro = (typeof FILTROS)[number];

export default function Catalogo({ piezas, inicial }: { piezas: Pieza[]; inicial?: string }) {
  const t = useTranslations('sitio.archivo');
  const [filtro, setFiltro] = useState<Filtro>(FILTROS.includes(inicial as Filtro) ? (inicial as Filtro) : 'todo');

  const elegir = (v: Filtro) => {
    setFiltro(v);
    window.history.replaceState(null, '', v === 'todo' ? window.location.pathname : `?tipo=${v}`);
  };

  const pasa = (p: Pieza, f: Filtro) =>
    f === 'todo' || p.tipo === f || (f === 'documento' && p.tipo === 'afiche');
  const visibles = piezas.filter((p) => pasa(p, filtro));
  const conImagen = visibles.filter((p) => p.imagen);
  const sinCatalogar = visibles.filter((p) => p.sinCatalogar);
  const lista = (tipos: Pieza['tipo'][]) =>
    visibles.filter((p) => tipos.includes(p.tipo) && !p.imagen && !p.sinCatalogar);
  const grupos = [
    { clave: 'foto', piezas: lista(['foto']) },
    { clave: 'documento', piezas: lista(['afiche', 'documento']) },
    { clave: 'video', piezas: lista(['video']) },
    { clave: 'ccc', piezas: lista(['ccc']), nota: t('ccc_n') },
  ].filter((g) => g.piezas.length > 0);

  return (
    <>
      <div className="filtros" role="group" aria-label={t('filtrar')}>
        {FILTROS.map((v) => (
          <button key={v} type="button" aria-pressed={filtro === v} onClick={() => elegir(v)}>
            {t(`f.${v}`)}
          </button>
        ))}
      </div>
      <p className="s cuenta" aria-live="polite">{t('cuenta', { n: visibles.length })}</p>

      {conImagen.map((p) => (
        <Link key={p.id} href={`/archivo/${p.id}`} className="destacada">
          <img src={p.imagen} width={683} height={1000} alt="" />
          <span>
            <span className="t">{t('escena')}</span>
            <span className="s">{t(`tipo.${p.tipo}`)}</span>
          </span>
        </Link>
      ))}

      {grupos.map((g) => (
        <section key={g.clave} className="lista">
          <div>
            <h2>{t(`f.${g.clave}`)}</h2>
            {g.nota && <p>{g.nota}</p>}
          </div>
          <ul>
            {g.piezas.map((p) => (
              <li key={p.id}>
                <Link href={`/archivo/${p.id}`}>
                  <span className="t" lang="es">{p.titulo}</span>
                  {p.descripcion && <span className="desc" lang="es">{p.descripcion}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {sinCatalogar.length > 0 && (
        <section className="lista">
          <div>
            <h2>{t('sincat')}</h2>
            <p>{t('sincat_n')}</p>
          </div>
          <ul className="fichitas s">
            {sinCatalogar.map((p) => (
              <li key={p.id}>
                <Link href={`/archivo/${p.id}`}>{t('sincat_i', { n: piezas.filter((x) => x.sinCatalogar).indexOf(p) + 1 })}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
