import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/resumeData';
import { FolderGit2, ExternalLink, Zap, Layers, Server, Cpu, Database, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section id="projects" className="py-20 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4">
            <FolderGit2 className="w-4 h-4" />
            <span>Production Impact & Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Featured Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            High-scale distributed systems and AI platforms built with enterprise-grade reliability and latency optimization.
          </p>
        </div>

        {/* Project Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Cards List */}
          <div className="lg:col-span-5 space-y-4">
            {projects.map((p) => {
              const isSelected = activeProject.id === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setActiveProject(p)}
                  className={`p-6 rounded-2xl cursor-pointer border transition-all duration-300 ${
                    isSelected
                      ? 'bg-slate-900/90 border-cyan-500/80 shadow-xl shadow-cyan-500/10 translate-x-2'
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {p.location}
                    </span>
                    <span className="text-xs font-mono text-slate-400">{p.category}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 mb-2 flex items-center justify-between">
                    <span>{p.title}</span>
                    <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-cyan-400 translate-x-1' : 'text-slate-600'}`} />
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {p.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                        {tech}
                      </span>
                    ))}
                    {p.techStack.length > 4 && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800">
                        +{p.techStack.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detail Inspection Card */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-700/80 shadow-2xl h-full flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-slate-800 mb-6">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                      {activeProject.category}
                    </span>
                    <h3 className="text-2xl font-extrabold text-white mt-1">
                      {activeProject.title}
                    </h3>
                  </div>
                  <div className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs">
                    📍 {activeProject.location}
                  </div>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  {activeProject.description}
                </p>

                {/* Key Metrics Bullet Grid */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                    Engineered Key Accomplishments
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeProject.metrics.map((metric) => (
                      <div key={metric} className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                    Technologies & Frameworks Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.techStack.map((tech) => (
                      <span key={tech} className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900 border border-cyan-500/30 text-cyan-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Architecture Blueprint Summary */}
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-400">
                <div className="text-cyan-400 font-bold mb-2 flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  Blueprint Breakdown:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div>• Client: <span className="text-slate-200">{activeProject.architecture.client}</span></div>
                  <div>• Server: <span className="text-slate-200">{activeProject.architecture.api}</span></div>
                  <div>• Database: <span className="text-slate-200">{activeProject.architecture.db || activeProject.architecture.vectorDb}</span></div>
                  <div>• Integration: <span className="text-slate-200">{activeProject.architecture.asyncQueue || activeProject.architecture.aiModel}</span></div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
