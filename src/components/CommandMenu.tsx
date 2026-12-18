import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Command, Copy, Mail, Search, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '../data/portfolio';

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAV_ITEMS;
    return NAV_ITEMS.filter((item) => item.label.toLowerCase().includes(q));
  }, [query]);

  const filteredSocials = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SOCIAL_LINKS;
    return SOCIAL_LINKS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.handle.toLowerCase().includes(q)
    );
  }, [query]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const navigateTo = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation menu"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#27272a] bg-[#0f0f13] shadow-2xl shadow-black/80"
          >
            <div className="flex items-center gap-3 border-b border-[#27272a] px-4 py-3">
              <Search className="h-4 w-4 text-[#71717a]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or link..."
                className="w-full bg-transparent text-sm text-[#fafafa] placeholder:text-[#71717a] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="grid h-7 w-7 place-items-center rounded-lg border border-[#27272a] text-[#a1a1aa] hover:bg-[#18181b] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {filteredSections.length > 0 && (
                <div className="mb-2">
                  <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    Navigate
                  </p>
                  <div className="space-y-0.5">
                    {filteredSections.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigateTo(item.href)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[#e4e4e7] transition-colors hover:bg-[#18181b] hover:text-white"
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px] text-[#71717a]">{item.href}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-2 border-t border-[#27272a] pt-2">
                <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Quick Actions
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[#e4e4e7] transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-[#a1a1aa]" />}
                    <span>{copied ? 'Copied email address' : `Copy ${PROFILE.email}`}</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#71717a]">Email</span>
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  onClick={onClose}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[#e4e4e7] transition-colors hover:bg-[#18181b] hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#a1a1aa]" />
                    <span>Compose Email</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a]" />
                </a>
              </div>

              {filteredSocials.length > 0 && (
                <div className="border-t border-[#27272a] pt-2">
                  <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    Profiles
                  </p>
                  {filteredSocials.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-[#e4e4e7] transition-colors hover:bg-[#18181b] hover:text-white"
                    >
                      <span>{item.name}</span>
                      <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#71717a]">
                        <span>{item.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#27272a] px-4 py-2 font-mono text-[10px] text-[#71717a]">
              <span className="flex items-center gap-1.5">
                <Command className="h-3 w-3" />
                <span>Quick Palette</span>
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
