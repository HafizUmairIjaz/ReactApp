import { Link } from 'react-router-dom';

const ProductCard = ({ product, onEdit, onDelete, showActions = false }) => {
  const stars = '★'.repeat(Math.floor(product.rating));
  const reviewCount = Math.floor(Math.abs(product.id * 137 + 100) % 400 + 100);

  return (
    <div className="product-card">
      <div className="product-img">
        <span>{product.image}</span>
        {product.featured && <div className="product-badge">Featured</div>}
      </div>
      <div className="product-body">
        <div className="product-category">{product.category}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.description.slice(0, 85)}...</div>
        <div className="product-rating">
          <span className="stars">{stars}</span>
          <span className="rating-num">{product.rating}</span>
          <span className="rating-count">({reviewCount})</span>
        </div>
      </div>
      <div className="product-footer">
        <div className="product-price">
          ${product.price.toLocaleString()} <span>USD</span>
        </div>
        <div className="product-actions">
          {showActions ? (
            <>
              <button className="btn btn-sm btn-outline" onClick={() => onEdit(product)}>✏️</button>
              <button className="btn btn-sm btn-danger" onClick={() => onDelete(product.id)}>🗑️</button>
            </>
          ) : (
            <Link to="/store" className="btn btn-primary btn-sm">View</Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
