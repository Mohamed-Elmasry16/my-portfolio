import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export const JourneySection: React.FC = () => {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative z-10 mx-auto max-w-[1280px] scroll-mt-10 px-4 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="mb-10 text-center sm:mb-14">
        <h2
          id="journey-heading"
          className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl"
        >
          Education &amp; Experience
        </h2>
      </div>

      {/* 2-Column Clean Matte Timeline Cards */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
        {/* Education Column */}
        <div className="matte-card rounded-2xl p-4 sm:p-8">
          <div className="mb-5 flex items-center gap-3 sm:mb-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/15 text-[#2563EB]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">Education</h3>
          </div>

          <ol className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-white/[0.1] sm:space-y-6 sm:before:left-[17px]">
            {EDUCATION.map((item) => (
              <li key={item.institution} className="relative pl-10 sm:pl-12">
                <span className="font-display absolute top-0.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#2563EB]/40 bg-[#0A0D14] text-[11px] font-bold text-[#60A5FA] tabular-nums sm:h-9 sm:w-9 sm:text-xs">
                  {item.index}
                </span>

                <div className="rounded-xl border border-white/[0.08] bg-[#0A0D14]/80 p-4 transition-colors hover:border-white/[0.16] sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                    <h4 className="font-display text-base font-bold text-white sm:text-lg">
                      {item.institution}
                    </h4>
                    <span className="text-xs font-medium text-[#94A3B8] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#60A5FA]">{item.degree}</p>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#94A3B8] sm:mt-2.5">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Experience Column */}
        <div className="matte-card rounded-2xl p-4 sm:p-8">
          <div className="mb-5 flex items-center gap-3 sm:mb-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/15 text-[#2563EB]">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">Experience</h3>
          </div>

          <ol className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-white/[0.1] sm:space-y-6 sm:before:left-[17px]">
            {EXPERIENCE.map((item) => (
              <li key={item.company} className="relative pl-10 sm:pl-12">
                <span className="font-display absolute top-0.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#2563EB]/40 bg-[#0A0D14] text-[11px] font-bold text-[#60A5FA] tabular-nums sm:h-9 sm:w-9 sm:text-xs">
                  {item.index}
                </span>

                <div className="rounded-xl border border-white/[0.08] bg-[#0A0D14]/80 p-4 transition-colors hover:border-white/[0.16] sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                    <h4 className="font-display text-base font-bold text-white sm:text-lg">
                      {item.company}
                    </h4>
                    <span className="text-xs font-medium text-[#94A3B8] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#60A5FA]">
                    {item.role} <span className="text-white/25">·</span>{' '}
                    <span className="font-normal text-[#CBD5E1]">{item.type}</span>
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#94A3B8] sm:mt-2.5">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
