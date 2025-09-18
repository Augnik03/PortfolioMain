'use client';

import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface AnimatedLoaderProps {
  onLoadingComplete: () => void;
}

export default function AnimatedLoader({ onLoadingComplete }: AnimatedLoaderProps) {
  const [showError, setShowError] = useState(true);
  const [showOrigami, setShowOrigami] = useState(false);
  const errorPageRef = useRef<HTMLDivElement>(null);
  const animationContainer = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(false);

  useEffect(() => {
    // Check for reduced motion preference
    prefersReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Show error page for ~2.5 seconds, then transition
    const timer = setTimeout(() => {
      // Simple crossfade to content for a cleaner feel
      gsap.to(errorPageRef.current, {
        opacity: 0,
        duration: 0.6,
        onComplete: () => {
          setShowError(false);
          onLoadingComplete();
        }
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  useEffect(() => {
    if (showOrigami && animationContainer.current) {
      // Inject a minimal paper airplane SVG and animate it with GSAP
      animationContainer.current.innerHTML = `
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 48L90 8L62 88L46 54L6 48Z" fill="#ffffff" stroke="#d1d5db" stroke-width="2"/>
          <path d="M46 54L90 8" stroke="#9ca3af" stroke-width="2"/>
        </svg>
      `;
      const el = animationContainer.current.firstElementChild as SVGElement | null;
      if (!el) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        onComplete: () => onLoadingComplete()
      });

      tl.fromTo(el, { y: 0, rotate: -8, opacity: 0 }, { opacity: 1, duration: 0.2 })
        .to(el, { y: -12, rotate: -2, duration: 0.25 })
        .to(el, { y: 0, rotate: -6, duration: 0.25 })
        .to(el, { x: '40vw', y: '-30vh', rotate: -25, duration: 1.2, ease: 'power3.in' });
    }
  }, [showOrigami, onLoadingComplete]);

  return (
    <div className="fixed inset-0 bg-white z-50">
      {showError && (
        <div 
          ref={errorPageRef}
          className="h-full flex items-start justify-center bg-white"
        >
          {/* Faithful Chrome Error Layout */}
          <div className="w-full max-w-3xl mt-20 px-8">
            <div className="flex items-start space-x-4">
              {/* Sad document icon */}
              <svg className="w-8 h-8 text-gray-400 mt-1 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <path d="M14 2v6h6"/>
                <circle cx="10" cy="13" r="1"/>
                <circle cx="14" cy="13" r="1"/>
                <path d="M9 17c1.333-1 4.667-1 6 0"/>
              </svg>
              <div className="text-left">
                <h1 className="text-2xl font-normal text-gray-900 mb-2">This site can&apos;t be reached</h1>
                <p className="text-gray-600 mb-6">https refused to connect.</p>
                <div className="text-sm text-gray-600 mb-6">
                  <div className="mb-2">Try:</div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Checking the connection</li>
                    <li>Checking the proxy and the firewall</li>
                  </ul>
                </div>
                <div className="text-xs text-gray-400 mb-6">ERR_CONNECTION_REFUSED</div>
                <div className="flex items-center space-x-3">
                  <button 
                    className="bg-[#1a73e8] hover:bg-[#1765c5] text-white px-5 py-1.5 rounded text-sm font-medium transition-colors"
                    onClick={() => window.location.reload()}
                  >
                    Reload
                  </button>
                  <button 
                    className="border border-gray-300 text-gray-700 px-4 py-1.5 rounded text-sm hover:bg-gray-100 transition-colors"
                    onClick={() => {}}
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {showOrigami && (
        <div className="h-full flex items-center justify-center bg-white">
          <div 
            ref={animationContainer}
            className="w-80 h-80"
          />
        </div>
      )}
    </div>
  );
}
