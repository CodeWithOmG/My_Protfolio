import React, { useState } from 'react';
import { Cpu, Code, Brain, Layout, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';
import { skillsCategories } from '../data/portfolioData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Code': return <Code className="w-5 h-5 text-apple-accent" />;
      case 'Brain': return <Brain className="w-5 h-5 text-apple-purple" />;
      case 'Layout': return <Layout className="w-5 h-5 text-apple-cyan" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-emerald-400" />;
      default: return <Cpu className="w-5 h-5 text-apple-accent" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-black/70 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-apple-cyan">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Core <span className="text-gradient-ai">Tech Stack</span> & Proficiency
          </h2>
          <p className="text-base text-apple-muted">
            Engineered through rigorous computer science coursework, competitive programming, and building real-world AI software.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-2 p-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-x-auto max-w-full">
            {skillsCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === idx
                    ? 'bg-gradient-to-r from-apple-accent to-apple-purple text-white shadow-apple-glow'
                    : 'text-apple-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {skillsCategories[activeTab].skills.map((skill, i) => (
            <div
              key={i}
              className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/10 relative group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2 rounded-2xl bg-white/5 border border-white/10">
                    {skill.icon}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <span>{skill.name}</span>
                    </h3>
                    <p className="text-xs font-mono text-apple-subtext mt-0.5">
                      {skill.highlight}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-mono font-extrabold text-apple-accent">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden relative p-[1px]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-apple-accent via-apple-purple to-apple-cyan transition-all duration-700 ease-out shadow-apple-glow"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              {/* Subtle status tag */}
              <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-apple-muted">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Production Verified
                </span>
                <span>B.Tech CSE Core</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
