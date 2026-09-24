import React, { useState, Suspense, lazy } from 'react';
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import Hero3DCanvas from './Hero3DCanvas';

// Lazy load Spline to prevent main thread blocking
const Spline = lazy(() => import('@splinetool/react-spline'));

export default function SplineViewer({ splineUrl, onFallbackToggle }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => {
    setLoading(false);
    setError(false);
  };

  const handleError = (err) => {
    console.warn("Spline 3D load notice:", err);
    setLoading(false);
    setError(true);
  };

  if (!splineUrl || error) {
    return (
      <div className="relative w-full h-full min-h-[380px] md:min-h-[480px]">
        <Hero3DCanvas />
        {error && (
          <div className="absolute top-4 left-4 right-4 z-20 glass-panel px-4 py-2 rounded-xl flex items-center justify-between text-xs text-amber-300 border-amber-500/30">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <span>Spline scene URL unavailable. Displaying Neural 3D Canvas fallback.</span>
            </div>
            <button
              onClick={onFallbackToggle}
              className="underline font-medium hover:text-white flex items-center gap-1 ml-2"
            >
              <RefreshCw className="w-3 h-3" /> Retry
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[380px] md:min-h-[480px] flex items-center justify-center">
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0a0a0e]/80 backdrop-blur-md rounded-3xl">
          <Loader2 className="w-8 h-8 text-apple-accent animate-spin" />
          <p className="text-xs font-mono text-apple-muted">Loading Spline 3D Scene...</p>
        </div>
      )}

      <Suspense fallback={
        <div className="flex items-center justify-center h-full">
          <Loader2 className="w-6 h-6 text-apple-accent animate-spin" />
        </div>
      }>
        <div className="w-full h-full rounded-2xl overflow-hidden bg-transparent shadow-none">
          <Spline
            scene={splineUrl}
            onLoad={handleLoad}
            onError={handleError}
            className="w-full h-full"
          />
        </div>
      </Suspense>
    </div>
  );
}
