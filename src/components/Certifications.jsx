import React from 'react';
import { Award, BadgeCheck, ExternalLink, ShieldCheck, Trophy } from 'lucide-react';
import { certificationsData, achievementsData } from '../data/portfolioData';

export default function Certifications() {
  const getCertBadgeStyle = (category) => {
    if (category.toLowerCase().includes('aws')) {
      return 'from-amber-500/15 to-orange-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300';
    }
    return 'from-blue-500/15 to-cyan-500/15 border-cyan-500/30 text-cyan-700 dark:text-cyan-300';
  };

  return (
    <section id="certifications" className="py-24 relative section-surface backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-mono text-apple-cyan">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials & Recognition</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-apple-text tracking-tight">
            Certifications & <span className="text-gradient-ai">Achievements</span>
          </h2>
          <p className="text-base text-apple-muted">
            A record of coursework and competitions that have shaped my technical foundation.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <ShieldCheck className="w-5 h-5 text-apple-accent" />
            <h3 className="text-xl sm:text-2xl font-bold text-apple-text">Certifications</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                className="glass-panel glass-panel-hover p-6 rounded-3xl border border-black/10 dark:border-white/10 flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-gradient-to-r border ${getCertBadgeStyle(cert.category)}`}
                    >
                      {cert.category}
                    </span>
                    <BadgeCheck className="w-5 h-5 text-apple-accent opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-apple-text group-hover:text-apple-accent transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-mono text-apple-subtext mt-1">
                      {cert.issuer}
                    </p>
                  </div>

                  <p className="text-sm text-apple-muted leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Certificate Link Slot */}
                <div className="pt-5 mt-5 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                  {cert.certificateUrl ? (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold apple-button-primary shadow-apple-glow"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono text-apple-muted bg-black/5 dark:bg-white/5 border border-dashed border-black/20 dark:border-white/20">
                      <ExternalLink className="w-3.5 h-3.5 text-apple-cyan" />
                      <span>Certificate link</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Grid */}
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <Trophy className="w-5 h-5 text-apple-purple" />
            <h3 className="text-xl sm:text-2xl font-bold text-apple-text">Achievements & Milestones</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievementsData.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-6 rounded-3xl border border-black/10 dark:border-white/10 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-apple-purple">
                    {item.category}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-apple-text group-hover:text-apple-accent transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-apple-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Certificate Link Slot (shows only when certificateUrl is filled in) */}
                {item.certificateUrl && (
                  <div className="pt-4 mt-4 border-t border-black/10 dark:border-white/10">
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-apple-accent hover:opacity-80 transition-opacity"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}