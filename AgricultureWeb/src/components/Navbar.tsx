
import React, { useState, useEffect } from 'react';
import type { ViewType } from '../App';

interface NavbarProps {
  onNavigate: (page: ViewType) => void;
  currentView: string;
  cartCount: number;
}

const CartIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
);
const MenuIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);
const CloseIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
);

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView, cartCount }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Projects', id: 'projects' },
    { name: 'News', id: 'news' },
    { name: 'Shop', id: 'shop' },
    { name: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (['home', 'about', 'services', 'projects', 'news', 'shop', 'contact'].includes(id)) {
      onNavigate(id as ViewType);
    } else {
      onNavigate('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''} style={{ position: scrolled ? 'fixed' : 'absolute', background: scrolled ? 'var(--dark)' : 'transparent' }}>
        <div className="container flex-between">
          <div className="flex" style={{ flex: 1 }}>
            <div className="badge-yellow desktop-only">Gardening</div>
            <div className="flex" style={{gap: '12px', cursor: 'pointer'}} onClick={(e) => handleNavClick(e, 'home')}>
              <div style={{
                background: 'var(--primary)', 
                width: '42px', 
                height: '42px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: 'white', 
                fontWeight: '900'
              }}>A</div>
              <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'white' }}>Agrios</span>
            </div>
          </div>

          <div className="flex-center desktop-only" style={{ flex: 2 }}>
            <ul className="nav-links">
              {menuItems.map(item => (
                <li key={item.id}>
                  <a 
                    href={`#${item.id}`} 
                    onClick={(e) => handleNavClick(e, item.id)}
                    style={{ color: (currentView === item.id) ? 'var(--primary)' : 'white' }}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex" style={{ gap: '22px', flex: 1, justifyContent: 'flex-end', color: 'white' }}>
            <div 
              style={{cursor: 'pointer', position: 'relative'}} 
              className="flex-center"
              onClick={() => onNavigate('cart')}
            >
              <CartIcon />
              {cartCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'var(--primary)',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: '900',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid var(--dark)'
                }}>
                  {cartCount}
                </div>
              )}
            </div>
            <div 
              style={{cursor: 'pointer'}} 
              onClick={() => setMobileOpen(true)}
              className="mobile-toggle"
            >
              <MenuIcon />
            </div>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`}>
        <div 
          onClick={() => setMobileOpen(false)} 
          style={{ position: 'absolute', top: '30px', right: '30px', cursor: 'pointer', color: 'white' }}
        >
          <CloseIcon />
        </div>
        <ul className="mobile-menu-links">
          {menuItems.map(item => (
            <li key={item.id} onClick={() => { setMobileOpen(false); onNavigate(item.id as any); }}>
              <a href={`#${item.id}`}>{item.name}</a>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .desktop-only { display: flex; }
        .mobile-toggle { display: none; }
        @media (max-width: 991px) {
          .desktop-only { display: none; }
          .mobile-toggle { display: flex; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
