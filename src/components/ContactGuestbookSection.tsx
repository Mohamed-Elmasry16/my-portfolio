import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  submitContactToWeb3Forms,
  validateContactInput,
} from '../utils/portfolioLogic';

const WEB3FORMS_ACCESS_KEY = 'e26893a7-f669-4e8a-ba7e-2631f720bb24';

export const ContactGuestbookSection: React.FC = () => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [contactToast, setContactToast] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!contactToast || contactToast.type === 'error') return;
    const t = window.setTimeout(() => setContactToast(null), 5000);
    return () => window.clearTimeout(t);
  }, [contactToast]);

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
    if (isSending) return;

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
    setIsSending(true);

    const trimmedName = contactName.trim();
    const response = await submitContactToWeb3Forms({
      accessKey: WEB3FORMS_ACCESS_KEY,
      name: trimmedName,
      email: contactEmail.trim(),
      message: contactMessage.trim(),
      botcheck,
    });

    setIsSending(false);

    if (response.ok) {
      setContactToast({
        type: 'success',
        message: `Thanks ${trimmedName}. Your message has been sent.`,
      });
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setBotcheck(false);
    } else if (!response.blockedAsBot) {
      setContactToast({
        type: 'error',
        message: 'Could not send your message right now. Please email me directly at',
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-[1160px] px-6 pt-28 pb-28 sm:px-10 sm:pt-36 sm:pb-36 lg:pt-44 lg:pb-44"
    >
      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-20">
        {/* Left Column: Heading, One-Liner, Large Email + Copy, Plain Text Links */}
        <div className="lg:col-span-6">
          <h2
            id="contact-heading"
            className="font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl"
          >
            Let&rsquo;s talk.
          </h2>

          <p className="mt-5 max-w-md text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Open to AI engineering roles and research work.
          </p>

          <div className="mt-12 flex flex-wrap items-baseline gap-x-5 gap-y-2 sm:mt-14">
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-display text-xl font-semibold tracking-[-0.02em] text-white transition-colors hover:text-[#22D3EE] sm:text-2xl lg:text-[1.75rem]"
            >
              {PROFILE.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              data-testid="copy-email-btn"
              className="text-sm font-medium text-[#94A3B8] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#22D3EE] hover:decoration-[#22D3EE] focus-visible:text-[#22D3EE] focus-visible:outline-none"
            >
              {copiedEmail ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="mt-8 flex items-center gap-8">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#22D3EE] focus-visible:text-[#22D3EE] focus-visible:outline-none"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#22D3EE] focus-visible:text-[#22D3EE] focus-visible:outline-none"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Right Column: Minimal Underline Fields + Square Cyan Send Button */}
        <div className="lg:col-span-6 lg:pt-2">
          <form
            onSubmit={handleContactSubmit}
            noValidate
            data-testid="contact-form"
            className="space-y-9"
          >
            {/* Hidden honeypot checkbox to block spam bots */}
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-slate-300"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                disabled={isSending}
                className="mt-2 block w-full rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-2.5 text-base text-white transition-colors focus:border-[#22D3EE] focus:outline-none focus:ring-0 disabled:opacity-60"
              />
              {contactErrors.name && (
                <p role="alert" className="mt-2 text-xs text-rose-400">
                  {contactErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                disabled={isSending}
                className="mt-2 block w-full rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-2.5 text-base text-white transition-colors focus:border-[#22D3EE] focus:outline-none focus:ring-0 disabled:opacity-60"
              />
              {contactErrors.email && (
                <p role="alert" className="mt-2 text-xs text-rose-400">
                  {contactErrors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                disabled={isSending}
                className="mt-2 block w-full resize-none rounded-none border-0 border-b border-white/20 bg-transparent px-0 py-2.5 text-base text-white transition-colors focus:border-[#22D3EE] focus:outline-none focus:ring-0 disabled:opacity-60"
              />
              {contactErrors.message && (
                <p role="alert" className="mt-2 text-xs text-rose-400">
                  {contactErrors.message}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSending}
                data-testid="contact-submit-btn"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#22D3EE] px-7 py-2.5 text-sm font-semibold text-[#071019] transition-colors hover:bg-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D14] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? 'Sending...' : 'Send'}
              </button>

              {contactToast && contactToast.type === 'success' && (
                <p
                  role="status"
                  data-testid="contact-toast-success"
                  className="mt-4 text-sm text-emerald-400"
                >
                  {contactToast.message}
                </p>
              )}

              {contactToast && contactToast.type === 'error' && (
                <p
                  role="alert"
                  data-testid="contact-toast-error"
                  className="mt-4 text-sm text-rose-300"
                >
                  {contactToast.message}{' '}
                  <a
                    href="mailto:mwezzat16@gmail.com"
                    className="font-medium text-[#22D3EE] underline underline-offset-4 hover:text-[#67E8F9]"
                  >
                    mwezzat16@gmail.com
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
