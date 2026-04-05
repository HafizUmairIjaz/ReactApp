import { Link } from 'react-router-dom';
import { productsDB } from '../../../data/products';

const CATS = [
  { name: 'Laptops', icon: '💻', filter: 'Laptops' },
  { name: 'Phones', icon: '📱', filter: 'Phones' },
  { name: 'Audio', icon: '🎧', filter: 'Audio' },
  { name: 'Gaming', icon: '🎮', filter: 'Gaming' },
  { name: 'Accessories', icon: '🖱️', filter: 'Accessories' },
  { name: 'All Tech', icon: '⚡', filter: '' },
];

const CategoriesSection = () => (
  <section className="section">
    <div className="container">
      <div className="section-header">
        <p className="section-eyebrow">Browse by Category</p>
        <h2 className="section-title">Shop by Genre</h2>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '1rem' }}>
        {CATS.map(cat => {
          const count = cat.filter ? productsDB.filter(p => p.category === cat.filter).length : productsDB.length;
          return (
            <Link key={cat.name} to="/store" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1.5rem 1rem', textAlign: 'center', cursor: 'pointer', transition: 'all var(--transition)', textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, color: 'var(--text)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 0 20px var(--accent-glow)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ fontSize: '2.5rem' }}>{cat.icon}</div>
              <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{cat.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{count} items</div>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

export default CategoriesSection;
