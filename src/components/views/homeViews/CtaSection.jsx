import { Link } from 'react-router-dom';

const CtaSection = () => (
  <section style={{ padding: '4rem 0' }}>
    <div className="container">
      <div style={{ background: 'linear-gradient(135deg,rgba(124,58,237,0.1),rgba(6,182,212,0.1))', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 'var(--radius-lg)', padding: '4rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center,rgba(124,58,237,0.15) 0%,transparent 70%)', pointerEvents: 'none' }} />
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,3vw,2.5rem)', fontWeight: 800, marginBottom: '1rem', background: 'linear-gradient(135deg,var(--text),var(--muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          Ready to Level Up?
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem', fontSize: '1rem' }}>
          Join 50,000+ tech enthusiasts who trust DevHub for their gear.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/signup" className="btn btn-primary">Create Free Account</Link>
          <Link to="/store" className="btn btn-outline">Browse Store</Link>
        </div>
      </div>
    </div>
  </section>
);

export default CtaSection;
