import React from 'react';
import { Calendar, Award, CheckCircle, GraduationCap } from 'lucide-react';
import { timelineData } from '../data/portfolioData';

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 relative section-surface-alt backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-mono text-apple-purple">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academics & Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-apple-text tracking-tight">
            Academic <span className="text-gradient-purple">Journey</span>
          </h2>
          <p className="text-base text-apple-muted">
            A timeline of my education, foundational learning, and academic growth.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-black/10 dark:border-white/10 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {timelineData.map((item, idx) => (
            <div key={idx} className="relative group">

              {/* Dot Icon */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-[#0a0a0e] border-2 border-apple-accent flex items-center justify-center shadow-apple-glow group-hover:scale-125 transition-transform">
                <div className="w-2 h-2 rounded-full bg-apple-accent" />
              </div>

              {/* Card Container */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-black/10 dark:border-white/10 group-hover:border-black/20 dark:group-hover:border-white/20 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-apple-accent/20 text-apple-accent border border-apple-accent/30">
                    {item.year}
                  </span>
                  <span className="text-xs font-mono text-apple-muted flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-apple-subtext" />
                    {item.period}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-apple-text mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-apple-muted leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-black/10 dark:border-white/10">
                  {item.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-black/5 dark:bg-white/5 text-apple-subtext border border-black/10 dark:border-white/10 flex items-center gap-1.5"
                    >
                      <Award className="w-3.5 h-3.5 text-apple-purple" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
