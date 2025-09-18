'use client';

import { useState, useEffect } from 'react';
import AnimatedLoader from '@/components/AnimatedLoader';
import CustomCursor from '@/components/CustomCursor';
import HrFriendlyView from '@/components/HrFriendlyView';
import TechFocusedView from '@/components/TechFocusedView';

type ViewType = 'hr' | 'tech';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<ViewType>('hr');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Remember last selected view
  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio:view');
    if (saved === 'hr' || saved === 'tech') setCurrentView(saved);
  }, []);
  useEffect(() => {
    window.localStorage.setItem('portfolio:view', currentView);
  }, [currentView]);

  // Konami code: invert colors
  useEffect(() => {
    const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === seq[idx]) {
        idx += 1;
        if (idx === seq.length) {
          document.body.classList.toggle('konami');
          idx = 0;
        }
      } else {
        idx = 0;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleSwitchToTech = () => {
    setCurrentView('tech');
  };

  const handleSwitchToHr = () => {
    setCurrentView('hr');
  };

  return (
    <div className="min-h-screen relative">
      <div className="version-pill">v.1.0.0</div>
      {isLoading && <AnimatedLoader onLoadingComplete={handleLoadingComplete} />}
      {!isLoading && (
        <div className={prefersReducedMotion ? 'opacity-0 animate-fade-in' : 'animate-fade-in'}>
          {currentView === 'hr' ? (
            <HrFriendlyView onSwitchToTech={handleSwitchToTech} />
          ) : (
            <TechFocusedView onSwitchToHr={handleSwitchToHr} />
          )}
        </div>
      )}
      <CustomCursor />
    </div>
  );
}
