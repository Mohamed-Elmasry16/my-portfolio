import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectDemoPreview } from './ProjectDemoPreview';

interface FeaturedProjectsSectionProps {
  onOpenProject: (slug: string) => void;
  onExploreAll: () => void;
}

const SLIDE_GAP = 16;

export const FeaturedProjectsSection: React.FC<FeaturedProjectsSectionProps> = ({
  onOpenProject,
  onExploreAll,
}) => {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(390);
  const carouselViewportRef = useRef<HTMLDivElement | null>(null);
  const didDragRef = useRef(false);

  // Track mobile/tablet carousel viewport width so every slide lands dead-center
  useEffect(() => {
    const el = carouselViewportRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setViewportWidth(w);
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  const slideWidth = Math.max(260, Math.min(viewportWidth - 56, 380));
  const centerOffset = (viewportWidth - slideWidth) / 2;
  const trackX = centerOffset - activeIndex * (slideWidth + SLIDE_GAP);

  const goToSlide = useCallback(
    (next: number) => {
      setActiveIndex(Math.max(0, Math.min(featuredProjects.length - 1, next)));
    },
    [featuredProjects.length]
  );

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = Math.min(60, slideWidth * 0.16);
    if (info.offset.x < -threshold || info.velocity.x < -260) {
      goToSlide(activeIndex + 1);
    } else if (info.offset.x > threshold || info.velocity.x > 260) {
      goToSlide(activeIndex - 1);
    }
    // Brief guard so drag release never triggers an accidental card click
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 80);
  };

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="relative z-10 mx-auto max-w-[1280px] scroll-mt-4 px-4 pt-28 pb-14 sm:px-8 sm:pt-32 sm:pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Clean Editorial Header */}
      <div className="mb-8 text-center sm:mb-10 lg:mb-14">
        <h2
          id="featured-projects-heading"
          className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl"
        >
          Featured Projects
        </h2>
      </div>

      {/* MOBILE / TABLET (<lg): Centered Spring Carousel with smooth swipe, peeking cards & active highlight */}
      <div className="lg:hidden">
        <div
          ref={carouselViewportRef}
          data-testid="featured-projects-carousel"
          className="-mx-4 overflow-x-clip py-3 sm:-mx-8"
        >
          <motion.div
            drag="x"
            dragDirectionLock
            dragElastic={0.16}
            dragConstraints={{
              left: centerOffset - (featuredProjects.length - 1) * (slideWidth + SLIDE_GAP),
              right: centerOffset,
            }}
            onDragStart={() => {
              didDragRef.current = true;
            }}
            onDragEnd={handleDragEnd}
            animate={{ x: trackX }}
            transition={{
              type: 'spring',
              stiffness: 320,
              damping: 32,
              mass: 0.9,
            }}
            style={{ gap: `${SLIDE_GAP}px` }}
            className="flex cursor-grab items-stretch active:cursor-grabbing"
          >
            {featuredProjects.map((project, idx) => {
              const isCentered = idx === activeIndex;
              return (
                <div
                  key={project.slug}
                  style={{ width: `${slideWidth}px` }}
                  className="shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (didDragRef.current) return;
                      if (!isCentered) {
                        goToSlide(idx);
                        return;
                      }
                      onOpenProject(project.slug);
                    }}
                    className={`matte-card group relative flex h-full w-full flex-col rounded-2xl p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:p-6 ${
                      isCentered
                        ? 'z-10 scale-100 border-[#22D3EE]/55 opacity-100 shadow-[0_18px_42px_rgba(0,0,0,0.55),0_0_24px_rgba(34,211,238,0.16)] ring-1 ring-[#22D3EE]/25'
                        : 'scale-[0.93] border-white/[0.08] opacity-55'
                    }`}
                  >
                    <FeaturedCardInner project={project} isHighlighted={isCentered} />
                  </button>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Crisp Carousel Navigation Controls */}
        <div
          data-testid="featured-carousel-controls"
          className="mt-4 flex items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous featured project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#121620] text-slate-200 transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Featured project slides"
          >
            {featuredProjects.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${project.title}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                    isActive
                      ? 'w-7 bg-[#22D3EE] shadow-[0_0_12px_rgba(34,211,238,0.5)]'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            disabled={activeIndex === featuredProjects.length - 1}
            aria-label="Next featured project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#121620] text-slate-200 transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* DESKTOP (lg+): 3 Flagship Cards Side-by-Side with Spotlight Hover Scale-Up, Highlight & Live Demo Playback */}
      <div
        data-testid="featured-projects-grid"
        className="hidden lg:grid lg:grid-cols-3 lg:gap-7"
      >
        {featuredProjects.map((project) => {
          const isHovered = hoveredSlug === project.slug;
          const isDimmed = hoveredSlug !== null && !isHovered;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => onOpenProject(project.slug)}
              onMouseEnter={() => setHoveredSlug(project.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              onFocus={() => setHoveredSlug(project.slug)}
              onBlur={() => setHoveredSlug(null)}
              className={`matte-card group relative flex flex-col rounded-2xl p-7 text-left transition-all duration-300 ease-out will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                isHovered
                  ? 'z-20 -translate-y-2.5 scale-[1.045] border-[#22D3EE]/70 bg-[#141B29] shadow-[0_24px_54px_rgba(0,0,0,0.68),0_0_32px_rgba(34,211,238,0.22)] ring-1 ring-[#22D3EE]/35'
                  : isDimmed
                  ? 'scale-[0.98] opacity-75'
                  : 'hover:-translate-y-1 hover:border-white/[0.18]'
              }`}
            >
              <FeaturedCardInner project={project} isHighlighted={isHovered} />
            </button>
          );
        })}
      </div>

      {/* Centered Explore All CTA */}
      <div className="mt-9 flex justify-center sm:mt-11 lg:mt-14">
        <button
          type="button"
          onClick={onExploreAll}
          className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full border border-white/[0.12] bg-[#121620] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/55 hover:bg-[#171C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        >
          <span>Explore All Projects</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#22D3EE]"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
};

const FeaturedCardInner: React.FC<{
  project: ProjectItem;
  isHighlighted: boolean;
}> = ({ project, isHighlighted }) => (
  <>
    {/* Clean 16:9 Visual Preview — plays live demo animation/video when highlighted */}
    <ProjectDemoPreview project={project} isActive={isHighlighted} />

    {/* Crisp Minimal Card Body */}
    <div className="mt-5 flex flex-1 flex-col lg:mt-6">
      <p
        className={`text-xs font-medium tracking-[0.01em] transition-colors duration-200 ${
          isHighlighted ? 'text-[#22D3EE]' : 'text-[#60A5FA]'
        }`}
      >
        {project.shortTag}
      </p>

      <h3 className="font-display mt-1.5 text-xl font-bold tracking-[-0.025em] text-white sm:text-[1.35rem] lg:text-[1.4rem]">
        {project.title}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8] lg:mt-2.5">
        {project.cardOneLiner}
      </p>

      {/* Action link */}
      <div
        className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 lg:mt-6 ${
          isHighlighted ? 'text-[#22D3EE]' : 'text-[#3B82F6] group-hover:text-[#22D3EE]'
        }`}
      >
        <span>View Project</span>
        <ArrowRight
          className={`h-4 w-4 transition-transform duration-200 ${
            isHighlighted ? 'translate-x-1' : 'group-hover:translate-x-1'
          }`}
          aria-hidden="true"
        />
      </div>
    </div>
  </>
);
