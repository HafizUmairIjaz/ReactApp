import { Link } from 'react-router-dom';
import NotFoundVisual from '../views/pageNotFoundViews/NotFoundVisual';

const PageNotFound = () => (
  <main>
    <section className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <NotFoundVisual />
          <p className="section-eyebrow">Error 404</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: '1rem', background: 'linear-gradient(135deg,var(--accent),var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Page Not Found
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            Looks like you've ventured into the void. The page you're looking for doesn't exist or has been moved.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">⚡ Back to Home</Link>
            <Link to="/store" className="btn btn-outline">🛒 Browse Store</Link>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default PageNotFound;
