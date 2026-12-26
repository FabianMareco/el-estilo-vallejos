'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Image as ImageIcon,
  Film,
  Maximize2,
  ArrowLeft,
  Grid3X3,
  Rows3,
} from 'lucide-react';
import {
  ALL_MEDIA,
  PHOTOS,
  VIDEOS,
  ALL_CATEGORIES,
  MediaItem,
  getThumb,
  getVideoEmbed,
  getViewUrl,
} from '@/lib/gallery-data';

// ── Lightbox ──────────────────────────────────────────────────
function Lightbox({
  items,
  startIndex,
  onClose,
}: {
  items: MediaItem[];
  startIndex: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(startIndex);
  const item = items[current];

  const prev = useCallback(() => setCurrent((c) => (c > 0 ? c - 1 : items.length - 1)), [items.length]);
  const next = useCallback(() => setCurrent((c) => (c < items.length - 1 ? c + 1 : 0)), [items.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, prev, next]);

  // Al abrir, el foco entra al visor; al cerrar, vuelve a la pieza elegida.
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => previous?.focus();
  }, []);

  const trapFocus = (e: React.KeyboardEvent) => {
    if (e.key !== 'Tab' || !dialogRef.current) return;
    const nodes = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button, iframe');
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  };

  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      tabIndex={-1}
      className="fixed inset-0 z-[100] bg-[#0A0806]/[0.98] flex flex-col overscroll-contain"
      onKeyDown={trapFocus}
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-6 py-4 border-b border-[#F5F0E8]/5 flex-shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-display text-base text-[#F5F0E8]/90">{item.title}</p>
          <p className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 mt-0.5">
            {item.category}
            <span className="text-[#F5F0E8]/70 mx-2">·</span>
            {current + 1} / {items.length}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={getViewUrl(item.driveId)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 hover:text-[#D4A017] transition-colors"
          >
            <Maximize2 size={12} />
            Drive
          </a>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={onClose}
            className="text-[#F5F0E8]/70 hover:text-[#F5F0E8] transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Prev */}
        <button
          type="button"
          aria-label="Anterior"
          onClick={prev}
          className="absolute left-4 z-10 w-10 h-10 flex items-center justify-center border border-[#F5F0E8]/10 hover:border-[#D4A017]/50 text-[#F5F0E8]/70 hover:text-[#D4A017] transition-all"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Media */}
        <div className="w-full h-full flex items-center justify-center p-4 sm:p-12">
          {item.type === 'photo' ? (
            <img
              key={item.driveId}
              src={getThumb(item.driveId, 1600)}
              alt={item.title}
              className="max-w-full max-h-full object-contain"
              style={{ filter: 'contrast(1.05) saturate(0.9)' }}
            />
          ) : (
            <div className="w-full max-w-4xl aspect-video">
              <iframe
                key={item.driveId}
                src={getVideoEmbed(item.driveId)}
                title={item.title}
                className="w-full h-full border-0"
                allow="autoplay"
                allowFullScreen
              />
            </div>
          )}
        </div>

        {/* Next */}
        <button
          type="button"
          aria-label="Siguiente"
          onClick={next}
          className="absolute right-4 z-10 w-10 h-10 flex items-center justify-center border border-[#F5F0E8]/10 hover:border-[#D4A017]/50 text-[#F5F0E8]/70 hover:text-[#D4A017] transition-all"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Description */}
      {item.description && (
        <div className="px-6 py-3 border-t border-[#F5F0E8]/5 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
          <p className="font-body text-xs text-[#F5F0E8]/70 italic max-w-2xl">{item.description}</p>
        </div>
      )}

      {/* Filmstrip thumbnails */}
      <div
        className="px-6 py-3 border-t border-[#F5F0E8]/5 flex-shrink-0 overflow-x-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex gap-2 min-w-max">
          {items.map((it, idx) => (
            <button
              key={it.id}
              type="button"
              aria-label={it.title}
              aria-current={idx === current}
              onClick={() => setCurrent(idx)}
              className={`flex-shrink-0 w-12 h-12 overflow-hidden border-2 transition-all ${
                idx === current ? 'border-[#D4A017]' : 'border-transparent opacity-40 hover:opacity-70'
              }`}
            >
              {it.type === 'photo' ? (
                <img
                  src={getThumb(it.driveId, 80)}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#2C1A08] flex items-center justify-center">
                  <Play size={10} className="text-[#D4A017]" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Enter o espacio abren la pieza, igual que un clic.
const onEnter = (action: () => void) => (e: React.KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    action();
  }
};

// ── Video Card ────────────────────────────────────────────────
function VideoCard({ item, onClick }: { item: MediaItem; onClick: () => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Abrir: ${item.title}`}
      onKeyDown={onEnter(onClick)}
      onClick={onClick}
      className="group cursor-pointer relative overflow-hidden border border-[#F5F0E8]/5 hover:border-[#D4A017]/30 transition-all duration-300"
    >
      {/* Video thumbnail background */}
      <div className="aspect-video bg-[#1C1409] flex items-center justify-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse at center, #D4A017 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border border-[#D4A017]/40 flex items-center justify-center group-hover:border-[#D4A017] group-hover:bg-[#D4A017]/10 transition-all duration-300">
            <Play size={16} className="text-[#D4A017] ml-0.5" />
          </div>
        </div>
        {/* Category badge */}
        <div className="absolute top-2 left-2">
          <span className="font-mono text-xs tracking-widest uppercase bg-[#D4A017]/20 text-[#D4A017] px-2 py-0.5">
            {item.category}
          </span>
        </div>
      </div>
      {/* Info */}
      <div className="p-4 bg-[#141210]">
        <p className="font-display text-sm text-[#F5F0E8]/80 group-hover:text-[#F0C842] transition-colors leading-snug">
          {item.title}
        </p>
        {item.description && (
          <p className="font-body text-xs text-[#F5F0E8]/70 mt-1.5 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Photo Card ────────────────────────────────────────────────
function PhotoCard({ item, onClick }: { item: MediaItem; onClick: () => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Abrir: ${item.title}`}
      onKeyDown={onEnter(onClick)}
      onClick={onClick}
      className="group cursor-pointer relative overflow-hidden"
    >
      <div className="relative overflow-hidden">
        <img
          src={getThumb(item.driveId, 500)}
          loading="lazy"
          alt={item.title}
          className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ filter: 'contrast(1.05) saturate(0.85)' }}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.parentElement!.style.display = 'none';
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#1A1612]/0 group-hover:bg-[#1A1612]/40 transition-all duration-300 flex items-end justify-start p-3">
          <span className="font-mono text-xs tracking-widest uppercase text-[#D4A017] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {item.category}
          </span>
        </div>
      </div>
      {item.title !== 'Manuel Vallejos' && item.description && (
        <div className="p-2 bg-[#141210]">
          <p className="font-body text-xs text-[#F5F0E8]/70 leading-snug line-clamp-1">
            {item.title}
          </p>
        </div>
      )}
    </div>
  );
}

// ── Main Gallery Page ─────────────────────────────────────────
export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'photos' | 'videos'>('all');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [lightboxItems, setLightboxItems] = useState<MediaItem[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const openLightbox = (items: MediaItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  // Filtered items
  const sourceItems =
    activeTab === 'photos' ? PHOTOS : activeTab === 'videos' ? VIDEOS : ALL_MEDIA;

  const filtered =
    activeCategory === 'Todos'
      ? sourceItems
      : sourceItems.filter((i) => i.category === activeCategory);

  const categories =
    activeTab === 'photos'
      ? ['Todos', ...new Set(PHOTOS.map((p) => p.category))]
      : activeTab === 'videos'
      ? ['Todos', ...new Set(VIDEOS.map((v) => v.category))]
      : ALL_CATEGORIES;

  return (
    <main className="min-h-screen bg-[#1A1612]">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#1A1612]/95 backdrop-blur-md border-b border-[#F5F0E8]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Top row */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70 hover:text-[#D4A017] transition-colors"
              >
                <ArrowLeft size={12} />
                Inicio
              </Link>
              <span className="text-[#F5F0E8]/70">·</span>
              <h1 className="font-display text-lg text-[#F5F0E8]/80">
                Manuel <span className="text-[#D4A017]">Vallejos</span>
                <span className="font-body text-sm text-[#F5F0E8]/70 ml-2">— Galería</span>
              </h1>
            </div>

            {/* View toggle */}
            <div className="hidden sm:flex items-center gap-1 border border-[#F5F0E8]/10 p-1">
              <button
                type="button"
                aria-label="Ver en grilla"
                aria-pressed={view === 'grid'}
                onClick={() => setView('grid')}
                className={`p-1.5 transition-colors ${view === 'grid' ? 'text-[#D4A017]' : 'text-[#F5F0E8]/70 hover:text-[#F5F0E8]/60'}`}
              >
                <Grid3X3 size={14} />
              </button>
              <button
                type="button"
                aria-label="Ver en lista"
                aria-pressed={view === 'list'}
                onClick={() => setView('list')}
                className={`p-1.5 transition-colors ${view === 'list' ? 'text-[#D4A017]' : 'text-[#F5F0E8]/70 hover:text-[#F5F0E8]/60'}`}
              >
                <Rows3 size={14} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-0 border-b border-[#F5F0E8]/5 -mb-px overflow-x-auto">
            {[
              { key: 'all', label: 'Todo el archivo', icon: null, count: ALL_MEDIA.length },
              { key: 'photos', label: 'Fotografías', icon: <ImageIcon size={11} />, count: PHOTOS.length },
              { key: 'videos', label: 'Videos', icon: <Film size={11} />, count: VIDEOS.length },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                aria-pressed={activeTab === tab.key}
                onClick={() => { setActiveTab(tab.key as any); setActiveCategory('Todos'); }}
                className={`flex items-center gap-1.5 shrink-0 whitespace-nowrap px-5 py-3 border-b-2 font-mono text-xs tracking-widest uppercase transition-all ${
                  activeTab === tab.key
                    ? 'border-[#D4A017] text-[#D4A017]'
                    : 'border-transparent text-[#F5F0E8]/70 hover:text-[#F5F0E8]/60'
                }`}
              >
                {tab.icon}
                {tab.label}
                <span className={`text-xs px-1.5 py-0.5 ${activeTab === tab.key ? 'bg-[#D4A017]/20 text-[#D4A017]' : 'bg-[#F5F0E8]/5 text-[#F5F0E8]/70'}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-xs tracking-widest uppercase px-3 py-1.5 border transition-all duration-200 ${
                activeCategory === cat
                  ? 'border-[#D4A017] bg-[#D4A017]/15 text-[#D4A017]'
                  : 'border-[#F5F0E8]/10 text-[#F5F0E8]/70 hover:border-[#F5F0E8]/25 hover:text-[#F5F0E8]/60'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="font-mono text-xs text-[#F5F0E8]/70 self-center ml-2">
            {filtered.length} elementos
          </span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-xl italic text-[#F5F0E8]/70">No hay elementos en esta categoría.</p>
          </div>
        ) : view === 'grid' ? (
          <div className={`grid gap-3 ${
            activeTab === 'videos'
              ? 'sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
          }`}>
            {filtered.map((item, idx) => (
              item.type === 'photo' ? (
                <PhotoCard
                  key={item.id}
                  item={item}
                  onClick={() => openLightbox(filtered, idx)}
                />
              ) : (
                <VideoCard
                  key={item.id}
                  item={item}
                  onClick={() => openLightbox(filtered, idx)}
                />
              )
            ))}
          </div>
        ) : (
          // List view
          <div className="space-y-px">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`Abrir: ${item.title}`}
                onKeyDown={onEnter(() => openLightbox(filtered, idx))}
                onClick={() => openLightbox(filtered, idx)}
                className="flex items-center gap-5 p-4 border border-[#F5F0E8]/5 hover:border-[#D4A017]/25 hover:bg-[#D4A017]/[0.03] transition-all duration-200 cursor-pointer group"
              >
                {/* Thumb */}
                <div className="w-16 h-12 flex-shrink-0 overflow-hidden bg-[#1C1409]">
                  {item.type === 'photo' ? (
                    <img
                      src={getThumb(item.driveId, 120)}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Play size={12} className="text-[#D4A017]/90" />
                    </div>
                  )}
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-display text-sm text-[#F5F0E8]/75 group-hover:text-[#F0C842] transition-colors truncate">
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="font-body text-xs text-[#F5F0E8]/70 mt-0.5 truncate">
                      {item.description}
                    </p>
                  )}
                </div>
                {/* Meta */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/90 border border-[#D4A017]/20 px-2 py-0.5 hidden sm:inline">
                    {item.category}
                  </span>
                  <span className="font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/70">
                    {item.type === 'photo' ? 'JPG' : 'MP4'}
                  </span>
                  <ChevronRight size={12} className="text-[#F5F0E8]/70 group-hover:text-[#D4A017] transition-colors" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxItems && (
        <Lightbox
          items={lightboxItems}
          startIndex={lightboxIndex}
          onClose={() => setLightboxItems(null)}
        />
      )}
    </main>
  );
}
