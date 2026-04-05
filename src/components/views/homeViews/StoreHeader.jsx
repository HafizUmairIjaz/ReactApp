const StoreHeader = ({ onAdd, onReset, count }) => (
  <section style={{ padding: '3rem 0 0' }}>
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <p className="section-eyebrow">Tech Marketplace</p>
          <h1 className="section-title" style={{ marginBottom: 0, textAlign: 'left' }}>DevHub Store</h1>
          <p style={{ color: 'var(--muted)', marginTop: 8 }}>{count} products available</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-outline btn-sm" onClick={onReset}>🔄 Reset</button>
          <button className="btn btn-primary btn-sm" onClick={onAdd}>➕ Add Product</button>
        </div>
      </div>
    </div>
  </section>
);

export default StoreHeader;
