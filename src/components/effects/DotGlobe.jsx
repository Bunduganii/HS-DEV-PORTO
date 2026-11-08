import { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

/**
 * A real-time 3D globe made of points, drawn on a <canvas>.
 * No 3D library: each point lives on a sphere (x, y, z), is rotated with
 * basic trigonometry every frame, then projected to 2D with perspective.
 * Points closer to the viewer are drawn bigger and brighter.
 *
 * - Follows the pointer slightly (parallax tilt)
 * - Pauses when off-screen (IntersectionObserver) to save battery
 * - Renders one still frame if the user prefers reduced motion
 */
const POINTS = 720;

function fibonacciSphere(n) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  return pts;
}

export default function DotGlobe({ className }) {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const points = fibonacciSphere(POINTS);
    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--accent').trim() || '#579bff';
    const muted = styles.getPropertyValue('--text-muted').trim() || '#6f7888';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let angle = 0.6;
    let tiltX = -0.35, targetTiltX = -0.35, targetSpin = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.42;
      const cx = w / 2, cy = h / 2;
      const fov = R * 3.2;
      const cosA = Math.cos(angle), sinA = Math.sin(angle);
      const cosT = Math.cos(tiltX), sinT = Math.sin(tiltX);

      // Equator ring (drawn as projected points for a clean orbital line)
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const a = (i / 120) * Math.PI * 2;
        const x = Math.cos(a) * 1.18, z = Math.sin(a) * 1.18;
        const y2 = -z * sinT, z2 = z * cosT;
        const s = fov / (fov + z2 * R);
        const px = cx + x * R * s, py = cy + y2 * R * s;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke();

      for (const [x0, y0, z0] of points) {
        // rotate around Y axis
        const x1 = x0 * cosA - z0 * sinA;
        const z1 = x0 * sinA + z0 * cosA;
        // rotate around X axis (tilt)
        const y2 = y0 * cosT - z1 * sinT;
        const z2 = y0 * sinT + z1 * cosT;
        // perspective projection
        const s = fov / (fov + z2 * R);
        const px = cx + x1 * R * s;
        const py = cy + y2 * R * s;
        const depth = (1 - z2) / 2; // 0 = back, 1 = front
        const front = z2 < 0;
        ctx.globalAlpha = front ? 0.25 + depth * 0.75 : 0.08 + depth * 0.15;
        ctx.fillStyle = front && depth > 0.72 ? accent : muted;
        const size = (front ? 1.6 : 1) * s;
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      angle += 0.0022 + targetSpin;
      targetSpin *= 0.95;
      tiltX += (targetTiltX - tiltX) * 0.04;
      draw();
      if (visible) raf = requestAnimationFrame(loop);
    };

    const onPointer = (e) => {
      const ny = e.clientY / window.innerHeight - 0.5;
      targetTiltX = -0.35 + ny * 0.5;
    };

    resize();
    draw();
    window.addEventListener('resize', resize);

    let io;
    if (!reduce) {
      window.addEventListener('pointermove', onPointer, { passive: true });
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) raf = requestAnimationFrame(loop);
      });
      io.observe(canvas);
    }

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [theme]); // re-read colours when the theme changes

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
