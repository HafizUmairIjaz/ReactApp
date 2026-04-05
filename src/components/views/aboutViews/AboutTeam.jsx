const TEAM = [
  { name: 'Alex Chen', role: 'CEO & Co-Founder', emoji: '👨‍💼', desc: 'Former Google engineer with 10+ years in e-commerce and tech retail.' },
  { name: 'Sarah Kim', role: 'CTO & Co-Founder', emoji: '👩‍💻', desc: 'Ex-Amazon architect who built our entire platform from the ground up.' },
  { name: 'Marcus Rivera', role: 'Head of Products', emoji: '🎯', desc: 'Passionate about curating the best tech products for our community.' },
  { name: 'Priya Patel', role: 'Head of Customer Success', emoji: '💫', desc: 'Ensures every DevHub customer has an exceptional experience.' },
];

const AboutTeam = () => (
  <section className="section">
    <div className="container">
      <div className="section-header">
        <p className="section-eyebrow">The People Behind DevHub</p>
        <h2 className="section-title">Meet the Team</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.5rem' }}>
        {TEAM.map(m => (
          <div key={m.name} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '2rem', textAlign: 'center', transition: 'all var(--transition)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            <div style={{ width: 72, height: 72, background: 'linear-gradient(135deg,rgba(124,58,237,0.2),rgba(6,182,212,0.2))', border: '2px solid rgba(124,58,237,0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 1rem' }}>{m.emoji}</div>
            <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>{m.name}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--accent2)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem' }}>{m.role}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6 }}>{m.desc}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutTeam;
