import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Camera, Cpu } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const categoryIcons: Record<SkillCategory['id'], React.ReactNode> = {
  technology: <Cpu className="h-4 w-4 text-blue-400" />,
  creative: <Camera className="h-4 w-4 text-violet-400" />,
  business: <Briefcase className="h-4 w-4 text-indigo-400" />,
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategory['id']>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-[#27272a]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-400">
              Capabilities &amp; Craft
            </p>
            <h2
              id="skills-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#fafafa] sm:text-4xl"
            >
              Skills across technology, creative work, and business.
            </h2>
          </motion.div>

          {/* Category Switcher */}
          <div
            role="group"
            aria-label="Filter skill categories"
            className="inline-flex w-fit flex-wrap rounded-xl border border-[#27272a] bg-[#0f0f13] p-1 font-mono text-[11px]"
          >
            {[
              { id: 'all', label: 'All' },
              { id: 'technology', label: 'Technology' },
              { id: 'creative', label: 'Creative' },
              { id: 'business', label: 'Business' },
            ].map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id as typeof selectedCategory)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 transition-colors ${
                    active
                      ? 'bg-[#fafafa] font-semibold text-[#09090b]'
                      : 'text-[#a1a1aa] hover:text-[#fafafa]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Visual Bento Cards (No Progress Bars) */}
        <div className="space-y-6">
          {visibleCategories.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: catIdx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard className="overflow-hidden p-6 sm:p-7">
                <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[#27272a] pb-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#27272a] bg-[#16161d]">
                      {categoryIcons[category.id]}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#fafafa]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#a1a1aa]">{category.subtitle}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                    {category.items.length} {category.items.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group relative flex flex-col justify-between rounded-xl border border-white/[0.06] bg-[#09090b]/70 p-4 transition-all duration-200 hover:border-violet-500/35 hover:bg-[#16161d]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[#fafafa]">
                          {skill.name}
                        </span>
                        {skill.level ? (
                          <span className="shrink-0 rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-300">
                            {skill.level}
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400/70 transition-transform group-hover:scale-125"
                          />
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#a1a1aa]">
                        {skill.note}
                      </p>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
