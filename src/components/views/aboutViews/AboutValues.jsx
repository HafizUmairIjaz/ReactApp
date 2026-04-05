const VALUES = [
  { icon: '🔍', title: 'Authenticity', desc: 'Every product is genuine, sourced directly from manufacturers or authorized distributors.' },
  { icon: '💡', title: 'Innovation', desc: 'We constantly seek out the latest and most exciting technology to bring to our customers.' },
  { icon: '🤝', title: 'Trust', desc: 'Building long-term relationships with customers through transparency and reliability.' },
  { icon: '🌱', title: 'Sustainability', desc: 'Committed to eco-friendly packaging and partnering with green-certified suppliers.' },
  { icon: '⚡', title: 'Speed', desc: 'From browsing to doorstep — we move fast so you can enjoy your tech faster.' },
  { icon: '🏆', title: 'Excellence', desc: 'We settle for nothing less than the best — in products, service, and experience.' },
];

const AboutValues = () => (
  <section className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
    <div className="container">
      <div className="section-header">
        <p className="section-eyebrow">What Drives Us</p>
        <h2 className="section-title">Our Core Values</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '1.5rem' }}>
        {VALUES.map(v => (
          <div key={v.title} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', transition: 'all var(--transition)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
            <div style={{ fontSize: '1.8rem', flexShrink: 0 }}>{v.icon}</div>
            <div>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>{v.title}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6 }}>{v.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutValues;
