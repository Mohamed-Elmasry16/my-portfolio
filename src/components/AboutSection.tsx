import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, FileText, ScanEye } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { clampLensCoords, computeAutoScanPoint } from '../utils/portfolioLogic';

interface AboutSectionProps {
  onOpenCv: () => void;
  onViewProjects: () => void;
  enterSignal?: number;
  resetSignal?: number;
}

const MAX_LENS_RADIUS = 132;

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenCv,
  onViewProjects,
  enterSignal = 0,
  resetSignal = 0,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const stageSizeRef = useRef<{ w: number; h: number }>({ w: 720, h: 720 });
  const lensRadiusRef = useRef<number>(112);
  const isPointerInsideRef = useRef(false);

  const [entered, setEntered] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [lensReady, setLensReady] = useState(false);
  const [autoScan, setAutoScan] = useState(true);
  const [isPointerInside, setIsPointerInside] = useState(false);
  const [lensRadius, setLensRadius] = useState(112);

  // Direct DOM update for X-Ray lens position — ZERO React re-renders per frame
  const applyLensPosition = useCallback((x: number, y: number) => {
    const r = lensRadiusRef.current;
    const stage = stageRef.current;
    if (stage) {
      stage.style.setProperty('--mx', `${x}px`);
      stage.style.setProperty('--my', `${y}px`);
    }
    const ring = ringRef.current;
    if (ring) {
      ring.style.transform = `translate3d(${x - r}px, ${y - r}px, 0)`;
    }
  }, []);

  // Reset entrance state cleanly when user returns to Home
  useEffect(() => {
    if (resetSignal === 0) return;
    setEntered(false);
    setLensReady(false);
  }, [resetSignal]);

  // Trigger entrance when Hero auto-advances into About
  useEffect(() => {
    if (enterSignal === 0) return;
    setEntered(true);
  }, [enterSignal]);

  // Track both entrance & viewport visibility so rAF Auto-Scan pauses automatically off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setEntered(true);
      setInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInViewport(entry.isIntersecting);
          if (entry.isIntersecting && entry.intersectionRatio >= 0.16) {
            setEntered(true);
          }
        }
      },
      { threshold: [0, 0.16] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [resetSignal]);

  // Activate circular X-Ray scanner slightly after Mohamed finishes rising into frame
  useEffect(() => {
    if (!entered) {
      setLensReady(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setLensReady(true);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [entered]);

  // Measure seamless cutout portrait stage size on mount & resize (and ResizeObserver)
  const hasInitPosRef = useRef(false);
  useEffect(() => {
    const updateSize = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        stageSizeRef.current = { w: rect.width, h: rect.height };
        const nextRadius = Math.round(
          Math.min(MAX_LENS_RADIUS, Math.max(58, rect.width * 0.165))
        );
        if (nextRadius !== lensRadiusRef.current) {
          lensRadiusRef.current = nextRadius;
          setLensRadius(nextRadius);
        }
        if (!hasInitPosRef.current && !isPointerInsideRef.current) {
          hasInitPosRef.current = true;
          applyLensPosition(Math.round(rect.width * 0.52), Math.round(rect.height * 0.59));
        }
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && stageRef.current) {
      ro = new ResizeObserver(updateSize);
      ro.observe(stageRef.current);
    }
    return () => {
      window.removeEventListener('resize', updateSize);
      ro?.disconnect();
    };
  }, [applyLensPosition]);

  // Zero-re-render GPU Auto-Scan loop — runs ONLY while About is visible in viewport
  useEffect(() => {
    if (!lensReady || !inViewport || !autoScan || isPointerInside) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const { w, h } = stageSizeRef.current;
      applyLensPosition(Math.round(w * 0.58), Math.round(h * 0.62));
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (isPointerInsideRef.current) return;
      const tSec = (now - start) / 1000;
      const { w, h } = stageSizeRef.current;
      const pt = computeAutoScanPoint(tSec, w, h);
      applyLensPosition(pt.x, pt.y);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [lensReady, inViewport, autoScan, isPointerInside, applyLensPosition]);

  const updateLensFromClientPoint = useCallback(
    (clientX: number, clientY: number) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const next = clampLensCoords(
        clientX - rect.left,
        clientY - rect.top,
        rect.width,
        rect.height
      );
      applyLensPosition(next.x, next.y);
    },
    [applyLensPosition]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && !isPointerInsideRef.current) {
      isPointerInsideRef.current = true;
      setIsPointerInside(true);
    }
    updateLensFromClientPoint(e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isPointerInsideRef.current = true;
    setIsPointerInside(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic events
    }
    updateLensFromClientPoint(e.clientX, e.clientY);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }
    if (e.pointerType !== 'mouse') {
      isPointerInsideRef.current = false;
      setIsPointerInside(false);
    }
  };

  const lensActive = lensReady && (autoScan || isPointerInside);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-entered={entered ? 'true' : 'false'}
      aria-labelledby="about-heading"
      className="relative z-10 flex min-h-[100svh] flex-col overflow-x-clip border-b border-cyan-400/[0.12] bg-[#070B12] pt-[130px] pb-12 [contain:layout_style] sm:pt-[142px] md:h-[100svh] md:min-h-[620px] md:max-h-[1000px] md:pb-0"
    >
      {/* Subtle dark glowing circuit-board traces, small nodes, and thin corner brackets */}
      <AboutCircuitBackdrop />

      {/* Top centered heading — ~40px below floating navbar */}
      <div
        className="relative z-20 mx-auto w-full max-w-[1280px] shrink-0 px-4 text-center sm:px-8 will-change-[transform,opacity]"
        style={{
          opacity: entered ? 1 : 0,
          transform: entered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
          transition:
            'transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <h2
          id="about-heading"
          className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl xl:text-[3.35rem]"
        >
          About Me
        </h2>
      </div>

      {/*
        Desktop (md+): Large bottom-centered portrait (75-80% viewport height) with head just below
        "About Me", flanked by vertically centered Left & Right columns pulled closer without overlap.
        Mobile (<md): Clean stacked order — Title -> Portrait -> Name -> Description -> Buttons -> Tags (>=14px).
      */}
      <div className="relative z-20 mx-auto mt-3 flex w-full max-w-[1320px] flex-1 min-h-0 flex-col px-4 sm:px-8 md:mt-0 md:justify-center">
        {/* Center Portrait: Inline stacked on Mobile, Bottom-Center anchored on Desktop (md+) */}
        <div
          className="order-1 mx-auto flex flex-col items-center justify-end will-change-[transform,opacity] md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:z-10"
          style={{
            opacity: entered ? 1 : 0,
            transform: entered
              ? 'translate3d(0, 0, 0) scale(1)'
              : 'translate3d(0, 68px, 0) scale(0.97)',
            transition:
              'transform 820ms cubic-bezier(0.22, 1, 0.36, 1) 60ms, opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 60ms',
          }}
        >
          <div className="pointer-events-auto relative aspect-square w-[min(86vw,350px)] sm:w-[390px] md:h-[clamp(440px,min(calc(100svh-112px),56vw),775px)] md:w-auto lg:h-[clamp(500px,min(calc(100svh-104px),56vw),795px)]">
            <div
              ref={stageRef}
              data-testid="xray-portrait-stage"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  isPointerInsideRef.current = true;
                  setIsPointerInside(true);
                  handlePointerMove(e);
                }
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') {
                  isPointerInsideRef.current = false;
                  setIsPointerInside(false);
                }
              }}
              className="relative h-full w-full cursor-crosshair touch-none select-none"
              style={
                {
                  '--mx': '52%',
                  '--my': '60%',
                } as React.CSSProperties
              }
            >
              {/* Base layer: Mohamed's seamless transparent WebP cutout */}
              <img
                src={PROFILE.assets.aboutRealCutout}
                alt="Mohamed Waleed Ezzat portrait in dark suit"
                referrerPolicy="no-referrer"
                decoding="async"
                draggable={false}
                className="absolute inset-0 h-full w-full object-contain object-bottom"
              />

              {/* Overlay layer: Identically sized & positioned transparent AI Robot twin */}
              <div
                aria-hidden="true"
                data-testid="xray-robot-overlay"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200 will-change-[clip-path,opacity]"
                style={{
                  opacity: lensActive ? 1 : 0,
                  clipPath: `circle(${lensActive ? lensRadius : 0}px at var(--mx) var(--my))`,
                  WebkitClipPath: `circle(${lensActive ? lensRadius : 0}px at var(--mx) var(--my))`,
                }}
              >
                <img
                  src={PROFILE.assets.aboutRobotCutout}
                  alt=""
                  referrerPolicy="no-referrer"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-contain object-bottom"
                />
              </div>

              {/* Glowing cyan circular X-Ray lens ring updated directly on ref */}
              <div
                ref={ringRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 will-change-transform transition-opacity duration-200"
                style={{
                  width: `${lensRadius * 2}px`,
                  height: `${lensRadius * 2}px`,
                  opacity: lensActive ? 1 : 0,
                }}
              >
                <div className="absolute inset-0 rounded-full border-[1.5px] border-[#22D3EE] shadow-[0_0_20px_rgba(34,211,238,0.5),inset_0_0_12px_rgba(34,211,238,0.22)]" />
                <div className="absolute inset-1.5 rounded-full border border-[#67E8F9]/45" />
              </div>

              {/* Subtle bottom melt gradient so the suit hem dissolves naturally into #070B12 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#070B12] via-[#070B12]/65 to-transparent"
              />
            </div>

            {/* Compact X-Ray toggle tucked at bottom-right of portrait area (clear of chest) */}
            <button
              type="button"
              onClick={() => setAutoScan((prev) => !prev)}
              aria-pressed={autoScan}
              data-testid="xray-toggle-btn"
              className={`absolute right-2 bottom-2.5 z-30 inline-flex min-h-[28px] items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] md:right-[6%] md:bottom-4 ${
                autoScan
                  ? 'border-[#22D3EE]/45 bg-[#0A1320]/90 text-[#CFFAFE] shadow-[0_0_12px_rgba(34,211,238,0.18)] hover:border-[#22D3EE]/75'
                  : 'border-white/[0.14] bg-[#0A1320]/85 text-[#94A3B8] hover:border-white/[0.28] hover:text-white'
              }`}
            >
              <ScanEye className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
              <span>X-Ray: {autoScan ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>

        {/* Left & Right Columns: Stacked below portrait on mobile; vertically centered & closer on desktop */}
        <div className="order-2 mt-6 flex flex-col items-center gap-5 md:pointer-events-none md:relative md:z-20 md:mt-0 md:grid md:w-full md:grid-cols-[minmax(0,245px)_minmax(340px,1fr)_minmax(0,260px)] md:items-center md:gap-4 lg:grid-cols-[minmax(0,295px)_minmax(440px,1fr)_minmax(0,310px)] xl:grid-cols-[minmax(0,320px)_minmax(500px,1fr)_minmax(0,340px)] xl:px-4">
          {/* Left Column: Name & Role (+ View CV button on desktop) */}
          <div
            data-testid="about-left-col"
            className="w-full text-center will-change-[transform,opacity] md:pointer-events-auto md:text-left"
            style={{
              opacity: entered ? 1 : 0,
              transform: entered ? 'translate3d(0, 0, 0)' : 'translate3d(-44px, 0, 0)',
              transition:
                'transform 750ms cubic-bezier(0.22, 1, 0.36, 1) 160ms, opacity 650ms cubic-bezier(0.22, 1, 0.36, 1) 160ms',
            }}
          >
            <p className="font-display text-xl font-bold tracking-[-0.02em] text-[#22D3EE] [text-shadow:0_0_18px_rgba(34,211,238,0.35)] md:text-2xl lg:text-[1.7rem]">
              Hi, I&apos;m
            </p>
            <h3 className="font-display mt-1 text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-white md:text-[2.25rem] lg:text-[3rem] xl:text-[3.35rem]">
              Mohamed
              <br />
              Waleed
            </h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-[#94A3B8] md:mx-0 lg:text-[0.95rem]">
              {PROFILE.shortRole}
            </p>

            {/* Desktop View CV Button */}
            <div className="mt-6 hidden md:flex md:justify-start lg:mt-7">
              <button
                type="button"
                onClick={onOpenCv}
                className="font-display group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#071019] whitespace-nowrap shadow-[0_0_22px_rgba(34,211,238,0.34)] transition-all duration-200 hover:bg-[#38BDF8] hover:shadow-[0_0_28px_rgba(34,211,238,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B12] lg:min-h-[46px] lg:px-6"
              >
                <FileText className="h-4 w-4 text-[#071019]" aria-hidden="true" />
                <span>View CV</span>
                <ArrowRight
                  className="h-4 w-4 text-[#071019] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Center spacer column on md+ so side columns sit close without overlapping portrait */}
          <div aria-hidden="true" className="hidden md:block" />

          {/* Right Column: Description (+ View Projects button on desktop + Focus tags) */}
          <div
            data-testid="about-right-col"
            className="w-full text-center will-change-[transform,opacity] md:pointer-events-auto md:text-left"
            style={{
              opacity: entered ? 1 : 0,
              transform: entered ? 'translate3d(0, 0, 0)' : 'translate3d(44px, 0, 0)',
              transition:
                'transform 750ms cubic-bezier(0.22, 1, 0.36, 1) 160ms, opacity 650ms cubic-bezier(0.22, 1, 0.36, 1) 160ms',
            }}
          >
            <p className="mx-auto max-w-md text-[15px] leading-relaxed text-[#CBD5E1] md:mx-0 md:text-sm lg:text-[0.98rem]">
              {PROFILE.bio}
            </p>

            {/* Desktop View Projects Button */}
            <div className="mt-6 hidden md:flex md:justify-start lg:mt-7">
              <button
                type="button"
                onClick={onViewProjects}
                className="font-display group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#071019] whitespace-nowrap shadow-[0_0_22px_rgba(34,211,238,0.34)] transition-all duration-200 hover:bg-[#38BDF8] hover:shadow-[0_0_28px_rgba(34,211,238,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B12] lg:min-h-[46px] lg:px-6"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 text-[#071019] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Mobile Stacked Buttons Row (right after description) */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:hidden">
              <button
                type="button"
                onClick={onOpenCv}
                className="font-display group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#071019] whitespace-nowrap shadow-[0_0_20px_rgba(34,211,238,0.32)] transition-all duration-200 hover:bg-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <FileText className="h-4 w-4 text-[#071019]" aria-hidden="true" />
                <span>View CV</span>
                <ArrowRight className="h-4 w-4 text-[#071019]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onViewProjects}
                className="font-display group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#22D3EE] px-5 py-2.5 text-sm font-bold text-[#071019] whitespace-nowrap shadow-[0_0_20px_rgba(34,211,238,0.32)] transition-all duration-200 hover:bg-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 text-[#071019]" aria-hidden="true" />
              </button>
            </div>

            {/* Focus Tags — at least 14px on mobile */}
            <div
              data-testid="about-focus-tags"
              className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[14px] font-medium text-[#94A3B8] md:justify-start md:text-[13px] lg:mt-6"
            >
              {PROFILE.focusTags.map((tag, i) => (
                <React.Fragment key={tag}>
                  {i > 0 && (
                    <span aria-hidden="true" className="text-[#22D3EE]/50">
                      ·
                    </span>
                  )}
                  <span className="whitespace-nowrap">{tag}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutCircuitBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
  >
    {/* Subtle deep cyan ambient core behind portrait */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 56% 52% at 50% 62%, rgba(34, 211, 238, 0.07) 0%, rgba(12, 22, 38, 0.25) 45%, rgba(7, 11, 18, 0) 78%)',
      }}
    />

    {/* Low-contrast glowing circuit-board traces and small solder nodes */}
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <defs>
        <filter id="circuitGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="traceFadeLeft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#22D3EE" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="traceFadeRight" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#22D3EE" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Top-left circuit cluster */}
      <g fill="none" stroke="url(#traceFadeLeft)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 135 H140 L195 190 H335 L370 225 H440" />
        <path d="M0 165 H115 L175 225 H275" opacity="0.7" />
        <path d="M85 0 V75 L140 135" opacity="0.65" />
        <path d="M235 0 V65 L285 115 H390" opacity="0.55" />
        <path d="M195 190 V280 L235 320 H315" opacity="0.5" />
      </g>

      {/* Bottom-left circuit cluster */}
      <g fill="none" stroke="url(#traceFadeLeft)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 690 H130 L185 635 H310 L355 590 H425" />
        <path d="M0 745 H175 L230 690 H350" opacity="0.7" />
        <path d="M105 900 V815 L175 745" opacity="0.6" />
        <path d="M260 900 V825 L315 770 H415" opacity="0.5" />
        <path d="M0 570 H92 L132 530 H215" opacity="0.45" />
      </g>

      {/* Top-right circuit cluster */}
      <g fill="none" stroke="url(#traceFadeRight)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1440 145 H1295 L1240 200 H1100 L1065 235 H995" />
        <path d="M1440 180 H1320 L1265 235 H1165" opacity="0.7" />
        <path d="M1345 0 V85 L1295 145" opacity="0.65" />
        <path d="M1195 0 V70 L1145 120 H1040" opacity="0.55" />
        <path d="M1240 200 V290 L1200 330 H1120" opacity="0.5" />
      </g>

      {/* Bottom-right circuit cluster */}
      <g fill="none" stroke="url(#traceFadeRight)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1440 680 H1305 L1250 625 H1125 L1080 580 H1010" />
        <path d="M1440 735 H1265 L1210 680 H1090" opacity="0.7" />
        <path d="M1330 900 V810 L1265 735" opacity="0.6" />
        <path d="M1175 900 V820 L1120 765 H1025" opacity="0.5" />
        <path d="M1440 560 H1345 L1305 520 H1225" opacity="0.45" />
      </g>

      {/* Small glowing circuit nodes & via pads */}
      <g filter="url(#circuitGlow)">
        {[
          [195, 190, 3.2],
          [335, 190, 2.5],
          [440, 225, 2.5],
          [275, 225, 2.2],
          [390, 115, 2.2],
          [315, 320, 2.2],
          [185, 635, 3.2],
          [310, 635, 2.5],
          [425, 590, 2.4],
          [350, 690, 2.4],
          [415, 770, 2.2],
          [215, 530, 2.2],
          [1240, 200, 3.2],
          [1100, 200, 2.5],
          [995, 235, 2.5],
          [1165, 235, 2.2],
          [1040, 120, 2.2],
          [1120, 330, 2.2],
          [1250, 625, 3.2],
          [1125, 625, 2.5],
          [1010, 580, 2.4],
          [1090, 680, 2.4],
          [1025, 765, 2.2],
          [1225, 520, 2.2],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="#22D3EE" fillOpacity="0.42" />
            <circle
              cx={cx}
              cy={cy}
              r={r + 2.5}
              fill="none"
              stroke="#22D3EE"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
          </g>
        ))}
      </g>
    </svg>

    {/* Thin low-contrast cyan corner brackets */}
    <span className="absolute top-6 left-5 h-7 w-7 border-t border-l border-[#22D3EE]/35 sm:top-8 sm:left-8 sm:h-9 sm:w-9" />
    <span className="absolute top-6 right-5 h-7 w-7 border-t border-r border-[#22D3EE]/35 sm:top-8 sm:right-8 sm:h-9 sm:w-9" />
    <span className="absolute bottom-6 left-5 h-7 w-7 border-b border-l border-[#22D3EE]/35 sm:bottom-8 sm:left-8 sm:h-9 sm:w-9" />
    <span className="absolute bottom-6 right-5 h-7 w-7 border-b border-r border-[#22D3EE]/35 sm:bottom-8 sm:right-8 sm:h-9 sm:w-9" />
  </div>
);
