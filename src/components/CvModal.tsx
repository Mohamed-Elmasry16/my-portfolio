import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CV_DATA, EXPERIENCE } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="cv-modal-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="cv-modal-shell relative flex max-h-[92vh] w-full max-w-[880px] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121620] shadow-[0_24px_64px_rgba(0,0,0,0.8)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Action Bar (hidden when printing) */}
        <div className="cv-no-print flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0D111A] px-3.5 py-3 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
            <span className="font-display truncate text-xs font-semibold text-white sm:text-sm">
              CV — {CV_DATA.fullName}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:gap-2 sm:px-3.5"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#121620] text-[#94A3B8] transition-colors hover:border-white/[0.2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Paper Viewport */}
        <div className="cv-scroll-area flex-1 overflow-y-auto bg-[#0A0D14]/70 p-2 sm:p-6">
          {/* Exact ATS Single-Page Resume Sheet matching attached PDF */}
          <article className="cv-paper mx-auto w-full max-w-[816px] rounded-md bg-white px-4 py-5 text-[#111827] shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:px-11 sm:py-9">
            {/* Header */}
            <header className="text-center">
              <h2
                id="cv-modal-title"
                className="font-sans text-[24px] font-bold tracking-tight text-black sm:text-[26px]"
              >
                {CV_DATA.fullName}
              </h2>
              <p className="mt-0.5 text-[12.5px] font-bold text-[#111827] sm:text-[13px]">
                {CV_DATA.headline}
              </p>
              <p className="mt-1 text-[11.5px] leading-snug text-[#1F2937]">
                <span>{CV_DATA.location}</span>
                <span className="mx-1.5 text-[#6B7280]">|</span>
                <a
                  href={`tel:${CV_DATA.phone.replace(/\s+/g, '')}`}
                  className="hover:underline"
                >
                  {CV_DATA.phone}
                </a>
                <span className="mx-1.5 text-[#6B7280]">|</span>
                <a href={`mailto:${CV_DATA.email}`} className="hover:underline">
                  {CV_DATA.email}
                </a>
              </p>
              <p className="mt-0.5 flex flex-wrap items-center justify-center gap-x-1.5 text-[11.5px] leading-snug text-[#1F2937]">
                {CV_DATA.links.map((link, idx) => (
                  <React.Fragment key={link.label}>
                    {idx > 0 && <span className="text-[#6B7280]">|</span>}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#1D4ED8] hover:underline"
                    >
                      {link.label}
                    </a>
                  </React.Fragment>
                ))}
              </p>
            </header>

            {/* SUMMARY */}
            <section className="mt-4">
              <h3 className="border-b border-black pb-0.5 font-sans text-[12px] font-bold tracking-[0.04em] text-black uppercase">
                SUMMARY
              </h3>
              <p className="mt-1.5 text-[11.5px] leading-[1.42] text-[#111827]">
                {CV_DATA.summary}
              </p>
            </section>

            {/* EXPERIENCE */}
            <section className="mt-3.5">
              <h3 className="border-b border-black pb-0.5 font-sans text-[12px] font-bold tracking-[0.04em] text-black uppercase">
                EXPERIENCE
              </h3>
              <div className="mt-1.5 space-y-2.5">
                {EXPERIENCE.map((item) => (
                  <div key={`${item.role}-${item.company}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <p className="text-[11.5px] font-bold text-black">
                        {item.role}, {item.company}
                      </p>
                      <span className="text-[11.5px] text-[#111827] tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[11.5px] leading-[1.38] text-[#111827]">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* PROJECTS */}
            <section className="mt-3.5">
              <h3 className="border-b border-black pb-0.5 font-sans text-[12px] font-bold tracking-[0.04em] text-black uppercase">
                PROJECTS
              </h3>
              <div className="mt-1.5 space-y-2.5">
                {CV_DATA.projects.map((proj) => (
                  <div key={proj.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <p className="text-[11.5px] font-bold text-black">{proj.title}</p>
                      <a
                        href={proj.rightHref}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-[#111827] hover:text-[#1D4ED8] hover:underline"
                      >
                        {proj.rightLabel}
                      </a>
                    </div>
                    <p className="text-[11px] italic leading-snug text-[#1F2937]">
                      <span>{proj.techLine}</span>
                      {'repoLabel' in proj && proj.repoLabel && proj.repoHref && (
                        <>
                          <span> | GitHub: </span>
                          <a
                            href={proj.repoHref}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#1D4ED8] hover:underline"
                          >
                            {proj.repoLabel}
                          </a>
                        </>
                      )}
                    </p>
                    <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[11.5px] leading-[1.38] text-[#111827]">
                      {proj.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Other projects */}
                <p className="pt-0.5 text-[11.5px] leading-[1.4] text-[#111827]">
                  <span className="font-bold text-black">Other projects: </span>
                  {CV_DATA.otherProjects.prefix}
                  <a
                    href={CV_DATA.otherProjects.repoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#1D4ED8] hover:underline"
                  >
                    {CV_DATA.otherProjects.repoLabel}
                  </a>
                  .
                </p>
              </div>
            </section>

            {/* SKILLS */}
            <section className="mt-3.5">
              <h3 className="border-b border-black pb-0.5 font-sans text-[12px] font-bold tracking-[0.04em] text-black uppercase">
                SKILLS
              </h3>
              <div className="mt-1.5 space-y-0.5 text-[11.5px] leading-[1.4] text-[#111827]">
                {CV_DATA.skills.map((row) => (
                  <p key={row.category}>
                    <span className="font-bold text-black">{row.category}: </span>
                    <span>{row.items}</span>
                  </p>
                ))}
              </div>
            </section>

            {/* EDUCATION */}
            <section className="mt-3.5">
              <h3 className="border-b border-black pb-0.5 font-sans text-[12px] font-bold tracking-[0.04em] text-black uppercase">
                EDUCATION
              </h3>
              <div className="mt-1.5 space-y-1.5">
                {CV_DATA.education.map((edu) => (
                  <div key={edu.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <p className="text-[11.5px] font-bold text-black">{edu.title}</p>
                      <span className="text-[11.5px] text-[#111827] tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    {edu.bullets.length > 0 && (
                      <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[11.5px] leading-[1.38] text-[#111827]">
                        {edu.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* CERTIFICATIONS */}
            <section className="mt-3.5">
              <h3 className="border-b border-black pb-0.5 font-sans text-[12px] font-bold tracking-[0.04em] text-black uppercase">
                CERTIFICATIONS
              </h3>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11.5px] leading-[1.38] text-[#111827]">
                {CV_DATA.certifications.map((cert) => (
                  <li key={cert.lead}>
                    <span className="font-bold text-black">{cert.lead} </span>
                    <span>{cert.body}</span>
                    {'secondLead' in cert && cert.secondLead && (
                      <>
                        <span className="font-bold text-black">{cert.secondLead} </span>
                        <span>{cert.secondBody}</span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[11px] italic text-[#1F2937]">
                {CV_DATA.footerNote}
              </p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};
