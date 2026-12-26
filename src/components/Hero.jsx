import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { personalData, statsData } from '../data/portfolioData';
import SplineViewer from './SplineViewer';

export default function Hero({ currentSplineUrl }) {

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient background lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-apple-accent/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-apple-purple/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-apple-text leading-[1.08]">
                Hi, I'm <span className="text-gradient-ai">{personalData.name}</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-apple-muted max-w-xl leading-relaxed">
              {personalData.bio}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">

              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold apple-button-primary shadow-apple-glow group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>


          </div>

          {/* Right Column: Interactive 3D Hero Stage (Spline / 3D Canvas) */}
          <div className="lg:col-span-5 relative">

            {/* 3D Stage Container Card - Borderless & Merged with Background */}
            <div className="p-2 sm:p-3 rounded-3xl relative group bg-transparent border-0 shadow-none">

              {/* 3D Render Canvas / Viewer (Fixed size, Spline 3D only) */}
              <div className="w-full h-[400px] md:h-[460px] rounded-2xl overflow-hidden bg-transparent border-0 relative">
                <SplineViewer splineUrl={currentSplineUrl} />
              </div>

              {/* Bottom Caption Pill */}
              <div className="mt-2 px-4 py-2 flex items-center justify-between text-xs text-apple-muted font-mono">

              </div>

            </div>

          </div>

        </div>

        {/* Hero Stats Ticker Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-black/10 dark:border-white/10">
          {statsData.map((stat, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl border border-black/5 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20 transition-all">
              <div className="text-2xl sm:text-3xl font-extrabold text-apple-text tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-apple-subtext mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-apple-muted mt-0.5 font-mono">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
