const StoreStats = ({ products, totalValue }) => {
  const avgPrice = products.length ? (products.reduce((s, p) => s + p.price, 0) / products.length).toFixed(0) : 0;
  const topRated = products.length ? Math.max(...products.map(p => p.rating)) : 0;
  const inStock = products.filter(p => p.stock > 0).length;

  return (
    <div className="stats-grid" style={{ marginBottom: '2rem' }}>
      {[
        { num: products.length, label: 'Total Products' },
        { num: `$${parseFloat(avgPrice).toLocaleString()}`, label: 'Avg Price' },
        { num: `${topRated}★`, label: 'Top Rating' },
        { num: inStock, label: 'In Stock' },
        { num: `$${Math.round(totalValue / 1000)}K+`, label: 'Inventory Value' },
      ].map(s => (
        <div key={s.label} className="stat-card">
          <div className="stat-num">{s.num}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StoreStats;
