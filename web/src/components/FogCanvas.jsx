import { useEffect, useRef } from 'react';

export default function FogCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    let points = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      points.push({ x: e.clientX, y: e.clientY, r: 95, a: 0.24 });
      if (points.length > 28) points.shift();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    const draw = () => {
      t += 0.0022;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Gentle drifting mist veil
      const driftX = Math.sin(t) * 60;
      const fog = ctx.createLinearGradient(driftX, 0, w, h * 0.85);
      fog.addColorStop(0, 'rgba(224, 234, 238, 0.28)');
      fog.addColorStop(0.5, 'rgba(224, 234, 238, 0.12)');
      fog.addColorStop(1, 'rgba(224, 234, 238, 0)');
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);

      // Subtle moving mist band
      const bandY = h * 0.54 + Math.cos(t * 0.9) * 24;
      const band = ctx.createRadialGradient(
        w * 0.35 + Math.sin(t * 0.7) * 90,
        bandY,
        40,
        w * 0.35 + Math.sin(t * 0.7) * 90,
        bandY,
        Math.max(w, h) * 0.45
      );
      band.addColorStop(0, 'rgba(232, 240, 242, 0.16)');
      band.addColorStop(1, 'rgba(232, 240, 242, 0)');
      ctx.fillStyle = band;
      ctx.fillRect(0, 0, w, h);

      // Cursor clears the haze softly
      if (points.length) {
        ctx.globalCompositeOperation = 'destination-out';
        points = points.filter((p) => p.a > 0.01);
        for (const p of points) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          g.addColorStop(0, `rgba(0,0,0,${p.a})`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          p.r *= 0.994;
          p.a *= 0.985;
        }
        ctx.globalCompositeOperation = 'source-over';
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas className="haze-canvas" ref={ref} aria-hidden="true" />;
}
