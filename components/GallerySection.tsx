'use client';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowRight, Play, Image as ImageIcon, Film } from 'lucide-react';
import { PHOTOS, VIDEOS, getThumb } from '@/lib/gallery-data';

const FEATURED_PHOTOS = PHOTOS.slice(0, 9);
const FEATURED_VIDEOS = VIDEOS.filter((v) =>
  ['v01', 'v02', 'v04', 'v10', 'v12', 'v13'].includes(v.id)
);

export default function GallerySection() {
  const t = useTranslations('gallery');
  const locale = useLocale();
  const galleryHref = locale === 'es' ? '/galeria' : `/${locale}/galeria`;

  return (
    <section id="gallery" className="relative py-32 overflow-hidden bg-[#141210]">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,160,23,0.2), transparent)' }} />
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#D4A017] mb-4">05 — {t('title')}</p>
            <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-light text-[#F5F0E8] leading-none mb-4">{t('subtitle')}</h2>
            <div className="w-16 h-px bg-gradient-to-r from-[#D4A017] to-transparent" />
          </div>
          <Link href={galleryHref} className="flex items-center gap-2 px-6 py-3 border border-[#D4A017]/40 text-[#D4A017] font-mono text-xs tracking-widest uppercase hover:bg-[#D4A017]/10 transition-colors duration-300 self-start sm:self-auto whitespace-nowrap group">
            Ver archivo completo <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="flex gap-8 mb-12">
          <div className="flex items-center gap-2"><ImageIcon size={12} className="text-[#D4A017]/90" /><span className="font-mono text-xs tracking-widest text-[#F5F0E8]/70">{PHOTOS.length} fotografías</span></div>
          <div className="flex items-center gap-2"><Film size={12} className="text-[#D4A017]/90" /><span className="font-mono text-xs tracking-widest text-[#F5F0E8]/70">{VIDEOS.length} videos</span></div>
        </div>

        <div className="mb-10">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#F5F0E8]/70 mb-4">Fotografías</p>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-1.5">
            {FEATURED_PHOTOS.map((photo) => (
              <Link key={photo.id} href={galleryHref} aria-label={`Abrir galería: ${photo.title}`} className="group relative overflow-hidden aspect-square bg-[#1C1409]">
                <img src={getThumb(photo.driveId, 250)} alt="" className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-110" style={{ filter: 'contrast(1.05) saturate(0.75)' }} onError={(e) => { (e.target as HTMLImageElement).parentElement!.style.opacity = '0.3'; }} />
                <div className="absolute inset-0 bg-[#D4A017]/0 group-hover:bg-[#D4A017]/15 transition-all duration-300" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-[#F5F0E8]/70 mb-4">Videos</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {FEATURED_VIDEOS.map((video) => (
              <Link key={video.id} href={galleryHref} className="group relative overflow-hidden border border-[#F5F0E8]/5 hover:border-[#D4A017]/30 transition-all duration-300">
                <div className="aspect-video bg-[#1C1409] flex items-center justify-center relative">
                  <div className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity" style={{ background: 'radial-gradient(ellipse at center, #D4A017, transparent 70%)' }} />
                  <div className="relative z-10 w-8 h-8 rounded-full border border-[#D4A017]/40 flex items-center justify-center group-hover:border-[#D4A017] group-hover:bg-[#D4A017]/10 transition-all">
                    <Play size={10} className="text-[#D4A017] ml-0.5" />
                  </div>
                </div>
                <div className="p-2 bg-[#141210]">
                  <p className="font-body text-xs text-[#F5F0E8]/70 group-hover:text-[#F5F0E8]/70 transition-colors leading-snug line-clamp-2">{video.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="text-center pt-8 border-t border-[#F5F0E8]/5">
          <p className="font-display text-xl italic text-[#F5F0E8]/70 mb-6">Cada archivo es una invitación a ver el legado de Manuel en pantalla completa.</p>
          <Link href={galleryHref} className="inline-flex items-center gap-3 px-10 py-4 bg-[#D4A017] text-[#1A1612] font-body font-700 text-sm tracking-widest uppercase hover:bg-[#F0C842] transition-colors duration-300 group">
            Abrir galería completa <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
