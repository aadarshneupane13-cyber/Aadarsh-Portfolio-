import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Check, Copy, MapPin } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SocialIcon } from './SocialIcon';

const getNepalTime = () => {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '--:--';
  }
};

export const Hero: React.FC = () => {
  const [nepalTime, setNepalTime] = useState<string>(getNepalTime);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [promptIndex, setPromptIndex] = useState(0);

  // Interactive 3D tilt portrait state
  const tiltRef = useRef<HTMLDivElement>(null);
  const [tiltActive, setTiltActive] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setNepalTime(getNepalTime());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const cycle = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % PROFILE.rotatingPrompts.length);
    }, 3200);
    return () => clearInterval(cycle);
  }, []);

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 14;
    const ry = (px - 0.5) * 14;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    setTiltActive(true);
  };

  const handlePortraitLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    setTiltActive(false);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20"
    >
      {/* Subtle ambient background grid and soft purple/blue glow */}
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full opacity-45 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 35% 40%, rgba(139, 92, 246, 0.24), rgba(59, 130, 246, 0.16) 45%, transparent 75%)',
        }}
      />

      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-col-reverse gap-10 md:flex-row md:items-end md:justify-between">
          {/* Left Identity & Headline */}
          <div className="min-w-0 max-w-2xl">
            <div className="hero-enter flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#0f0f13] px-3 py-1 text-xs text-[#a1a1aa]">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#4ade80] text-[#4ade80]" />
                <span>{PROFILE.availability}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#27272a] bg-[#0f0f13]/70 px-3 py-1 font-mono text-[11px] text-[#a1a1aa]">
                <MapPin className="h-3 w-3 text-violet-400" />
                <span>{PROFILE.location}</span>
              </span>
            </div>

            {/* Editorial Display Name */}
            <h1
              id="hero-title"
              style={{ animationDelay: '70ms' }}
              className="hero-enter mt-6 font-display text-4xl font-bold tracking-[-0.04em] text-[#fafafa] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.02]"
            >
              {PROFILE.name}
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                .
              </span>
            </h1>

            {/* Core Positioning Headline */}
            <p
              style={{ animationDelay: '130ms' }}
              className="hero-enter mt-4 bg-gradient-to-r from-white via-[#e4e4e7] to-[#a1a1aa] bg-clip-text text-lg font-semibold tracking-tight text-transparent sm:text-2xl"
            >
              {PROFILE.headline}
            </p>

            {/* Short Introduction */}
            <p
              style={{ animationDelay: '180ms' }}
              className="hero-enter mt-4 max-w-xl text-sm leading-relaxed text-[#a1a1aa] sm:text-base"
            >
              {PROFILE.intro}
            </p>

            {/* Subtle rotating prompt line */}
            <div
              style={{ animationDelay: '230ms' }}
              className="hero-enter mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-[#a1a1aa] sm:text-[13px]"
            >
              <span className="text-violet-400">❯</span>
              <span>Shaping</span>
              <span className="text-[#fafafa]">
                {PROFILE.rotatingPrompts[promptIndex]}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-[6px] animate-pulse bg-blue-400/80"
              />
            </div>
          </div>

          {/* Right Portrait Card with Interactive 3D Tilt */}
          <div
            style={{ animationDelay: '110ms' }}
            className="hero-enter relative w-fit shrink-0 self-start md:self-end"
          >
            <div
              ref={tiltRef}
              data-active={tiltActive}
              onPointerMove={handlePortraitMove}
              onPointerLeave={handlePortraitLeave}
              className="tilt group relative h-40 w-36 rounded-3xl sm:h-48 sm:w-44"
            >
              <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#27272a] bg-[#0f0f13] shadow-2xl shadow-black/60">
                <img
                  src={PROFILE.portrait}
                  alt="Aadarsh Neupane portrait"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = PROFILE.logo;
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/50 via-transparent to-transparent" />
              </div>
              <span aria-hidden="true" className="tilt-glare" />
            </div>

            <span className="absolute -bottom-2.5 -right-2.5 z-10 inline-flex items-center gap-1.5 rounded-lg border border-[#27272a] bg-[#09090b] px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#fafafa] shadow-lg">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              NP
            </span>
          </div>
        </div>

        {/* 1px Hairline Metadata Strip (inspired by subashcode.dev) */}
        <dl
          style={{ animationDelay: '260ms' }}
          className="hero-enter mt-10 grid gap-px overflow-hidden rounded-2xl border border-[#27272a] bg-[#27272a] sm:grid-cols-3"
        >
          <div className="min-w-0 bg-[#0f0f13] px-4 py-3.5">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Currently
            </dt>
            <dd className="mt-1 text-sm font-medium text-[#fafafa]">
              Co-Founder &amp; CCO, Suvakrio Group
            </dd>
          </div>

          <div className="min-w-0 bg-[#0f0f13] px-4 py-3.5">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              Based in Butwal · Local Time
            </dt>
            <dd className="mt-1 text-sm font-medium tabular-nums text-[#fafafa]">
              <time>{nepalTime}</time>{' '}
              <span className="text-[#71717a]">· GMT+5:45</span>
            </dd>
          </div>

          <div className="flex min-w-0 items-center justify-between gap-3 bg-[#0f0f13] px-4 py-3.5">
            <div className="min-w-0">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                Direct Email
              </dt>
              <dd className="mt-1 truncate text-sm font-medium text-[#fafafa]">
                {PROFILE.email}
              </dd>
            </div>
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#27272a] bg-[#16161d] px-2.5 py-1.5 font-mono text-[11px] text-[#a1a1aa] transition-colors hover:border-white/20 hover:text-[#fafafa]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4ade80]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </dl>

        {/* Action Buttons & Verified Social Row */}
        <div
          style={{ animationDelay: '320ms' }}
          className="hero-enter mt-7 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex h-11 items-center gap-2 rounded-xl bg-[#fafafa] px-5 text-sm font-semibold text-[#09090b] transition-all hover:-translate-y-0.5 hover:bg-white active:scale-[0.98]"
          >
            <span>Explore My Work</span>
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#27272a] bg-[#0f0f13] px-5 text-sm font-medium text-[#fafafa] transition-all hover:border-violet-500/40 hover:bg-[#16161d]"
          >
            <span>Let&apos;s Connect</span>
          </a>

          <div className="flex items-center gap-1 sm:ml-2">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                title={item.label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-transparent text-[#a1a1aa] transition-all hover:-translate-y-0.5 hover:border-[#27272a] hover:bg-[#16161d] hover:text-[#fafafa]"
              >
                <SocialIcon name={item.name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
