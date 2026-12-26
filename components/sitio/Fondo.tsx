'use client';
import { useState } from 'react';
import Image from 'next/image';
import { SHIRTS, SIZES } from '@/lib/remeras';
import { FaltaUnPaso, useCorreo } from './Correo';

type Color = 'Negro' | 'Blanco';
type Item = { clave: string; nombre: string; color: Color; talle: string; cantidad: number };

const INTERESES = [
  ['remera', 'Quiero una remera'],
  ['beca', 'Quiero una beca'],
  ['seminario', 'Consulta sobre seminarios'],
  ['online', 'Formación online'],
  ['apoyar', 'Quiero apoyar el Fondo'],
];

export default function Fondo() {
  const [remera, setRemera] = useState(SHIRTS[0]);
  const [color, setColor] = useState<Color>('Negro');
  const [talle, setTalle] = useState('');
  const [items, setItems] = useState<Item[]>([]);
  const [aviso, setAviso] = useState('');
  const [form, setForm] = useState({ nombre: '', email: '', interes: '', mensaje: '' });
  const { preparado, preparar, volver } = useCorreo();
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const agregar = (e: React.FormEvent) => {
    e.preventDefault();
    const clave = `${remera.id}-${color}-${talle}`;
    setItems((prev) =>
      prev.some((i) => i.clave === clave)
        ? prev.map((i) => (i.clave === clave ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...prev, { clave, nombre: remera.name, color, talle, cantidad: 1 }],
    );
    setForm((f) => ({ ...f, interes: f.interes || 'remera' }));
    setAviso(`Agregaste ${remera.name}, ${color.toLowerCase()}, talle ${talle}.`);
  };

  const cambiar = (clave: string, d: number) =>
    setItems((prev) => prev.map((i) => (i.clave === clave ? { ...i, cantidad: Math.max(1, i.cantidad + d) } : i)));

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const seleccion = items.map((i) => `- ${i.nombre}, ${i.color}, talle ${i.talle}, cantidad ${i.cantidad}`).join('\n');
    preparar(
      'Fondo Legado Vallejos — Consulta',
      `Nombre: ${form.nombre}\nEmail: ${form.email}\nInterés: ${form.interes}\n${seleccion ? `\nSelección:\n${seleccion}\n` : ''}\nMensaje:\n${form.mensaje}`,
    );
  };

  return (
    <div lang="es">
      <section className="banda papel">
        <h2>Elegí tu remera</h2>
        <form className="dos remeras" onSubmit={agregar}>
          <Image
            className="remera-foto"
            src={remera.imgs[color]}
            alt={`${remera.name}, ${color.toLowerCase()}`}
            width={900}
            height={900}
            sizes="(max-width: 760px) 90vw, 45vw"
          />
          <div>
            <fieldset className="disenos">
              <legend>Diseño</legend>
              {SHIRTS.map((s) => (
                <label key={s.id}>
                  <input type="radio" name="diseno" checked={remera.id === s.id} onChange={() => setRemera(s)} />
                  <span><strong>{s.name}</strong> {s.subtitle}. {s.desc}</span>
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Color</legend>
              {(['Negro', 'Blanco'] as const).map((c) => (
                <label key={c}>
                  <input type="radio" name="color" checked={color === c} onChange={() => setColor(c)} /> {c}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Talle</legend>
              {SIZES.map((s) => (
                <label key={s}>
                  <input type="radio" name="talle" required checked={talle === s} onChange={() => setTalle(s)} /> {s}
                </label>
              ))}
            </fieldset>
            <button type="submit" className="btn">Agregar a la consulta</button>
            <p className="s" role="status">{aviso}</p>
          </div>
        </form>
      </section>

      <section id="fondo-contacto" className="banda papel sigue">
        <div className="dos">
          <div>
            <h2>Escribile al Fondo</h2>
            <p className="bajada">Lo recaudado financia becas con Cecilia Guterman y Cleria Zangari. Sin fines de lucro.</p>
            {items.length > 0 && (
              <>
                <h3>Tu selección</h3>
                <ul className="seleccion">
                  {items.map((i) => (
                    <li key={i.clave}>
                      <span>{i.nombre}, {i.color.toLowerCase()}, talle {i.talle}</span>
                      <span className="cantidad">
                        <button type="button" aria-label={`Quitar una unidad de ${i.nombre}`} disabled={i.cantidad === 1} onClick={() => cambiar(i.clave, -1)}>−</button>
                        <span>{i.cantidad}</span>
                        <button type="button" aria-label={`Sumar una unidad de ${i.nombre}`} onClick={() => cambiar(i.clave, 1)}>+</button>
                        <button type="button" className="quitar" onClick={() => setItems((p) => p.filter((x) => x.clave !== i.clave))}>Quitar</button>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          {preparado ? (
            <FaltaUnPaso volver={volver} />
          ) : (
            <form className="formulario" onSubmit={enviar}>
              <label htmlFor="fondo-nombre">Nombre</label>
              <input id="fondo-nombre" name="nombre" autoComplete="name" required value={form.nombre} onChange={(e) => set('nombre', e.target.value)} />
              <label htmlFor="fondo-email">Correo electrónico</label>
              <input id="fondo-email" name="email" type="email" autoComplete="email" spellCheck={false} required value={form.email} onChange={(e) => set('email', e.target.value)} />
              <label htmlFor="fondo-interes">¿Qué te interesa?</label>
              <select id="fondo-interes" name="interes" required value={form.interes} onChange={(e) => set('interes', e.target.value)}>
                <option value="">Seleccioná una opción</option>
                {INTERESES.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
              </select>
              <label htmlFor="fondo-mensaje">Tu historia como bailarín/a (opcional)</label>
              <textarea id="fondo-mensaje" name="mensaje" rows={5} aria-describedby="fondo-ayuda" value={form.mensaje} onChange={(e) => set('mensaje', e.target.value)} />
              <p id="fondo-ayuda" className="s">Contanos quién sos, tu recorrido en la danza y cómo llegaste hasta acá.</p>
              <button type="submit" className="btn">Preparar correo</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
