import React, { Suspense, lazy, useState } from 'react';
import { Loader2 } from 'lucide-react';

const Spline = lazy(() => import('@splinetool/react-spline'));

const BACKGROUND_SPLINE_URL = "https://prod.spline.design/AYa8riKjEgC0wMSF/scene.splinecode";

export default function SplineBackground() {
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
    const handleGlobalPointerMove = (e) => {
      if (!e.isTrusted) return;
      const canvas = containerRef.current?.querySelector('canvas');
      if (canvas) {
        const synthEvent = new PointerEvent('pointermove', {
          bubbles: true,
          cancelable: true,
          clientX: e.clientX,
          clientY: e.clientY,
          screenX: e.screenX,
          screenY: e.screenY,
          pageX: e.pageX,
          pageY: e.pageY,
          pointerId: e.pointerId || 1,
          pointerType: e.pointerType || 'mouse',
          pressure: e.pressure || 0,
        });
        canvas.dispatchEvent(synthEvent);
      }
    };

    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove);
    };
  }, []);

  return (
    <div id="spline-background-container" ref={containerRef} className="fixed inset-0 z-0 pointer-events-auto">
      {/* Loading indicator (fades out once loaded) */}
      <div
        className={`absolute inset-0 z-10 flex items-center justify-center bg-black transition-opacity duration-1000 ${
          loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <Loader2 className="w-6 h-6 text-apple-accent/50 animate-spin" />
      </div>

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
