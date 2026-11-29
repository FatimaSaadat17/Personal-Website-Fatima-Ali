import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TeaDrawing } from './PortfolioDetails';

const navLinks = [
  { href: '#disk-projects', label: 'Work' },
  { href: '#disk-greetings', label: 'Guestbook' },
  { href: '#disk-music', label: 'Music' }
];

export default function Navbar({ name, onNavigate, onOpenProfile, onHover }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function followLink() {
    setMenuOpen(false);
    onNavigate();
  }

  function openProfile(event) {
    setMenuOpen(false);
    onOpenProfile(event);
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
          <button type="button" className="nav-contact" aria-haspopup="dialog" aria-controls="profile-file" onClick={openProfile} onMouseEnter={onHover}>
            About &amp; contact
          </button>
        </nav>
      </div>
    </header>
  );
}
