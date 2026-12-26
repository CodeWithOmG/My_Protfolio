import React, { useState } from 'react';
import { Settings, X, Box, Check, Copy, Sparkles, HelpCircle, ExternalLink } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function SplineConfigModal({ isOpen, onClose, currentSplineUrl, onUpdateSplineUrl }) {
  const [inputUrl, setInputUrl] = useState(currentSplineUrl);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const presetSplineScenes = [
    {
      name: "3D Spatial Sphere (Default)",
      url: "https://prod.spline.design/6Wnt13KaaWvhIbg9/scene.splinecode",
      desc: "Futuristic interactive glass orb with real-time lighting."
    },
    {
      name: "Cybernetic AI Ring",
      url: "https://prod.spline.design/kZDDjO5pEBV94wJG/scene.splinecode",
      desc: "3D spinning neon node ring with particle dynamics."
    },
    {
      name: "Abstract Floating Geometry",
      url: "https://prod.spline.design/qQUbFvLpP6N915yA/scene.splinecode",
      desc: "Minimalist Apple style floating glass shapes."
    }
  ];

  const handleSave = (urlToSave) => {
    const finalUrl = urlToSave || inputUrl;
    onUpdateSplineUrl(finalUrl);
    onClose();
  };

  const handleCopyCode = () => {
    const snippet = `// Update in src/data/portfolioData.js:\ndefaultSplineUrl: "${inputUrl}"`;
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="glass-panel max-w-xl w-full rounded-3xl p-6 sm:p-8 relative border border-black/15 dark:border-white/20 shadow-2xl space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-apple-purple/20 border border-apple-purple/30 text-apple-purple">
              <Box className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-apple-text flex items-center gap-2">

              </h3>
              <p className="text-xs font-mono text-apple-muted">

              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/5 dark:bg-white/5 text-apple-muted hover:text-apple-text hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-apple-subtext mb-2">
              Paste your Spline 3D Scene Export URL (.splinecode)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="https://prod.spline.design/YOUR_SCENE/scene.splinecode"
                className="flex-1 px-4 py-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/15 dark:border-white/15 text-xs font-mono text-apple-text placeholder-apple-muted focus:outline-none focus:border-apple-purple"
              />
              <button
                onClick={() => handleSave(inputUrl)}
                className="px-5 py-3 rounded-2xl apple-button-primary font-semibold text-xs whitespace-nowrap shadow-purple-glow"
              >
                Apply Live
              </button>
            </div>
          </div>

          {/* Instructions Box */}
          <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 space-y-2 text-xs text-apple-muted">
            <div className="flex items-center gap-2 text-apple-subtext font-semibold">
              <HelpCircle className="w-4 h-4 text-apple-accent" />
              <span>How to export from Spline 3D:</span>
            </div>
            <ol className="list-decimal list-inside space-y-1 font-mono text-[11px] pl-1">
              <li>Open your scene on <a href="https://spline.design" target="_blank" rel="noreferrer" className="text-apple-accent underline">Spline.design</a></li>
              <li>Click <strong>Export</strong> &rarr; Select <strong>Code / Web Content</strong></li>
              <li>Select <strong>Spline Viewer / React</strong> and copy the <code className="text-emerald-600 dark:text-emerald-400">scene.splinecode</code> link!</li>
            </ol>
          </div>

          {/* Quick Presets */}
          <div>
            <span className="text-xs font-mono text-apple-muted block mb-2">
              Or Select Demo 3D Presets:
            </span>
            <div className="space-y-2">
              {presetSplineScenes.map((preset, idx) => (
                <div
                  key={idx}
                  onClick={() => { setInputUrl(preset.url); handleSave(preset.url); }}
                  className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 cursor-pointer flex items-center justify-between transition-colors group"
                >
                  <div>
                    <span className="text-xs font-semibold text-apple-text group-hover:text-apple-accent block">
                      {preset.name}
                    </span>
                    <span className="text-[11px] text-apple-muted block font-mono">
                      {preset.desc}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-apple-purple opacity-0 group-hover:opacity-100 transition-opacity">
                    Use Preset &rarr;
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Code Snippet Helper */}
          <div className="pt-2 flex items-center justify-between border-t border-black/10 dark:border-white/10">
            <button
              onClick={handleCopyCode}
              className="text-xs font-mono text-apple-subtext hover:text-apple-text flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied code snippet!" : "Copy code snippet for config"}</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-medium text-apple-muted hover:text-apple-text"
            >
              Close
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
