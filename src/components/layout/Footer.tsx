import './Footer.css';

export const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-brand">
        <span className="footer-logo">◆ LUXE</span>
        <p>Premium products for discerning taste.</p>
      </div>
      <div className="footer-copy">© {new Date().getFullYear()} Luxe Shop. All rights reserved.</div>
    </div>
  </footer>
);
