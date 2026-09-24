import React from 'react';
import { GraduationCap, BrainCircuit, Code2, BarChart3, Terminal, CheckCircle2, Sparkles } from 'lucide-react';
import { bentoItems } from '../data/portfolioData';

export default function AboutBento() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-apple-accent" />;
      case 'BrainCircuit': return <BrainCircuit className="w-6 h-6 text-apple-purple" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-apple-cyan" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-emerald-400" />;
      default: return <Sparkles className="w-6 h-6 text-apple-accent" />;
    }
  };

  return (
    <section id="about" className="py-24 relative bg-black/70 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-apple-accent">
            <Terminal className="w-3.5 h-3.5" />
            <span>Architecture & Identity</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Designed for <span className="text-gradient-blue">Impact</span> & <span className="text-gradient-purple">Precision</span>
          </h2>
          <p className="text-base text-apple-muted">
            Combining rigorous B.Tech Computer Science fundamentals with cutting-edge Artificial Intelligence engineering.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          {bentoItems.map((item) => (
            <div
              key={item.id}
              className={`${item.span} glass-panel glass-panel-hover p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between group`}
            >
              {/* Subtle Card Glow background */}
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:bg-apple-accent/10 transition-all pointer-events-none" />

              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {getIcon(item.icon)}
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-apple-muted">
                    {item.subtitle}
                  </span>
                </div>

                {/* Title & Body */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-sm text-apple-muted leading-relaxed mb-6">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Specific Content Types */}
              
              {/* Type: Code Snippet Card */}
              {item.type === 'code' && (
                <div className="mt-4 rounded-2xl bg-[#08080c] border border-white/10 p-4 font-mono text-xs text-apple-subtext overflow-x-auto relative">
                  <div className="flex items-center gap-1.5 mb-3 border-b border-white/10 pb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-[10px] text-apple-muted">om_gupta.ts</span>
                  </div>
                  <pre className="text-emerald-400/90 leading-relaxed">
                    <code>{item.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {/* Type: Stats Bento */}
              {item.type === 'stats' && item.stats && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                  {item.stats.map((st, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-white/5 border border-white/5 text-center">
                      <div className="text-xl sm:text-2xl font-extrabold text-white">
                        {st.number}
                      </div>
                      <div className="text-[11px] text-apple-muted font-mono mt-1">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tags List */}
              {item.tags && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-apple-subtext flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-apple-accent" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
