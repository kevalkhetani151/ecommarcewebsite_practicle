import { useState } from 'react';
import { Product } from '../../types';
import { useCart } from '../../hooks/useCart';
import './ProductCard.css';

interface Props { product: Product; }

const Stars = ({ rating }: { rating: number }) => (
  <div className="stars">
    {[1,2,3,4,5].map(i => (
      <span key={i} className={`star ${i <= Math.round(rating) ? 'filled' : 'empty'}`}>★</span>
    ))}
  </div>
);

export const ProductCard = ({ product }: Props) => {
  const { add, isInCart, getQty, remove } = useCart();
  const [imgLoaded, setImgLoaded] = useState(false);
  const inCart = isInCart(product.id);
  const qty = getQty(product.id);
  const disc = Math.round(product.price * (1 + product.discountPercentage / 100));

  return (
    <article className="product-card fade-in">
      <div className="product-image-wrap">
        {!imgLoaded && <div className="skeleton" style={{ position: 'absolute', inset: 0 }} />}
        <img
          src={product.thumbnail} alt={product.title}
          className={`product-image ${imgLoaded ? 'loaded' : ''}`}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
        />
        {product.discountPercentage > 0 && (
          <span className="discount-badge">-{Math.round(product.discountPercentage)}%</span>
        )}
        <div className="product-overlay">
          <span className="product-brand">{product.brand || product.category}</span>
        </div>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <Stars rating={product.rating} />
          <span className="product-rating-text">{product.rating.toFixed(1)}</span>
        </div>
        <h3 className="product-title" title={product.title}>{product.title}</h3>
        <div className="product-pricing">
          <span className="product-price">${product.price.toFixed(2)}</span>
          {product.discountPercentage > 0 && (
            <span className="product-original">${disc.toFixed(2)}</span>
          )}
        </div>

        {inCart ? (
          <div className="cart-controls">
            <button className="qty-btn" onClick={() => remove(product.id)} aria-label="Remove from cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M19 6l-1 14H6L5 6M9 6V4h6v2"/>
              </svg>
            </button>
            <span className="qty-display">In Cart ({qty})</span>
          </div>
        ) : (
          <button className="add-to-cart-btn" onClick={() => add(product)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add to Cart
          </button>
        )}
      </div>
    </article>
  );
};
