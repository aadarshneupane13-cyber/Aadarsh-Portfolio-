import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Film, MapPin, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GalleryCategory,
  VISUAL_GALLERY,
  VisualItem,
} from '../data/portfolio';

const getSpanClass = (layout: VisualItem['layout'], isFiltered: boolean) => {
  if (isFiltered) return 'sm:col-span-6 aspect-[16/10]';
  switch (layout) {
    case 'hero':
      return 'md:col-span-7 aspect-[16/11]';
    case 'wide':
      return 'md:col-span-5 aspect-[16/11]';
    case 'tall':
      return 'md:col-span-4 aspect-[4/5] md:aspect-auto md:min-h-[340px]';
    case 'standard':
    default:
      return 'md:col-span-4 aspect-[4/3] md:min-h-[260px]';
  }
};

export const Photography: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? VISUAL_GALLERY
      : VISUAL_GALLERY.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="photography"
      aria-labelledby="photography-title"
      className="border-t border-[#27272a]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 max-w-2xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-400">
            Photography &amp; Videography
          </p>
          <h2
            id="photography-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#fafafa] sm:text-4xl"
          >
            Visual storytelling through light, motion, and perspective.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Frames from travel journeys, live event stages, behind-the-scenes production, and
            personal creative exploration.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                  active
                    ? 'border-violet-400/50 bg-violet-500/15 text-[#fafafa]'
                    : 'border-[#27272a] bg-[#0f0f13] text-[#a1a1aa] hover:border-white/20 hover:text-[#fafafa]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Visual Grid */}
        <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title}`}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-[#27272a] bg-[#0f0f13] transition-colors hover:border-violet-500/40 ${getSpanClass(
                  item.layout,
                  activeCategory !== 'All'
                )}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Cinematic Vignette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Top Category & Video Badge */}
                <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/10 bg-[#09090b]/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#e4e4e7] backdrop-blur-md">
                    {item.category}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {item.isVideo && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/30 bg-[#09090b]/80 px-2.5 py-1 font-mono text-[10px] text-violet-300 backdrop-blur-md">
                        <Film className="h-3 w-3" />
                        {item.runtime || 'Reel'}
                      </span>
                    )}
                    <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-[#09090b]/75 text-[#fafafa] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-4 bottom-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-violet-300">
                    <MapPin className="h-3 w-3" />
                    <span>{item.location}</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-[#fafafa] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#a1a1aa]">
                    {item.caption}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#27272a] bg-[#0f0f13] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#27272a] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#a1a1aa]">
                  <span className="text-violet-400">{activeItem.category}</span>
                  <span>·</span>
                  <span>{activeItem.location}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous visual"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-[#27272a] text-[#a1a1aa] hover:bg-[#18181b] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next visual"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-[#27272a] text-[#a1a1aa] hover:bg-[#18181b] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close lightbox"
                    className="grid h-8 w-8 place-items-center rounded-lg border border-[#27272a] text-[#a1a1aa] hover:bg-[#18181b] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative max-h-[68vh] overflow-hidden bg-[#09090b]">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>

              <div className="border-t border-[#27272a] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#fafafa]">
                    {activeItem.title}
                  </h3>
                  <span className="font-mono text-xs text-[#71717a] tabular-nums">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
