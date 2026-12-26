import React, { useState, useRef, useEffect, Suspense, lazy } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import Hero3DCanvas from './Hero3DCanvas';

// Lazy load Spline to prevent main thread blocking
const Spline = lazy(() => import('@splinetool/react-spline'));

export default function SplineViewer({ splineUrl }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const containerRef = useRef(null);

  const handleLoad = (splineApp) => {
    setLoading(false);
    setError(false);

    // Enable global mouse/pointer tracking so the 3D orb follows the cursor
    // even when moving to the left side of the page over text.
    try {
      if (splineApp && typeof splineApp.setGlobalEvents === 'function') {
        splineApp.setGlobalEvents(true);
      }
      // Disable zoom on Spline camera controls when exposed
      if (splineApp && splineApp._controls) {
        splineApp._controls.enableZoom = false;
      }
      if (splineApp && splineApp.scene && splineApp.scene.controls) {
        splineApp.scene.controls.enableZoom = false;
      }
    } catch {
      // Safe fallback: wheel capture listener below also blocks zoom
    }
  };

  const handleError = (err) => {
    console.warn("Spline 3D load notice:", err);
    setLoading(false);
    setError(true);
  };

  // Forward global cursor movement to the hero Spline canvas so it tracks left/right/up/down
  // anywhere on the screen (including over the left hero text column).
  useEffect(() => {
    const container = containerRef.current;

    const forwardMove = (e, EventCtor, type) => {
      if (!e.isTrusted) return;
      const canvas = container?.querySelector('canvas');
      if (!canvas || e.target === canvas) return;

      const init = {
        bubbles: true,
        cancelable: true,
        view: window,
        clientX: e.clientX,
        clientY: e.clientY,
        screenX: e.screenX,
        screenY: e.screenY,
        movementX: e.movementX || 0,
        movementY: e.movementY || 0,
      };

      if (EventCtor === PointerEvent) {
        init.pointerId = e.pointerId || 1;
        init.pointerType = e.pointerType || 'mouse';
        init.pressure = e.pressure || 0;
        init.isPrimary = true;
      }

      canvas.dispatchEvent(new EventCtor(type, init));
    };

    const onPointerMove = (e) => forwardMove(e, PointerEvent, 'pointermove');
    const onMouseMove = (e) => forwardMove(e, MouseEvent, 'mousemove');

    // Block wheel/pinch zoom from reaching the Spline canvas while keeping normal page scrolling
    const blockZoom = (e) => {
      e.stopPropagation();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true, capture: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true, capture: true });
    if (container) {
      container.addEventListener('wheel', blockZoom, { capture: true, passive: true });
      container.addEventListener('gesturestart', blockZoom, { capture: true });
      container.addEventListener('gesturechange', blockZoom, { capture: true });
    }

    return () => {
      window.removeEventListener('pointermove', onPointerMove, { capture: true });
      window.removeEventListener('mousemove', onMouseMove, { capture: true });
      if (container) {
        container.removeEventListener('wheel', blockZoom, { capture: true });
        container.removeEventListener('gesturestart', blockZoom, { capture: true });
        container.removeEventListener('gesturechange', blockZoom, { capture: true });
      }
    };
  }, []);

  if (!splineUrl || error) {
    return (
      <div className="relative w-full h-full min-h-[380px] md:min-h-[480px]">
        <Hero3DCanvas />
        {error && (
          <div className="absolute top-4 left-4 right-4 z-20 glass-panel px-4 py-2 rounded-xl flex items-center gap-2 text-xs text-amber-300 border-amber-500/30">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Spline scene URL unavailable. Displaying fallback canvas.</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[380px] md:min-h-[480px] flex items-center justify-center touch-pan-y"
    >
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white/80 dark:bg-[#0a0a0e]/80 backdrop-blur-md rounded-3xl">
          <Loader2 className="w-8 h-8 text-apple-accent animate-spin" />
          <p className="text-xs font-mono text-apple-muted">Loading Spline 3D Scene...</p>
        </div>
      )}

      <Suspense
        fallback={
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-6 h-6 text-apple-accent animate-spin" />
          </div>
        }
      >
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
