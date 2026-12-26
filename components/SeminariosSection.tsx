'use client';
import { useState } from 'react';
import {
  MapPin, Clock, Users, Globe, Calendar, Send, ChevronDown, ChevronUp, ArrowRight, Flame, Mail } from 'lucide-react';

// ── DATA ──────────────────────────────────────────────────────

const INSTRUCTORS = [
  {
    id: 'guterman',
    name: 'Cecilia Guterman',
    role: 'Directora pedagógica',
    title: 'Docente titular UNA Jazz I y II · Discípula directa de Manuel Vallejos',
    bio: 'Formada directamente por Manuel Vallejos desde 1996 — nunca más se fue de su clase. Manuel mismo la convocó como adjunta de su cátedra en el IUNA y luego la impulsó a crear su propio espacio: "Vos tenés que tener tu propio vuelo." Hace más de 22 años pertenece al Departamento de Artes del Movimiento de la UNA, donde sostiene y transmite los lineamientos puros de la técnica Vallejos con la misma pasión del primer día.',
    color: '#D4A017',
    initial: 'CG',
  },
  {
    id: 'palet',
    name: 'Malena Palet',
    role: 'Docente · Investigadora',
    title: 'Alumna técnica Vallejos · Co-investigadora del legado · UNA',
    bio: 'Formada en los lineamientos del Maestro Vallejos a través de la cátedra Guterman. Co-investigadora principal del proyecto "Manuel Vallejos: su legado metodológico del Modern Jazz Dance" (CCC, 2025–2026). Su trabajo cotidiano es preservar, sistematizar y transmitir la estructura técnica de Vallejos con el rigor y la pasión que él inculcó.',
    color: '#B8860B',
    initial: 'MP',
  },
  {
    id: 'mareco',
    name: 'Fabián Mareco',
    role: 'Docente · Investigador',
    title: 'Alumno técnica Vallejos · Co-investigador del legado · UNA',
    bio: 'Formado en la técnica Vallejos, co-investigador del proyecto de preservación del legado en el Centro Cultural de la Cooperación. Su práctica docente está profundamente marcada por los conceptos de tono, transición, precisión y musicalidad que definen el estilo único del Maestro Manuel Vallejos.',
    color: '#C08A5C',
    initial: 'FM',
  },
];

const MODALITIES = [
  {
    id: 'intensivo',
    icon: '◈',
    title: 'Seminario Intensivo',
    duration: '2 días · 8–10 hs',
    participants: '15–30 personas',
    level: 'Intermedio / Avanzado',
    description:
      'Inmersión profunda en el Estilo Vallejos. Se trabajan las 8 características técnicas, estructura completa de clase Jazz I y II, uso pedagógico de la música y la dinámica de tono alto.',
    includes: [
      'Clase técnica completa: barra + centro + combinaciones',
      'Workshop sobre los lineamientos del Modern Jazz Dance',
      'Material pedagógico digital exclusivo',
      'Certificado de participación avalado por la UNA',
    ],
    ideal: 'Bailarines y docentes de danza con base técnica',
  },
  {
    id: 'workshop',
    icon: '◎',
    title: 'Workshop de un día',
    duration: '1 día · 4–5 hs',
    participants: '20–40 personas',
    level: 'Intermedio / Avanzado',
    description:
      'Aproximación a las secuencias técnicas características del Maestro Vallejos: battement, plie, rond de jambe, grand battement y combinaciones de centro con énfasis en transiciones y tono.',
    includes: [
      'Clase técnica con secuencias originales',
      'Introducción a los conceptos pedagógicos',
      'Material de referencia digital',
    ],
    ideal: 'Bailarines con base técnica en danza jazz o clásica',
  },
  {
    id: 'docentes',
    icon: '◐',
    title: 'Formación para Docentes',
    duration: '3 días · 12–15 hs',
    participants: '10–20 personas',
    level: 'Profesores de danza',
    description:
      'Programa específico para maestros de danza que quieren incorporar el Estilo Vallejos en sus clases. Se trabaja la progresión Jazz I y II, la música como herramienta pedagógica y la transmisión del "tono" característico.',
    includes: [
      'Clase técnica completa Jazz I y II',
      'Análisis pedagógico de cada secuencia',
      'Estrategias de corrección y observación',
      'Progresión metodológica completa',
      'Certificado de formación docente',
      'Seguimiento post-seminario',
    ],
    ideal: 'Profesores y maestros de danza jazz',
  },
  {
    id: 'charla',
    icon: '◇',
    title: 'Charla + Muestra en vivo',
    duration: '2–3 hs',
    participants: 'Sin límite',
    level: 'Abierto a todos',
    description:
      'Presentación del proyecto de investigación con muestra en vivo de secuencias técnicas. Ideal para instituciones educativas, teatros y centros culturales que quieran acercar el legado a su comunidad.',
    includes: [
      'Presentación audiovisual del legado Vallejos',
      'Demostración de secuencias técnicas en vivo',
      'Espacio de preguntas y diálogo abierto',
    ],
    ideal: 'Comunidad artística y cultural en general',
  },
];

