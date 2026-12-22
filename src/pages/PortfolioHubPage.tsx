import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderKanban,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  PROFILE,
  PROJECTS,
  TOOLS_AND_STACK,
  type CertificateItem,
} from '../data/portfolioData';
import {
  filterProjectsByCategory,
  hasProjectVideo,
  toggleActiveVideoSlug,
  type PortfolioTab,
  type ProjectCategoryFilter,
} from '../utils/portfolioLogic';
import { ProjectDemoPreview } from '../components/ProjectDemoPreview';
import { ToolBrandIcon } from '../components/ToolIcons';

interface PortfolioHubPageProps {
  activeTab: PortfolioTab;
  onChangeTab: (tab: PortfolioTab) => void;
  onOpenProject: (slug: string) => void;
  onGoHome: () => void;
}

const PROJECT_CATEGORIES: ProjectCategoryFilter[] = [
  'All',
  'AI & Agents',
  'Research & ML',
  'BI & Analytics',
];

const CERT_CATEGORIES: ('All' | CertificateItem['category'])[] = [
  'All',
  'AI & ML',
  'SQL & Data Engineering',
  'Data Science & Python',
  'Analytics',
];

export const PortfolioHubPage: React.FC<PortfolioHubPageProps> = ({
  activeTab,
  onChangeTab,
  onOpenProject,
  onGoHome,
}) => {
  const [activeVideoSlug, setActiveVideoSlug] = useState<string | null>(null);
  const [projectCategory, setProjectCategory] = useState<ProjectCategoryFilter>('All');
  const [certFilter, setCertFilter] = useState<'All' | CertificateItem['category']>('All');
  const [certViewMode, setCertViewMode] = useState<'grid' | 'carousel'>('grid');
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Stop any playing project video when switching away from the Projects tab or changing category
  useEffect(() => {
    if (activeTab !== 'projects') {
      setActiveVideoSlug(null);
    }
  }, [activeTab]);

  const filteredProjects = filterProjectsByCategory(PROJECTS, projectCategory);

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  useEffect(() => {
    if (!lightboxCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxCert]);

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <div className="relative z-10 min-h-screen pb-24">
      {/* Top Bar (clears fixed floating navbar on mobile) */}
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 pt-28 sm:px-8 lg:pt-8">
        <button
          type="button"
          onClick={onGoHome}
          className="font-display inline-flex min-h-[40px] items-center gap-2 rounded-lg px-2 text-sm font-semibold tracking-[-0.01em] text-white whitespace-nowrap transition-colors hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <ArrowLeft className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
          <span>{PROFILE.brandMark}</span>
        </button>

        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#121620] px-3.5 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-white/[0.22] hover:text-white sm:min-h-[40px] sm:px-4"
        >
          <span>GitHub</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
        </a>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-[1280px] px-4 pt-6 sm:px-8 sm:pt-10 lg:pt-20">
        <div className="text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
            PORTFOLIO
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            Production AI systems, open-set computer vision research, verified industry
            certifications, and core engineering tools.
          </p>
        </div>

        {/* 3 Matte Dark Pill Tabs — sticks 16px below the fixed floating navbar so it never overlaps */}
        <div
          role="tablist"
          aria-label="Portfolio sections"
          data-testid="portfolio-tablist"
          className="sticky top-[106px] z-30 mx-auto mt-8 flex w-full max-w-xl items-center justify-center gap-1 rounded-full border border-white/[0.1] bg-[#121620]/95 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.48)] backdrop-blur-md sm:top-[118px] sm:mt-10 sm:gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'projects'}
            onClick={() => onChangeTab('projects')}
            className={`font-display inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:min-h-[42px] sm:gap-2 sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
              activeTab === 'projects'
                ? 'bg-[#22D3EE] font-bold text-[#071019] shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <FolderKanban className="hidden h-4 w-4 sm:inline-block" aria-hidden="true" />
            <span>Projects ({PROJECTS.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'certificates'}
            onClick={() => onChangeTab('certificates')}
            className={`font-display inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:min-h-[42px] sm:gap-2 sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
              activeTab === 'certificates'
                ? 'bg-[#22D3EE] font-bold text-[#071019] shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <Award className="hidden h-4 w-4 sm:inline-block" aria-hidden="true" />
            <span>Certificates ({CERTIFICATES.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tools'}
            onClick={() => onChangeTab('tools')}
            className={`font-display inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:min-h-[42px] sm:gap-2 sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
              activeTab === 'tools'
                ? 'bg-[#22D3EE] font-bold text-[#071019] shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <Layers className="hidden h-4 w-4 sm:inline-block" aria-hidden="true" />
            <span>Tools ({TOOLS_AND_STACK.length})</span>
          </button>
        </div>

        {/* TAB 1: ALL 12 PROJECTS WITH CATEGORY FILTER PILLS */}
        {activeTab === 'projects' && (
          <section aria-label="All Projects" className="mt-10">
            {/* Clean Category Filter Pills */}
            <div
              role="group"
              aria-label="Filter projects by category"
              data-testid="project-category-filters"
              className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isSelected = projectCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setProjectCategory(category);
                      setActiveVideoSlug(null);
                    }}
                    className={`min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:text-sm ${
                      isSelected
                        ? 'border-[#22D3EE] bg-[#22D3EE] font-bold text-[#071019] shadow-[0_0_18px_rgba(34,211,238,0.28)]'
                        : 'border-white/[0.1] bg-[#121620] text-[#94A3B8] hover:border-[#22D3EE]/45 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div
              data-testid="projects-grid"
              className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project) => {
                const hasVideo = hasProjectVideo(project.demoVideoUrl);
                const isActive = activeVideoSlug === project.slug;
                return (
                  <article
                    key={project.slug}
                    data-project-slug={project.slug}
                    data-project-category={project.category}
                    onClick={() => onOpenProject(project.slug)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse' && hasVideo) {
                        setActiveVideoSlug(project.slug);
                      }
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === 'mouse') {
                        setActiveVideoSlug((prev) => (prev === project.slug ? null : prev));
                      }
                    }}
                    onFocus={(e) => {
                      if (
                        hasVideo &&
                        e.target instanceof HTMLElement &&
                        e.target.matches(':focus-visible')
                      ) {
                        setActiveVideoSlug(project.slug);
                      }
                    }}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                        setActiveVideoSlug((prev) => (prev === project.slug ? null : prev));
                      }
                    }}
                    className={`matte-card group relative flex cursor-pointer flex-col rounded-2xl p-6 text-left transition-all duration-300 ease-out will-change-transform sm:p-7 ${
                      isActive
                        ? 'z-20 -translate-y-2 scale-[1.035] border-[#22D3EE]/70 bg-[#141B29] shadow-[0_22px_48px_rgba(0,0,0,0.65),0_0_28px_rgba(34,211,238,0.2)] ring-1 ring-[#22D3EE]/35'
                        : 'hover:-translate-y-1 hover:border-[#22D3EE]/40'
                    }`}
                  >
                    <ProjectDemoPreview
                      project={project}
                      isActive={isActive}
                      onTogglePlay={
                        hasVideo
                          ? () =>
                              setActiveVideoSlug((prev) =>
                                toggleActiveVideoSlug(prev, project.slug, hasVideo)
                              )
                          : undefined
                      }
                    />

                    <div className="mt-6 flex flex-1 flex-col">
                      <p className="text-xs font-medium tracking-[0.01em] text-[#60A5FA]">
                        {project.shortTag}
                      </p>

                      <h2 className="font-display mt-1.5 text-xl font-bold tracking-[-0.025em] text-white sm:text-[1.35rem]">
                        {project.title}
                      </h2>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                        {project.cardOneLiner}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProject(project.slug);
                        }}
                        aria-label={`View Project: ${project.title}`}
                        className="mt-6 inline-flex w-fit items-center gap-2 rounded-md text-sm font-semibold text-[#22D3EE] transition-colors hover:text-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                      >
                        <span>View Project</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: ALL 23 UPLOADED VERIFIED CERTIFICATES */}
        {activeTab === 'certificates' && (
          <section aria-label="Verified Certificates" className="mt-12">
            {/* Toolbar: Category Filters + View Mode + Open Full Drive CTA */}
            <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {CERT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCertFilter(cat)}
                    className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      certFilter === cat
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : 'border-white/[0.08] bg-[#121620] text-[#94A3B8] hover:border-white/[0.18] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-full border border-white/[0.08] bg-[#121620] p-1">
                  <button
                    type="button"
                    onClick={() => setCertViewMode('grid')}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      certViewMode === 'grid'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    Gallery Grid
                  </button>
                  <button
                    type="button"
                    onClick={() => setCertViewMode('carousel')}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                      certViewMode === 'carousel'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    Carousel
                  </button>
                </div>

                <a
                  href={PROFILE.links.certificatesDrive}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Open Full Drive Folder</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {certViewMode === 'carousel' ? (
              <div className="relative">
                <div className="mb-4 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCarousel(-1)}
                    aria-label="Scroll certificates left"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-[#121620] text-slate-200 transition-colors hover:border-white/[0.22] hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCarousel(1)}
                    aria-label="Scroll certificates right"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-[#121620] text-slate-200 transition-colors hover:border-white/[0.22] hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div
                  ref={carouselRef}
                  className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
                >
                  {filteredCerts.map((cert) => (
                    <div key={cert.id} className="w-[330px] shrink-0 snap-start sm:w-[370px]">
                      <CertificateCard cert={cert} onView={() => setLightboxCert(cert)} />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredCerts.map((cert) => (
                  <CertificateCard
                    key={cert.id}
                    cert={cert}
                    onView={() => setLightboxCert(cert)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: TOOLS & STACK (STRICT MINIMAL 15-TILE 3x5 GRID) */}
        {activeTab === 'tools' && (
          <section aria-label="Tools and Stack" className="mx-auto mt-14 max-w-4xl">
            <div
              data-testid="tools-grid"
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 md:gap-5"
            >
              {TOOLS_AND_STACK.map((tool) => (
                <div
                  key={tool.id}
                  className="matte-card matte-card-hover group flex aspect-square flex-col items-center justify-center gap-3.5 rounded-2xl p-4"
                >
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <ToolBrandIcon name={tool.name} size={46} />
                  </div>
                  <span className="font-sans text-sm font-medium text-slate-200 whitespace-nowrap transition-colors group-hover:text-white">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Click-to-Zoom Certificate Lightbox Modal */}
      {lightboxCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-3 sm:p-6"
          onClick={() => setLightboxCert(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#121620] p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-xs font-medium text-[#60A5FA]">
                  {lightboxCert.issuer} · {lightboxCert.date}
                  {lightboxCert.credentialId ? ` · ID: ${lightboxCert.credentialId}` : ''}
                </p>
                <h2
                  id="cert-lightbox-title"
                  className="font-display mt-1 text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl"
                >
                  {lightboxCert.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={lightboxCert.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Open Original {lightboxCert.fileType.toUpperCase()}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0A0D14] text-slate-300 transition-colors hover:border-white/[0.22] hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0A0D14]">
              <img
                src={lightboxCert.previewImage}
                alt={lightboxCert.title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[68vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CertificateCard: React.FC<{
  cert: CertificateItem;
  onView: () => void;
}> = ({ cert, onView }) => {
  return (
    <article className="matte-card matte-card-hover group flex h-full flex-col overflow-hidden rounded-2xl p-4">
      {/* Real Rendered Certificate Thumbnail */}
      <button
        type="button"
        onClick={onView}
        aria-label={`View certificate: ${cert.title}`}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0A0D14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
      >
        <img
          src={cert.previewImage}
          alt={cert.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-[#0A0D14]/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Certificate</span>
          </span>
        </div>
      </button>

      {/* Clean Metadata & Title */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <span className="truncate font-medium text-[#60A5FA]">{cert.issuer}</span>
          <span className="shrink-0 tabular-nums">{cert.date}</span>
        </div>

        <h3 className="font-display mt-2 text-base font-bold leading-snug tracking-[-0.015em] text-white">
          {cert.title}
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="truncate text-xs text-slate-500">
            {cert.honors ? cert.honors : cert.credentialId ? `ID: ${cert.credentialId}` : cert.category}
          </span>
          <button
            type="button"
            onClick={onView}
            className="inline-flex items-center gap-1 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:text-[#60A5FA]"
          >
            <span>View Certificate</span>
          </button>
        </div>
      </div>
    </article>
  );
};
