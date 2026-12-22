import React from 'react';
import { MoreHorizontal } from 'lucide-react';
import { CERTIFICATES, PROJECTS, TOOLS_AND_STACK } from '../data/portfolioData';
import type { PortfolioTab } from '../utils/portfolioLogic';

interface PortfolioFoldersSectionProps {
  onOpenPortfolioTab: (tab: PortfolioTab) => void;
}

export const PortfolioFoldersSection: React.FC<PortfolioFoldersSectionProps> = ({
  onOpenPortfolioTab,
}) => {
  const folders: {
    tab: PortfolioTab;
    count: string;
    label: string;
    previewCards: { title: string; subtitle: string }[];
  }[] = [
    {
      tab: 'projects',
      count: String(PROJECTS.length),
      label: 'Projects',
      previewCards: [
        { title: 'Estitio AI', subtitle: '42,448 Listings' },
        { title: 'Recovera Copilot', subtitle: '5-Agent SQL BI' },
        { title: 'VLM Ensemble', subtitle: '91.82% AUROC' },
      ],
    },
    {
      tab: 'certificates',
      count: String(CERTIFICATES.length),
      label: 'Certificates',
      previewCards: [
        { title: 'Oracle Cloud AI', subtitle: 'OCI 2025' },
        { title: 'Stanford · Andrew Ng', subtitle: 'ML Specialization' },
        { title: 'DataCamp · ITI', subtitle: 'SQL & GenAI' },
      ],
    },
    {
      tab: 'tools',
      count: String(TOOLS_AND_STACK.length),
      label: 'Tools & Stack',
      previewCards: [
        { title: 'PyTorch · LangChain', subtitle: 'AI & LLM Core' },
        { title: 'PostgreSQL · Supabase', subtitle: 'Data & Vector' },
        { title: 'FastAPI · Next.js', subtitle: 'Full-Stack Prod' },
      ],
    },
  ];

  return (
    <section
      id="portfolio-folders"
      aria-labelledby="portfolio-folders-heading"
      className="relative z-10 mx-auto max-w-[1280px] scroll-mt-24 px-4 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:pb-28"
    >
      <div className="mb-8 text-center sm:mb-10">
        <h2
          id="portfolio-folders-heading"
          className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl"
        >
          Explore Full Portfolio
        </h2>
        <p className="mt-2 text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
          Tap or hover a folder to explore Projects, Certificates &amp; Tools
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-3 md:gap-8">
        {folders.map((folder) => (
          <button
            key={folder.tab}
            type="button"
            onClick={() => onOpenPortfolioTab(folder.tab)}
            aria-label={`Open ${folder.count} ${folder.label} in Portfolio Hub`}
            className="folder-scene group relative mx-auto w-full max-w-[340px] pt-10 text-left transition-transform active:scale-[0.99] focus-visible:outline-none sm:max-w-[360px] sm:pt-14"
          >
            {/* Folder back tab & matte body */}
            <div className="relative h-[196px] w-full rounded-2xl border border-white/[0.08] bg-[#141925] shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:h-[206px]">
              {/* Folder top-left ear tab */}
              <div
                aria-hidden="true"
                className="absolute -top-5 left-0 h-7 w-28 rounded-t-xl border-x border-t border-white/[0.08] bg-[#141925] sm:w-32"
              />

              {/* 3 Fanning preview cards inside folder */}
              <div className="pointer-events-none absolute inset-x-3 top-2 h-[120px] sm:inset-x-4 sm:h-[126px]">
                {folder.previewCards.map((card, i) => {
                  const cardClass =
                    i === 0
                      ? 'folder-card-1 left-1 z-10 -rotate-3 sm:left-2'
                      : i === 1
                      ? 'folder-card-2 left-1/2 z-20 -translate-x-1/2 -translate-y-2'
                      : 'folder-card-3 right-1 z-10 rotate-3 sm:right-2';
                  return (
                    <div
                      key={card.title}
                      className={`absolute top-1 h-[102px] w-[112px] rounded-xl border border-white/[0.12] bg-[#1B2232] px-2.5 pt-2.5 pb-3 shadow-md sm:h-[108px] sm:w-[144px] sm:px-3 ${cardClass}`}
                    >
                      <p className="font-display truncate text-[11px] font-bold leading-tight text-white">
                        {card.title}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] font-medium text-[#94A3B8]">
                        {card.subtitle}
                      </p>
                      <div className="mt-2.5 h-1 w-8 rounded-full bg-[#2563EB]" />
                    </div>
                  );
                })}
              </div>

              {/* Tilting 3D Matte Front Flap */}
              <div className="folder-flap absolute inset-x-0 bottom-0 z-30 flex h-[132px] flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#121620]/96 p-5 group-focus-visible:ring-2 group-focus-visible:ring-[#2563EB] sm:h-[138px]">
                <div className="flex items-center justify-between">
                  <span className="h-1.5 w-10 rounded-full bg-[#2563EB]" />
                  <MoreHorizontal
                    className="h-5 w-5 text-[#94A3B8] transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p className="font-display text-2xl font-extrabold text-white tabular-nums">
                    {folder.count}
                  </p>
                  <p className="font-display text-base font-semibold text-[#CBD5E1] transition-colors group-hover:text-white">
                    {folder.label}
                  </p>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
