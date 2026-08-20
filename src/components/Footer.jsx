import React from 'react';
import { personalInfo } from '../data/resumeData';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 px-4 border-t border-slate-800/80 bg-[#05070d] relative z-10 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center gap-2 text-slate-400 font-mono">
          <span className="text-cyan-400 font-bold">SUMAN K B</span>
          <span>•</span>
          <span>{personalInfo.title}</span>
        </div>

        <div className="text-slate-500 flex items-center gap-1">
          <span>Crafted with React, Node & Tailwind</span>
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        </div>

        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors flex items-center gap-1.5 font-mono text-[11px]"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
