import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RobotMascot } from './RobotMascot';
import { computeNavbarVisibility } from '../utils/portfolioLogic';

export type NavTabId = 'home' | 'about' | 'portfolio' | 'contact';

interface FloatingNavbarProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  autoHideOnScroll?: boolean;
}

const NAV_ITEMS: { id: NavTabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  activeTab,
  onSelectTab,
  autoHideOnScroll = false,
}) => {
  const [visible, setVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const visibleRef = useRef(true);

  useEffect(() => {
    if (!autoHideOnScroll) {
      visibleRef.current = true;
      setVisible(true);
      return;
    }

    lastScrollYRef.current = window.scrollY;
    visibleRef.current = true;
    setVisible(true);

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const currentY = window.scrollY;
        const nextVisible = computeNavbarVisibility(
          currentY,
          lastScrollYRef.current,
          visibleRef.current
        );
        if (Math.abs(currentY - lastScrollYRef.current) >= 8 || currentY <= 48) {
          lastScrollYRef.current = currentY;
        }
        if (nextVisible !== visibleRef.current) {
          visibleRef.current = nextVisible;
          setVisible(nextVisible);
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [autoHideOnScroll]);

  const isHidden = autoHideOnScroll && !visible;

  return (
    <header
      data-navbar-hidden={isHidden ? 'true' : 'false'}
      className={`pointer-events-none fixed inset-x-0 top-9 z-50 flex justify-center px-2.5 transition-all duration-300 ease-out sm:top-10 sm:px-3 ${
        isHidden ? '-translate-y-[170%] opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        aria-hidden={isHidden || undefined}
        className={`relative mt-2 flex max-w-full items-center rounded-full border border-white/[0.1] bg-[#121620]/94 p-1 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:mt-2.5 sm:p-1.5 ${
          isHidden ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {NAV_ITEMS.map((item, idx) => {
          const isActive = activeTab === item.id;
          return (
            <React.Fragment key={item.id}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-0.5 h-3 w-px bg-white/[0.1] sm:mx-1 sm:h-3.5"
                />
              )}
              <button
                type="button"
                tabIndex={isHidden ? -1 : undefined}
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-display relative flex min-h-[36px] items-center justify-center rounded-full px-3 py-1.5 text-[13px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:min-h-[38px] sm:px-6 sm:text-sm ${
                  isActive
                    ? 'font-bold text-[#071019]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {/* Glowing Cyan active pill & perched mini robot */}
                {isActive && (
                  <motion.div
                    layoutId="active-nav-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 390,
                      damping: 29,
                      mass: 0.85,
                    }}
                    className="pointer-events-none absolute inset-0 rounded-full bg-[#22D3EE] shadow-[0_0_20px_rgba(34,211,238,0.42)]"
                  >
                    {/* Cute mini AI robot perched directly on top of the active cyan pill */}
                    <div className="absolute -top-[33px] left-1/2 -translate-x-1/2 scale-90 sm:-top-[36px] sm:scale-100">
                      <RobotMascot />
                    </div>
                  </motion.div>
                )}

                <span className="relative z-10">{item.label}</span>
              </button>
            </React.Fragment>
          );
        })}
      </nav>
    </header>
  );
};
