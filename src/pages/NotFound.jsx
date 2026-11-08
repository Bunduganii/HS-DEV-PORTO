import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found — Hamse Saed';
  }, []);

  return (
    <section className="section grid-bg" style={{ minHeight: '80vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div className="container">
        <p className="mono accent">// Error 404</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 12vw, 8rem)', lineHeight: 1, margin: '16px 0' }}>
          LOST<span className="accent">.</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>This page doesn't exist.</p>
        <Button to="/" icon={ArrowLeft}>Back home</Button>
      </div>
    </section>
  );
}
