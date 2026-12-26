import React, { Suspense, lazy, useState } from 'react';
import { Loader2 } from 'lucide-react';

const Spline = lazy(() => import('@splinetool/react-spline'));

const BACKGROUND_SPLINE_URL = "https://prod.spline.design/AYa8riKjEgC0wMSF/scene.splinecode";

export default function SplineBackground({ theme = 'dark' }) {
  const [loaded, setLoaded] = useState(false);
  const containerRef = React.useRef(null);
  const splineAppRef = React.useRef(null);

  const handleLoad = (splineApp) => {
    setLoaded(true);
    splineAppRef.current = splineApp;
    window.splineBackgroundApp = splineApp;
    console.log('[SplineBackground] Loaded app:', splineApp);
    if (typeof splineApp.setGlobalEvents === 'function') {
      splineApp.setGlobalEvents(true);
      console.log('[SplineBackground] setGlobalEvents(true) called');
    }
    try {
      const allObjects = splineApp.getAllObjects ? splineApp.getAllObjects() : [];
      console.log('[SplineBackground] Objects count:', allObjects.length);
      console.log('[SplineBackground] Object names:', allObjects.map(o => o.name || o.uuid));
    } catch (e) {
      console.warn('[SplineBackground] Error getting objects:', e);
    }
  };

  React.useEffect(() => {
    const forwardEvent = (e, EventCtor, type) => {
      if (!e.isTrusted) return;
      const canvas = containerRef.current?.querySelector('canvas');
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

    const handleGlobalPointerMove = (e) => {
      forwardEvent(e, PointerEvent, 'pointermove');
    };

    const handleGlobalMouseMove = (e) => {
      forwardEvent(e, MouseEvent, 'mousemove');
    };

    const handleGlobalPointerOver = (e) => {
      forwardEvent(e, PointerEvent, 'pointerover');
    };

    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true, capture: true });
    window.addEventListener('mousemove', handleGlobalMouseMove, { passive: true, capture: true });
    window.addEventListener('pointerover', handleGlobalPointerOver, { passive: true, capture: true });
    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove, { capture: true });
      window.removeEventListener('mousemove', handleGlobalMouseMove, { capture: true });
      window.removeEventListener('pointerover', handleGlobalPointerOver, { capture: true });
    };
  }, []);

  return (
    <div id="spline-background-container" ref={containerRef} className="fixed inset-0 z-0 pointer-events-auto">
      {/* Loading indicator (fades out once loaded) */}
      <div
        className={`absolute inset-0 z-10 flex items-center justify-center bg-apple-bg transition-opacity duration-1000 ${loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
      >
        <Loader2 className="w-6 h-6 text-apple-accent/50 animate-spin" />
      </div>

      {/* Animated ambient aurora backdrop for Light Mode only (Dark Mode stays untouched) */}
      {theme === 'light' && (
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#eef2ff]">
          {/* Animated subtle dot grid */}
          <div className="absolute inset-0 light-dot-grid opacity-70" />

          {/* Soft floating aurora orbs */}
          <div className="light-aurora-orb-1 absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-sky-300/35 blur-[110px]" />
          <div className="light-aurora-orb-2 absolute top-1/3 -right-24 w-[480px] h-[480px] rounded-full bg-violet-300/35 blur-[110px]" />
          <div className="light-aurora-orb-3 absolute -bottom-28 left-1/3 w-[520px] h-[520px] rounded-full bg-teal-200/35 blur-[120px]" />
        </div>
      )}

      <Suspense fallback={null}>
        <Spline
          scene={BACKGROUND_SPLINE_URL}
          onLoad={handleLoad}
          className="w-full h-full"
        />
      </Suspense>
    </div>
  );
}
