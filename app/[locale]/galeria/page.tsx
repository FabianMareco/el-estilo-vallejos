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

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#0A0806]/98 flex flex-col"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-6 py-4 border-b border-[#F5F0E8]/5 flex-shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-display text-base text-[#F5F0E8]/90">{item.title}</p>
          <p className="font-mono text-xs tracking-widest uppercase text-[#D4A017]/60 mt-0.5">
            {item.category}
            <span className="text-[#F5F0E8]/20 mx-2">·</span>
            {current + 1} / {items.length}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={getViewUrl(item.driveId)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase text-[#D4A017]/60 hover:text-[#D4A017] transition-colors"
          >
            <Maximize2 size={12} />
            Drive
          </a>
          <button
            onClick={onClose}
            className="text-[#F5F0E8]/40 hover:text-[#F5F0E8] transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Prev */}
        <button
          onClick={prev}
          className="absolute left-4 z-10 w-10 h-10 flex items-center justify-center border border-[#F5F0E8]/10 hover:border-[#D4A017]/50 text-[#F5F0E8]/40 hover:text-[#D4A017] transition-all"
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
                className="w-full h-full border-0"
                allow="autoplay"
                allowFullScreen
              />
            </div>
          )}
        </div>

        {/* Next */}
        <button
          onClick={next}
          className="absolute right-4 z-10 w-10 h-10 flex items-center justify-center border border-[#F5F0E8]/10 hover:border-[#D4A017]/50 text-[#F5F0E8]/40 hover:text-[#D4A017] transition-all"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Description */}
      {item.description && (
        <div className="px-6 py-3 border-t border-[#F5F0E8]/5 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
          <p className="font-body text-xs text-[#F5F0E8]/40 italic max-w-2xl">{item.description}</p>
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

// ── Video Card ────────────────────────────────────────────────
function VideoCard({ item, onClick }: { item: MediaItem; onClick: () => void }) {
  return (
    <div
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
          <span className="font-mono text-[9px] tracking-widest uppercase bg-[#D4A017]/20 text-[#D4A017] px-2 py-0.5">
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
          <p className="font-body text-[10px] text-[#F5F0E8]/30 mt-1.5 leading-relaxed line-clamp-2">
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
      onClick={onClick}
      className="group cursor-pointer relative overflow-hidden"
    >
      <div className="relative overflow-hidden">
        <img
          src={getThumb(item.driveId, 500)}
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
          <span className="font-mono text-[9px] tracking-widest uppercase text-[#D4A017] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {item.category}
          </span>
        </div>
      </div>
      {item.title !== 'Manuel Vallejos' && item.description && (
        <div className="p-2 bg-[#141210]">
          <p className="font-body text-[10px] text-[#F5F0E8]/35 leading-snug line-clamp-1">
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
    <div className="min-h-screen bg-[#1A1612]">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[#1A1612]/95 backdrop-blur-md border-b border-[#F5F0E8]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Top row */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-[#F5F0E8]/40 hover:text-[#D4A017] transition-colors"
              >
                <ArrowLeft size={12} />
                Inicio
              </Link>
              <span className="text-[#F5F0E8]/15">·</span>
              <span className="font-display text-lg text-[#F5F0E8]/80">
                Manuel <span className="text-[#D4A017]">Vallejos</span>
                <span className="font-body text-sm text-[#F5F0E8]/30 ml-2">— Galería</span>
              </span>
            </div>

            {/* View toggle */}
            <div className="hidden sm:flex items-center gap-1 border border-[#F5F0E8]/10 p-1">
              <button
                onClick={() => setView('grid')}
                className={`p-1.5 transition-colors ${view === 'grid' ? 'text-[#D4A017]' : 'text-[#F5F0E8]/30 hover:text-[#F5F0E8]/60'}`}
              >
                <Grid3X3 size={14} />
              </button>
              <button
                onClick={() => setView('list')}
                className={`p-1.5 transition-colors ${view === 'list' ? 'text-[#D4A017]' : 'text-[#F5F0E8]/30 hover:text-[#F5F0E8]/60'}`}
              >
                <Rows3 size={14} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-0 border-b border-[#F5F0E8]/5 -mb-px">
            {[
              { key: 'all', label: 'Todo el archivo', icon: null, count: ALL_MEDIA.length },
              { key: 'photos', label: 'Fotografías', icon: <ImageIcon size={11} />, count: PHOTOS.length },
              { key: 'videos', label: 'Videos', icon: <Film size={11} />, count: VIDEOS.length },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(tab.key as any); setActiveCategory('Todos'); }}
                className={`flex items-center gap-1.5 px-5 py-3 border-b-2 font-mono text-xs tracking-widest uppercase transition-all ${
                  activeTab === tab.key
                    ? 'border-[#D4A017] text-[#D4A017]'
                    : 'border-transparent text-[#F5F0E8]/35 hover:text-[#F5F0E8]/60'
                }`}
              >
                {tab.icon}
                {tab.label}
                <span className={`text-[9px] px-1.5 py-0.5 ${activeTab === tab.key ? 'bg-[#D4A017]/20 text-[#D4A017]' : 'bg-[#F5F0E8]/5 text-[#F5F0E8]/25'}`}>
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
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 border transition-all duration-200 ${
                activeCategory === cat
                  ? 'border-[#D4A017] bg-[#D4A017]/15 text-[#D4A017]'
                  : 'border-[#F5F0E8]/10 text-[#F5F0E8]/35 hover:border-[#F5F0E8]/25 hover:text-[#F5F0E8]/60'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="font-mono text-[10px] text-[#F5F0E8]/20 self-center ml-2">
            {filtered.length} elementos
          </span>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-xl italic text-[#F5F0E8]/30">No hay elementos en esta categoría.</p>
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
                onClick={() => openLightbox(filtered, idx)}
                className="flex items-center gap-5 p-4 border border-[#F5F0E8]/5 hover:border-[#D4A017]/25 hover:bg-[#D4A017]/3 transition-all duration-200 cursor-pointer group"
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
                      <Play size={12} className="text-[#D4A017]/60" />
                    </div>
                  )}
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-display text-sm text-[#F5F0E8]/75 group-hover:text-[#F0C842] transition-colors truncate">
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="font-body text-[10px] text-[#F5F0E8]/30 mt-0.5 truncate">
                      {item.description}
                    </p>
                  )}
                </div>
                {/* Meta */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="font-mono text-[9px] tracking-widest uppercase text-[#D4A017]/50 border border-[#D4A017]/20 px-2 py-0.5 hidden sm:inline">
                    {item.category}
                  </span>
                  <span className="font-mono text-[9px] tracking-widest uppercase text-[#F5F0E8]/20">
                    {item.type === 'photo' ? 'JPG' : 'MP4'}
                  </span>
                  <ChevronRight size={12} className="text-[#F5F0E8]/20 group-hover:text-[#D4A017] transition-colors" />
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
    </div>
  );
}
