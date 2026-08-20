import React from 'react';
import { motion } from 'framer-motion';
import { experience } from '../data/resumeData';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 relative z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono mb-4">
            <Briefcase className="w-4 h-4" />
            <span>Professional Career</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">Experience</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Proven track record delivering production systems, AWS cloud architectures, and scalable API backend microservices.
          </p>
        </div>

        {/* Timeline Timeline Box */}
        <div className="max-w-4xl mx-auto">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-3xl border border-slate-800 relative shadow-xl"
            >
              {/* Role & Company Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
                    <Award className="w-4 h-4 text-cyan-400" />
                    Full Stack & Technical Cloud Engineer
                  </div>
                  <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  <div className="text-lg font-semibold text-purple-400 mt-0.5">{exp.company}</div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Highlights List */}
              <div className="space-y-3">
                {exp.highlights.map((point, i) => (
                  <div key={i} className="flex items-start gap-3 text-slate-300 text-xs sm:text-sm leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
