import React from 'react';
import { Briefcase, Calendar, ExternalLink, FileText, Award } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative section-surface-alt backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-mono text-apple-accent">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Conferences & Research</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-apple-text tracking-tight">
            Research & <span className="text-gradient-ai">Experience</span>
          </h2>
          <p className="text-base text-apple-muted">
            My work across research, conferences, and technical projects.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="max-w-4xl mx-auto space-y-6">
          {experienceData.map((exp) => (
            <div
              key={exp.id}
              className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-3xl border border-black/10 dark:border-white/10 relative overflow-hidden group"
            >
              {/* Subtle Ambient Glow */}
              <div className="absolute -right-12 -bottom-12 w-44 h-44 bg-apple-accent/10 rounded-full blur-3xl pointer-events-none group-hover:bg-apple-purple/15 transition-colors" />

              <div className="relative z-10 space-y-5">
                {/* Top Row: Badge & Date */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-gradient-to-r from-blue-500/15 to-purple-500/15 border border-blue-500/30 text-blue-600 dark:text-blue-300">
                      {exp.type}
                    </span>
                    <span className="text-xs font-mono text-apple-subtext">
                      {exp.role}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-apple-muted flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-apple-accent" />
                    {exp.period}
                  </span>
                </div>

                {/* Title */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 shrink-0 group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6 text-apple-accent" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-apple-text group-hover:text-apple-accent transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-sm sm:text-base text-apple-subtext leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Highlights & Certificate Link */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10 dark:border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-[11px] font-mono bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-apple-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {exp.certificateUrl ? (
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold apple-button-primary shadow-apple-glow"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>View Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono text-apple-muted bg-black/5 dark:bg-white/5 border border-dashed border-black/20 dark:border-white/20">
                      <Award className="w-3.5 h-3.5 text-apple-purple" />
                      <span>Certificate link</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

