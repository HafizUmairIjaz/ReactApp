const StoreFilters = ({ filters, setFilters, categories, sortOptions }) => {
  const set = (key, val) => setFilters(f => ({ ...f, [key]: val }));

  return (
    <div className="filters-bar">
      <div className="search-wrapper">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input className="search-input" placeholder="Search products..." value={filters.search} onChange={e => set('search', e.target.value)} />
      </div>
      <div className="filter-chips">
        {categories.map(cat => (
          <button key={cat} className={`chip ${filters.category === cat ? 'active' : ''}`} onClick={() => set('category', cat)}>{cat}</button>
        ))}
      </div>
      <select className="form-control" style={{ width: 'auto', minWidth: 170 }} value={filters.sort} onChange={e => set('sort', e.target.value)}>
        {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <select className="form-control" style={{ width: 'auto', minWidth: 140 }} value={filters.stock} onChange={e => set('stock', e.target.value)}>
        <option value="all">All Stock</option>
        <option value="instock">In Stock</option>
        <option value="low">Low Stock</option>
      </select>
    </div>
  );
};

export default StoreFilters;
