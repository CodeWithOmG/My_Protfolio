import React, { useState } from 'react';
import { ExternalLink, Github, Sparkles, Layers, X, Check, Activity } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', ...Array.from(new Set(projectsData.map(p => p.category)))];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative bg-[#030305]/70 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-apple-purple mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Engineered Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Featured <span className="text-gradient-ai">AI & Software</span> Projects
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-apple-accent text-white shadow-apple-glow'
                    : 'text-apple-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="glass-panel glass-panel-hover rounded-3xl p-6 relative flex flex-col justify-between cursor-pointer group border border-white/10"
            >
              <div>
                {/* Visual Header Badge & Category */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-300">
                    {project.badge}
                  </span>
                  <span className="text-xs font-mono text-apple-muted">
                    {project.category}
                  </span>
                </div>

                {/* Card Title & Tagline */}
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-apple-accent transition-colors flex items-center gap-2">
                  <span>{project.title}</span>
                </h3>
                <p className="text-xs font-mono text-apple-subtext mb-4">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-sm text-apple-muted line-clamp-3 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Live Metrics Pills */}
                {project.metrics && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.metrics.map((metric, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/5 text-emerald-400 border border-emerald-500/20 flex items-center gap-1"
                      >
                        <Activity className="w-3 h-3 text-emerald-400" />
                        {metric}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Card Footer: Tech tags & Action links */}
              <div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10 mb-5">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-[10px] font-mono bg-white/5 text-apple-muted border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-apple-accent font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Case Study &rarr;
                  </span>
                  <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-apple-muted hover:text-white transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-apple-accent/20 hover:bg-apple-accent text-apple-accent hover:text-white transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="glass-panel max-w-2xl w-full rounded-3xl p-6 sm:p-8 relative border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content Header */}
            <div className="mb-6">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-apple-accent/20 text-apple-accent border border-apple-accent/30 inline-block mb-3">
                {selectedProject.badge} • {selectedProject.category}
              </span>
              <h3 className="text-3xl font-extrabold text-white">
                {selectedProject.title}
              </h3>
              <p className="text-sm font-mono text-apple-subtext mt-1">
                {selectedProject.tagline}
              </p>
            </div>

            {/* Body */}
            <div className="space-y-6 text-sm text-apple-muted leading-relaxed">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white">
                <h4 className="font-semibold text-xs font-mono text-apple-accent mb-2 uppercase">
                  Architecture & Implementation
                </h4>
                <p className="text-apple-subtext text-xs sm:text-sm leading-relaxed">
                  {selectedProject.fullDescription}
                </p>
              </div>

              {/* Metrics */}
              <div>
                <h4 className="font-semibold text-xs font-mono text-white mb-3 uppercase">
                  Performance Benchmarks
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                      <span className="text-xs font-mono text-emerald-400 font-semibold block">{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-semibold text-xs font-mono text-white mb-3 uppercase">
                  Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full text-xs font-mono bg-white/10 text-white">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-end gap-3">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-semibold apple-button flex items-center gap-2 text-white"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
              <a
                href={selectedProject.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-semibold apple-button-primary flex items-center gap-2"
              >
                <span>Launch Live App</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
