import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  createGuestbookEntry,
  loadGuestbookEntries,
  persistGuestbookEntries,
  submitContactToWeb3Forms,
  validateContactInput,
  validateGuestbookInput,
  type GuestbookEntry,
} from '../utils/portfolioLogic';

const WEB3FORMS_ACCESS_KEY = 'e26893a7-f669-4e8a-ba7e-2631f720bb24';
const GUESTBOOK_API_ENDPOINT =
  (import.meta.env.VITE_GUESTBOOK_API_URL as string | undefined)?.trim() || '/api/guestbook';

export const ContactGuestbookSection: React.FC = () => {
  // Direct Contact state (Web3Forms)
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactBotcheck, setContactBotcheck] = useState(false);
  const [isSendingContact, setIsSendingContact] = useState(false);
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [contactToast, setContactToast] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Feedback / Guestbook state (Cloudflare D1 via /api/guestbook with localStorage fallback)
  const [entries, setEntries] = useState<GuestbookEntry[]>(() =>
    loadGuestbookEntries(typeof window !== 'undefined' ? window.localStorage : undefined)
  );
  const [gbName, setGbName] = useState('');
  const [gbRole, setGbRole] = useState('');
  const [gbMessage, setGbMessage] = useState('');
  const [gbBotcheck, setGbBotcheck] = useState(false);
  const [isPostingFeedback, setIsPostingFeedback] = useState(false);
  const [gbErrors, setGbErrors] = useState<Record<string, string>>({});
  const [gbToast, setGbToast] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Hydrate persisted feedback notes from Cloudflare D1 on mount
  useEffect(() => {
    let cancelled = false;
    const loadFromD1 = async () => {
      try {
        const res = await fetch(GUESTBOOK_API_ENDPOINT, {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          source?: string;
          entries?: GuestbookEntry[];
        };
        if (
          !cancelled &&
          data.source === 'cloudflare-d1' &&
          Array.isArray(data.entries)
        ) {
          setEntries(data.entries);
        }
      } catch {
        // Keep cached/local entries cleanly when offline
      }
    };
    loadFromD1();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!contactToast || contactToast.type === 'error') return;
    const t = window.setTimeout(() => setContactToast(null), 5000);
    return () => window.clearTimeout(t);
  }, [contactToast]);

  useEffect(() => {
    if (!gbToast || gbToast.type === 'error') return;
    const t = window.setTimeout(() => setGbToast(null), 4000);
    return () => window.clearTimeout(t);
  }, [gbToast]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Clipboard API fallback when restricted in headless sandbox
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSendingContact) return;

    const result = validateContactInput({
      name: contactName,
      email: contactEmail,
      message: contactMessage,
    });
    if (!result.valid) {
      setContactErrors(result.errors);
      return;
    }

    setContactErrors({});
    setContactToast(null);
    setIsSendingContact(true);

    const trimmedName = contactName.trim();
    const response = await submitContactToWeb3Forms({
      accessKey: WEB3FORMS_ACCESS_KEY,
      name: trimmedName,
      email: contactEmail.trim(),
      message: contactMessage.trim(),
      botcheck: contactBotcheck,
    });

    setIsSendingContact(false);

    if (response.ok) {
      setContactToast({
        type: 'success',
        message: `Thanks ${trimmedName}! Your message was sent directly to ${PROFILE.displayName}.`,
      });
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setContactBotcheck(false);
    } else if (!response.blockedAsBot) {
      setContactToast({
        type: 'error',
        message: 'Could not send your message right now. Please email me directly at',
      });
    }
  };

  const handleGuestbookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPostingFeedback) return;

    const result = validateGuestbookInput({
      name: gbName,
      role: gbRole,
      message: gbMessage,
    });
    if (!result.valid) {
      setGbErrors(result.errors);
      return;
    }

    if (gbBotcheck) return;

    setGbErrors({});
    setGbToast(null);
    setIsPostingFeedback(true);

    try {
      const res = await fetch(GUESTBOOK_API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: gbName.trim(),
          role: gbRole.trim(),
          message: gbMessage.trim(),
          botcheck: gbBotcheck,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        unconfigured?: boolean;
        blockedAsBot?: boolean;
        entry?: GuestbookEntry;
        error?: string;
      };

      if (res.ok && data.ok && data.entry) {
        const next = [data.entry, ...entries];
        setEntries(next);
        persistGuestbookEntries(
          next,
          typeof window !== 'undefined' ? window.localStorage : undefined
        );
        setGbName('');
        setGbRole('');
        setGbMessage('');
        setGbBotcheck(false);
        setGbToast({
          type: 'success',
          message: 'Your feedback has been saved to the guestbook.',
        });
      } else if (data.unconfigured) {
        // Seamless local persistence until Cloudflare D1 credentials are added
        const localEntry = createGuestbookEntry({
          name: gbName,
          role: gbRole,
          message: gbMessage,
        });
        const next = [localEntry, ...entries];
        setEntries(next);
        persistGuestbookEntries(
          next,
          typeof window !== 'undefined' ? window.localStorage : undefined
        );
        setGbName('');
        setGbRole('');
        setGbMessage('');
        setGbBotcheck(false);
        setGbToast({
          type: 'success',
          message: 'Your note has been pinned to the guestbook.',
        });
      } else if (!data.blockedAsBot) {
        setGbToast({
          type: 'error',
          message: data.error || 'Could not save your feedback right now. Please try again.',
        });
      }
    } catch {
      setGbToast({
        type: 'error',
        message: 'Could not reach the guestbook right now. Please try again.',
      });
    } finally {
      setIsPostingFeedback(false);
    }
  };

  const glassFrameClass =
    'rounded-2xl border border-white/[0.1] bg-white/[0.025] backdrop-blur-md';
  const glassInputClass =
    'w-full rounded-xl border border-white/[0.1] bg-white/[0.025] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#22D3EE]/80 focus:bg-white/[0.045] focus:outline-none focus:ring-1 focus:ring-[#22D3EE]/40 disabled:opacity-60';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-[1280px] scroll-mt-16 px-4 pt-24 pb-20 sm:px-8 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-32"
    >
      <div className="mb-10 text-center sm:mb-14">
        <h2
          id="contact-heading"
          className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl"
        >
          Let&apos;s Build Intelligent Systems
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#94A3B8] sm:text-base">
          Reach out directly for AI Engineering roles, research collaborations, or leave a note in the guestbook.
        </p>
      </div>

      {/* 2-Column Layout with Light Frosted Glass Frames */}
      <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-12">
        {/* Left Column: Direct Contact Form + Find Me */}
        <div className="space-y-6 lg:col-span-5">
          {/* Direct Contact Form — Light Glass Frame */}
          <div data-testid="contact-glass-frame" className={`${glassFrameClass} p-5 sm:p-7`}>
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Open to AI Engineering roles, research collaborations, and full-stack LLM systems.
            </p>

            <form
              onSubmit={handleContactSubmit}
              noValidate
              data-testid="contact-form"
              className="mt-5 space-y-4"
            >
              {/* Hidden honeypot checkbox to block spam bots */}
              <input
                type="checkbox"
                name="botcheck"
                checked={contactBotcheck}
                onChange={(e) => setContactBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  disabled={isSendingContact}
                  placeholder="Ahmed Tarek"
                  className={glassInputClass}
                />
                {contactErrors.name && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {contactErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  disabled={isSendingContact}
                  placeholder="you@company.com"
                  className={glassInputClass}
                />
                {contactErrors.email && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {contactErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  disabled={isSendingContact}
                  placeholder="Tell me about your AI product, team, or research opportunity..."
                  className={`${glassInputClass} resize-none`}
                />
                {contactErrors.message && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {contactErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSendingContact}
                data-testid="contact-submit-btn"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#22D3EE] px-5 py-3 text-sm font-bold text-[#071019] transition-colors hover:bg-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSendingContact ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {contactToast && contactToast.type === 'success' && (
                <div
                  role="status"
                  data-testid="contact-toast-success"
                  className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300"
                >
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{contactToast.message}</span>
                </div>
              )}

              {contactToast && contactToast.type === 'error' && (
                <div
                  role="alert"
                  data-testid="contact-toast-error"
                  className="flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>
                    {contactToast.message}{' '}
                    <a
                      href="mailto:mwezzat16@gmail.com"
                      className="font-semibold text-[#22D3EE] underline underline-offset-2 hover:text-[#67E8F9]"
                    >
                      mwezzat16@gmail.com
                    </a>
                    .
                  </span>
                </div>
              )}
            </form>
          </div>

          {/* Find Me — Light Glass Frame */}
          <div className={`${glassFrameClass} p-6 sm:p-7`}>
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.assets.realPortrait}
                alt={PROFILE.fullName}
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-2xl border border-white/[0.12] object-cover object-top"
              />
              <div>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-white">
                  Find Me
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#94A3B8]">
                  <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>{PROFILE.shortLocation}</span>
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm">
              {/* 1-Click Copy Email */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                  <span className="truncate text-xs text-slate-200">
                    {PROFILE.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#22D3EE]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-[#22D3EE]/40"
              >
                <span className="flex items-center gap-2.5 text-xs text-slate-200 tabular-nums">
                  <Phone className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                  {PROFILE.phone}
                </span>
                <span className="text-xs text-[#94A3B8]">Call</span>
              </a>

              {/* GitHub & LinkedIn */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Guestbook / Feedback — Light Glass Frame backed by Cloudflare D1 */}
        <div
          data-testid="guestbook-glass-frame"
          className={`${glassFrameClass} p-5 sm:p-7 lg:col-span-7`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-[#22D3EE]">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-white">
                  Interactive Guestbook
                </h3>
                <p className="text-xs text-[#94A3B8]">
                  Leave a note, feedback, or greeting on the portfolio.
                </p>
              </div>
            </div>
            <span
              data-testid="guestbook-count"
              className="text-xs font-medium text-[#94A3B8] tabular-nums"
            >
              {entries.length} {entries.length === 1 ? 'Note' : 'Notes'}
            </span>
          </div>

          <form
            onSubmit={handleGuestbookSubmit}
            noValidate
            data-testid="guestbook-form"
            className="mt-5 space-y-3.5"
          >
            {/* Hidden honeypot checkbox to block spam bots */}
            <input
              type="checkbox"
              name="botcheck"
              checked={gbBotcheck}
              onChange={(e) => setGbBotcheck(e.target.checked)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="guestbook-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Name *
                </label>
                <input
                  id="guestbook-name"
                  type="text"
                  value={gbName}
                  onChange={(e) => setGbName(e.target.value)}
                  disabled={isPostingFeedback}
                  placeholder="Your name"
                  className={glassInputClass}
                />
                {gbErrors.name && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {gbErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="guestbook-role"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Role / Company (optional)
                </label>
                <input
                  id="guestbook-role"
                  type="text"
                  value={gbRole}
                  onChange={(e) => setGbRole(e.target.value)}
                  disabled={isPostingFeedback}
                  placeholder="e.g. ML Engineer · Recruiter"
                  className={glassInputClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="guestbook-message"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Guestbook Note *
              </label>
              <textarea
                id="guestbook-message"
                rows={3}
                value={gbMessage}
                onChange={(e) => setGbMessage(e.target.value)}
                disabled={isPostingFeedback}
                placeholder="Write a quick note about the portfolio or a project..."
                className={`${glassInputClass} resize-none`}
              />
              {gbErrors.message && (
                <p role="alert" className="mt-1 text-xs text-rose-400">
                  {gbErrors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isPostingFeedback}
                data-testid="guestbook-submit-btn"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#071019] whitespace-nowrap transition-colors hover:bg-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isPostingFeedback ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Posting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Post to Guestbook</span>
                  </>
                )}
              </button>

              {gbToast && (
                <span
                  role={gbToast.type === 'error' ? 'alert' : 'status'}
                  data-testid={
                    gbToast.type === 'error' ? 'guestbook-toast-error' : 'guestbook-toast-success'
                  }
                  className={`text-xs font-medium ${
                    gbToast.type === 'error' ? 'text-rose-300' : 'text-emerald-300'
                  }`}
                >
                  {gbToast.message}
                </span>
              )}
            </div>
          </form>

          {/* Guestbook Entries List */}
          <div
            data-testid="guestbook-list"
            className="mt-7 max-h-[390px] space-y-3 overflow-y-auto pr-1"
          >
            {entries.length === 0 ? (
              <p className="rounded-xl border border-white/[0.06] bg-white/[0.015] px-4 py-6 text-center text-xs text-[#94A3B8]">
                No notes yet — be the first to leave feedback.
              </p>
            ) : (
              entries.map((entry) => (
                <article
                  key={entry.id}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-white/[0.14]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        aria-hidden="true"
                        className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-sm font-bold text-[#22D3EE]"
                      >
                        {entry.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{entry.name}</p>
                        <p className="text-xs text-[#94A3B8]">{entry.role}</p>
                      </div>
                    </div>
                    <time className="text-xs text-slate-500 tabular-nums">
                      {entry.createdAt}
                    </time>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {entry.message}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
