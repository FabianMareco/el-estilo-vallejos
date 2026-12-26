'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft, ShoppingBag, BookOpen, Monitor, Flame,
  Plus, Minus, Trash2, ChevronRight, Check, X,
  Play, Clock, Users, Globe, Calendar, Send, Mail } from 'lucide-react';

// ── TYPES ─────────────────────────────────────────────────────
type CartItem = {
  id: string;
  name: string;
  color: 'Blanco' | 'Negro';
  size: string;
  img: string;
  qty: number;
};

type CourseItem = {
  id: string;
  title: string;
  type: 'seminario' | 'online';
  mode?: string;
  duration: string;
  level: string;
  desc: string;
  modules?: string[];
};

// ── DATA ──────────────────────────────────────────────────────
const SHIRTS_DATA = [
  {
    id: 'swirl',
    name: 'Remera "Espiral" · El Estilo Vallejos',
    desc: 'Figura del Maestro con trazos en espiral. Edición artística.',
    imgs: { Blanco: '/shirt-swirl-white.png', Negro: '/shirt-swirl-black.png' },
  },
  {
    id: 'minimal',
    name: 'Remera "Silueta" · Modern Jazz Dance',
    desc: 'Silueta limpia en pose icónica. Tipografía elegante.',
    imgs: { Blanco: '/shirt-minimal-white.png', Negro: '/shirt-minimal-black.png' },
  },
  {
    id: 'brush',
    name: 'Remera "Pincelada" · Manuel Vallejos',
    desc: 'Silueta sobre trazos de pincel. Estética gráfica brutal.',
    imgs: { Blanco: '/shirt-brush-white.png', Negro: '/shirt-brush-black.png' },
  },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const COURSES: CourseItem[] = [
  {
    id: 'intensivo',
    title: 'Seminario Intensivo',
    type: 'seminario',
    mode: 'Presencial',
    duration: '2 días · 8–10 hs',
    level: 'Intermedio / Avanzado',
    desc: 'Inmersión en el Estilo Vallejos. Técnica completa, estructura de clase Jazz I y II, dinámica de tono alto.',
    modules: ['Barra jazz completa', 'Centro y combinaciones', 'Workshop pedagógico', 'Certificado UNA'],
  },
  {
    id: 'docentes',
    title: 'Formación Docente',
    type: 'seminario',
    mode: 'Presencial',
    duration: '3 días · 12–15 hs',
    level: 'Profesores de danza',
    desc: 'Para maestros que quieren incorporar el Estilo Vallejos. Progresión Jazz I y II, corrección, pedagogía del tono.',
    modules: ['Análisis pedagógico', 'Estrategias de corrección', 'Progresión metodológica', 'Certificado docente', 'Seguimiento post-seminario'],
  },
  {
    id: 'workshop',
    title: 'Workshop · Un día',
    type: 'seminario',
    mode: 'Presencial',
    duration: '1 día · 4–5 hs',
    level: 'Intermedio',
    desc: 'Secuencias técnicas características: battement, plie, rond de jambe, grand battement y combinaciones de centro.',
    modules: ['Secuencias originales', 'Introducción pedagógica', 'Material digital'],
  },
  {
    id: 'online-intro',
    title: 'Introducción al Estilo Vallejos',
    type: 'online',
    duration: '4 semanas · self-paced',
    level: 'Principiante / Intermedio',
    desc: 'Primer acercamiento al Estilo Vallejos desde cualquier parte del mundo. Videos de clase, material de lectura y foros de práctica.',
    modules: ['Módulo 1: Historia y linaje del Modern Jazz', 'Módulo 2: Los 8 principios técnicos del Estilo Vallejos', 'Módulo 3: Clase técnica Jazz I (video)', 'Módulo 4: Pedagogía y transmisión'],
  },
  {
    id: 'online-tecnica',
    title: 'Técnica Vallejos Nivel I',
    type: 'online',
    duration: '8 semanas · con tutorías',
    level: 'Intermedio',
    desc: 'Programa completo de Jazz I con videos de clase grabados por Cecilia Guterman, tutorías grupales en vivo y materiales inéditos de investigación.',
    modules: ['Barra jazz completa (video)', 'Centro y combinaciones', 'Tutoría grupal semanal (Zoom)', 'Foro de práctica', 'Material de investigación CCC', 'Certificado de cursada'],
  },
  {
    id: 'online-docentes',
    title: 'Formación Online para Docentes',
    type: 'online',
    duration: '12 semanas · con tutorías',
    level: 'Profesores',
    desc: 'El programa presencial de formación docente en formato online. Jazz I y II, pedagogía del tono alto, corrección a distancia con envío de videos.',
    modules: ['Jazz I y II en video', 'Análisis pedagógico grabado', 'Tutorías individuales (3 sesiones)', 'Revisión de videos de práctica', 'Acceso al archivo de investigación', 'Certificado de formación docente'],
  },
];

// ── CART STORE (simple in-memory) ────────────────────────────
function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  const add = (item: Omit<CartItem, 'qty'>) => {
    setItems(prev => {
      const key = `${item.id}-${item.color}-${item.size}`;
      const existing = prev.find(i => `${i.id}-${i.color}-${i.size}` === key);
      if (existing) return prev.map(i => i.id === item.id && i.color === item.color && i.size === item.size ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const remove = (id: string, color: string, size: string) =>
    setItems(prev => prev.filter(i => !(i.id === id && i.color === color && i.size === size)));

  const changeQty = (id: string, color: string, size: string, delta: number) =>
    setItems(prev => prev.map(i =>
      i.id === id && i.color === color && i.size === size
        ? { ...i, qty: Math.max(1, i.qty + delta) }
        : i
    ));

  const total = items.reduce((s, i) => s + i.qty, 0);
  return { items, add, remove, changeQty, total };
}

// ── SHIRT SELECTOR ────────────────────────────────────────────
function ShirtSelector({ onAdd }: { onAdd: (item: Omit<CartItem, 'qty'>) => void }) {
  const [selected, setSelected] = useState(SHIRTS_DATA[0]);
  const [color, setColor] = useState<'Blanco' | 'Negro'>('Negro');
  const [size, setSize] = useState('');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!size) return;
    onAdd({ id: selected.id, name: selected.name, color, size, img: selected.imgs[color] });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Left: design picker */}
      <div className="space-y-3">
        <p className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90">
          Seleccioná el diseño
        </p>
        {SHIRTS_DATA.map(shirt => (
          <button
            key={shirt.id}
            onClick={() => setSelected(shirt)}
            className={`w-full text-left flex items-center gap-4 p-3 border transition-all duration-200 ${
              selected.id === shirt.id
                ? 'border-[#D4A017] bg-[#D4A017]/[0.08]'
                : 'border-[#F5F0E8]/[0.08] hover:border-[#F5F0E8]/20'
            }`}
          >
            {/* Mini preview */}
            <div className="w-14 h-14 flex-shrink-0 overflow-hidden relative"
              style={{ background: color === 'Negro' ? '#111' : '#f5f0e8' }}>
              <Image src={shirt.imgs[color]} alt={shirt.name} fill className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className={`font-display text-sm leading-snug ${selected.id === shirt.id ? 'text-[#F0C842]' : 'text-[#F5F0E8]/70'}`}>
                {shirt.name}
              </p>
              <p className="font-body text-xs text-[#F5F0E8]/70 mt-0.5">{shirt.desc}</p>
            </div>
            {selected.id === shirt.id && <Check size={12} className="text-[#D4A017] flex-shrink-0" />}
          </button>
        ))}
      </div>

      {/* Right: config + preview */}
      <div>
        {/* Big preview */}
        <div className="relative w-full aspect-square mb-4 overflow-hidden"
          style={{ background: color === 'Negro' ? '#0D0B08' : '#F5F0E8' }}>
          <Image src={selected.imgs[color]} alt={selected.name} fill className="object-contain p-4" />
        </div>

        {/* Color toggle */}
        <div className="mb-4">
          <p className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 mb-2">Color</p>
          <div className="flex gap-2">
            {(['Negro', 'Blanco'] as const).map(c => (
              <button key={c} onClick={() => setColor(c)}
                className={`flex items-center gap-2 px-4 py-2 border font-mono text-xs tracking-widest transition-all ${
                  color === c ? 'border-[#D4A017] bg-[#D4A017]/10 text-[#D4A017]' : 'border-[#F5F0E8]/15 text-[#F5F0E8]/70 hover:border-[#F5F0E8]/30'
                }`}>
                <div className={`w-3 h-3 rounded-full border ${c === 'Negro' ? 'bg-[#111] border-[#555]' : 'bg-[#F5F0E8] border-[#ccc]'}`} />
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="mb-5">
          <p className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 mb-2">Talle</p>
          <div className="flex flex-wrap gap-1.5">
            {SIZES.map(s => (
              <button key={s} onClick={() => setSize(s)}
                className={`w-10 h-9 font-mono text-xs border transition-all ${
                  size === s ? 'border-[#D4A017] bg-[#D4A017]/15 text-[#D4A017]' : 'border-[#F5F0E8]/15 text-[#F5F0E8]/70 hover:border-[#F5F0E8]/30'
                }`}>{s}</button>
            ))}
          </div>
          {!size && <p className="font-mono text-xs text-[#F5F0E8]/70 mt-1.5">Seleccioná un talle para continuar</p>}
        </div>

        {/* Add button */}
        <button onClick={handleAdd} disabled={!size}
          className={`w-full py-3.5 font-mono text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
            added
              ? 'bg-[#2A5A2A] text-[#90EE90]'
              : size
              ? 'bg-[#D4A017] text-[#1A1612] hover:bg-[#F0C842]'
              : 'bg-[#F5F0E8]/5 text-[#F5F0E8]/20 cursor-not-allowed'
          }`}>
          {added ? <><Check size={13} /> Agregado al fondo</> : <><ShoppingBag size={13} /> ¡Lo Quiero!</>}
        </button>
      </div>
    </div>
  );
}

// ── CART ─────────────────────────────────────────────────────
function Cart({ items, remove, changeQty, onCheckout }: {
  items: CartItem[];
  remove: (id: string, color: string, size: string) => void;
  changeQty: (id: string, color: string, size: string, d: number) => void;
  onCheckout: () => void;
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <ShoppingBag size={28} className="text-[#F5F0E8]/70 mb-4" />
        <p className="font-display text-lg italic text-[#F5F0E8]/70">Tu fondo está vacío</p>
        <p className="font-body text-xs text-[#F5F0E8]/70 mt-1">Elegí una remera para apoyar el legado</p>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-3 mb-6">
        {items.map(item => (
          <div key={`${item.id}-${item.color}-${item.size}`}
            className="flex items-center gap-4 p-3 border border-[#F5F0E8]/[0.08]">
            <div className="w-14 h-14 relative flex-shrink-0 overflow-hidden"
              style={{ background: item.color === 'Negro' ? '#111' : '#F5F0E8' }}>
              <Image src={item.img} alt={item.name} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display text-sm text-[#F5F0E8]/80 leading-snug truncate">{item.name}</p>
              <p className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 mt-0.5">
                {item.color} · {item.size}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={() => changeQty(item.id, item.color, item.size, -1)}
                className="w-7 h-7 border border-[#F5F0E8]/10 flex items-center justify-center hover:border-[#D4A017]/40 transition-colors">
                <Minus size={10} className="text-[#F5F0E8]/70" />
              </button>
              <span className="font-mono text-sm text-[#F5F0E8]/70 w-5 text-center">{item.qty}</span>
              <button onClick={() => changeQty(item.id, item.color, item.size, 1)}
                className="w-7 h-7 border border-[#F5F0E8]/10 flex items-center justify-center hover:border-[#D4A017]/40 transition-colors">
                <Plus size={10} className="text-[#F5F0E8]/70" />
              </button>
              <button onClick={() => remove(item.id, item.color, item.size)}
                className="w-7 h-7 flex items-center justify-center text-[#F5F0E8]/70 hover:text-[#8B3A2A] transition-colors ml-1">
                <Trash2 size={11} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="border border-[#D4A017]/20 p-4 mb-4 bg-[#D4A017]/5">
        <div className="flex justify-between items-center mb-2">
          <span className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70">Unidades</span>
          <span className="font-display text-lg text-[#F5F0E8]/80">
            {items.reduce((s, i) => s + i.qty, 0)}
          </span>
        </div>
        <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">
          100% de lo recaudado va al Fondo Solidario de Becas Vallejos. Sin fines de lucro.
        </p>
      </div>

      <button onClick={onCheckout}
        className="w-full py-3.5 bg-[#D4A017] text-[#1A1612] font-mono text-xs tracking-widest uppercase hover:bg-[#F0C842] transition-colors flex items-center justify-center gap-2">
        <Send size={12} />
        Enviar al Fondo Legado Vallejos
      </button>
    </div>
  );
}

// ── COURSE CARD ───────────────────────────────────────────────
function CourseCard({ course, onEnroll }: { course: CourseItem; onEnroll: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const isOnline = course.type === 'online';

  return (
    <div className={`border transition-all duration-300 ${open ? 'border-[#D4A017]/40' : 'border-[#F5F0E8]/[0.08] hover:border-[#D4A017]/25'}`}>
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 ${isOnline ? 'bg-[#1C2A3A]' : 'bg-[#2A1A08]'}`}>
              {isOnline ? <Monitor size={12} className="text-[#6BA0C8]" /> : <Users size={12} className="text-[#D4A017]" />}
            </div>
            <span className={`font-mono text-xs tracking-widest uppercase ${isOnline ? 'text-[#6BA0C8]' : 'text-[#D4A017]'}`}>
              {isOnline ? 'Online' : course.mode}
            </span>
          </div>
          <span className="font-mono text-xs tracking-widest uppercase border border-[#F5F0E8]/10 text-[#F5F0E8]/70 px-2 py-0.5">
            {course.level}
          </span>
        </div>

        <h3 className="font-display text-base text-[#F5F0E8]/90 mb-1">{course.title}</h3>

        <div className="flex items-center gap-1 mb-3">
          <Clock size={9} className="text-[#F5F0E8]/70" />
          <span className="font-mono text-xs tracking-widest text-[#F5F0E8]/70">{course.duration}</span>
        </div>

        <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed mb-4">{course.desc}</p>

        {/* Modules toggle */}
        <button onClick={() => setOpen(!open)}
          className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 hover:text-[#D4A017] transition-colors mb-3 flex items-center gap-1">
          {open ? 'Ocultar contenidos' : 'Ver contenidos'}
          <ChevronRight size={9} className={`transition-transform ${open ? 'rotate-90' : ''}`} />
        </button>

        {open && course.modules && (
          <ul className="space-y-1.5 mb-4 border-t border-[#F5F0E8]/5 pt-3">
            {course.modules.map((m, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check size={9} className="text-[#D4A017]/90 flex-shrink-0 mt-0.5" />
                <span className="font-body text-xs text-[#F5F0E8]/70">{m}</span>
              </li>
            ))}
          </ul>
        )}

        <button onClick={() => onEnroll(course.id)}
          className={`w-full py-2.5 font-mono text-xs tracking-widest uppercase border transition-all flex items-center justify-center gap-1.5 ${
            isOnline
              ? 'border-[#6BA0C8]/40 text-[#6BA0C8] hover:bg-[#6BA0C8]/10'
              : 'border-[#D4A017]/40 text-[#D4A017] hover:bg-[#D4A017]/10'
          }`}>
          {isOnline ? <Play size={10} /> : <Calendar size={10} />}
          {isOnline ? 'Inscribirme' : 'Consultar fechas'}
        </button>
      </div>
    </div>
  );
}

// ── CONTACT FORM with Manuel photo ────────────────────────────
function ContactWithPhoto({ preselected }: { preselected: string }) {
  const [form, setForm] = useState({ nombre: '', email: '', interes: preselected || '', mensaje: '' });
  const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent('Fondo Legado Vallejos — Consulta');
    const body = encodeURIComponent(`Nombre: ${form.nombre}\nEmail: ${form.email}\nInterés: ${form.interes}\n\nMensaje:\n${form.mensaje}`);
    window.location.href = `mailto:ceciliaguterman@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputCls = 'w-full bg-[#0D0B08] border border-[#F5F0E8]/10 focus:border-[#D4A017]/50 outline-none px-4 py-3 font-body text-sm text-[#F5F0E8]/80 placeholder-[#F5F0E8]/60 transition-colors';
  const labelCls = 'font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 block mb-1.5';

  if (sent) return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Mail size={28} className="text-[#D4A017] mb-4" />
      <p className="font-display text-2xl italic text-[#F5F0E8]/80 mb-2">Falta un paso</p>
      <p className="font-body text-xs text-[#F5F0E8]/75 max-w-xs leading-relaxed">
        La consulta todavía no salió: abrimos tu programa de correo con el mensaje listo para que lo envíes desde ahí. Si no se abrió, escribinos a ceciliaguterman@gmail.com.
      </p>
      <button onClick={() => setSent(false)} className="mt-6 font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 hover:text-[#D4A017] transition-colors">
        ← Volver al formulario
      </button>
    </div>
  );

  return (
    <div className="grid lg:grid-cols-5 overflow-hidden border border-[#F5F0E8]/[0.08]">
      {/* Manuel photo panel */}
      <div className="lg:col-span-2 relative min-h-[400px] bg-[#0D0B08]">
        <Image
          src="/manuel-iconic.png"
          alt="Manuel Vallejos"
          fill
          className="object-cover object-top"
          style={{ filter: 'contrast(1.1) brightness(0.85)' }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, transparent 50%, #141210 100%)'
        }} />
        {/* Text on photo */}
        <div className="absolute bottom-6 left-6">
          <p className="font-display text-xl italic text-[#D4A017] leading-tight">El Estilo Vallejos</p>
          <p className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70">Modern Jazz Dance</p>
        </div>
      </div>

      {/* Form */}
      <div className="lg:col-span-3 p-8 bg-[#141210]">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-2">
          Fondo Solidario de Becas
        </p>
        <h3 className="font-display text-2xl font-light text-[#F5F0E8]/90 mb-2">
          Vestí el legado.<br />
          <span className="italic text-[#D4A017]">Impulsá a un bailarín.</span>
        </h3>
        <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed mb-6">
          Lo recaudado financia becas de capacitación con Cecilia Guterman y Cleria Zangari. Sin fines de lucro.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contacto-nombre" className={labelCls}>Nombre *</label>
              <input id="contacto-nombre" name="nombre" autoComplete="name" required type="text" placeholder="Tu nombre" className={inputCls}
                value={form.nombre} onChange={e => set('nombre', e.target.value)} />
            </div>
            <div>
              <label htmlFor="contacto-email" className={labelCls}>Email *</label>
              <input id="contacto-email" name="email" autoComplete="email" required type="email" placeholder="tu@email.com" className={inputCls}
                value={form.email} onChange={e => set('email', e.target.value)} />
            </div>
          </div>
          <div>
            <label htmlFor="contacto-interes" className={labelCls}>¿Qué te interesa? *</label>
            <select id="contacto-interes" name="interes" required className={inputCls + ' cursor-pointer'}
              value={form.interes} onChange={e => set('interes', e.target.value)}>
              <option value="">Seleccioná una opción</option>
              <option value="remera">Quiero una remera</option>
              <option value="beca">Quiero una beca</option>
              <option value="seminario">Consulta sobre seminarios</option>
              <option value="online">Formación online</option>
              <option value="apoyar">Quiero apoyar el Fondo</option>
            </select>
          </div>
          <div>
            <label htmlFor="contacto-mensaje" className={labelCls}>Tu historia como bailarín/a</label>
            <textarea id="contacto-mensaje" name="mensaje" rows={4}
              placeholder="Contanos quién sos, tu recorrido en la danza, y cómo llegaste hasta acá..."
              className={inputCls + ' resize-none'}
              value={form.mensaje} onChange={e => set('mensaje', e.target.value)} />
          </div>
          <button type="submit"
            className="w-full flex items-center justify-center gap-3 py-4 bg-[#D4A017] text-[#1A1612] font-body font-bold text-xs tracking-widest uppercase hover:bg-[#F0C842] transition-colors group">
            Enviar al Fondo Legado Vallejos
            <Send size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ── MAIN DASHBOARD ────────────────────────────────────────────
export default function DashboardPage() {
  const { items, add, remove, changeQty, total } = useCart();
  const [tab, setTab] = useState<'merch' | 'seminarios' | 'online' | 'fondo'>('merch');
  const [cartOpen, setCartOpen] = useState(false);
  const [enrollTarget, setEnrollTarget] = useState('');
  const [checkoutMode, setCheckoutMode] = useState(false);

  const handleEnroll = (id: string) => {
    setEnrollTarget(id);
    setTab('fondo');
  };

  const seminarCourses = COURSES.filter(c => c.type === 'seminario');
  const onlineCourses = COURSES.filter(c => c.type === 'online');

  return (
    <main id="contenido" tabIndex={-1} className="min-h-screen bg-[#1A1612]">

      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-[#1A1612]/[0.96] backdrop-blur-md border-b border-[#F5F0E8]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 hover:text-[#D4A017] transition-colors">
              <ArrowLeft size={10} />
              Inicio
            </Link>
            <span className="text-[#F5F0E8]/70">·</span>
            <h1>
              <span className="font-display text-base text-[#F5F0E8]/70">
                El Estilo <span className="text-[#D4A017]">Vallejos</span>
              </span>
              <span className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 block leading-none">
                Dashboard
              </span>
            </h1>
          </div>

          {/* Cart button */}
          <button onClick={() => setCartOpen(!cartOpen)}
            className={`relative flex items-center gap-2 px-4 py-2 border transition-all ${
              cartOpen ? 'border-[#D4A017] bg-[#D4A017]/10 text-[#D4A017]' : 'border-[#F5F0E8]/10 text-[#F5F0E8]/70 hover:border-[#D4A017]/40 hover:text-[#D4A017]'
            }`}>
            <ShoppingBag size={13} />
            <span className="font-mono text-xs tracking-widest uppercase">Fondo</span>
            {total > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#D4A017] text-[#1A1612] font-mono text-xs flex items-center justify-center font-bold">
                {total}
              </span>
            )}
          </button>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-0 border-t border-[#F5F0E8]/5 -mb-px overflow-x-auto">
          {[
            { key: 'merch', label: 'Remeras', icon: <ShoppingBag size={10} /> },
            { key: 'seminarios', label: 'Seminarios', icon: <Users size={10} /> },
            { key: 'online', label: 'Formación online', icon: <Monitor size={10} /> },
            { key: 'fondo', label: 'Fondo & Contacto', icon: <Flame size={10} /> },
          ].map(t => (
            <button key={t.key} type="button" aria-pressed={tab === t.key} onClick={() => setTab(t.key as any)}
              className={`flex items-center gap-1.5 shrink-0 whitespace-nowrap px-5 py-3 border-b-2 font-mono text-xs tracking-widest uppercase transition-all ${
                tab === t.key ? 'border-[#D4A017] text-[#D4A017]' : 'border-transparent text-[#F5F0E8]/70 hover:text-[#F5F0E8]/55'
              }`}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        {/* Cart drawer */}
        {cartOpen && (
          <div className="mb-8 border border-[#D4A017]/30 bg-[#141210]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#F5F0E8]/5">
              <p className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90">
                Tu selección · Fondo Legado Vallejos
              </p>
              <button type="button" aria-label="Cerrar" onClick={() => setCartOpen(false)} className="text-[#F5F0E8]/70 hover:text-[#F5F0E8]/60 transition-colors">
                <X size={14} />
              </button>
            </div>
            <div className="p-6">
              {checkoutMode
                ? <ContactWithPhoto preselected="remera" />
                : <Cart items={items} remove={remove} changeQty={changeQty} onCheckout={() => setCheckoutMode(true)} />
              }
            </div>
          </div>
        )}

        {/* ── TAB: MERCH ── */}
        {tab === 'merch' && (
          <div>
            <div className="mb-8">
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-2">
                Remeras · Edición limitada
              </p>
              <h2 className="font-display text-4xl font-light text-[#F5F0E8]/90 mb-1">
                Tres diseños. Un solo legado.
              </h2>
              <p className="font-body text-sm text-[#F5F0E8]/70 max-w-lg">
                Elegí diseño, color y talle. Al agregar al fondo, tu consulta se envía al equipo.
              </p>
            </div>
            <ShirtSelector onAdd={item => { add(item); setCartOpen(true); }} />
          </div>
        )}

        {/* ── TAB: SEMINARIOS ── */}
        {tab === 'seminarios' && (
          <div>
            <div className="mb-8">
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-2">
                Seminarios presenciales
              </p>
              <h2 className="font-display text-4xl font-light text-[#F5F0E8]/90 mb-1">
                La técnica viaja. El legado también.
              </h2>
              <p className="font-body text-sm text-[#F5F0E8]/70 max-w-lg">
                A cargo de Cecilia Guterman, Malena Palet y Fabián Mareco. Argentina y exterior.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {seminarCourses.map(c => <CourseCard key={c.id} course={c} onEnroll={handleEnroll} />)}
            </div>
          </div>
        )}

        {/* ── TAB: ONLINE ── */}
        {tab === 'online' && (
          <div>
            <div className="mb-8">
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-2">
                Formación online
              </p>
              <h2 className="font-display text-4xl font-light text-[#F5F0E8]/90 mb-1">
                El Estilo Vallejos, en cualquier parte del mundo.
              </h2>
              <p className="font-body text-sm text-[#F5F0E8]/70 max-w-lg">
                Videos de clase, tutorías en vivo y material de investigación inédito.
                Dictados por Cecilia Guterman.
              </p>
            </div>

            {/* Online feature banner */}
            <div className="mb-8 p-6 border border-[#6BA0C8]/20 bg-[#6BA0C8]/5 grid sm:grid-cols-3 gap-6">
              {[
                { icon: <Play size={14} className="text-[#6BA0C8]" />, label: 'Videos de clase', text: 'Clases completas grabadas por Cecilia Guterman en estudio.' },
                { icon: <Globe size={14} className="text-[#6BA0C8]" />, label: 'Tutorías en vivo', text: 'Sesiones grupales e individuales por Zoom según el programa.' },
                { icon: <BookOpen size={14} className="text-[#6BA0C8]" />, label: 'Archivo inédito', text: 'Material exclusivo del proyecto de investigación CCC / UNA.' },
              ].map((f, i) => (
                <div key={i}>
                  <div className="mb-2">{f.icon}</div>
                  <p className="font-mono text-xs tracking-widest uppercase text-[#6BA0C8]/90 mb-1">{f.label}</p>
                  <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {onlineCourses.map(c => <CourseCard key={c.id} course={c} onEnroll={handleEnroll} />)}
            </div>
          </div>
        )}

        {/* ── TAB: FONDO & CONTACTO ── */}
        {tab === 'fondo' && (
          <div>
            <div className="mb-8">
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-2">
                Fondo Legado Vallejos · Contacto
              </p>
              <h2 className="font-display text-4xl font-light text-[#F5F0E8]/90 mb-1">
                Cada remera es una beca.
              </h2>
              <p className="font-body text-sm text-[#F5F0E8]/70 max-w-lg">
                Sin fines de lucro. Todo va a financiar la formación de bailarines con Guterman y Zangari.
              </p>
            </div>
            <ContactWithPhoto preselected={enrollTarget} />
          </div>
        )}

      </div>
    </main>
  );
}
