import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, Database, Cloud, Zap, ArrowRight, Download, Mail, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/resumeData';
import confetti from 'canvas-confetti';

export default function Hero() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b']
    });
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Bio & Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          {/* Status Badge */}
          <div 
            onClick={triggerConfetti}
            className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-6 hover:bg-cyan-500/20 transition-all duration-300 group"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
            <span>Full Stack Developer & AI Engineer</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight mb-4">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-500">{personalInfo.name}</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 mb-6 flex flex-wrap items-center gap-2">
            <span>Building</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-cyan-500/30 text-cyan-300 font-mono text-lg">
              Scalable Systems
            </span>
            <span>&</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-purple-500/30 text-purple-300 font-mono text-lg">
              AI Solutions
            </span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
            {personalInfo.summary}
          </p>

          {/* Core Tech Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {["Node.js", "React.js", "TypeScript", "PostgreSQL", "AWS", "RAG & Vector AI", "Vue.js", "Python"].map((tech, i) => (
              <span 
                key={tech}
                className="px-3 py-1 text-xs font-mono rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300"
            >
              Explore Interactive Showcase
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#rag-playground"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm hover:text-cyan-400 transition-all duration-300"
            >
              <Terminal className="w-4 h-4 text-cyan-400" />
              Try AI RAG Terminal
            </a>
          </div>

          {/* Key Stat Badges */}
          <div className="grid grid-cols-3 gap-4 mt-10 pt-6 border-t border-slate-800/80 w-full max-w-lg">
            <div>
              <div className="text-2xl font-bold text-cyan-400 font-mono">2.7+</div>
              <div className="text-xs text-slate-400">Years Exp</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-violet-400 font-mono">100K+</div>
              <div className="text-xs text-slate-400">SKUs Handled</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-400 font-mono">99.9%</div>
              <div className="text-xs text-slate-400">Cloud Uptime</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Dynamic Interactive Card Terminal Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Decorative Back Light */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-3xl blur-xl opacity-30 animate-pulse-slow"></div>

          <div className="relative glass-card rounded-2xl p-6 border border-slate-700/80 shadow-2xl">
            {/* Terminal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                suman@dev-environment:~
              </div>
            </div>

            {/* Code Snippet / Active Architecture Stack */}
            <div className="font-mono text-xs space-y-3 leading-relaxed text-slate-300">
              <p className="text-cyan-400">$ cat developer_profile.json</p>
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-slate-300 space-y-1">
                <div><span className="text-purple-400">"name"</span>: <span className="text-emerald-300">"{personalInfo.name}"</span>,</div>
                <div><span className="text-purple-400">"primary_stack"</span>: [</div>
                <div className="pl-4 text-cyan-300">"Node.js", "React.js", "TypeScript", "PostgreSQL", "AWS"</div>
                <div>],</div>
                <div><span className="text-purple-400">"ai_proficiency"</span>: [</div>
                <div className="pl-4 text-amber-300">"OpenAI API", "RAG Pipeline", "pgvector Embeddings"</div>
                <div>],</div>
                <div><span className="text-purple-400">"recent_impact"</span>: <span className="text-emerald-300">"30% Latency Reduction on SSENSE WMS"</span></div>
              </div>

              {/* Dynamic Animated Status Indicators */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Database className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-200">pgvector Index</div>
                    <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Active RAG
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                    <Cloud className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-200">AWS Infrastructure</div>
                    <div className="text-[10px] text-cyan-400 flex items-center gap-1">
                      <Zap className="w-3 h-3" /> 99.9% Uptime
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
