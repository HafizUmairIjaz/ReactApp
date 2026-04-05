import { Link } from 'react-router-dom';
import { productsDB } from '../../../data/products';
import ProductCard from '../../layouts/ProductCard';

const FeaturedSection = () => {
  const featured = productsDB.filter(p => p.featured).slice(0, 4);
  return (
    <section className="section" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Hand-Picked For You</p>
          <h2 className="section-title">Featured Products</h2>
          <p className="section-sub">Explore our top picks, from powerful laptops to immersive gaming setups.</p>
        </div>
        <div className="products-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link to="/store" className="btn btn-outline">View All Products →</Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
