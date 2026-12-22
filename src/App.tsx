/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { TopographicBackdrop } from './components/TopographicBackdrop';
import { FloatingNavbar, type NavTabId } from './components/FloatingNavbar';
import { HeroParallax } from './components/HeroParallax';
import { AboutSection } from './components/AboutSection';
import { CvModal } from './components/CvModal';
import { JourneySection } from './components/JourneySection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { PortfolioFoldersSection } from './components/PortfolioFoldersSection';
import { ContactGuestbookSection } from './components/ContactGuestbookSection';
import { PortfolioHubPage } from './pages/PortfolioHubPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { PROFILE, PROJECTS } from './data/portfolioData';
import {
  buildRouteUrl,
  computeActiveHomeTab,
  getProjectBySlug,
  parseRoute,
  type AppRoute,
  type HeroStage,
  type PortfolioTab,
} from './utils/portfolioLogic';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(window.location.pathname, window.location.search, window.location.hash)
  );
  const [homeScrollTab, setHomeScrollTab] = useState<NavTabId>('home');
  const [heroResetSignal, setHeroResetSignal] = useState(0);
  const [heroRevealSignal, setHeroRevealSignal] = useState(0);
  const [aboutEnterSignal, setAboutEnterSignal] = useState(0);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const heroStageRef = useRef<HeroStage>('closed');

  // Always start cleanly at the top of the cinematic Hero opening on initial load (unless a #section hash is present)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const initial = parseRoute(
      window.location.pathname,
      window.location.search,
      window.location.hash
    );
    if (initial.page === 'home' && !initial.section) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      setHomeScrollTab('home');
    } else if (initial.page === 'home' && initial.section) {
      window.requestAnimationFrame(() => {
        document.getElementById(initial.section!)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    }
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, options?: { replace?: boolean }) => {
    const url = buildRouteUrl(nextRoute);
    if (options?.replace) {
      window.history.replaceState({}, '', url);
    } else {
      window.history.pushState({}, '', url);
    }
    setRoute(nextRoute);

    if (nextRoute.page === 'home' && nextRoute.section) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(nextRoute.section!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      if (nextRoute.page === 'home') {
        setHomeScrollTab('home');
        setHeroResetSignal((n) => n + 1);
      }
    }
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(
        parseRoute(window.location.pathname, window.location.search, window.location.hash)
      );
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Track active section on Homepage with rAF throttling & cached offsets (zero scroll jank)
  useEffect(() => {
    if (route.page !== 'home') return;

    let cachedTops = { aboutTop: Infinity, portfolioTop: Infinity, contactTop: Infinity };
    let rafPending = false;
    let lastTab: NavTabId = 'home';

    const measureSectionTops = () => {
      const getDocTop = (el: HTMLElement | null) =>
        el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
      const aboutEl = document.getElementById('about');
      const portfolioEl =
        document.getElementById('featured-projects') ??
        document.getElementById('portfolio-folders');
      const contactEl = document.getElementById('contact');
      cachedTops = {
        aboutTop: getDocTop(aboutEl),
        portfolioTop: getDocTop(portfolioEl),
        contactTop: getDocTop(contactEl),
      };
    };

    const runScrollSpy = () => {
      rafPending = false;
      const nextTab = computeActiveHomeTab(window.scrollY, window.innerHeight, cachedTops);
      if (nextTab !== lastTab) {
        lastTab = nextTab;
        setHomeScrollTab(nextTab);
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(runScrollSpy);
      }
    };

    const onResize = () => {
      measureSectionTops();
      onScroll();
    };

    measureSectionTops();
    // Re-measure once after images/fonts settle
    const settleTimer = window.setTimeout(measureSectionTops, 500);
    runScrollSpy();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [route.page]);

  // Determine active navbar tab across all 3 pages
  const activeNavTab: NavTabId =
    route.page === 'portfolio' || route.page === 'project' ? 'portfolio' : homeScrollTab;

  const handleNavbarSelect = (tab: NavTabId) => {
    if (tab === 'portfolio') {
      navigate({ page: 'portfolio', tab: 'projects' });
      return;
    }

    if (tab === 'home') {
      if (route.page === 'home') {
        if (window.location.hash) {
          window.history.replaceState({}, '', '/');
        }
        setHeroResetSignal((n) => n + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setHomeScrollTab('home');
      } else {
        navigate({ page: 'home' });
      }
      return;
    }

    // 'about' or 'contact'
    if (route.page === 'home') {
      if (tab === 'about' && heroStageRef.current === 'closed' && window.scrollY < 100) {
        setHeroRevealSignal((n) => n + 1);
        return;
      }
      const el = document.getElementById(tab);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setHomeScrollTab(tab);
      if (tab === 'about') {
        setAboutEnterSignal((n) => n + 1);
      }
    } else {
      navigate({ page: 'home', section: tab });
    }
  };

  const handleOpenPortfolioTab = (tab: PortfolioTab) => {
    navigate({ page: 'portfolio', tab });
  };

  const handleOpenProject = (slug: string) => {
    navigate({ page: 'project', slug });
  };

  const activeProject =
    route.page === 'project'
      ? getProjectBySlug(route.slug) ?? PROJECTS[0]
      : null;

  return (
    <div className="relative min-h-screen bg-[#0A0D14] text-white">
      <TopographicBackdrop subtle={route.page === 'home'} />

      {/* Persistent Fixed Floating Glass Pill Navbar with Spring-Physics Mini AI Robot */}
      <FloatingNavbar
        activeTab={activeNavTab}
        onSelectTab={handleNavbarSelect}
        autoHideOnScroll={route.page === 'project'}
      />

      {route.page === 'home' && (
        <main>
          <HeroParallax
            resetSignal={heroResetSignal}
            revealAndAdvanceSignal={heroRevealSignal}
            onStageChange={(stage) => {
              heroStageRef.current = stage;
            }}
            onAutoAdvanceToAbout={() => setAboutEnterSignal((n) => n + 1)}
          />
          <AboutSection
            onOpenCv={() => setCvModalOpen(true)}
            onViewProjects={() => handleOpenPortfolioTab('projects')}
            enterSignal={aboutEnterSignal}
            resetSignal={heroResetSignal}
          />
          <JourneySection />
          <FeaturedProjectsSection
            onOpenProject={handleOpenProject}
            onExploreAll={() => handleOpenPortfolioTab('projects')}
          />
          <PortfolioFoldersSection onOpenPortfolioTab={handleOpenPortfolioTab} />
          <ContactGuestbookSection />
        </main>
      )}

      {route.page === 'portfolio' && (
        <PortfolioHubPage
          activeTab={route.tab}
          onChangeTab={(tab) => navigate({ page: 'portfolio', tab }, { replace: true })}
          onOpenProject={handleOpenProject}
          onGoHome={() => navigate({ page: 'home' })}
        />
      )}

      {route.page === 'project' && activeProject && (
        <ProjectDetailPage
          project={activeProject}
          onBackToPortfolio={() => handleOpenPortfolioTab('projects')}
          onOpenProject={handleOpenProject}
        />
      )}

      {/* Clean Quiet Footer */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#0A0D14] py-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-5 text-xs text-[#94A3B8] sm:flex-row sm:px-8">
          <p className="font-medium text-slate-300">
            © {new Date().getFullYear()} {PROFILE.fullName}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="transition-colors hover:text-white"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleOpenPortfolioTab('projects')}
              className="transition-colors hover:text-white"
            >
              Portfolio
            </button>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