const ARGENTINA_REGIONS = [
  'AMBA (Gran Buenos Aires)',
  'Ciudad de Buenos Aires',
  'Interior Buenos Aires',
  'Córdoba',
  'Rosario / Santa Fe',
  'Mendoza',
  'Tucumán',
  'Salta / Jujuy',
  'Chaco / Resistencia',
  'Formosa',
  'Entre Ríos / Corrientes',
  'Patagonia (Neuquén, Bariloche...)',
  'Otra provincia',
];

const INTERNATIONAL = [
  { region: 'América Latina', countries: 'Uruguay, Chile, Paraguay, Bolivia, Brasil, Perú, Colombia, México y más' },
  { region: 'Europa', countries: 'España, Francia, Italia, Alemania, Países Bajos, Finlandia, Suecia' },
  { region: 'América del Norte', countries: 'Estados Unidos, Canadá' },
  { region: 'Otros destinos', countries: 'Consultar disponibilidad según agenda' },
];

const PILLARS = [
  { label: 'Técnica pura', text: 'Las secuencias que Vallejos trabajaba en la UNA. No una interpretación: los lineamientos originales.' },
  { label: 'Linaje directo', text: 'Cecilia Guterman fue adjunta de cátedra con Manuel. El conocimiento no pasa por terceros.' },
  { label: 'Investigación viva', text: 'Nutrido por el proyecto en curso (CCC 2025–2026) con material inédito y sistematizado.' },
  { label: 'Rigor con pasión', text: 'El mismo espíritu que él inculcaba: exigencia, tono alto, cada clase como un escenario.' },
];

