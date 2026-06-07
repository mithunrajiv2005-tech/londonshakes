'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRestaurantStore } from '@/store/restaurantStore';
import toast from 'react-hot-toast';

export default function Footer() {
  const [email, setEmail] = useState('');
  const restaurantInfo = useRestaurantStore((state) => state.restaurantInfo);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Thank you for subscribing to our Gastronomy Club!');
    setEmail('');
  };

  return (
    <footer
      style={{
        background: 'var(--black)',
        borderTop: '1px solid rgba(201, 168, 76, 0.15)',
        padding: '100px 0 60px',
        color: 'var(--text-secondary)',
        fontSize: '0.88rem',
      }}
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  border: '1px solid rgba(201, 168, 76, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1rem',
                    color: 'var(--gold)',
                    fontWeight: 600,
                  }}
                >
                  L
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  color: 'var(--cream)',
                  letterSpacing: '0.05em',
                }}
              >
                The London Shakes
              </span>
            </div>
            <p style={{ lineHeight: 1.8, marginBottom: 24, fontSize: '0.85rem' }}>
              {restaurantInfo.description}
            </p>
            <div style={{ display: 'flex', gap: 16 }}>
              {['Instagram', 'Facebook', 'X / Twitter'].map((social) => (
                <a
                  key={social}
                  href="#"
                  style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    color: 'var(--gold)',
                    transition: 'color 0.3s',
                  }}
                  className="hover:text-cream"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--cream)',
                marginBottom: 24,
              }}
            >
              Opening Hours
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.82rem' }}>
              {restaurantInfo.hours.map((h) => (
                <div key={h.days} style={{ borderBottom: '1px solid #141414', paddingBottom: 8 }}>
                  <div style={{ color: 'var(--cream)', fontWeight: 500 }}>{h.days}</div>
                  <div style={{ color: 'var(--text-secondary)', marginTop: 2, fontSize: '0.78rem' }}>
                    Lunch: {h.lunch} · Dinner: {h.dinner}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--cream)',
                marginBottom: 24,
              }}
            >
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.82rem', lineHeight: 1.8 }}>
              <div>
                <div style={{ color: 'var(--cream)', fontWeight: 500 }}>Address</div>
                <div>{restaurantInfo.location.fullAddress}</div>
              </div>
              <div style={{ marginTop: 8 }}>
                <div style={{ color: 'var(--cream)', fontWeight: 500 }}>Enquiries</div>
                <div>Phone: {restaurantInfo.contact.phone}</div>
                <div>Email: {restaurantInfo.contact.email}</div>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--cream)',
                marginBottom: 24,
              }}
            >
              Gastronomy Club
            </h4>
            <p style={{ lineHeight: 1.8, marginBottom: 20, fontSize: '0.85rem' }}>
              Receive exclusive invites to wine dinners, seasonal menu changes, and recipe notes from Chef Arjun.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(10, 10, 10, 0.9)',
                  border: '1px solid var(--dark-border-2)',
                  fontSize: '0.8rem',
                }}
              />
              <button
                type="submit"
                className="btn-gold"
                style={{ width: '100%', padding: '12px 20px', fontSize: '0.68rem' }}
              >
                <span>Subscribe</span>
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div
          style={{
            borderTop: '1px solid rgba(201, 168, 76, 0.08)',
            paddingTop: '40px',
            fontSize: '0.75rem',
            letterSpacing: '0.05em',
          }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left"
        >
          <div>
            © {new Date().getFullYear()} The London Shakes Restaurant. All Rights Reserved. Inspired by Girl & The Goat.
          </div>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-cream transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-cream transition-colors">Terms of Service</Link>
            <a href="/admin" className="hover:text-cream transition-colors">Admin Dashboard</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
