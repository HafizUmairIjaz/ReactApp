const FEATURES = [
  { icon: '⚡', title: 'Lightning Fast', desc: 'Free express shipping on all orders over $99. Delivered to your door in 24 hours.' },
  { icon: '🛡️', title: '2-Year Warranty', desc: 'Every product comes with a comprehensive 2-year warranty and 30-day returns.' },
  { icon: '🔒', title: 'Secure Checkout', desc: '256-bit SSL encryption and multiple payment methods. Your data is always safe.' },
  { icon: '🎯', title: 'Expert Curation', desc: 'Every product is tested and verified by our team of tech experts before listing.' },
];

const FeaturesSection = () => (
  <section className="section">
    <div className="container">
      <div className="section-header">
        <p className="section-eyebrow">Why Choose Us</p>
        <h2 className="section-title">The DevHub Difference</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.5rem' }}>
        {FEATURES.map(f => (
          <div key={f.title} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '2rem', textAlign: 'center', transition: 'all var(--transition)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; }}>
            <div style={{ width: 64, height: 64, margin: '0 auto 1rem', background: 'linear-gradient(135deg,rgba(124,58,237,0.15),rgba(6,182,212,0.15))', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem' }}>
              {f.icon}
            </div>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>{f.title}</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.6 }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
