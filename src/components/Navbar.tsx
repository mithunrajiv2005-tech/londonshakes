'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LogOut, LayoutDashboard, ChevronDown, ShoppingBag, User } from 'lucide-react';
import { useRestaurantStore } from '@/store/restaurantStore';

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
      { to: '/contact', label: 'Contact Us' },
    ]
  },
  { to: '/gift-cards', label: 'Gift Cards' },
];

export default function Navbar({ onOpenCart }: { onOpenCart: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  const user = useRestaurantStore((state) => state.user);
  const logout = useRestaurantStore((state) => state.logout);
  const cartItems = useRestaurantStore((state) => state.cart.items);
  const restaurantInfo = useRestaurantStore((state) => state.restaurantInfo);
  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const isActive = (to: string) => pathname === to;

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: '90px',
          display: 'flex',
          alignItems: 'center',
          padding: '0 40px',
          background: scrolled
            ? 'rgba(5, 5, 5, 0.95)'
            : 'linear-gradient(180deg, rgba(5, 5, 5, 0.8) 0%, transparent 100%)',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201, 168, 76, 0.12)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ marginRight: 'auto', flexShrink: 0 }}>
          <div className="flex items-center gap-3">
            <div
              style={{
                width: '42px',
                height: '42px',
                border: '1px solid rgba(201, 168, 76, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: '3px',
                  background: 'linear-gradient(135deg, rgba(201, 168, 76, 0.12), rgba(201, 168, 76, 0.03))',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  color: 'var(--gold)',
                  position: 'relative',
                  fontWeight: 600,
                }}
              >
                L
              </span>
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  fontWeight: 400,
                  color: 'var(--cream)',
                  letterSpacing: '0.05em',
                  lineHeight: 1,
                }}
              >
                {restaurantInfo?.name || "The London Shakes"}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.52rem',
                  fontWeight: 500,
                  color: 'var(--gold)',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                }}
              >
                {restaurantInfo?.tagline ? (restaurantInfo.tagline.includes(',') ? restaurantInfo.tagline.split(',')[0] : restaurantInfo.tagline) : "★ Shakes & Waffles"}
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 mr-10">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: dropdownOpen ? 'var(--gold)' : 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '8px 0',
                    cursor: 'pointer',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {link.label} <ChevronDown size={10} />
                </button>
                {dropdownOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: 'rgba(17, 17, 17, 0.98)',
                      border: '1px solid rgba(201, 168, 76, 0.15)',
                      backdropFilter: 'blur(20px)',
                      minWidth: '180px',
                      padding: '8px 0',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.7)',
                    }}
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.to}
                        href={child.to}
                        style={{
                          display: 'block',
                          padding: '12px 20px',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.7rem',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: isActive(child.to) ? 'var(--gold)' : 'var(--text-secondary)',
                          transition: 'all 0.2s ease',
                          borderLeft: isActive(child.to) ? '2px solid var(--gold)' : '2px solid transparent',
                        }}
                        className="hover:text-cream hover:bg-[rgba(201,168,76,0.05)]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.to}
                href={link.to}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: isActive(link.to) ? 'var(--gold)' : 'var(--text-secondary)',
                  borderBottom: isActive(link.to) ? '1px solid var(--gold)' : '1px solid transparent',
                  paddingBottom: '4px',
                  transition: 'all 0.3s ease',
                }}
                className="hover:text-cream hover:border-gold"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            aria-label="Open Shopping Bag"
            style={{
              background: 'none',
              border: '1px solid rgba(201, 168, 76, 0.25)',
              color: 'var(--gold)',
              cursor: 'pointer',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              transition: 'all 0.3s ease',
            }}
            className="hover:border-gold hover:bg-[rgba(201,168,76,0.05)]"
          >
            <ShoppingBag size={15} />
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-7px',
                  right: '-7px',
                  background: 'var(--gold)',
                  color: 'var(--black)',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.62rem',
                  fontWeight: 700,
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* User Account / Membership */}
          {user ? (
            <div className="hidden md:flex items-center gap-3">
              <Link href="/account">
                <div
                  style={{
                    border: '1px solid rgba(201, 168, 76, 0.2)',
                    padding: '4px 12px',
                    fontSize: '0.65rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--gold)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(201, 168, 76, 0.05)',
                  }}
                  className="hover:border-gold transition-colors"
                >
                  <User size={12} />
                  <span>{user.name.split(' ')[0]}</span>
                </div>
              </Link>

              {user.email === 'admin@thelondon.co.uk' && (
                <Link href="/admin" aria-label="Admin Panel">
                  <button
                    style={{
                      background: 'rgba(201, 168, 76, 0.1)',
                      color: 'var(--gold)',
                      border: 'none',
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                    className="hover:bg-gold hover:text-black transition-all"
                  >
                    <LayoutDashboard size={15} />
                  </button>
                </Link>
              )}

              <button
                onClick={logout}
                aria-label="Logout"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                className="hover:text-gold transition-colors"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link href="/account" className="hidden md:flex">
              <button
                className="btn-outline"
                style={{ padding: '8px 16px', fontSize: '0.65rem', letterSpacing: '0.1em' }}
              >
                Sign In
              </button>
            </Link>
          )}

          {/* Reserve Table CTA */}
          <Link href="/reservations" className="hidden sm:inline-block">
            <button
              className="btn-gold"
              style={{ padding: '12px 24px', fontSize: '0.68rem', letterSpacing: '0.15em' }}
            >
              <span>Reserve Table</span>
            </button>
          </Link>

          {/* Burger Menu for Mobile */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--cream)',
              cursor: 'pointer',
              display: 'flex',
              padding: '8px',
            }}
            className="lg:hidden"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99,
            background: 'rgba(5, 5, 5, 0.99)',
            backdropFilter: 'blur(30px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          {/* Accent border */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '2px',
              background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
            }}
          />

          {navLinks.map((link) =>
            link.children ? (
              link.children.map((child) => (
                <Link
                  key={child.to}
                  href={child.to}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.6rem',
                    fontWeight: 300,
                    color: isActive(child.to) ? 'var(--gold)' : 'var(--cream)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {child.label}
                </Link>
              ))
            ) : (
              <Link
                key={link.to}
                href={link.to}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.6rem',
                  fontWeight: 300,
                  color: isActive(link.to) ? 'var(--gold)' : 'var(--cream)',
                  letterSpacing: '0.04em',
                }}
              >
                {link.label}
              </Link>
            )
          )}

          {/* User Signin / Account Actions for Mobile */}
          {user ? (
            <div className="flex flex-col items-center gap-4 mt-4">
              <Link
                href="/account"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                }}
              >
                Your Account ({user.name.split(' ')[0]})
              </Link>
              {user.email === 'admin@thelondon.co.uk' && (
                <Link
                  href="/admin"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.8rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--gold)',
                  }}
                >
                  Admin Panel
                </Link>
              )}
              <button
                onClick={logout}
                style={{
                  background: 'none',
                  border: 'none',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/account" className="mt-4">
              <button className="btn-outline" style={{ padding: '12px 32px' }}>
                Sign In
              </button>
            </Link>
          )}

          {/* Reserve CTA Mobile */}
          <Link href="/reservations" className="mt-4">
            <button className="btn-gold" style={{ padding: '16px 48px' }}>
              <span>Reserve a Table</span>
            </button>
          </Link>
        </div>
      )}
    </>
  );
}
