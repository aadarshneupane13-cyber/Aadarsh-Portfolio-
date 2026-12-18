import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_PILLARS } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const About: React.FC = () => {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-[#27272a]/70 py-20 sm:py-24">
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
            About Me
          </p>
          <h2
            id="about-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#fafafa] sm:text-4xl"
          >
            Where business strategy, technology, and visual storytelling meet.
          </h2>
        </motion.div>

        {/* Narrative + Focus Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Editorial Story */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-7">
              <div className="space-y-4 text-sm leading-relaxed text-[#a1a1aa] sm:text-[15px]">
                <p>
                  I&apos;m <strong className="font-semibold text-[#fafafa]">Aadarsh Neupane</strong>,
                  an entrepreneur and Bachelor in Information Technology Engineering (BE IT) student
                  based in <strong className="font-semibold text-[#fafafa]">Butwal, Nepal</strong>.
                </p>
                <p>
                  My work sits at the intersection of building ventures, understanding technology,
                  and creating real-world experiences. As Co-Founder &amp; CCO at{' '}
                  <strong className="font-semibold text-[#fafafa]">Suvakrio Group</strong>, I focus
                  on business development, commercial planning, and scaling digital initiatives such
                  as NepEduAI and SuvakrioSMM.
                </p>
                <p>
                  Alongside venture building, I work as an Event Organizer and Digital Marketing
                  Manager at <strong className="font-semibold text-[#fafafa]">Event Vibes</strong>,
                  bringing concerts, youth events, sponsorships, and promotional campaigns to life.
                  Outside of business and tech, photography and videography are how I document places,
                  energy, and perspective.
                </p>
              </div>

              <div className="mt-6 border-t border-[#27272a] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                  Three Core Pillars
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {['I build businesses', 'I understand technology', 'I create experiences'].map(
                    (pill) => (
                      <span
                        key={pill}
                        className="rounded-lg border border-[#27272a] bg-[#16161d] px-2.5 py-1 text-xs font-medium text-[#e4e4e7]"
                      >
                        {pill}
                      </span>
                    )
                  )}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* 4 Numbered Bento Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="h-full p-5 sm:p-6">
                  <span className="font-mono text-xs text-violet-400">{pillar.num}</span>
                  <h3 className="mt-2.5 font-display text-base font-semibold text-[#fafafa]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    {pillar.text}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
