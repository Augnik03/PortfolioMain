'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = cursorRef.current;
    if (!node) return;

    let targetX = -100, targetY = -100;
    let x = -100, y = -100;
    const speed = 0.18; // lower = smoother
    const onMove = (e: MouseEvent) => {
      targetX = e.clientX + 10;
      targetY = e.clientY + 10;
    };
    const tick = () => {
      x += (targetX - x) * speed;
      y += (targetY - y) * speed;
      node.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div
      id="custom-cursor"
      ref={cursorRef}
      aria-hidden
      className="fixed left-0 top-0 z-[10000] pointer-events-none select-none px-2 py-0.5 text-[10px] font-medium tracking-wide rounded-full border border-white/30 text-white/90 bg-white/10 backdrop-blur-xl shadow-[0_2px_10px_rgba(0,0,0,0.15)] will-change-transform"
      style={{ transform: 'translate(-100px,-100px)' }}
    >
      guest
    </div>
  );
}


