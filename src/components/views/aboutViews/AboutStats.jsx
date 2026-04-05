const AboutStats = () => (
  <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '3rem 0' }}>
    <div className="container">
      <div className="stats-grid">
        {[
          { num: '50K+', label: 'Happy Customers' },
          { num: '500+', label: 'Products Listed' },
          { num: '4.9★', label: 'Average Rating' },
          { num: '6', label: 'Years in Business' },
          { num: '24/7', label: 'Customer Support' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutStats;
