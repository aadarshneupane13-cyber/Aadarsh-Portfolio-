import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe,
  Sparkles,
} from 'lucide-react';
import { PROJECTS_LIST } from '../data/portfolio';

export const Projects: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = PROJECTS_LIST[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + PROJECTS_LIST.length) % PROJECTS_LIST.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROJECTS_LIST.length);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-[#27272a]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-400">
            Featured Projects
          </p>
          <h2
            id="projects-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#fafafa] sm:text-4xl"
          >
            Ventures, platforms, and digital experiences I&apos;m building.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Explore the companies, products, and initiatives I&apos;ve co-founded, marketed, or
            crafted.
          </p>
        </motion.div>

        {/* Counter Row */}
        <div className="mb-3 flex items-center justify-between font-mono text-xs text-[#71717a]">
          <span>All · {PROJECTS_LIST.length} featured initiatives</span>
          <span className="tabular-nums text-[#a1a1aa]">
            0{activeIndex + 1} / 0{PROJECTS_LIST.length}
          </span>
        </div>

        {/* Project Tab Switcher (inspired by subashcode.dev) */}
        <div
          role="tablist"
          aria-label="Featured projects"
          className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
        >
          {PROJECTS_LIST.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls="project-showcase-panel"
                onClick={() => setActiveIndex(idx)}
                className={`relative flex items-center gap-2.5 overflow-hidden rounded-xl border p-2.5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-violet-500/45 bg-[#16161d] text-[#fafafa]'
                    : 'border-[#27272a] bg-[#0f0f13] text-[#a1a1aa] hover:border-white/15 hover:bg-[#16161d]/70 hover:text-[#fafafa]'
                }`}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-lg border border-[#27272a] bg-[#09090b] font-mono text-[11px] font-semibold">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      className={`h-full w-full ${
                        item.imageFit === 'contain' ? 'object-contain p-1' : 'object-cover'
                      } ${isSelected ? '' : 'opacity-80'}`}
                    />
                  ) : (
                    <span className="text-violet-300">{item.shortMark}</span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold sm:text-[13px]">
                    {item.name}
                  </span>
                  <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    {item.status}
                  </span>
                </span>
                {isSelected && (
                  <motion.span
                    layoutId="project-tab-bar"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-violet-400 to-blue-400"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Showcase Frame */}
        <div
          id="project-showcase-panel"
          role="tabpanel"
          aria-labelledby={`tab-${project.id}`}
          className="mt-4 overflow-hidden rounded-2xl border border-[#27272a] bg-[#0f0f13] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.75)]"
        >
          {/* Browser Chrome Header */}
          <div className="flex items-center gap-3 border-b border-[#27272a] px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
            </span>

            <div className="mx-auto flex min-w-0 max-w-xs flex-1 items-center justify-center gap-1.5 truncate rounded-md border border-[#27272a]/70 bg-[#18181b] px-3 py-1 font-mono text-[11px] text-[#a1a1aa]">
              <Globe className="h-3 w-3 shrink-0 text-violet-400" />
              <span className="truncate">{project.domain}</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="grid h-7 w-7 place-items-center rounded-md text-[#a1a1aa] transition-colors hover:bg-[#18181b] hover:text-[#fafafa]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="grid h-7 w-7 place-items-center rounded-md text-[#a1a1aa] transition-colors hover:bg-[#18181b] hover:text-[#fafafa]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Showcase Canvas */}
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative isolate overflow-hidden"
            >
              {/* Soft Ambient Radial Glow + Dot Grid */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-80"
                style={{ background: project.accentGradient }}
              />
              <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-50" />

              {/* Subtle Watermark Mark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 right-2 -z-10 select-none font-display text-[8rem] font-black leading-none tracking-tighter text-white/[0.035] sm:text-[12rem]"
              >
                {project.shortMark}
              </span>

              <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1.25fr_1fr] md:items-end">
                {/* Left Details */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4ade80]/30 bg-[#4ade80]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#4ade80]">
                      <span className="live-dot h-1.5 w-1.5 rounded-full bg-current" />
                      {project.status}
                    </span>
                    <span className="font-mono text-xs text-[#a1a1aa]">{project.role}</span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#fafafa] sm:text-4xl">
                    {project.name}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-violet-200/90 sm:text-base">
                    {project.tagline}
                  </p>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a1a1aa]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stackOrServices.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#27272a] bg-[#09090b]/70 px-2.5 py-0.5 font-mono text-[11px] text-[#d4d4d8] backdrop-blur"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Preview Visual + Highlights + CTA */}
                <div className="min-w-0 space-y-4">
                  {/* Visual Preview Card */}
                  <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl border border-[#27272a] bg-[#09090b]/85 p-4 backdrop-blur">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.name} preview`}
                        className={`h-full w-full rounded-lg ${
                          project.imageFit === 'contain'
                            ? 'max-h-24 object-contain'
                            : 'object-cover object-center'
                        }`}
                      />
                    ) : (
                      <div className="flex flex-col items-center text-center">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                          <Sparkles className="h-5 w-5" />
                        </span>
                        <span className="mt-2.5 font-display text-base font-semibold text-[#fafafa]">
                          {project.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#71717a]">
                          Suvakrio Ecosystem · Digital Marketing
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Key Scope List */}
                  <ul className="space-y-2 rounded-xl border border-[#27272a] bg-[#09090b]/75 p-4 text-xs text-[#d4d4d8] backdrop-blur">
                    {project.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Live Link Buttons */}
                  <div className="flex flex-wrap gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#fafafa] px-4 text-sm font-semibold text-[#09090b] transition-all hover:-translate-y-0.5 hover:bg-white active:scale-[0.98]"
                      >
                        <span>{project.liveLabel || 'Visit Project'}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                    {project.secondaryUrl && (
                      <a
                        href={project.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#27272a] bg-[#09090b]/80 px-4 text-xs font-medium text-[#e4e4e7] transition-colors hover:border-white/20 hover:text-white"
                      >
                        <span>Mirror / Profile</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