// ── Instructor Card ───────────────────────────────────────────
function InstructorCard({ inst }: { inst: typeof INSTRUCTORS[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#F5F0E8]/[0.08] hover:border-[#D4A017]/25 transition-all duration-300">
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          {/* Avatar circle */}
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border-2"
            style={{ borderColor: inst.color, background: `${inst.color}15` }}
          >
            <span className="font-display text-lg" style={{ color: inst.color }}>
              {inst.initial}
            </span>
          </div>
          <div>
            <h3 className="font-display text-xl text-[#F5F0E8]/90">{inst.name}</h3>
            <p className="font-mono text-xs tracking-widest uppercase mt-0.5" style={{ color: inst.color }}>
              {inst.role}
            </p>
            <p className="font-body text-xs text-[#F5F0E8]/70 mt-1 leading-snug">{inst.title}</p>
          </div>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 hover:text-[#D4A017] transition-colors"
        >
          {open ? 'Menos' : 'Leer más'}
          {open ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
        </button>
        {open && (
          <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed mt-4 border-t border-[#F5F0E8]/5 pt-4">
            {inst.bio}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Modality Card ─────────────────────────────────────────────
function ModalityCard({ mod, selected, onSelect }: {
  mod: typeof MODALITIES[0];
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={mod.title}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(); } }}
      onClick={onSelect}
      className={`cursor-pointer border transition-all duration-300 ${
        selected
          ? 'border-[#D4A017] bg-[#D4A017]/5'
          : 'border-[#F5F0E8]/[0.08] hover:border-[#D4A017]/30'
      }`}
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <span className="text-xl text-[#D4A017]/90">{mod.icon}</span>
          {selected && (
            <span className="font-mono text-xs tracking-widest uppercase bg-[#D4A017]/20 text-[#D4A017] px-2 py-0.5">
              Seleccionado
            </span>
          )}
        </div>
        <h3 className="font-display text-lg text-[#F5F0E8]/90 mb-1">{mod.title}</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
          <span className="flex items-center gap-1 font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70">
            <Clock size={9} /> {mod.duration}
          </span>
          <span className="flex items-center gap-1 font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70">
            <Users size={9} /> {mod.participants}
          </span>
        </div>
        <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed mb-4">{mod.description}</p>
        <div className="space-y-1.5 border-t border-[#F5F0E8]/5 pt-4">
          {mod.includes.map((item, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[#D4A017]/90 text-xs mt-0.5 flex-shrink-0">✓</span>
              <span className="font-body text-xs text-[#F5F0E8]/70">{item}</span>
            </div>
          ))}
        </div>
        <p className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 mt-4 pt-3 border-t border-[#F5F0E8]/5">
          Ideal para: {mod.ideal}
        </p>
      </div>
    </div>
  );
}

// ── Contact Form ──────────────────────────────────────────────
function ContactForm({ selectedModality }: { selectedModality: string }) {
  const [form, setForm] = useState({
    nombre: '', email: '', institucion: '',
    ciudad: '', destino: 'argentina', region: '',
    pais: '', modalidad: selectedModality, mensaje: '',
  });
  const [sent, setSent] = useState(false);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const loc = form.destino === 'argentina'
      ? `${form.ciudad} · ${form.region}`
      : `${form.ciudad} · ${form.pais}`;
    const subject = encodeURIComponent(`Consulta Seminario Técnica Vallejos — ${loc}`);
    const body = encodeURIComponent(
      `Nombre: ${form.nombre}\nEmail: ${form.email}\nInstitución / Estudio: ${form.institucion}\nUbicación: ${loc}\nModalidad: ${form.modalidad}\n\nMensaje:\n${form.mensaje}`
    );
    window.location.href = `mailto:ceciliaguterman@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-full border border-[#D4A017]/40 flex items-center justify-center mb-6">
          <Mail size={28} className="text-[#D4A017]" />
        </div>
        <p className="font-display text-3xl italic text-[#F5F0E8]/80 mb-3">Falta un paso</p>
        <p className="font-body text-sm text-[#F5F0E8]/75 max-w-xs leading-relaxed">
          La consulta todavía no salió: abrimos tu programa de correo con el mensaje listo para que lo envíes desde ahí. Si no se abrió, escribinos a ceciliaguterman@gmail.com.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-8 font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 hover:text-[#D4A017] transition-colors"
        >
          ← Volver al formulario
        </button>
      </div>
    );
  }

  const inputCls = 'w-full bg-[#1C1409] border border-[#F5F0E8]/10 focus:border-[#D4A017]/50 outline-none px-4 py-3 font-body text-sm text-[#F5F0E8]/80 placeholder-[#F5F0E8]/60 transition-colors';
  const labelCls = 'font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 block mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sem-nombre" className={labelCls}>Nombre y apellido *</label>
          <input id="sem-nombre" name="nombre" autoComplete="name" required type="text" placeholder="Tu nombre completo" className={inputCls}
            value={form.nombre} onChange={e => set('nombre', e.target.value)} />
        </div>
        <div>
          <label htmlFor="sem-email" className={labelCls}>Email *</label>
          <input id="sem-email" name="email" autoComplete="email" required type="email" placeholder="tu@email.com" className={inputCls}
            value={form.email} onChange={e => set('email', e.target.value)} />
        </div>
      </div>

      <div>
        <label htmlFor="sem-institucion" className={labelCls}>Institución / Estudio / Organización</label>
        <input id="sem-institucion" name="institucion" autoComplete="organization" type="text" placeholder="Nombre de tu estudio, escuela o institución" className={inputCls}
          value={form.institucion} onChange={e => set('institucion', e.target.value)} />
      </div>

      {/* Destination toggle */}
      <div>
        <p id="sem-destino" className={labelCls}>¿Dónde te gustaría el seminario? *</p>
        <div className="flex gap-0" role="group" aria-labelledby="sem-destino">
          {[
            { val: 'argentina', label: '🇦🇷  Argentina' },
            { val: 'internacional', label: '🌍  Internacional' },
          ].map(opt => (
            <button
              key={opt.val}
              type="button"
              aria-pressed={form.destino === opt.val}
              onClick={() => set('destino', opt.val)}
              className={`flex-1 py-3 font-mono text-xs tracking-widest uppercase border transition-all ${
                form.destino === opt.val
                  ? 'bg-[#D4A017]/15 border-[#D4A017]/60 text-[#D4A017]'
                  : 'bg-transparent border-[#F5F0E8]/10 text-[#F5F0E8]/70 hover:border-[#F5F0E8]/25'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sem-ciudad" className={labelCls}>Ciudad</label>
          <input id="sem-ciudad" name="ciudad" autoComplete="address-level2" type="text" placeholder="Tu ciudad" className={inputCls}
            value={form.ciudad} onChange={e => set('ciudad', e.target.value)} />
        </div>
        {form.destino === 'argentina' ? (
          <div>
            <label htmlFor="sem-region" className={labelCls}>Provincia / Región *</label>
            <select id="sem-region" name="region" autoComplete="address-level1" required className={inputCls + ' cursor-pointer'}
              value={form.region} onChange={e => set('region', e.target.value)}>
              <option value="">Seleccioná tu provincia</option>
              {ARGENTINA_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        ) : (
          <div>
            <label htmlFor="sem-pais" className={labelCls}>País *</label>
            <input id="sem-pais" name="pais" autoComplete="country-name" required type="text" placeholder="Tu país" className={inputCls}
              value={form.pais} onChange={e => set('pais', e.target.value)} />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="sem-modalidad" className={labelCls}>Modalidad de interés</label>
        <select id="sem-modalidad" name="modalidad" className={inputCls + ' cursor-pointer'}
          value={form.modalidad} onChange={e => set('modalidad', e.target.value)}>
          <option value="">¿Qué formato te interesa?</option>
          {MODALITIES.map(m => <option key={m.id} value={m.title}>{m.title}</option>)}
          <option value="Consultar agenda">Consultar agenda disponible</option>
        </select>
      </div>

      <div>
        <label htmlFor="sem-mensaje" className={labelCls}>Mensaje</label>
        <textarea
          id="sem-mensaje" name="mensaje" rows={4}
          placeholder="Contanos sobre tu contexto, cantidad estimada de participantes, fechas tentativas, o cualquier consulta..."
          className={inputCls + ' resize-none'}
          value={form.mensaje}
          onChange={e => set('mensaje', e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-3 py-4 bg-[#D4A017] text-[#1A1612] font-body font-bold text-sm tracking-widest uppercase hover:bg-[#F0C842] transition-colors duration-300 group"
      >
        Enviar consulta
        <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
      </button>

      <p className="font-mono text-xs tracking-widest text-[#F5F0E8]/70 text-center">
        También podés escribirnos directamente a ceciliaguterman@gmail.com
      </p>
    </form>
  );
}

// ── MAIN SECTION ──────────────────────────────────────────────
export default function SeminariosSection() {
  const [selectedModality, setSelectedModality] = useState('');
  const [tab, setTab] = useState<'nacional' | 'internacional'>('nacional');

  return (
    <section id="seminarios" className="relative py-32 overflow-hidden">
      {/* Background atmosphere */}
      <div className="absolute inset-0 z-0">
        <div style={{ background: 'radial-gradient(ellipse 70% 60% at 10% 30%, rgba(44,24,8,0.5) 0%, transparent 70%)' }} className="absolute inset-0" />
        <div style={{ background: 'radial-gradient(ellipse 50% 50% at 90% 80%, rgba(139,94,60,0.08) 0%, transparent 70%)' }} className="absolute inset-0" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <div className="mb-20">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-4">
            07 — Seminarios
          </p>
          <h2><span className="block font-display text-[clamp(3rem,7vw,6rem)] font-light text-[#F5F0E8] leading-none mb-2">
            La técnica viaja.{' '}
          </span>
          <span className="block font-display text-[clamp(3rem,7vw,6rem)] font-light leading-none mb-6" style={{ background: 'linear-gradient(135deg, #D4A017 0%, #F0C842 60%, #B8860B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            El legado también.
          </span></h2>
          <div className="w-16 h-px bg-gradient-to-r from-[#D4A017] to-transparent mb-8" />
          <p className="font-body text-base text-[#F5F0E8]/70 max-w-2xl leading-relaxed">
            Los lineamientos puros del Maestro Manuel Vallejos disponibles en todo el país y el mundo,
            a cargo de quienes los vivieron y los siguen transmitiendo con la misma exigencia y pasión.
          </p>
        </div>

        {/* ── Pilares ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#F5F0E8]/5 mb-24">
          {PILLARS.map((p, i) => (
            <div key={i} className="bg-[#1A1612] p-6 hover:bg-[#1F1B14] transition-colors group">
              <div className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 mb-2 group-hover:text-[#D4A017] transition-colors">
                {p.label}
              </div>
              <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>

        {/* ── Docentes ── */}
        <div className="mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-10">
            Equipo docente
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INSTRUCTORS.map(inst => <InstructorCard key={inst.id} inst={inst} />)}
          </div>
        </div>

        {/* ── Modalidades ── */}
        <div className="mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-4">
            Modalidades
          </p>
          <p className="font-body text-sm text-[#F5F0E8]/70 mb-10 max-w-xl">
            Seleccioná el formato que mejor se adapte a tu contexto. Todos incluyen las secuencias técnicas originales de la cátedra Vallejos.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MODALITIES.map(mod => (
              <ModalityCard
                key={mod.id}
                mod={mod}
                selected={selectedModality === mod.title}
                onSelect={() => setSelectedModality(mod.title === selectedModality ? '' : mod.title)}
              />
            ))}
          </div>
        </div>

        {/* ── Destinos ── */}
        <div className="mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-6">
            Destinos disponibles
          </p>

          {/* Tab toggle */}
          <div className="flex gap-0 mb-8 w-fit">
            {[
              { val: 'nacional' as const, label: '🇦🇷  Argentina', icon: <MapPin size={10} /> },
              { val: 'internacional' as const, label: '🌍  Internacional', icon: <Globe size={10} /> },
            ].map(t => (
              <button
                key={t.val}
                type="button"
                aria-pressed={tab === t.val}
                onClick={() => setTab(t.val)}
                className={`flex items-center gap-2 px-6 py-3 border font-mono text-xs tracking-widest uppercase transition-all ${
                  tab === t.val
                    ? 'border-[#D4A017] bg-[#D4A017]/10 text-[#D4A017]'
                    : 'border-[#F5F0E8]/10 text-[#F5F0E8]/70 hover:border-[#F5F0E8]/25'
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {tab === 'nacional' ? (
            <div>
              <p className="font-body text-sm text-[#F5F0E8]/70 mb-6 max-w-lg">
                Viajamos a cualquier punto del país. Sudeste, NOA, NEA, Cuyo, Patagonia — donde haya
                un espacio y ganas de bailar con los lineamientos del Maestro.
              </p>
              <div className="flex flex-wrap gap-2">
                {ARGENTINA_REGIONS.map(r => (
                  <span key={r} className="font-mono text-xs tracking-widest uppercase px-3 py-1.5 border border-[#F5F0E8]/10 text-[#F5F0E8]/70 hover:border-[#D4A017]/30 hover:text-[#D4A017]/70 transition-colors cursor-default">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <p className="font-body text-sm text-[#F5F0E8]/70 mb-8 max-w-lg">
                La técnica Vallejos tiene alcance internacional. Estamos disponibles para viajar y
                llevar los lineamientos del Modern Jazz Dance a cualquier rincón del mundo.
                Consultar agenda y disponibilidad.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {INTERNATIONAL.map(dest => (
                  <div key={dest.region} className="border border-[#F5F0E8]/[0.08] p-5 hover:border-[#D4A017]/25 transition-colors">
                    <div className="flex items-center gap-2 mb-3">
                      <Globe size={12} className="text-[#D4A017]/90" />
                      <span className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90">
                        {dest.region}
                      </span>
                    </div>
                    <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">
                      {dest.countries}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-5 border border-dashed border-[#D4A017]/20 flex items-start gap-4">
                <Calendar size={14} className="text-[#D4A017]/90 flex-shrink-0 mt-0.5" />
                <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">
                  <span className="text-[#D4A017]/90 font-medium">Consultar agenda 2025–2026.</span> Los viajes internacionales requieren coordinación previa de fechas, espacio y logística.
                  Escribinos con al menos 60 días de anticipación para planificar juntos.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ── Agenda + Contacto ── */}
        <div id="contacto" className="grid lg:grid-cols-5 gap-12">

          {/* Left: agenda info */}
          <div className="lg:col-span-2">
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-6">
              Agenda & Contacto
            </p>
            <h3 className="font-display text-3xl font-light text-[#F5F0E8]/90 mb-6 leading-tight">
              Escribinos y<br />
              <span className="italic text-[#D4A017]">coordinamos juntos.</span>
            </h3>
            <p className="font-body text-sm text-[#F5F0E8]/70 leading-relaxed mb-8">
              Cada seminario se organiza en función del contexto, el espacio disponible y la cantidad
              de participantes. No hay dos iguales — la misma técnica, siempre viva.
            </p>

            <div className="space-y-5">
              {[
                { icon: <Calendar size={13} />, label: 'Agenda', text: 'Consultar fechas disponibles para 2025–2026. Cupos limitados por modalidad.' },
                { icon: <MapPin size={13} />, label: 'Locación', text: 'Podemos adaptarnos a tu espacio o asesorarte en la búsqueda de sala.' },
                { icon: <Users size={13} />, label: 'Grupos', text: 'Desde 10 hasta 40 personas según el formato elegido.' },
                { icon: <Globe size={13} />, label: 'Internacional', text: 'Disponible para viajes al exterior con coordinación previa.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="text-[#D4A017]/90 flex-shrink-0 mt-0.5">{item.icon}</div>
                  <div>
                    <div className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 mb-0.5">{item.label}</div>
                    <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Flame quote */}
            <div className="mt-10 pt-8 border-t border-[#F5F0E8]/5">
              <Flame size={16} className="text-[#D4A017]/90 mb-3" />
              <p className="font-display text-base italic text-[#F5F0E8]/70 leading-relaxed">
                "No existe palabras para explicar lo que es bailar con los lineamientos del Maestro Vallejos.
                Es un desafío sólo para valientes."
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3 border border-[#F5F0E8]/[0.08] p-8">
            <div className="flex items-center justify-between mb-8">
              <p className="font-display text-xl text-[#F5F0E8]/80">Consulta de seminario</p>
              {selectedModality && (
                <span className="font-mono text-xs tracking-widest uppercase bg-[#D4A017]/15 text-[#D4A017] px-2 py-1">
                  {selectedModality}
                </span>
              )}
            </div>
            <ContactForm selectedModality={selectedModality} />
          </div>
        </div>

      </div>
    </section>
  );
}
