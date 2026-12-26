'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Send, ShoppingBag, Heart, Plus, Minus, Trash2, X, Check, Mail } from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────
type CartItem = {
  id: string; name: string; color: string;
  size: string; img: string; qty: number;
};

// ── Data ──────────────────────────────────────────────────────
const SHIRTS = [
  {
    id: 'swirl',
    name: 'Remera "Espiral"',
    subtitle: 'El Estilo Vallejos',
    desc: 'Figura del Maestro con trazos en espiral. Serigrafía artística full sublimación.',
    imgs: { Negro: '/shirt-swirl-black.png', Blanco: '/shirt-swirl-white.png' },
    bg: { Negro: '#0D0B08', Blanco: '#F0EDE6' },
  },
  {
    id: 'minimal',
    name: 'Remera "Silueta"',
    subtitle: 'Modern Jazz Dance',
    desc: 'Silueta limpia en pose icónica con tipografía elegante. Serigrafía bicolor.',
    imgs: { Negro: '/shirt-minimal-black.png', Blanco: '/shirt-minimal-white.png' },
    bg: { Negro: '#0D0B08', Blanco: '#F0EDE6' },
  },
  {
    id: 'brush',
    name: 'Remera "Pincelada"',
    subtitle: 'Manuel Vallejos',
    desc: 'Silueta sobre trazos de pincel expresivo. Estética gráfica y contundente.',
    imgs: { Negro: '/shirt-brush-black.png', Blanco: '/shirt-brush-white.png' },
    bg: { Negro: '#0D0B08', Blanco: '#F0EDE6' },
  },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

// ── Cart hook ────────────────────────────────────────────────
function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const key = (i: CartItem) => `${i.id}-${i.color}-${i.size}`;

  const add = (item: Omit<CartItem, 'qty'>) =>
    setItems(prev => {
      const k = `${item.id}-${item.color}-${item.size}`;
      const ex = prev.find(i => key(i) === k);
      if (ex) return prev.map(i => key(i) === k ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });

  const remove = (k: string) => setItems(prev => prev.filter(i => key(i) !== k));

  const delta = (k: string, d: number) =>
    setItems(prev => prev.map(i => key(i) === k ? { ...i, qty: Math.max(1, i.qty + d) } : i));

  const total = items.reduce((s, i) => s + i.qty, 0);
  return { items, key, add, remove, delta, total };
}

// ── Cart Panel ───────────────────────────────────────────────
function CartPanel({ cart, onClose, onCheckout }: {
  cart: ReturnType<typeof useCart>;
  onClose: () => void;
  onCheckout: () => void;
}) {
  return (
    <div className="border border-[#D4A017]/25 bg-[#141210] mb-6">
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#F5F0E8]/5">
        <span className="font-mono text-xs tracking-[0.25em] uppercase text-[#D4A017]/90">
          Tu selección · Fondo Legado Vallejos
        </span>
        <button onClick={onClose} className="text-[#F5F0E8]/70 hover:text-[#F5F0E8]/60 transition-colors">
          <X size={16} />
        </button>
      </div>

      <div className="p-5">
        {cart.items.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingBag size={24} className="text-[#F5F0E8]/70 mx-auto mb-3" />
            <p className="font-display text-lg italic text-[#F5F0E8]/70">Tu fondo está vacío</p>
            <p className="font-body text-xs text-[#F5F0E8]/70 mt-1">Elegí una remera para apoyar el legado</p>
          </div>
        ) : (
          <>
            <div className="space-y-2 mb-5">
              {cart.items.map(item => (
                <div key={cart.key(item)} className="flex items-center gap-3 p-3 border border-[#F5F0E8]/[0.06]">
                  <div className="w-12 h-12 relative flex-shrink-0 overflow-hidden"
                    style={{ background: item.color === 'Negro' ? '#111' : '#F0EDE6' }}>
                    <Image src={item.img} alt={item.name} fill className="object-contain p-1" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm text-[#F5F0E8]/80 truncate">{item.name}</p>
                    <p className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 mt-0.5">
                      {item.color} · {item.size}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button onClick={() => cart.delta(cart.key(item), -1)}
                      className="w-6 h-6 border border-[#F5F0E8]/10 flex items-center justify-center hover:border-[#D4A017]/40 transition-colors">
                      <Minus size={9} className="text-[#F5F0E8]/70" />
                    </button>
                    <span className="font-mono text-sm text-[#F5F0E8]/70 w-4 text-center">{item.qty}</span>
                    <button onClick={() => cart.delta(cart.key(item), 1)}
                      className="w-6 h-6 border border-[#F5F0E8]/10 flex items-center justify-center hover:border-[#D4A017]/40 transition-colors">
                      <Plus size={9} className="text-[#F5F0E8]/70" />
                    </button>
                    <button onClick={() => cart.remove(cart.key(item))}
                      className="w-6 h-6 flex items-center justify-center text-[#F5F0E8]/70 hover:text-[#8B3A2A] transition-colors ml-1">
                      <Trash2 size={10} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-[#D4A017]/20 bg-[#D4A017]/5 p-4 mb-4">
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70">Unidades</span>
                <span className="font-display text-xl text-[#F5F0E8]/80">{cart.total}</span>
              </div>
              <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">
                100% del fondo financia becas de capacitación. Sin fines de lucro.
              </p>
            </div>

            <button onClick={onCheckout}
              className="w-full py-3.5 bg-[#D4A017] text-[#1A1612] font-mono text-xs tracking-widest uppercase hover:bg-[#F0C842] transition-colors flex items-center justify-center gap-2">
              <Send size={11} />
              Enviar al Fondo Legado Vallejos
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ── Contact Form with real Manuel photo ──────────────────────
function FondoContact({ preselected }: { preselected: string }) {
  const [form, setForm] = useState({ nombre: '', email: '', interes: preselected, mensaje: '' });
  const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent('Fondo Legado Vallejos — Consulta');
    const body = encodeURIComponent(
      `Nombre: ${form.nombre}\nEmail: ${form.email}\nInterés: ${form.interes}\n\nMensaje:\n${form.mensaje}`
    );
    window.location.href = `mailto:ceciliaguterman@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) return (
    <div className="flex flex-col items-center justify-center py-20 text-center border border-[#F5F0E8]/[0.08]">
      <Mail size={28} className="text-[#D4A017] mb-4" />
      <p className="font-display text-2xl italic text-[#F5F0E8]/80 mb-2">Falta un paso</p>
      <p className="font-body text-xs text-[#F5F0E8]/75 max-w-xs leading-relaxed">
        La consulta todavía no salió: abrimos tu programa de correo con el mensaje listo para que lo envíes desde ahí. Si no se abrió, escribinos a ceciliaguterman@gmail.com.
      </p>
      <button onClick={() => setSent(false)}
        className="mt-6 font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 hover:text-[#D4A017] transition-colors">
        ← Volver al formulario
      </button>
    </div>
  );

  const inputCls = 'w-full bg-[#0D0B08] border border-[#F5F0E8]/10 focus:border-[#D4A017]/50 outline-none px-4 py-3 font-body text-sm text-[#F5F0E8]/80 placeholder-[#F5F0E8]/60 transition-colors';
  const labelCls = 'font-mono text-xs tracking-[0.2em] uppercase text-[#F5F0E8]/70 block mb-1.5';

  return (
    <div className="grid lg:grid-cols-5 border border-[#F5F0E8]/[0.08] overflow-hidden">
      {/* Real Manuel photo */}
      <div className="lg:col-span-2 relative min-h-[420px] bg-[#0D0B08]">
        <Image
          src="/manuel-iconic.png"
          alt="Manuel Vallejos"
          fill
          className="object-cover object-top"
          style={{ filter: 'contrast(1.1) brightness(0.82)' }}
        />
        {/* Right-side gradient to blend into form */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, transparent 45%, #141210 100%)' }} />
        <div className="absolute bottom-6 left-6">
          <p className="font-display text-lg italic text-[#D4A017]">El Estilo Vallejos</p>
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#F5F0E8]/70">Modern Jazz Dance</p>
        </div>
      </div>

      {/* Form */}
      <div className="lg:col-span-3 p-7 bg-[#141210]">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-2">
          Fondo Solidario de Becas
        </p>
        <h3 className="font-display text-2xl font-light text-[#F5F0E8]/90 mb-2 leading-tight">
          Vestí el legado.<br />
          <span className="italic text-[#D4A017]">Impulsá a un bailarín.</span>
        </h3>
        <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed mb-5">
          Lo recaudado financia becas con Cecilia Guterman y Cleria Zangari. Sin fines de lucro.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="fondo-nombre" className={labelCls}>Nombre *</label>
              <input id="fondo-nombre" name="nombre" autoComplete="name" required type="text" placeholder="Tu nombre" className={inputCls}
                value={form.nombre} onChange={e => set('nombre', e.target.value)} />
            </div>
            <div>
              <label htmlFor="fondo-email" className={labelCls}>Email *</label>
              <input id="fondo-email" name="email" autoComplete="email" required type="email" placeholder="tu@email.com" className={inputCls}
                value={form.email} onChange={e => set('email', e.target.value)} />
            </div>
          </div>

          <div>
            <label htmlFor="fondo-interes" className={labelCls}>¿Qué te interesa? *</label>
            <select id="fondo-interes" name="interes" required className={inputCls + ' cursor-pointer'}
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
            <label htmlFor="fondo-mensaje" className={labelCls}>Tu historia como bailarín/a</label>
            <textarea id="fondo-mensaje" name="mensaje" rows={4}
              placeholder="Contanos quién sos, tu recorrido en la danza, y cómo llegaste hasta acá..."
              className={inputCls + ' resize-none'}
              value={form.mensaje} onChange={e => set('mensaje', e.target.value)} />
          </div>

          <button type="submit"
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#D4A017] text-[#1A1612] font-mono text-xs tracking-widest uppercase hover:bg-[#F0C842] transition-colors group">
            Enviar al Fondo Legado Vallejos
            <Send size={11} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ── MAIN SECTION ─────────────────────────────────────────────
export default function MerchSection() {
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [selShirt, setSelShirt] = useState(0);
  const [selColor, setSelColor] = useState<'Negro' | 'Blanco'>('Negro');
  const [selSize, setSelSize] = useState('');
  const [added, setAdded] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const shirt = SHIRTS[selShirt];

  const handleAdd = () => {
    if (!selSize) return;
    cart.add({
      id: shirt.id,
      name: shirt.name,
      color: selColor,
      size: selSize,
      img: shirt.imgs[selColor],
    });
    setAdded(true);
    setCartOpen(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section id="merch" className="relative py-32 overflow-hidden bg-[#141210]">
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(212,160,23,0.2), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-3">
              08 — Fondo Solidario
            </p>
            <h2><span className="block font-display text-[clamp(2.5rem,6vw,5rem)] font-light text-[#F5F0E8] leading-none mb-2">
              Vestí el legado.{' '}
            </span>
            <span className="block font-display text-[clamp(2.5rem,6vw,5rem)] font-light leading-none"
              style={{ background: 'linear-gradient(135deg, #D4A017 0%, #F0C842 60%, #B8860B 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Impulsá a un bailarín.
            </span></h2>
          </div>
          {/* Cart button */}
          <button onClick={() => setCartOpen(!cartOpen)}
            className={`flex items-center gap-2 px-5 py-2.5 border font-mono text-xs tracking-widest uppercase transition-all self-start sm:self-auto ${
              cartOpen ? 'border-[#D4A017] bg-[#D4A017]/10 text-[#D4A017]' : 'border-[#F5F0E8]/[0.12] text-[#F5F0E8]/70 hover:border-[#D4A017]/40 hover:text-[#D4A017]'
            }`}>
            <ShoppingBag size={12} />
            Fondo
            {cart.total > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#D4A017] text-[#1A1612] font-mono text-xs flex items-center justify-center font-bold">
                {cart.total}
              </span>
            )}
          </button>
        </div>

        <div className="w-16 h-px bg-gradient-to-r from-[#D4A017] to-transparent mb-8" />

        {/* Mission strip */}
        <div className="grid sm:grid-cols-3 gap-px bg-[#F5F0E8]/[0.04] mb-12">
          {[
            { icon: <Heart size={12} />, label: 'Fin solidario', text: 'Todo lo recaudado financia becas de capacitación. Sin carácter lucrativo.' },
            { icon: <ShoppingBag size={12} />, label: 'Merch de culto', text: '3 diseños edición limitada inspirados en la pose icónica del Maestro.' },
            { icon: <span className="font-display text-xs italic">MV</span>, label: 'Becas Guterman · Zangari', text: 'Las becas dan acceso a la formación en el Estilo Vallejos a quien no puede costearlo.' },
          ].map((m, i) => (
            <div key={i} className="bg-[#141210] px-5 py-4 hover:bg-[#1A1612] transition-colors group">
              <div className="text-[#D4A017]/90 mb-2 group-hover:text-[#D4A017] transition-colors">{m.icon}</div>
              <p className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 mb-1">{m.label}</p>
              <p className="font-body text-xs text-[#F5F0E8]/70 leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>

        {/* Cart panel */}
        {cartOpen && (
          <CartPanel
            cart={cart}
            onClose={() => setCartOpen(false)}
            onCheckout={() => { setCartOpen(false); setShowContact(true); document.getElementById('fondo-contacto')?.scrollIntoView({ behavior: 'smooth' }); }}
          />
        )}

        {/* Shirt selector */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">

          {/* Left: shirt list */}
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-4">
              Seleccioná el diseño
            </p>
            {SHIRTS.map((s, i) => (
              <button key={s.id} type="button" aria-pressed={selShirt === i} onClick={() => setSelShirt(i)}
                className={`w-full text-left flex items-center gap-4 p-3 border transition-all duration-200 ${
                  selShirt === i ? 'border-[#D4A017] bg-[#D4A017]/[0.07]' : 'border-[#F5F0E8]/[0.07] hover:border-[#D4A017]/25'
                }`}>
                {/* Mini preview with real image */}
                <div className="w-16 h-16 relative flex-shrink-0 overflow-hidden"
                  style={{ background: s.bg[selColor] }}>
                  <Image src={s.imgs[selColor]} alt={s.name} fill className="object-contain p-1" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-display text-sm leading-tight ${selShirt === i ? 'text-[#F0C842]' : 'text-[#F5F0E8]/70'}`}>
                    {s.name}
                  </p>
                  <p className={`font-mono text-xs tracking-widest uppercase mt-0.5 ${selShirt === i ? 'text-[#D4A017]/90' : 'text-[#F5F0E8]/70'}`}>
                    {s.subtitle}
                  </p>
                  <p className="font-body text-xs text-[#F5F0E8]/70 mt-1 leading-snug">{s.desc}</p>
                </div>
                {selShirt === i && <Check size={13} className="text-[#D4A017] flex-shrink-0" />}
              </button>
            ))}
          </div>

          {/* Right: config + real preview */}
          <div>
            {/* Big real image preview */}
            <div className="relative w-full aspect-square mb-5 overflow-hidden"
              style={{ background: shirt.bg[selColor] }}>
              <Image
                src={shirt.imgs[selColor]}
                alt={shirt.name}
                fill
                className="object-contain p-4 transition-all duration-300"
              />
            </div>

            {/* Color toggle */}
            <div className="mb-4">
              <p className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 mb-2">Color</p>
              <div className="flex gap-2">
                {(['Negro', 'Blanco'] as const).map(c => (
                  <button key={c} type="button" aria-pressed={selColor === c} onClick={() => setSelColor(c)}
                    className={`flex items-center gap-2 px-4 py-2 border font-mono text-xs tracking-widest uppercase transition-all ${
                      selColor === c ? 'border-[#D4A017] bg-[#D4A017]/10 text-[#D4A017]' : 'border-[#F5F0E8]/[0.12] text-[#F5F0E8]/70 hover:border-[#F5F0E8]/[0.28]'
                    }`}>
                    <div className={`w-3 h-3 rounded-full border ${c === 'Negro' ? 'bg-[#111] border-[#555]' : 'bg-[#F0EDE6] border-[#ccc]'}`} />
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-5">
              <p className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 mb-2">Talle</p>
              <div className="flex flex-wrap gap-1.5">
                {SIZES.map(s => (
                  <button key={s} type="button" aria-label={`Talle ${s}`} aria-pressed={selSize === s} onClick={() => setSelSize(s)}
                    className={`w-10 h-9 font-mono text-xs border transition-all ${
                      selSize === s ? 'border-[#D4A017] bg-[#D4A017]/[0.14] text-[#D4A017]' : 'border-[#F5F0E8]/[0.12] text-[#F5F0E8]/70 hover:border-[#F5F0E8]/[0.28]'
                    }`}>
                    {s}
                  </button>
                ))}
              </div>
              {!selSize && (
                <p className="font-mono text-xs text-[#F5F0E8]/70 mt-1.5">Seleccioná un talle para continuar</p>
              )}
            </div>

            {/* Add button */}
            <button onClick={handleAdd} disabled={!selSize}
              className={`w-full py-3.5 font-mono text-xs tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 ${
                added
                  ? 'bg-[#2A5A2A] text-[#90EE90]'
                  : selSize
                  ? 'bg-[#D4A017] text-[#1A1612] hover:bg-[#F0C842]'
                  : 'bg-[#F5F0E8]/[0.04] text-[#F5F0E8]/[0.18] cursor-not-allowed'
              }`}>
              {added ? <><Check size={12} /> Agregado al fondo</> : <><Heart size={11} /> ¡Lo Quiero!</>}
            </button>
          </div>
        </div>

        {/* Contact section with real photo */}
        <div id="fondo-contacto">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017]/90 mb-6">
            Contacto · Fondo Legado Vallejos
          </p>
          <FondoContact preselected={showContact ? 'remera' : ''} />
        </div>

      </div>
    </section>
  );
}
