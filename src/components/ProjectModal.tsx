'use client';

import { ReactNode, useEffect } from 'react';

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  problem: string;
  role: string;
  rationale: string;
  challenge: string;
  links: { live?: string; github?: string };
}

export default function ProjectModal({ open, onClose, title, problem, role, rationale, challenge, links }: ProjectModalProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60">
      <div className="glass rounded-2xl w-[min(92vw,800px)] p-6 text-white shadow-2xl">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <button onClick={onClose} className="text-gray-300 hover:text-white">✕</button>
        </div>
        <div className="space-y-4 text-sm text-gray-200">
          <div>
            <div className="text-gray-400 text-xs mb-1">The Problem</div>
            <p>{problem}</p>
          </div>
          <div>
            <div className="text-gray-400 text-xs mb-1">My Role</div>
            <p>{role}</p>
          </div>
          <div>
            <div className="text-gray-400 text-xs mb-1">Tech & Rationale</div>
            <p>{rationale}</p>
          </div>
          <div>
            <div className="text-gray-400 text-xs mb-1">Challenges & Solutions</div>
            <p>{challenge}</p>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          {links.live && (
            <a href={links.live} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg bg-white text-black text-sm font-medium hover:bg-gray-200">Visit Live</a>
          )}
          {links.github && (
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg border border-white/30 text-white text-sm font-medium hover:bg-white/10">GitHub</a>
          )}
        </div>
      </div>
    </div>
  );
}



