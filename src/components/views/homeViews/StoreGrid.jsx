import ProductCard from '../../layouts/ProductCard';

const StoreGrid = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'var(--muted)' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
        <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>No Products Found</h3>
        <p>Try adjusting your filters or search term.</p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map(p => (
        <ProductCard key={p.id} product={p} showActions onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default StoreGrid;
