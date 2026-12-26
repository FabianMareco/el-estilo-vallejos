'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Estado, { type EstadoClave } from './Estado';

type Dato = { cuando: string; texto: string; estado: EstadoClave; fuente: string };
type Grupo = { titulo: string; datos: Dato[] };
const ESTADOS: EstadoClave[] = ['doc', 'tes', 'ver'];

export default function Datos({ inicial }: { inicial?: string }) {
  const t = useTranslations('sitio');
  const grupos = t.raw('maestro.grupos') as Grupo[];
  const [filtro, setFiltro] = useState(ESTADOS.includes(inicial as EstadoClave) ? inicial! : 'todos');

  const elegir = (v: string) => {
    setFiltro(v);
    window.history.replaceState(null, '', v === 'todos' ? window.location.pathname : `?estado=${v}`);
  };

  const visibles = grupos
    .map((g) => ({ ...g, datos: g.datos.filter((d) => filtro === 'todos' || d.estado === filtro) }))
    .filter((g) => g.datos.length > 0);

  return (
    <>
      <div className="filtros" role="group" aria-label={t('maestro.filtrar')}>
        {['todos', ...ESTADOS].map((v) => (
          <button key={v} type="button" aria-pressed={filtro === v} onClick={() => elegir(v)}>
            {v === 'todos' ? t('maestro.todos') : t(`estados.${v}`)}
          </button>
        ))}
      </div>
      <p className="s cuenta" aria-live="polite">
        {t('maestro.cuenta', { n: visibles.reduce((n, g) => n + g.datos.length, 0) })}
      </p>
      {visibles.map((g) => (
        <section key={g.titulo} className="grupo">
          <h3>{g.titulo}</h3>
          <ol>
            {g.datos.map((d) => (
              <li key={d.texto}>
                {d.cuando && <strong className="t cuando">{d.cuando}</strong>}
                <p>{d.texto}</p>
                <details>
                  <summary>
                    <Estado clave={d.estado}>{t(`estados.${d.estado}`)}</Estado> <span className="ver">{t('maestro.fuente')}</span>
                  </summary>
                  <p className="s">{d.fuente}</p>
                </details>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
