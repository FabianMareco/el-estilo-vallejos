'use client';
import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function Footer() {
  const locale = useLocale();
  const base = locale === 'es' ? '' : `/${locale}`;

  return (
    <footer className="relative bg-[#0D0B09] border-t border-[#F5F0E8]/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="mb-1">
              <span className="font-display text-2xl text-[#F5F0E8]">Manuel </span>
              <span className="font-display text-2xl text-[#D4A017]">Vallejos</span>
            </div>
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-[#F5F0E8]/30 mb-4">
              El Estilo Vallejos · Modern Jazz Dance · Argentina
            </p>
            <p className="font-body text-xs text-[#F5F0E8]/30 leading-relaxed max-w-xs">
              Proyecto de preservación del Estilo Vallejos y su legado en la danza jazz.
              Investigaciones en Residencia — Centro Cultural de la Cooperación / UNA.
            </p>
          </div>

          {/* Equipo */}
          <div>
            <p className="font-mono text-[10px] tracking-widest uppercase text-[#D4A017]/60 mb-4">
              Equipo investigador
            </p>
            <ul className="space-y-2">
              {[
                { name: 'Prof. Cecilia Guterman', role: 'Dirección · UNA Jazz I–II' },
                { name: 'Fabián Mareco', role: 'Investigación · docencia' },
                { name: 'Malena Palet', role: 'Investigación · docencia' },
                { name: 'Lic. Mariana Zourarakis', role: 'Investigación 2025' },
              ].map((p, i) => (
                <li key={i}>
                  <div className="font-body text-xs text-[#F5F0E8]/55">{p.name}</div>
                  <div className="font-mono text-[9px] tracking-widest uppercase text-[#F5F0E8]/20">{p.role}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <p className="font-mono text-[10px] tracking-widest uppercase text-[#D4A017]/60 mb-4">
              Secciones
            </p>
            <ul className="space-y-2">
              {[
                { label: 'Galería completa', href: `${base}/galeria` },
                { label: 'Ensayo filosófico', href: `${base}/ensayo` },
                { label: 'Seminarios', href: '/#seminarios' },
                { label: 'Fondo Legado Vallejos', href: '/#merch' },
                { label: 'Archivo en Drive', href: 'https://drive.google.com/drive/folders/1REOWH0cnxm5KeHLqJTQDDuaGargEM65N', external: true },
              ].map((link, i) => (
                <li key={i}>
                  {link.external ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer"
                      className="font-body text-xs text-[#F5F0E8]/40 hover:text-[#D4A017] transition-colors">
                      {link.label} →
                    </a>
                  ) : (
                    <Link href={link.href}
                      className="font-body text-xs text-[#F5F0E8]/40 hover:text-[#D4A017] transition-colors">
                      {link.label} →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#F5F0E8]/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] tracking-widest uppercase text-[#F5F0E8]/20">
            Patrimonio Cultural de la Danza Jazz Argentina
          </p>
          <p className="font-mono text-[10px] tracking-widest text-[#F5F0E8]/12">
            © 2025–2026 — Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
