import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  Database,
  ExternalLink,
  Eye,
  Layers,
  Lock,
  Shield,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { PipelineStep, ProjectItem } from '../data/portfolioData';
import {
  formatChapterTime,
  getActiveChapterIndex,
  getNextProject,
} from '../utils/portfolioLogic';
import { ProjectDemoPreview } from '../components/ProjectDemoPreview';
import { ProjectGalleryViewer } from '../components/ProjectGalleryViewer';
import { ToolBrandIcon } from '../components/ToolIcons';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onBackToPortfolio: () => void;
  onOpenProject: (slug: string) => void;
}

const StepIcon: React.FC<{ icon: PipelineStep['icon'] }> = ({ icon }) => {
  const cls = 'h-5 w-5 text-[#22D3EE] shrink-0';
  switch (icon) {
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'eye':
      return <Eye className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'lock':
      return <Lock className={cls} aria-hidden="true" />;
    default:
      return <Sparkles className={cls} aria-hidden="true" />;
  }
};

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onBackToPortfolio,
  onOpenProject,
}) => {
  const nextProject = getNextProject(project.slug);
  const demoVideos =
    project.demoVideos && project.demoVideos.length > 0
      ? project.demoVideos
      : [{ id: 'primary', label: project.demoLabel, url: project.demoVideoUrl ?? '' }];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);

  // Reset active demo tab & playback clock when navigating to a different project
  useEffect(() => {
    setActiveVideoIdx(0);
    setVideoFailed(false);
    setCurrentTimeSec(0);
  }, [project.slug]);

  const activeVideo = demoVideos[activeVideoIdx] ?? demoVideos[0];

  // Clear error & clock when switching between dual demo videos
  useEffect(() => {
    setVideoFailed(false);
    setCurrentTimeSec(0);
  }, [activeVideo.url]);

  const chapters = activeVideoIdx === 0 ? project.videoChapters ?? [] : [];
  const activeChapterIdx = getActiveChapterIndex(chapters, currentTimeSec);

  const handleJumpToChapter = (timeSeconds: number) => {
    setCurrentTimeSec(timeSeconds);
    const vid = videoRef.current;
    if (!vid) return;

    const seekAndPlay = () => {
      try {
        vid.currentTime = timeSeconds;
      } catch {
        // Ignore seek errors if stream is still initializing
      }
      vid.play().catch(() => {});
    };

    if (vid.readyState >= 1) {
      seekAndPlay();
    } else {
      vid.addEventListener('loadedmetadata', seekAndPlay, { once: true });
      vid.load();
    }
  };

  return (
    <div className="relative z-10 min-h-screen pb-24">
      {/* Clean Top Bar (clears fixed floating navbar) */}
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-center justify-between gap-3 px-4 pt-28 sm:px-8 lg:pt-8">
        <button
          type="button"
          onClick={onBackToPortfolio}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/[0.1] bg-[#121620] px-4 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#22D3EE]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </button>

        <span className="inline-flex rounded-full border border-white/[0.08] bg-[#121620] px-3.5 py-1.5 text-xs font-medium text-[#94A3B8]">
          {project.regionLabel}
        </span>
      </div>

      {/* Main Case Study Container */}
      <main className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-8 sm:pt-10 lg:pt-20">
        {/* 1 & 2: Project Header (Title, then Buttons) */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-6">
          <div className="max-w-3xl" data-section="title">
            <p className="text-sm font-semibold text-[#22D3EE]">
              {project.categoryEyebrow}
            </p>
            <h1 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.03em] text-white sm:mt-2.5 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              {project.title}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:mt-3 sm:text-lg">
              {project.tagline}
            </p>
          </div>

          <div
            data-section="buttons"
            className="flex flex-wrap items-center gap-3 shrink-0"
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#071019] whitespace-nowrap shadow-[0_0_20px_rgba(34,211,238,0.28)] transition-colors hover:bg-[#67E8F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:min-h-[46px] sm:flex-none sm:px-6"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-[#121620] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#22D3EE]/50 hover:bg-[#171C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:min-h-[46px] sm:flex-none sm:px-6"
            >
              <span>GitHub Repo</span>
              <ExternalLink className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/*
          Responsive 2-Column Body (Desktop 8/4) & Exact Mobile 1-Column Flow:
          Mobile DOM order: video -> stats -> My Role -> About -> How It Works -> Tools
          Desktop Grid: Left (cols 1-8): Video (row 1) + How It Works (row 2)
                        Right (cols 9-12): Stats + My Role + About (row 1) + Tools (row 2)
        */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* 3. VIDEO PLAYER OR INTERACTIVE DASHBOARD GALLERY (Desktop Left Row 1) */}
          <div
            data-section="video"
            className="matte-card overflow-hidden rounded-2xl p-3 sm:p-4 lg:col-span-8 lg:col-start-1 lg:row-start-1"
          >
            {project.mediaType === 'gallery' ? (
              <ProjectGalleryViewer project={project} />
            ) : (
              <>
                {/* Top Strip: 2-Pill Switcher for dual-video projects or clean demo label */}
                {demoVideos.length > 1 ? (
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
                    <div
                      role="tablist"
                      aria-label="Demo video switcher"
                      className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-[#0A0D14] p-1"
                    >
                      {demoVideos.map((vid, idx) => {
                        const isSelected = idx === activeVideoIdx;
                        return (
                          <button
                            key={vid.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveVideoIdx(idx)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                              isSelected
                                ? 'bg-[#22D3EE] font-bold text-[#071019] shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                                : 'text-[#94A3B8] hover:text-white'
                            }`}
                          >
                            {vid.label}
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-xs font-medium text-[#94A3B8]">
                      Narrated Walkthrough · Sound On
                    </span>
                  </div>
                ) : (
                  <div className="mb-3 flex items-center justify-between gap-2 px-1 text-xs text-[#94A3B8]">
                    <span className="truncate font-medium text-slate-200">{activeVideo.label}</span>
                    <span className="shrink-0 tabular-nums">{project.demoDuration}</span>
                  </div>
                )}

                {/* 16:9 Native Video Stage (unmuted by default for narrated audio) */}
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070B12]">
                  {!videoFailed && activeVideo.url ? (
                    <video
                      ref={videoRef}
                      key={activeVideo.url}
                      src={activeVideo.url}
                      controls
                      playsInline
                      preload="metadata"
                      onTimeUpdate={(e) => setCurrentTimeSec(e.currentTarget.currentTime)}
                      onError={() => setVideoFailed(true)}
                      className="h-full w-full bg-[#070B12] object-contain"
                    />
                  ) : (
                    <ProjectDemoPreview project={project} isActive={true} showBadge={false} />
                  )}
                </div>

                {/* Editable Video Chapter Jump Buttons */}
                {chapters.length > 0 && !videoFailed && (
                  <div
                    aria-label="Video chapters"
                    className="mt-3 flex flex-wrap items-center gap-2 px-1"
                  >
                    {chapters.map((chapter, idx) => {
                      const isCurrent = idx === activeChapterIdx;
                      return (
                        <button
                          key={chapter.label}
                          type="button"
                          onClick={() => handleJumpToChapter(chapter.timeSeconds)}
                          aria-current={isCurrent ? 'true' : undefined}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                            isCurrent
                              ? 'border-[#22D3EE] bg-[#22D3EE] font-bold text-[#071019] shadow-[0_0_14px_rgba(34,211,238,0.3)]'
                              : 'border-white/[0.1] bg-[#0A0D14] text-slate-200 hover:border-[#22D3EE]/55 hover:text-[#22D3EE]'
                          }`}
                        >
                          <span>{chapter.label}</span>
                          <span
                            className={`text-[11px] tabular-nums ${
                              isCurrent ? 'text-[#071019]/80' : 'text-[#94A3B8]'
                            }`}
                          >
                            {formatChapterTime(chapter.timeSeconds)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {/* 4, 5, 6. STATS + MY ROLE + ABOUT (Desktop Right Row 1) */}
          <aside className="matte-card space-y-5 rounded-2xl p-4 sm:p-5 lg:col-span-4 lg:col-start-9 lg:row-start-1">
            {/* 4. Stats: 4 KPI Metric Cards (2x2 Grid) */}
            <div data-section="stats" className="grid grid-cols-2 gap-3 sm:gap-3.5">
              {project.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-white/[0.08] bg-[#0A0D14] p-3.5 sm:p-4"
                >
                  <p className="font-display text-xl font-bold tracking-[-0.02em] text-white tabular-nums sm:text-2xl">
                    {kpi.value}
                    {kpi.unit && (
                      <span className="ml-1 text-[11px] font-normal text-[#94A3B8] sm:text-xs">
                        {kpi.unit}
                      </span>
                    )}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-slate-200">{kpi.label}</p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      kpi.accent === 'emerald'
                        ? 'text-emerald-400'
                        : kpi.accent === 'blue' || kpi.accent === 'cyan'
                        ? 'text-[#22D3EE]'
                        : 'text-[#94A3B8]'
                    }`}
                  >
                    {kpi.sublabel}
                  </p>
                </div>
              ))}
            </div>

            {/* 5. My Role Block (above About This Project) */}
            <div
              data-section="my-role"
              className="rounded-xl border border-white/[0.08] bg-[#0A0D14] p-4 sm:p-5"
            >
              <h2 className="font-display text-sm font-semibold text-[#22D3EE]">
                My Role
              </h2>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-200">
                Solo developer. I built it end to end.
              </p>
              {project.roleDetails && (
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                  {project.roleDetails}
                </p>
              )}
            </div>

            {/* 5b. Key Business Insights Bullets (for BI & Analytics projects) */}
            {project.insights && project.insights.length > 0 && (
              <div
                data-section="insights"
                className="rounded-xl border border-white/[0.08] bg-[#0A0D14] p-5"
              >
                <h2 className="font-display text-sm font-semibold text-[#22D3EE]">
                  Key Business Insights
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {project.insights.map((insight) => (
                    <li key={insight} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE]"
                      />
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 6. About This Project Card */}
            <div
              data-section="about"
              className="rounded-xl border border-white/[0.08] bg-[#0A0D14] p-5"
            >
              <h2 className="font-display text-sm font-semibold text-white">
                About This Project
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                {project.aboutExtended}
              </p>
            </div>
          </aside>

          {/* 7. HOW IT WORKS (Desktop Left Row 2) */}
          <div
            data-section="how-it-works"
            className="lg:col-span-8 lg:col-start-1 lg:row-start-2"
          >
            <h2 className="font-display mb-4 text-sm font-semibold text-white">
              How It Works
            </h2>

            <div className="relative grid grid-cols-1 gap-4 md:grid-cols-3">
              {project.howItWorks.map((step, idx) => (
                <div
                  key={step.step}
                  className="matte-card relative flex flex-col rounded-2xl p-5"
                >
                  {/* Subtle connector line on desktop between cards */}
                  {idx < project.howItWorks.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 -right-4 z-10 hidden h-px w-4 bg-white/[0.14] md:block"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#22D3EE]">
                      {step.step}
                    </span>
                    <StepIcon icon={step.icon} />
                  </div>
                  <h3 className="font-display mt-2.5 text-base font-bold tracking-[-0.015em] text-[#22D3EE]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 8. TOOLS USED (Desktop Right Row 2) */}
          <div
            data-section="tools"
            className="matte-card rounded-2xl p-4 sm:p-5 lg:col-span-4 lg:col-start-9 lg:row-start-2"
          >
            <div className="rounded-xl border border-white/[0.08] bg-[#0A0D14] p-5">
              <h2 className="font-display text-sm font-semibold text-white">
                Tools Used
              </h2>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#121620] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap"
                  >
                    <ToolBrandIcon name={tool} size={16} />
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Next Project Navigation Card */}
        <div className="mt-14">
          <button
            type="button"
            onClick={() => onOpenProject(nextProject.slug)}
            className="matte-card matte-card-hover group flex w-full flex-col items-start justify-between gap-4 rounded-2xl p-6 text-left sm:flex-row sm:items-center sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <div>
              <p className="text-xs font-semibold text-[#22D3EE]">
                Next Project · {nextProject.categoryEyebrow}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                {nextProject.title}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#94A3B8]">{nextProject.tagline}</p>
            </div>
            <span className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#22D3EE] px-5 py-2 text-sm font-bold text-[#071019] whitespace-nowrap shadow-[0_0_18px_rgba(34,211,238,0.28)] transition-colors group-hover:bg-[#67E8F9]">
              <span>Next Project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </main>
    </div>
  );
};
