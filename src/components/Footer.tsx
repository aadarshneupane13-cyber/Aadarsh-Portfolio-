import React, { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '../data/portfolio';

export const Footer: React.FC = () => {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const year = new Date().getFullYear();

  const handleWordmarkMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  const handleWordmarkLeave = () => {
    const el = wordmarkRef.current;
    if (!el) return;
    el.style.setProperty('--x', '-999px');
    el.style.setProperty('--y', '-999px');
  };

  return (
    <footer className="mt-8 border-t border-[#27272a] bg-[#09090b]">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#27272a] bg-[#0f0f13]">
              <svg
                viewBox="0 0 32 32"
                className="h-4 w-4 text-[#fafafa]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 23L13.5 9L20 23M9.5 18.5H17.5"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 23V9L26 23V9"
                  stroke="#a78bfa"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-[#fafafa]">
              {PROFILE.name}
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#a1a1aa]">
            Entrepreneur, Co-Founder &amp; CCO at Suvakrio Group, and creative professional in{' '}
            {PROFILE.location}.
          </p>
        </div>

        <div>
          <h3 className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            Navigate
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#d4d4d8]">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={item.href} className="link-u hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            Connect
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#d4d4d8]">
            <li>
              <a href={`mailto:${PROFILE.email}`} className="link-u hover:text-white">
                Email
              </a>
            </li>
            {SOCIAL_LINKS.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-u hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
            Websites
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#d4d4d8]">
            <li>
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="link-u hover:text-white"
              >
                aadarshneupane.com.np
              </a>
            </li>
            <li>
              <a
                href={PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-u hover:text-white"
              >
                aadarshneupane.vercel.app
              </a>
            </li>
            <li>
              <a
                href="https://www.suvakrio.com/team/aadarsh-neupane"
                target="_blank"
                rel="noopener noreferrer"
                className="link-u hover:text-white"
              >
                suvakrio.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Interactive Cursor-Illuminated Wordmark */}
      <div
        ref={wordmarkRef}
        onPointerMove={handleWordmarkMove}
        onPointerLeave={handleWordmarkLeave}
        aria-hidden="true"
        className="relative mx-auto max-w-6xl select-none overflow-hidden px-5 pt-4"
      >
        <span className="wordmark-text wordmark-outline">AADARSH</span>
        <span className="wordmark-text wordmark-fill pointer-events-none absolute inset-x-5 bottom-0">
          AADARSH
        </span>
      </div>

      {/* Bottom Copyright Row */}
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-[#27272a] px-5 py-5 font-mono text-xs text-[#71717a]">
        <span>
          © {year} {PROFILE.name} · {PROFILE.location}
        </span>

        <a
          href="#home"
          className="group inline-flex items-center gap-1.5 text-[#a1a1aa] transition-colors hover:text-[#fafafa]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
};
