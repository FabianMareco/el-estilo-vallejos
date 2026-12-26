'use client';
import { useState, useEffect } from 'react';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { Menu, X, BookOpen } from 'lucide-react';

const localeLabels: Record<string, string> = { es: 'ES', en: 'EN', pt: 'PT' };

export default function Navigation() {
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const base = locale === 'es' ? '' : `/${locale}`;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#biography',   label: 'Biografía' },
    { href: '#technique',   label: 'Técnica' },
    { href: '#interviews',  label: 'Testimonios' },
    { href: '#research',    label: 'Investigación' },
    { href: '#gallery',     label: 'Galería' },
    { href: '#seminarios',  label: 'Seminarios' },
    { href: '#merch',       label: 'Fondo' },
    { href: '#legacy',      label: 'Legado' },
  ];

  const otherLocales = ['es', 'en', 'pt'].filter(l => l !== locale);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#1A1612]/95 backdrop-blur-md border-b border-[#D4A017]/20 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href={`/${locale === 'es' ? '' : locale}`}>
          <div>
            <span className="font-display text-lg text-[#F5F0E8] tracking-widest uppercase block leading-none">
              Manuel <span className="text-[#D4A017]">Vallejos</span>
            </span>
            <span className="font-mono text-xs whitespace-nowrap text-[#F5F0E8]/70 block xl:hidden 2xl:block">
              El Estilo Vallejos · Modern Jazz Dance
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden xl:flex items-center gap-5">
          {navLinks.map(link => (
            <a key={link.href} href={link.href}
              className="font-body text-xs tracking-widest uppercase text-[#F5F0E8]/70 hover:text-[#D4A017] transition-colors duration-300">
              {link.label}
            </a>
          ))}
          {/* Ensayo — special link with icon */}
          <Link href={`${base}/ensayo`}
            className="flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 hover:text-[#D4A017] transition-colors border border-[#F5F0E8]/10 hover:border-[#D4A017]/40 px-3 py-1.5">
            <BookOpen size={9} />
            Ensayo
          </Link>
        </div>

        {/* Locale + mobile */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="font-mono text-xs text-[#D4A017] tracking-widest">{localeLabels[locale]}</span>
            <span className="text-[#F5F0E8]/70">|</span>
            {otherLocales.map(l => (
              <Link key={l} href={l === 'es' ? '/' : `/${l}`}
                className="font-mono text-xs text-[#F5F0E8]/70 hover:text-[#D4A017] transition-colors tracking-widest">
                {localeLabels[l]}
              </Link>
            ))}
          </div>
          <button className="xl:hidden p-3 -mr-3 text-[#F5F0E8]/80 hover:text-[#D4A017] transition-colors"
            type="button"
            aria-label={{ es: 'Menú', en: 'Menu', pt: 'Menu' }[locale] ?? 'Menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="xl:hidden bg-[#1A1612]/[0.98] backdrop-blur-md border-t border-[#D4A017]/20 px-6 py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                className="font-body text-sm tracking-widest uppercase text-[#F5F0E8]/70 hover:text-[#D4A017] transition-colors">
                {link.label}
              </a>
            ))}
            <Link href={`${base}/ensayo`} onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 font-mono text-sm tracking-widest uppercase text-[#D4A017]/90 hover:text-[#D4A017] transition-colors">
              <BookOpen size={12} />
              Ensayo filosófico
            </Link>
            <div className="flex gap-4 pt-3 border-t border-[#D4A017]/20">
              {['es', 'en', 'pt'].map(l => (
                <Link key={l} href={l === 'es' ? '/' : `/${l}`}
                  className={`font-mono text-xs tracking-widest ${l === locale ? 'text-[#D4A017]' : 'text-[#F5F0E8]/70 hover:text-[#D4A017]'} transition-colors`}>
                  {localeLabels[l]}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
