import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard, ChevronDown, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/private-events', label: 'Private Events' },
  { to: '/gallery', label: 'Gallery' },
  {
    label: 'Our Story',
    children: [
      { to: '/chef', label: 'Meet the Chef' },
      { to: '/our-story', label: 'Our Story' },
    ]
  },
  { to: '/gift-cards', label: 'Gift Cards' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [dropdown, setDropdown]       = useState(null);
  const { user, logout }              = useAuth();
  const { count, setIsOpen }          = useCart();
  const location                      = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdown(null);
  }, [location]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (to) => location.pathname === to;

  return (
    <>
      {/* ─── Main Nav ─────────────────────────────────────────── */}
      <nav
        id="main-nav"
        role="navigation"
        aria-label="Main Navigation"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          height: 90,
          display: 'flex', alignItems: 'center',
          padding: '0 40px',
          background: scrolled
            ? 'rgba(5, 5, 5, 0.96)'
            : 'linear-gradient(180deg, rgba(5,5,5,0.85) 0%, transparent 100%)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.12)' : 'none',
          transition: 'all 0.5s ease',
        }}
      >
        {/* ─── Logo ─────────────────────────────────────────── */}
        <Link
          to="/"
          aria-label="The London Restaurant — Home"
          style={{ textDecoration: 'none', flexShrink: 0, marginRight: 'auto' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44,
              border: '1px solid rgba(201,168,76,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute', inset: 4,
                background: 'linear-gradient(135deg, rgba(201,168,76,0.1), rgba(201,168,76,0.05))',
              }} />
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                color: 'var(--gold)',
                position: 'relative',
                lineHeight: 1,
              }}>L</span>
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                fontWeight: 400,
                color: 'var(--cream)',
                letterSpacing: '0.06em',
                lineHeight: 1,
              }}>
                The London
              </div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.55rem',
                fontWeight: 500,
                color: 'var(--gold)',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                marginTop: 4,
              }}>
                ★ Michelin Star Restaurant
              </div>
            </div>
          </div>
        </Link>

        {/* ─── Desktop Links ────────────────────────────────── */}
        <div
          className="desktop-only"
          style={{ display: 'flex', alignItems: 'center', gap: 32, marginRight: 40 }}
        >
          {navLinks.map((link) =>
            link.children ? (
              // Dropdown link
              <div
                key={link.label}
                style={{ position: 'relative' }}
                onMouseEnter={() => setDropdown(link.label)}
                onMouseLeave={() => setDropdown(null)}
              >
                <button
                  aria-haspopup="true"
                  aria-expanded={dropdown === link.label}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem', fontWeight: 500,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                    display: 'flex', alignItems: 'center', gap: 4,
                    padding: '4px 0',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  {link.label}
                  <ChevronDown size={12} />
                </button>

                {/* Dropdown menu */}
                {dropdown === link.label && (
                  <div style={{
                    position: 'absolute', top: '100%', left: '50%',
                    transform: 'translateX(-50%)',
                    marginTop: 12,
                    background: 'rgba(10,10,10,0.97)',
                    border: '1px solid rgba(201,168,76,0.15)',
                    backdropFilter: 'blur(20px)',
                    minWidth: 200,
                    padding: '8px 0',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
                    animation: 'fadeInUp 0.2s ease-out',
                  }}>
                    {link.children.map(child => (
                      <Link
                        key={child.to}
                        to={child.to}
                        style={{
                          display: 'block',
                          padding: '12px 24px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.72rem',
                          fontWeight: 400,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: isActive(child.to) ? 'var(--gold)' : 'var(--text-secondary)',
                          textDecoration: 'none',
                          transition: 'all 0.2s ease',
                          borderLeft: isActive(child.to) ? '1px solid var(--gold)' : '1px solid transparent',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.color = 'var(--gold)';
                          e.currentTarget.style.paddingLeft = '30px';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.color = isActive(child.to) ? 'var(--gold)' : 'var(--text-secondary)';
                          e.currentTarget.style.paddingLeft = '24px';
                        }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              // Regular link
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive(link.to) ? 'page' : undefined}
                className={`nav-link${isActive(link.to) ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* ─── Right Actions ────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Cart */}
          <button
            id="cart-btn"
            aria-label={`Cart — ${count} items`}
            onClick={() => setIsOpen(true)}
            style={{
              background: 'none',
              border: '1px solid rgba(201,168,76,0.25)',
              color: 'var(--gold)',
              cursor: 'pointer',
              width: 40, height: 40,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
              transition: 'border-color 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.25)'}
          >
            <ShoppingBag size={16} />
            {count > 0 && (
              <span style={{
                position: 'absolute', top: -8, right: -8,
                background: 'var(--gold)', color: 'var(--black)',
                width: 18, height: 18,
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.6rem', fontWeight: 700,
              }}>{count}</span>
            )}
          </button>

          {/* Admin */}
          {user?.email === 'admin@thelondon.in' && (
            <Link
              to="/admin"
              aria-label="Admin Dashboard"
              style={{ color: 'var(--text-secondary)', display: 'flex', transition: 'color 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <LayoutDashboard size={18} />
            </Link>
          )}

          {/* Logout */}
          {user && (
            <button
              onClick={logout}
              aria-label="Sign out"
              style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', transition: 'color 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <LogOut size={17} />
            </button>
          )}

          {/* Reserve CTA */}
          <Link to="/reservations" className="desktop-only">
            <button
              id="nav-reserve-btn"
              className="btn-gold"
              style={{ padding: '12px 28px', fontSize: '0.68rem' }}
            >
              <span>Reserve Table</span>
            </button>
          </Link>

          {/* Mobile Burger */}
          <button
            id="mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(o => !o)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-primary)', display: 'none', padding: 8,
            }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ─── Mobile Overlay Menu ──────────────────────────────── */}
      <div
        id="mobile-nav"
        aria-hidden={!mobileOpen}
        style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: 'rgba(5,5,5,0.98)',
          backdropFilter: 'blur(30px)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 0,
          transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.5s cubic-bezier(0.77, 0, 0.175, 1)',
        }}
      >
        {/* Gold top bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: 2,
          background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
        }} />

        {navLinks.map((link, idx) =>
          link.children ? (
            link.children.map(child => (
              <Link
                key={child.to}
                to={child.to}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 5vw, 2.4rem)',
                  fontWeight: 300,
                  color: isActive(child.to) ? 'var(--gold)' : 'var(--cream)',
                  textDecoration: 'none',
                  padding: '14px 0',
                  letterSpacing: '0.04em',
                  opacity: mobileOpen ? 1 : 0,
                  transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.5s ease ${idx * 0.06 + 0.15}s`,
                }}
              >
                {child.label}
              </Link>
            ))
          ) : (
            <Link
              key={link.to}
              to={link.to}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 5vw, 2.4rem)',
                fontWeight: 300,
                color: isActive(link.to) ? 'var(--gold)' : 'var(--cream)',
                textDecoration: 'none',
                padding: '14px 0',
                letterSpacing: '0.04em',
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s ease ${idx * 0.06 + 0.15}s`,
              }}
            >
              {link.label}
            </Link>
          )
        )}

        {/* Mobile Reserve CTA */}
        <div style={{
          marginTop: 40,
          opacity: mobileOpen ? 1 : 0,
          transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.5s ease 0.6s',
        }}>
          <Link to="/reservations">
            <button className="btn-gold" style={{ padding: '16px 48px' }}>
              <span>Reserve a Table</span>
            </button>
          </Link>
        </div>

        {/* Bottom info */}
        <div style={{
          position: 'absolute', bottom: 40,
          fontFamily: 'var(--font-sans)',
          fontSize: '0.65rem',
          letterSpacing: '0.2em',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          textAlign: 'center',
        }}>
          12 Royal Exchange, Connaught Place · +91 98765 43210
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .desktop-only { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}