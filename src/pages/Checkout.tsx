import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import './Checkout.css';

export const Checkout = () => {
  const { user } = useAuth();
  const { items, totalItems, totalPrice, remove, update, clear } = useCart();
  const [ordered, setOrdered] = useState(false);

  if (!user) return <Navigate to="/login" replace />;
  if (ordered) return (
    <div className="order-success">
      <div className="success-icon">✓</div>
      <h2>Order Placed!</h2>
      <p>Thank you, {user.firstName}. Your order has been confirmed.</p>
      <div className="success-details">
        <span>{totalItems} items</span>
        <span>•</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
      <Link to="/" className="btn btn-primary" onClick={clear}>Continue Shopping</Link>
    </div>
  );

  if (items.length === 0) return (
    <div className="container">
      <div className="empty-state" style={{ marginTop: 80 }}>
        <div className="empty-state-icon">🛍️</div>
        <h3>Your cart is empty</h3>
        <p>Add some products to your cart before checking out.</p>
        <Link to="/" className="btn btn-primary">Browse Products</Link>
      </div>
    </div>
  );

  const savings = items.reduce((sum, i) => sum + (i.price * i.discountPercentage / 100) * i.quantity, 0);
  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + shipping + tax;

  return (
    <main className="checkout-page">
      <div className="container">
        <div className="checkout-header">
          <Link to="/" className="back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
            Continue Shopping
          </Link>
          <h1>Checkout</h1>
          <span className="item-count">{totalItems} {totalItems === 1 ? 'item' : 'items'}</span>
        </div>

        <div className="checkout-grid">
          <div className="cart-items-section">
            <div className="section-head">
              <h2>Order Summary</h2>
              <button className="clear-btn" onClick={clear}>Clear all</button>
            </div>

            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item fade-in">
                  <div className="cart-item-img">
                    <img src={item.thumbnail} alt={item.title} loading="lazy" />
                  </div>
                  <div className="cart-item-info">
                    <span className="cart-item-category">{item.category}</span>
                    <h3 className="cart-item-title">{item.title}</h3>
                    <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                  </div>
                  <div className="cart-item-actions">
                    <div className="qty-ctrl">
                      <button className="qty-btn-sm" onClick={() => update(item.id, item.quantity - 1)} aria-label="Decrease">−</button>
                      <span className="qty-val">{item.quantity}</span>
                      <button className="qty-btn-sm" onClick={() => update(item.id, item.quantity + 1)} aria-label="Increase">+</button>
                    </div>
                    <div className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</div>
                    <button className="remove-btn" onClick={() => remove(item.id)} aria-label="Remove">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-summary-section">
            <div className="summary-card">
              <h2>Price Details</h2>
              <div className="summary-rows">
                <div className="summary-row">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                {savings > 0 && (
                  <div className="summary-row savings">
                    <span>You Save</span>
                    <span>−${savings.toFixed(2)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="free-ship">Free</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>
              {totalPrice <= 100 && (
                <div className="free-ship-notice">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Add ${(100 - totalPrice).toFixed(2)} more for free shipping!
                </div>
              )}
              <div className="summary-total">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>

              <div className="checkout-user">
                <img src={user.image} alt={user.firstName} className="checkout-avatar" />
                <div>
                  <div className="checkout-name">{user.firstName} {user.lastName}</div>
                  <div className="checkout-email">{user.email}</div>
                </div>
              </div>

              <button className="place-order-btn" onClick={() => setOrdered(true)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                Place Order · ${grandTotal.toFixed(2)}
              </button>

              <div className="secure-badge">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Secure & encrypted checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
