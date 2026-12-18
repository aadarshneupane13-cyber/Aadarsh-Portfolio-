import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
} from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-[#27272a]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-400">
            Experience &amp; Journey
          </p>
          <h2
            id="experience-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#fafafa] sm:text-4xl"
          >
            Leadership in ventures, marketing, and live experiences.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Building commercial foundations at Suvakrio Group and producing youth events at Event
            Vibes alongside ongoing IT engineering studies.
          </p>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
          {/* Left: Premium Vertical Experience Timeline */}
          <SpotlightCard className="min-w-0 p-6 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                Active Roles
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#4ade80]">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#4ade80] text-[#4ade80]" />
                Current
              </span>
            </div>

            <div ref={timelineRef} className="relative">
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-[5px] top-2 w-px bg-[#27272a]"
              />
              <motion.span
                aria-hidden="true"
                style={{ scaleY: lineScale }}
                className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-violet-400 via-blue-400 to-violet-400"
              />

              <ol className="space-y-9">
                {EXPERIENCE_LIST.map((exp, idx) => (
                  <motion.li
                    key={exp.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative pl-7"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-[#0f0f13] ${
                        exp.current
                          ? 'live-dot bg-[#4ade80] text-[#4ade80]'
                          : 'bg-[#fafafa]'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-violet-400">
                        {exp.period}
                      </span>
                      <span className="font-mono text-[11px] text-[#71717a]">
                        {exp.location}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-[#fafafa]">
                        {exp.company}
                      </h3>
                      {exp.url && (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${exp.company}`}
                          className="inline-flex items-center gap-1 rounded-md border border-[#27272a] bg-[#16161d] px-2 py-0.5 font-mono text-[10px] text-[#a1a1aa] transition-colors hover:border-violet-500/40 hover:text-white"
                        >
                          <span>Profile</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    <p className="mt-0.5 text-sm font-medium text-[#e4e4e7]">
                      {exp.role}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa]">
                      {exp.summary}
                    </p>

                    <ul className="mt-3.5 grid gap-2 sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2 text-xs text-[#d4d4d8]"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                ))}
              </ol>
            </div>
          </SpotlightCard>

          {/* Right: Education & Simulations */}
          <div className="flex min-w-0 flex-col gap-4">
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                <GraduationCap className="h-3.5 w-3.5 text-blue-400" />
                <span>Education</span>
              </div>

              <ul className="mt-4 divide-y divide-[#27272a]">
                {EDUCATION_LIST.map((edu) => (
                  <li key={edu.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-[#fafafa]">
                        {edu.title}
                      </p>
                      {edu.url && (
                        <a
                          href={edu.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${edu.institution}`}
                          className="shrink-0 text-[#71717a] transition-colors hover:text-[#fafafa]"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-violet-300/90">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#a1a1aa]">
                      {edu.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                <Award className="h-3.5 w-3.5 text-violet-400" />
                <span>Learning &amp; Simulations</span>
              </div>

              <ul className="mt-4 divide-y divide-[#27272a]">
                {CERTIFICATIONS_LIST.map((cert) => (
                  <li key={cert.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-medium text-[#fafafa]">{cert.title}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#71717a]">
                      {cert.issuer}
                    </p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
