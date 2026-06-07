import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid #1a1a1a', padding: '80px 0 40px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 48, marginBottom: 64 }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--gold)', marginBottom: 4 }}>London Shakes</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 20 }}>Premium Milkshakes Since 2020</div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.8, fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>
              Crafting extraordinary milkshake experiences with the finest ingredients, inspired by the grandeur of London.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <button key={i} style={{ background: '#1a1a1a', border: '1px solid #222', color: 'var(--text-secondary)', cursor: 'pointer', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#222'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24 }}>Quick Links</div>
            {[{ to: '/', label: 'Home' }, { to: '/menu', label: 'Menu' }, { to: '/reservation', label: 'Reserve a Table' }, { to: '/order', label: 'Order Online' }, { to: '/contact', label: 'Contact Us' }].map(l => (
              <Link key={l.to} to={l.to} style={{ display: 'block', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.85rem', marginBottom: 12, fontFamily: 'var(--font-sans)', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24 }}>Visit Us</div>
            {[
              { Icon: MapPin, text: '12 Royal Exchange, Connaught Place, New Delhi — 110001' },
              { Icon: Phone, text: '+91 98765 43210' },
              { Icon: Mail, text: 'hello@londonshakes.in' },
            ].map(({ Icon, text }, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'flex-start' }}>
                <Icon size={14} style={{ color: 'var(--gold)', marginTop: 3, flexShrink: 0 }} />
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>{text}</span>
              </div>
            ))}
          </div>

          {/* Hours */}
          <div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24 }}>Opening Hours</div>
            {[
              { day: 'Monday — Friday', hours: '11:00 — 22:00' },
              { day: 'Saturday', hours: '10:00 — 23:00' },
              { day: 'Sunday', hours: '11:00 — 21:00' },
            ].map(({ day, hours }) => (
              <div key={day} style={{ marginBottom: 12 }}>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{day}</div>
                <div style={{ color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 600 }}>{hours}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', fontFamily: 'var(--font-sans)' }}>
            © {new Date().getFullYear()} London Shakes. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(l => (
              <a key={l} href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.75rem', fontFamily: 'var(--font-sans)' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}