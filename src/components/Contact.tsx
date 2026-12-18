import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SocialIcon } from './SocialIcon';

const TOPICS = [
  'Venture & Business',
  'Event & Sponsorship',
  'Creative & Media',
  'General Inquiry',
];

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

export const Contact: React.FC = () => {
  const [nepalTime, setNepalTime] = useState(getNepalTime);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNepalTime(getNepalTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio · ${topic}] Message from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    window.location.href = buildMailtoHref();
  };

  const directChannels = [
    {
      name: 'Email' as const,
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      external: false,
    },
    ...SOCIAL_LINKS.filter((s) => ['LinkedIn', 'Instagram', 'GitHub'].includes(s.name)).map(
      (s) => ({
        name: s.name,
        label: s.label,
        value: s.handle,
        href: s.href,
        external: true,
      })
    ),
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-[#27272a]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-400">
            Contact
          </p>
          <h2
            id="contact-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#fafafa] sm:text-4xl"
          >
            Have an Idea? Let&apos;s Make It Happen.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Open to venture discussions, event sponsorships, digital marketing collaborations, and
            creative projects from Butwal and beyond.
          </p>
        </motion.div>

        {/* Split 1px-bordered Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden rounded-2xl border border-[#27272a] bg-[#0f0f13] md:grid-cols-[1fr_1.4fr]"
        >
          {/* Left Column: Direct Links + Local Time */}
          <div className="flex min-w-0 flex-col justify-between border-b border-[#27272a] md:border-b-0 md:border-r">
            <div className="p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-[#fafafa]">
                Direct Channels
              </h3>
              <p className="mt-1 text-sm text-[#a1a1aa]">
                Reach out directly via email or any verified profile.
              </p>

              <ul className="mt-5 space-y-1.5">
                {directChannels.map((channel) => (
                  <li key={channel.name}>
                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      className="group -mx-2 flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#18181b]"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#27272a] bg-[#09090b] text-[#e4e4e7] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:border-violet-500/40">
                        <SocialIcon name={channel.name} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-[#fafafa]">
                          {channel.label}
                        </span>
                        <span className="block truncate text-xs text-[#a1a1aa]">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#71717a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#fafafa]" />
                    </a>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={copyEmail}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#27272a] bg-[#09090b] px-3 py-2 font-mono text-xs text-[#a1a1aa] transition-colors hover:border-white/20 hover:text-[#fafafa]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#4ade80]" />
                    <span>Email copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>

            <div className="border-t border-[#27272a] p-6 sm:p-7">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#4ade80] text-[#4ade80]" />
                <span>Right now in {PROFILE.location}</span>
              </p>
              <p className="mt-2 font-display text-2xl font-semibold tabular-nums tracking-tight text-[#fafafa]">
                <time>{nepalTime}</time>{' '}
                <span className="text-sm font-normal text-[#71717a]">GMT+5:45</span>
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="min-w-0 p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-[#fafafa]">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#a1a1aa]">
              Tell me a bit about what you&apos;re working on or want to explore together.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {/* Topic Pills */}
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                  Topic
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${active
                          ? 'border-violet-500/50 bg-violet-500/15 font-medium text-[#fafafa]'
                          : 'border-[#27272a] bg-[#09090b] text-[#a1a1aa] hover:border-white/20 hover:text-[#fafafa]'
                          }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] uppercase tracking-wider text-[#71717a]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#27272a] bg-[#09090b] px-3.5 text-sm text-[#fafafa] placeholder:text-[#52525b] focus:border-violet-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] uppercase tracking-wider text-[#71717a]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#27272a] bg-[#09090b] px-3.5 text-sm text-[#fafafa] placeholder:text-[#52525b] focus:border-violet-500/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#71717a]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your idea, event brief, or collaboration inquiry..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-[#27272a] bg-[#09090b] p-3.5 text-sm text-[#fafafa] placeholder:text-[#52525b] focus:border-violet-500/60 focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="rounded-xl border border-[#4ade80]/30 bg-[#4ade80]/10 p-3 text-xs text-[#d4d4d8]"
                >
                  Your email client has been prepared with this message. If it didn&apos;t open
                  automatically,{' '}
                  <a
                    href={buildMailtoHref()}
                    className="font-semibold text-[#fafafa] underline"
                  >
                    click here to compose
                  </a>{' '}
                  or email{' '}
                  <span className="font-mono text-[#fafafa]">{PROFILE.email}</span> directly.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#fafafa] px-5 text-sm font-semibold text-[#09090b] transition-all hover:bg-white active:scale-[0.99] sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
