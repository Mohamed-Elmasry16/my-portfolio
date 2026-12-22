import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  Maximize2,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectDemoPreview } from './ProjectDemoPreview';

interface ProjectGalleryViewerProps {
  project: ProjectItem;
}

/**
 * Interactive 16:9 BI & Analytics Dashboard Gallery Viewer with thumbnail switcher
 * tabs and a Click-to-Zoom full-screen Lightbox modal. Falls back cleanly to a
 * minimal dark analytical summary preview when a project has no external screenshots.
 */
export const ProjectGalleryViewer: React.FC<ProjectGalleryViewerProps> = ({ project }) => {
  const images = project.galleryImages ?? [];
  const hasImages = images.length > 0;

  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Reset gallery index & lightbox when navigating between projects
  useEffect(() => {
    setActiveIdx(0);
    setLightboxOpen(false);
  }, [project.slug]);

  // Keyboard navigation & body scroll lock while lightbox is open
  useEffect(() => {
    if (!lightboxOpen || !hasImages) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveIdx((prev) => (prev + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, hasImages, images.length]);

  const activeImage = images[activeIdx] ?? images[0];

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (images.length <= 1) return;
    setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (images.length <= 1) return;
    setActiveIdx((prev) => (prev + 1) % images.length);
  };

  // Analytical summary preview for code/Excel projects with images: []
  if (!hasImages) {
    return (
      <div data-testid="gallery-analytical-preview">
        <div className="mb-3 flex items-center justify-between gap-2 px-1 text-xs text-[#94A3B8]">
          <span className="truncate font-medium text-slate-200">{project.demoLabel}</span>
          <span className="shrink-0 tabular-nums text-[#22D3EE]">{project.demoDuration}</span>
        </div>
        <ProjectDemoPreview project={project} isActive={false} showBadge={false} />
      </div>
    );
  }

  return (
    <div data-testid="gallery-viewer">
      {/* Header Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#94A3B8]">
        <div className="flex min-w-0 items-center gap-2">
          <Images className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
          <span className="truncate font-medium text-slate-200">{activeImage.label}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          {activeImage.originalUrl?.toLowerCase().endsWith('.pdf') && (
            <a
              href={activeImage.originalUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[#22D3EE]/35 bg-[#0A0D14] px-2.5 py-0.5 text-[11px] font-semibold text-[#22D3EE] transition-colors hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#071019]"
            >
              <span>Open PDF</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
          <span className="hidden text-[11px] text-[#94A3B8] sm:inline">
            Click dashboard to zoom
          </span>
          {images.length > 1 && (
            <span className="rounded-full border border-white/[0.1] bg-[#0A0D14] px-2.5 py-0.5 text-[11px] font-semibold text-[#22D3EE] tabular-nums">
              {activeIdx + 1} / {images.length}
            </span>
          )}
        </div>
      </div>

      {/* 16:9 Interactive Dashboard Image Stage */}
      <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070B12]">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Zoom ${activeImage.label}`}
          data-testid="gallery-zoom-trigger"
          className="relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <img
            key={activeImage.url}
            src={activeImage.url}
            alt={`${project.title} — ${activeImage.label}`}
            referrerPolicy="no-referrer"
            className="h-full w-full bg-[#070B12] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
          />

          {/* Bottom-right Cyan Click-to-Zoom Indicator */}
          <span className="pointer-events-none absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/50 bg-[#071019]/90 px-3 py-1.5 text-xs font-semibold text-[#22D3EE] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-200 group-hover:border-[#22D3EE] group-hover:bg-[#22D3EE] group-hover:text-[#071019]">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Click to Zoom</span>
          </span>
        </button>

        {/* Subtle Prev / Next Controls for Multi-Page Dashboards */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous dashboard view"
              className="absolute top-1/2 left-2.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.14] bg-[#0A0D14]/88 text-slate-200 backdrop-blur-sm transition-all hover:border-[#22D3EE]/60 hover:text-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next dashboard view"
              className="absolute top-1/2 right-2.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.14] bg-[#0A0D14]/88 text-slate-200 backdrop-blur-sm transition-all hover:border-[#22D3EE]/60 hover:text-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Multi-Page Thumbnail Switcher Tabs */}
      {images.length > 1 && (
        <div
          role="tablist"
          aria-label="Dashboard views"
          data-testid="gallery-thumbnails"
          className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5"
        >
          {images.map((img, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={img.url}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`group/thumb flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  isSelected
                    ? 'border-[#22D3EE] bg-[#0E1928] shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                    : 'border-white/[0.08] bg-[#0A0D14] hover:border-white/[0.22]'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#070B12]">
                  <img
                    src={img.url}
                    alt={img.label}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover object-top transition-transform duration-300 ${
                      isSelected ? 'scale-[1.02]' : 'opacity-80 group-hover/thumb:opacity-100'
                    }`}
                  />
                </div>
                <span
                  className={`truncate px-2 py-1.5 text-[11px] font-medium ${
                    isSelected ? 'text-[#22D3EE]' : 'text-[#94A3B8] group-hover/thumb:text-slate-200'
                  }`}
                >
                  {img.label}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Full-Screen Click-to-Zoom Lightbox Modal (portaled to body so it covers floating navbar) */}
      {lightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            data-testid="gallery-lightbox"
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121620] p-4 shadow-2xl sm:p-5"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Lightbox Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#22D3EE]">
                    {project.title} · {activeIdx + 1} / {images.length}
                  </p>
                  <h2
                    id="gallery-lightbox-title"
                    className="font-display truncate text-base font-bold tracking-[-0.02em] text-white sm:text-xl"
                  >
                    {activeImage.label}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeImage.originalUrl ?? activeImage.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#22D3EE] px-4 py-1.5 text-xs font-bold text-[#071019] whitespace-nowrap transition-colors hover:bg-[#67E8F9]"
                  >
                    <span>
                      {activeImage.originalUrl?.toLowerCase().endsWith('.pdf')
                        ? 'Open Original PDF'
                        : 'Open Full Image'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close dashboard lightbox"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#0A0D14] text-slate-300 transition-colors hover:border-[#22D3EE]/50 hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Lightbox Main Image Canvas */}
              <div className="relative mt-4 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#070B12] p-2">
                <img
                  src={activeImage.url}
                  alt={`${project.title} — ${activeImage.label}`}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous dashboard view"
                      className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.14] bg-[#0A0D14]/90 text-slate-200 transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next dashboard view"
                      className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.14] bg-[#0A0D14]/90 text-slate-200 transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Page Switcher Pills */}
              {images.length > 1 && (
                <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                  {images.map((img, idx) => {
                    const isSelected = idx === activeIdx;
                    return (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-[#22D3EE] bg-[#22D3EE] font-bold text-[#071019]'
                            : 'border-white/[0.1] bg-[#0A0D14] text-[#94A3B8] hover:border-white/[0.25] hover:text-white'
                        }`}
                      >
                        {img.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
