const AboutMission = () => (
  <section className="section">
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '4rem', alignItems: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 220, height: 220 }}>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle,rgba(124,58,237,0.3) 0%,transparent 70%)', animation: 'pulseGlow 3s ease-in-out infinite', borderRadius: '50%' }} />
            <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,rgba(124,58,237,0.15),rgba(6,182,212,0.15))', border: '2px solid rgba(124,58,237,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, position: 'relative', zIndex: 2 }}>⚡</div>
            <div style={{ position: 'absolute', inset: -20, borderRadius: '50%', border: '1px dashed rgba(124,58,237,0.3)', animation: 'orbitSpin 12s linear infinite' }} />
          </div>
        </div>
        <div>
          <p className="section-eyebrow">Our Mission</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem,3vw,2rem)', fontWeight: 800, marginBottom: '1rem', color: 'var(--text)' }}>Empowering the Future</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1rem' }}>DevHub was founded in 2020 with a simple belief: everyone deserves access to the best technology the world has to offer. From a small garage startup to a platform trusted by 50,000+ customers, we've grown by staying true to our values.</p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>We partner directly with leading manufacturers — Apple, Samsung, Sony, NVIDIA, and more — to bring you authentic products at competitive prices, with warranties and support you can trust.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['🌍 Global Shipping', '✅ Verified Products', '🔒 Secure Payments', '🏆 Award-Winning'].map(chip => (
              <span key={chip} style={{ padding: '6px 14px', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 20, fontSize: '0.82rem', color: 'var(--accent)' }}>{chip}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
    <style>{`@keyframes pulseGlow{0%,100%{opacity:0.5;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}} @keyframes orbitSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
  </section>
);

export default AboutMission;
