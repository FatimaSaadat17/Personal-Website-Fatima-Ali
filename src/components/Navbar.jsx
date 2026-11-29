import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TeaDrawing } from './PortfolioDetails';

const navLinks = [
  { href: '#disk-projects', label: 'Work' },
  { href: '#disk-about', label: 'About' },
  { href: '#disk-greetings', label: 'Guestbook' },
  { href: '#disk-music', label: 'Music' }
];

export default function Navbar({ name, onNavigate, onHover }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function followLink() {
    setMenuOpen(false);
    onNavigate();
  }

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      document.getElementById('navigation-toggle')?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <div className="site-shell header-inner">
        <a className="wordmark" href="#top" onClick={followLink}>
          <TeaDrawing className="wordmark-icon" />
          <span>{name}<span className="wordmark-period">.</span></span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          id="navigation-toggle"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          Menu
        </button>

        <nav id="primary-navigation" className={'site-nav' + (menuOpen ? ' is-open' : '')} aria-label="Main navigation">
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={followLink} onMouseEnter={onHover}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={followLink} onMouseEnter={onHover}>Get in touch</a>
        </nav>
      </div>
    </header>
  );
}
