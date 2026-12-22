import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  computeHeroParallax,
  nextHeroStage,
  type HeroStage,
} from '../utils/portfolioLogic';

interface HeroParallaxProps {
  resetSignal?: number;
  revealAndAdvanceSignal?: number;
  onAutoAdvanceToAbout?: () => void;
  onStageChange?: (stage: HeroStage) => void;
}

const CLIFF_TRANSITION =
  'transform 1250ms cubic-bezier(0.25, 0.1, 0.25, 1), opacity 1050ms cubic-bezier(0.25, 0.1, 0.25, 1)';
const TEXT_TRANSITION =
  'transform 1350ms cubic-bezier(0.25, 0.1, 0.25, 1), opacity 750ms cubic-bezier(0.25, 0.1, 0.25, 1)';
const SCENE_TRANSITION =
  'transform 1300ms cubic-bezier(0.25, 0.1, 0.25, 1)';

/**
 * Silky 60/120fps ease-in-out vertical glide using instant per-frame scrollTo
 * (avoids fighting native CSS scroll-behavior: smooth).
 */
function smoothScrollToY(
  targetY: number,
  durationMs: number,
  cancelRef: React.MutableRefObject<boolean>,
  onComplete?: () => void
) {
  const startY = window.scrollY;
  const delta = targetY - startY;
  if (Math.abs(delta) < 2) {
    onComplete?.();
    return;
  }
  const startTime = performance.now();

  const step = (now: number) => {
    if (cancelRef.current) return;
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / durationMs);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    window.scrollTo({
      top: Math.round(startY + delta * eased),
      left: 0,
      behavior: 'instant' as ScrollBehavior,
    });
    if (t < 1) {
      window.requestAnimationFrame(step);
    } else {
      onComplete?.();
    }
  };

  window.requestAnimationFrame(step);
}

/**
 * Pure GPU-composited 1-gesture hero opening (#home) matching the reference video:
 * - Opening frame: dark rocky cliffs framing the explorer & floating AI drone over the valley, ZERO text.
 * - ONE single gesture (click / scroll tick / swipe / ArrowDown) plays BOTH transitions smoothly:
 *   1. Cliffs part 100% off-screen while "WELCOME TO MY PORTFOLIO" rises behind the explorer & drone
 *      out of the valley mist and settles in the night sky above them (~1.35s).
 *   2. After a brief beat (~300ms), the page glides smoothly straight down into About Me (~780ms),
 *      automatically firing the About Me entrance transition as it arrives!
 */
