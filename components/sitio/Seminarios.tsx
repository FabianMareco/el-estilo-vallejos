'use client';
import { useState } from 'react';
import { ARGENTINA_REGIONS, INSTRUCTORS, INTERNATIONAL, MODALITIES, PILLARS } from '@/lib/seminarios';
import { FaltaUnPaso, useCorreo } from './Correo';

const PRACTICO = [
  ['Agenda', 'Consultar fechas disponibles para 2025–2026. Cupos limitados por modalidad.'],
  ['Locación', 'Podemos adaptarnos a tu espacio o asesorarte en la búsqueda de sala.'],
  ['Grupos', 'Desde 10 hasta 40 personas según el formato elegido.'],
  ['Internacional', 'Disponible para viajes al exterior con coordinación previa.'],
];

const VACIO = { nombre: '', email: '', institucion: '', ciudad: '', destino: 'argentina', region: '', pais: '', mensaje: '' };

export default function Seminarios() {
  const [modalidad, setModalidad] = useState('');
  const [form, setForm] = useState(VACIO);
  const { preparado, preparar, volver } = useCorreo();
  const set = (k: keyof typeof VACIO, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const lugar = `${form.ciudad} · ${form.destino === 'argentina' ? form.region : form.pais}`;
    preparar(
      `Consulta Seminario Técnica Vallejos — ${lugar}`,
      `Nombre: ${form.nombre}\nEmail: ${form.email}\nInstitución / Estudio: ${form.institucion}\nUbicación: ${lugar}\nModalidad: ${modalidad}\n\nMensaje:\n${form.mensaje}`,
    );
  };

  const consultar = (titulo: string) => {
    setModalidad(titulo);
    document.getElementById('sem-nombre')?.focus();
  };

  return (
    <div lang="es">
      <section id="seminarios" className="banda papel">
        <div className="dos">
          <h2>La técnica viaja. El legado también.</h2>
          <p className="grande">
            Los lineamientos puros del Maestro Manuel Vallejos disponibles en todo el país y el mundo, a cargo de
            quienes los vivieron y los siguen transmitiendo con la misma exigencia y pasión.
          </p>
        </div>
        <dl className="pilares">
          {PILLARS.map((p) => (
            <div key={p.label}>
              <dt>{p.label}</dt>
              <dd>{p.text}</dd>
            </div>
          ))}
        </dl>

        <h3 className="sub">Equipo docente</h3>
        <ul className="docentes">
          {INSTRUCTORS.map((i) => (
            <li key={i.id}>
              <h4>{i.name}</h4>
              <p className="s">{i.role}. {i.title}</p>
              <p>{i.bio}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="banda telon">
        <h2>Modalidades</h2>
        <p className="medida bajada">
          Seleccioná el formato que mejor se adapte a tu contexto. Todos incluyen las secuencias técnicas originales
          de la cátedra Vallejos.
        </p>
        <div className="modalidades">
          {MODALITIES.map((m) => (
            <details key={m.id}>
              <summary>
                <span className="t">{m.title}</span>
                <span className="s">{m.duration}. {m.participants}</span>
              </summary>
              <div>
                <p className="medida">{m.description}</p>
                <ul>
                  {m.includes.map((x) => <li key={x}>{x}</li>)}
                </ul>
                <p className="s">Nivel: {m.level}. Ideal para: {m.ideal}.</p>
                <button type="button" className="btn" onClick={() => consultar(m.title)}>Consultar por esta modalidad</button>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="banda papel">
        <h2>Destinos disponibles</h2>
        <div className="dos destinos">
          <div>
            <h3>Argentina</h3>
            <p>
              Viajamos a cualquier punto del país. Sudeste, NOA, NEA, Cuyo, Patagonia — donde haya un espacio y ganas
              de bailar con los lineamientos del Maestro.
            </p>
            <p className="s">{ARGENTINA_REGIONS.join(', ')}.</p>
          </div>
          <div>
            <h3>Internacional</h3>
            <p>
              La técnica Vallejos tiene alcance internacional. Estamos disponibles para viajar y llevar los
              lineamientos del Modern Jazz Dance a cualquier rincón del mundo. Consultar agenda y disponibilidad.
            </p>
            <dl className="ficha-datos">
              {INTERNATIONAL.map((d) => (
                <div key={d.region}><dt>{d.region}</dt><dd>{d.countries}</dd></div>
              ))}
            </dl>
            <p className="s">
              Consultar agenda 2025–2026. Los viajes internacionales requieren coordinación previa de fechas, espacio
              y logística. Escribinos con al menos 60 días de anticipación para planificar juntos.
            </p>
          </div>
        </div>
      </section>

      <section id="contacto" className="banda papel sigue">
        <div className="dos">
          <div>
            <h2>Escribinos y coordinamos juntos</h2>
            <p className="bajada">
              Cada seminario se organiza en función del contexto, el espacio disponible y la cantidad de
              participantes. No hay dos iguales — la misma técnica, siempre viva.
            </p>
            <dl className="ficha-datos">
              {PRACTICO.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
            </dl>
            <blockquote className="cita-chica">
              “No existe palabras para explicar lo que es bailar con los lineamientos del Maestro Vallejos. Es un
              desafío sólo para valientes.”
            </blockquote>
          </div>

          {preparado ? (
            <FaltaUnPaso volver={volver} />
          ) : (
            <form className="formulario" onSubmit={enviar}>
              <h3>Consulta de seminario</h3>
              <label htmlFor="sem-nombre">Nombre y apellido</label>
              <input id="sem-nombre" name="nombre" autoComplete="name" required value={form.nombre} onChange={(e) => set('nombre', e.target.value)} />
              <label htmlFor="sem-email">Correo electrónico</label>
              <input id="sem-email" name="email" type="email" autoComplete="email" spellCheck={false} required value={form.email} onChange={(e) => set('email', e.target.value)} />
              <label htmlFor="sem-institucion">Institución, estudio u organización (opcional)</label>
              <input id="sem-institucion" name="institucion" autoComplete="organization" value={form.institucion} onChange={(e) => set('institucion', e.target.value)} />
              <fieldset>
                <legend>¿Dónde te gustaría el seminario?</legend>
                {[['argentina', 'Argentina'], ['internacional', 'Otro país']].map(([v, n]) => (
                  <label key={v}>
                    <input type="radio" name="destino" value={v} checked={form.destino === v} onChange={() => set('destino', v)} /> {n}
                  </label>
                ))}
              </fieldset>
              <label htmlFor="sem-ciudad">Ciudad (opcional)</label>
              <input id="sem-ciudad" name="ciudad" autoComplete="address-level2" value={form.ciudad} onChange={(e) => set('ciudad', e.target.value)} />
              {form.destino === 'argentina' ? (
                <>
                  <label htmlFor="sem-region">Provincia o región</label>
                  <select id="sem-region" name="region" required value={form.region} onChange={(e) => set('region', e.target.value)}>
                    <option value="">Seleccioná tu provincia</option>
                    {ARGENTINA_REGIONS.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </>
              ) : (
                <>
                  <label htmlFor="sem-pais">País</label>
                  <input id="sem-pais" name="pais" autoComplete="country-name" required value={form.pais} onChange={(e) => set('pais', e.target.value)} />
                </>
              )}
              <label htmlFor="sem-modalidad">Modalidad (opcional)</label>
              <select id="sem-modalidad" name="modalidad" value={modalidad} onChange={(e) => setModalidad(e.target.value)}>
                <option value="">¿Qué formato te interesa?</option>
                {MODALITIES.map((m) => <option key={m.id}>{m.title}</option>)}
                <option value="Consultar agenda">Consultar agenda disponible</option>
              </select>
              <label htmlFor="sem-mensaje">Mensaje (opcional)</label>
              <textarea id="sem-mensaje" name="mensaje" rows={5} aria-describedby="sem-ayuda" value={form.mensaje} onChange={(e) => set('mensaje', e.target.value)} />
              <p id="sem-ayuda" className="s">Contanos sobre tu contexto, cantidad estimada de participantes o fechas tentativas.</p>
              <button type="submit" className="btn">Preparar correo</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
