import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/resumeData';
import { Code2, Server, Database, Cloud, FileCode, Cpu, Layers, Sparkles } from 'lucide-react';

const iconMap = {
  Server: Server,
  Code2: Code2,
  FileCode: FileCode,
  Database: Database,
  Cloud: Cloud,
};

export default function Skills() {
  const [selectedTag, setSelectedTag] = useState("All");

  const tags = ["All", "Frontend", "Backend", "Languages", "Database", "Cloud", "AI/GenAI", "DevOps", "Architecture"];

  const filteredSkills = selectedTag === "All"
    ? [...skills.top, ...skills.proficient]
    : [...skills.top, ...skills.proficient].filter(s => s.tag === selectedTag);

  return (
    <section id="skills" className="py-20 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono mb-4">
            <Cpu className="w-4 h-4" />
            <span>Technical Capabilities & Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Core Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">Stack & Expertise</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Hands-on experience developing distributed systems, high-speed API backends, reactive web UIs, and vector-backed AI workflows.
          </p>
        </div>

        {/* Filter Buttons */}
        {/* <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                selectedTag === tag
                  ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/20 scale-105'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {tag}
            </button>
          ))}
        </div> */}

        {/* Top 5 Core Competencies Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skills.top
            .filter(s => selectedTag === "All" || s.tag === selectedTag)
            .map((skill, idx) => {
              const IconComponent = iconMap[skill.icon] || Code2;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1.5 transition-transform duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${skill.color} text-white shadow-md`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 font-semibold">
                      {skill.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors">
                    {skill.name}
                  </h3>

                  {/* Level bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-xs font-mono mb-1.5">
                      <span className="text-slate-400">Proficiency</span>
                      <span className="text-cyan-400 font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
        </div>

        {/* Secondary Tech Pills Grid */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <h4 className="text-xs font-mono text-cyan-400 mb-4 tracking-wider uppercase flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Additional Stack & Specialized Tooling
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {skills.proficient
              .filter(s => selectedTag === "All" || s.tag === selectedTag)
              .map((item) => (
                <div
                  key={item.name}
                  className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-violet-500/50 hover:bg-slate-850 transition-all flex items-center justify-between group"
                >
                  <span className="text-xs font-medium text-slate-300 group-hover:text-slate-100">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-purple-400 border border-purple-500/20">
                    {item.tag}
                  </span>
                </div>
              ))}
          </div>
        </div>

      </div>
    </section>
  );
}
