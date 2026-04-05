import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const devices = ['💻', '📱', '🎧', '🎮', '🖥️'];

const HeroSection = () => {
  const [devIdx, setDevIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setDevIdx(i => (i + 1) % devices.length);
        setVisible(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', padding: '4rem 2rem' }}>
        <div className="hero-content">
          <div style={{ marginBottom: '1.5rem' }}>
            <span className="badge badge-accent">⚡ NEW ARRIVALS 2026</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem,5vw,4rem)', fontWeight: 900, lineHeight: 1.05, marginBottom: '1.5rem', color: 'var(--text)' }}>
            The Future of<br />
            <span style={{ background: 'linear-gradient(135deg,var(--accent),var(--accent2),#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: 'drop-shadow(0 0 20px rgba(124,58,237,0.5))' }}>
              Tech Shopping
            </span><br />
            Is Here
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 500 }}>
            Discover cutting-edge laptops, phones, audio gear, gaming hardware, and accessories. Premium quality, unbeatable prices.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <Link to="/store" className="btn btn-primary">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm7 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-7.8-4l-1.4-8h14.4"/><path d="M3 4h1.5l1.5 8.5"/></svg>
              Shop Now
            </Link>
            <Link to="/about" className="btn btn-outline">Learn More →</Link>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {[['500+', 'Products'], ['50K+', 'Customers'], ['4.9★', 'Rating']].map(([num, label], i) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                {i > 0 && <div style={{ width: 1, height: 40, background: 'var(--border)' }} />}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text)' }}>{num}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', height: 500 }}>
          <div style={{ position: 'relative', width: 280, height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Glow */}
            <div style={{ position: 'absolute', inset: -40, background: 'radial-gradient(circle,rgba(124,58,237,0.3) 0%,transparent 70%)', animation: 'pulseGlow 3s ease-in-out infinite' }} />
            {/* Screen */}
            <div style={{ width: 200, height: 200, background: 'linear-gradient(135deg,rgba(124,58,237,0.15),rgba(6,182,212,0.15))', border: '2px solid rgba(124,58,237,0.4)', borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)', boxShadow: '0 0 60px rgba(124,58,237,0.3),inset 0 0 40px rgba(124,58,237,0.05)', position: 'relative', zIndex: 2 }}>
              <span style={{ fontSize: 80, transition: 'opacity 0.3s, transform 0.3s', opacity: visible ? 1 : 0, transform: visible ? 'scale(1)' : 'scale(0.5)', animation: 'deviceFloat 3s ease-in-out infinite' }}>
                {devices[devIdx]}
              </span>
            </div>
            {/* Orbits */}
            {[260, 340, 420].map((size, i) => (
              <div key={size} style={{ position: 'absolute', width: size, height: size, borderRadius: '50%', border: `1px ${i % 2 === 0 ? 'dashed' : 'solid'} rgba(124,58,237,${0.2 - i * 0.05})`, animation: `orbitSpin ${12 + i * 8}s linear infinite ${i % 2 === 1 ? 'reverse' : ''}` }} />
            ))}
            {/* Floating tags */}
            {[
              { label: 'RTX 4090', style: { top: 40, left: -20 }, color: 'var(--accent)' },
              { label: 'M4 Chip', style: { top: 10, right: -10 }, color: 'var(--accent2)' },
              { label: '4K OLED', style: { bottom: 60, right: 0 }, color: '#ec4899' },
            ].map(({ label, style, color }) => (
              <div key={label} style={{ position: 'absolute', ...style, zIndex: 3, background: 'rgba(17,17,24,0.9)', border: `1px solid ${color}`, borderRadius: 8, padding: '6px 12px', fontSize: '0.75rem', fontWeight: 700, color, fontFamily: 'var(--font-mono)', boxShadow: `0 0 15px ${color}40`, animation: 'tagFloat 4s ease-in-out infinite' }}>
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseGlow { 0%,100%{opacity:0.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.1)} }
        @keyframes deviceFloat { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-12px) rotate(2deg)} }
        @keyframes orbitSpin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes tagFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @media (max-width:768px) { .hero-section .container { grid-template-columns:1fr!important } }
      `}</style>
    </section>
  );
};

export default HeroSection;