export const HeroParallax: React.FC<HeroParallaxProps> = ({
  resetSignal = 0,
  revealAndAdvanceSignal = 0,
  onAutoAdvanceToAbout,
  onStageChange,
}) => {
  const [stage, setStage] = useState<HeroStage>('closed');
  const stageRef = useRef<HeroStage>('closed');
  const lockUntilRef = useRef<number>(0);
  const autoScrollTimerRef = useRef<number | null>(null);
  const aboutTriggerTimerRef = useRef<number | null>(null);
  const cancelAutoScrollRef = useRef<boolean>(false);
  const suppressAutoRevealUntilRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);

  const clearAutoSequence = useCallback(() => {
    if (autoScrollTimerRef.current !== null) {
      window.clearTimeout(autoScrollTimerRef.current);
      autoScrollTimerRef.current = null;
    }
    if (aboutTriggerTimerRef.current !== null) {
      window.clearTimeout(aboutTriggerTimerRef.current);
      aboutTriggerTimerRef.current = null;
    }
    cancelAutoScrollRef.current = true;
  }, []);

  const scrollToAboutCinematic = useCallback(() => {
    const aboutEl = document.getElementById('about');
    if (!aboutEl) return;
    cancelAutoScrollRef.current = false;
    const targetY = aboutEl.getBoundingClientRect().top + window.scrollY;
    aboutTriggerTimerRef.current = window.setTimeout(() => {
      aboutTriggerTimerRef.current = null;
      if (!cancelAutoScrollRef.current) {
        onAutoAdvanceToAbout?.();
      }
    }, 420);
    smoothScrollToY(targetY, 780, cancelAutoScrollRef, () => {
      lockUntilRef.current = 0;
      onAutoAdvanceToAbout?.();
    });
  }, [onAutoAdvanceToAbout]);

  const triggerFullOpeningSequence = useCallback(
    (autoAdvance = true) => {
      if (stageRef.current === 'revealed') return;
      const next = nextHeroStage(stageRef.current, 'reveal');
      stageRef.current = next;
      lockUntilRef.current = Date.now() + (autoAdvance ? 2350 : 750);
      setStage(next);

      if (autoAdvance) {
        clearAutoSequence();
        cancelAutoScrollRef.current = false;
        autoScrollTimerRef.current = window.setTimeout(() => {
          autoScrollTimerRef.current = null;
          if (stageRef.current === 'revealed' && window.scrollY < 160) {
            scrollToAboutCinematic();
          }
        }, 1620);
      }
    },
    [clearAutoSequence, scrollToAboutCinematic]
  );

  const triggerReset = useCallback(() => {
    clearAutoSequence();
    if (stageRef.current === 'closed') return;
    const next = nextHeroStage(stageRef.current, 'reset');
    stageRef.current = next;
    lockUntilRef.current = Date.now() + 550;
    setStage(next);
  }, [clearAutoSequence]);

  useEffect(() => {
    return () => clearAutoSequence();
  }, [clearAutoSequence]);

  useEffect(() => {
    onStageChange?.(stage);
  }, [stage, onStageChange]);

  useEffect(() => {
    if (resetSignal === 0) return;
    clearAutoSequence();
    suppressAutoRevealUntilRef.current = Date.now() + 1200;
    stageRef.current = 'closed';
    lockUntilRef.current = 0;
    setStage('closed');
  }, [resetSignal, clearAutoSequence]);

  const lastRevealSignalRef = useRef<number>(0);

  useEffect(() => {
    if (revealAndAdvanceSignal === 0 || revealAndAdvanceSignal === lastRevealSignalRef.current) {
      return;
    }
    lastRevealSignalRef.current = revealAndAdvanceSignal;
    if (stageRef.current === 'closed') {
      triggerFullOpeningSequence(true);
    } else {
      clearAutoSequence();
      scrollToAboutCinematic();
    }
  }, [
    revealAndAdvanceSignal,
    triggerFullOpeningSequence,
    clearAutoSequence,
    scrollToAboutCinematic,
  ]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();

      // If user explicitly scrolls UP during the auto sequence, immediately cancel auto-advance
      if (e.deltaY < -10 && (autoScrollTimerRef.current !== null || !cancelAutoScrollRef.current)) {
        clearAutoSequence();
        lockUntilRef.current = 0;
      }

      if (now < lockUntilRef.current && e.deltaY > 0 && window.scrollY < 120) {
        e.preventDefault();
        return;
      }

      if (e.deltaY > 4 && window.scrollY < 40 && stageRef.current === 'closed') {
        e.preventDefault();
        triggerFullOpeningSequence(true);
        return;
      }

      if (e.deltaY < -14 && window.scrollY <= 2 && stageRef.current === 'revealed') {
        e.preventDefault();
        triggerReset();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (
        (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') &&
        window.scrollY < 40 &&
        stageRef.current === 'closed'
      ) {
        e.preventDefault();
        triggerFullOpeningSequence(true);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const deltaY = touchStartYRef.current - currentY;
      if (deltaY > 16 && window.scrollY < 40 && stageRef.current === 'closed') {
        e.preventDefault();
        touchStartYRef.current = null;
        triggerFullOpeningSequence(true);
      }
    };

    const onScroll = () => {
      if (Date.now() < suppressAutoRevealUntilRef.current) return;
      if (window.scrollY > 48 && stageRef.current === 'closed') {
        triggerFullOpeningSequence(false);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [triggerFullOpeningSequence, triggerReset, clearAutoSequence]);

  const handleHeroClick = () => {
    if (stageRef.current === 'closed') {
      triggerFullOpeningSequence(true);
    } else {
      clearAutoSequence();
      scrollToAboutCinematic();
    }
  };

  const progress = stage === 'revealed' ? 1 : 0;
  const parallax = computeHeroParallax(progress);
  const cliffScale = stage === 'revealed' ? 1.08 : 1;

  return (
    <section
      id="home"
      aria-label="Cinematic Portfolio Opening"
      data-testid="hero-parallax-section"
      data-stage={stage}
      data-progress={progress.toFixed(2)}
      onClick={handleHeroClick}
      className="relative h-[100svh] min-h-[480px] w-full cursor-pointer overflow-hidden bg-[#0A0D14] [contain:layout_style_paint]"
    >
      {/* Layer 1 (z-10): Misty twilight AI valley & citadel background */}
      <div
        className="absolute inset-0 z-10 will-change-transform"
        style={{
          transform: `translateZ(0) scale(${parallax.valleyScale})`,
          transformOrigin: '50% 75%',
          transition: SCENE_TRANSITION,
        }}
      >
        <img
          src={PROFILE.assets.heroValleyBg}
          alt="Misty twilight futuristic AI valley and glowing cyan citadel"
          referrerPolicy="no-referrer"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A0D14]/35 via-transparent to-[#0A0D14]/55"
        />
      </div>

      {/*
        Layer 2 (z-20): Bold white "WELCOME TO MY PORTFOLIO" rising through a
        viewport-anchored valley mist mask behind the explorer's head and drone.
        Uses lightweight text-shadow (zero expensive CSS filter: drop-shadow).
      */}
      <div
        className="pointer-events-none absolute inset-0 z-20 flex items-start justify-center px-4 pt-[21vh] sm:pt-[22vh]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, #000000 0%, #000000 48%, rgba(0, 0, 0, 0.42) 58%, transparent 69%)',
          maskImage:
            'linear-gradient(to bottom, #000000 0%, #000000 48%, rgba(0, 0, 0, 0.42) 58%, transparent 69%)',
        }}
      >
        <div
          className="will-change-[transform,opacity]"
          style={{
            transform: `translate3d(0, ${parallax.textTranslateYPercent}vh, 0)`,
            opacity: parallax.textOpacity,
            transition: TEXT_TRANSITION,
          }}
        >
          <h1
            data-testid="hero-rising-title"
            className="font-display text-center text-[clamp(2rem,8.4vw,4.95rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white uppercase select-none sm:text-[clamp(2.5rem,5.2vw,4.95rem)]"
            style={{ textShadow: '0 10px 28px rgba(6, 10, 20, 0.55)' }}
          >
            WELCOME TO
            <br />
            MY PORTFOLIO
          </h1>
        </div>
      </div>

      {/*
        Layer 3a (z-30): Back-view explorer + floating cyan AI drone + rocky outcrop.
        Locked to identical scale & transformOrigin as Layer 1 so zero ghosting occurs.
      */}
      <div
        className="pointer-events-none absolute inset-0 z-30 will-change-transform"
        style={{
          transform: `translateZ(0) scale(${parallax.explorerScale})`,
          transformOrigin: '50% 75%',
          transition: SCENE_TRANSITION,
        }}
      >
        <img
          src={PROFILE.assets.heroExplorerFg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center select-none"
        />
      </div>

      {/* Layer 3b (z-30): Left & Right dark rocky cliff walls parting 100% off-screen */}
      <img
        src={PROFILE.assets.heroCliffLeft}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        decoding="async"
        fetchPriority="high"
        data-testid="hero-cliff-left"
        className="pointer-events-none absolute inset-y-0 left-0 z-30 h-full w-[28%] max-w-none object-cover object-right will-change-transform select-none sm:w-[33%] sm:object-left"
        style={{
          transform: `translate3d(-${parallax.cliffShiftPercent}%, 0, 0) scale(${cliffScale})`,
          transformOrigin: 'left center',
          transition: CLIFF_TRANSITION,
        }}
      />
      <img
        src={PROFILE.assets.heroCliffRight}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        decoding="async"
        fetchPriority="high"
        data-testid="hero-cliff-right"
        className="pointer-events-none absolute inset-y-0 right-0 z-30 h-full w-[28%] max-w-none object-cover object-left will-change-transform select-none sm:w-[33%] sm:object-right"
        style={{
          transform: `translate3d(${parallax.cliffShiftPercent}%, 0, 0) scale(${cliffScale})`,
          transformOrigin: 'right center',
          transition: CLIFF_TRANSITION,
        }}
      />

      {/* Smooth matte charcoal blend at very bottom into About Me */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-20 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/65 to-transparent"
      />
    </section>
  );
};
