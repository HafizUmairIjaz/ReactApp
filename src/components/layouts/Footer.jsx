import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="nav-brand">
            <div className="nav-logo">⚡</div>
            <span className="nav-title">DEVHUB</span>
          </Link>
          <p>Your next-gen tech marketplace. Explore cutting-edge gadgets, laptops, phones, audio gear, and more. We deliver the future to your door.</p>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><Link to="/store">All Products</Link></li>
            <li><Link to="/store">Laptops</Link></li>
            <li><Link to="/store">Phones</Link></li>
            <li><Link to="/store">Gaming</Link></li>
            <li><Link to="/store">Audio</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#press">Press</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Account</h4>
          <ul>
            <li><Link to="/signin">Sign In</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><a href="#orders">Orders</a></li>
            <li><a href="#wishlist">Wishlist</a></li>
            <li><a href="#support">Support</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 DevHub. All rights reserved.</span>
        <span>Built with ⚡ for Web Engineering Assignment</span>
      </div>
    </div>
  </footer>
);

export default Footer;
