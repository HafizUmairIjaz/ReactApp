import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const links = [
    { to: '/', label: '🏠 Home', short: 'Home' },
    { to: '/store', label: '🛒 Store', short: 'Store' },
    { to: '/about', label: '👥 About', short: 'About' },
    { to: '/contact', label: '📬 Contact', short: 'Contact' },
    { to: '/signin', label: '🔑 Sign In', short: 'Sign In' },
    { to: '/signup', label: '✨ Sign Up', short: 'Sign Up' },
  ];

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="nav-brand">
          <div className="nav-logo">⚡</div>
          <span className="nav-title">DEVHUB</span>
        </Link>
        <ul className="nav-links">
          {links.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={isActive(l.to)}>{l.short}</Link>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button className="theme-btn" onClick={toggleTheme}>
            <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
          <button className="hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <nav className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.to} to={l.to} className={isActive(l.to)} onClick={() => setMobileOpen(false)}>
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
};

export default Navbar;
