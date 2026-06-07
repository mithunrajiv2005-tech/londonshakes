import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { menuItems, testimonials } from '../data/menu';

const featuredShakes = menuItems.filter(i => ['s1', 's3', 'p1', 'c1'].includes(i.id));

function HeroSection() {
  const [activeShake, setActiveShake] = useState(0);
  const shakes = [
    { emoji: '🥛', name: 'The Westminster', subtitle: 'Velvety & Golden', bg: 'radial-gradient(ellipse at 60% 40%, rgba(201,168,76,0.15) 0%, transparent 70%)' },
    { emoji: '🍫', name: 'Dark Knight', subtitle: 'Rich & Mysterious', bg: 'radial-gradient(ellipse at 40% 60%, rgba(44,24,16,0.6) 0%, transparent 70%)' },
    { emoji: '💎', name: 'Crown Jewel', subtitle: 'Pure Luxury', bg: 'radial-gradient(ellipse at 60% 30%, rgba(201,168,76,0.2) 0%, transparent 70%)' },
  ];

  useEffect(() => {
    const t = setInterval(() => setActiveShake(a => (a + 1) % shakes.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'var(--dark-bg)' }}>
      {/* Ambient bg */}
      <div style={{ position: 'absolute', inset: 0, transition: 'all 1.5s ease', background: shakes[activeShake].bg }} />
      
      {/* Gold grid lines */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: 'linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
        {/* Left */}
        <div>
          <div className="section-label" style={{ justifyContent: 'flex-start' }}>
            Luxury London Milkshakes
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', fontWeight: 900, lineHeight: 1.05, color: 'var(--text-primary)', marginBottom: 24 }}>
            Premium<br/>Shakes,<br/><span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>London Style</span>
          </h1>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.8, maxWidth: 420, marginBottom: 40 }}>
            Indulge in handcrafted milkshakes made with the world's finest ingredients. Every sip is a journey through London's most elegant flavours.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/menu">
              <button className="btn-gold" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span>Order Now</span>
                <ArrowRight size={16} />
              </button>
            </Link>
            <Link to="/reservation">
              <button className="btn-outline">Reserve a Table</button>
            </Link>
          </div>
          <div style={{ display: 'flex', gap: 48, marginTop: 56, paddingTop: 40, borderTop: '1px solid #1a1a1a' }}>
            {[['50+', 'Signature Recipes'], ['4.9★', 'Customer Rating'], ['3', 'London Locations']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold)', fontWeight: 700 }}>{n}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Shake Display */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
          <div style={{
            width: 300, height: 300, position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {/* Outer ring */}
            <div style={{
              position: 'absolute', inset: 0, border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: '50%', animation: 'spin 20s linear infinite'
            }} />
            <div style={{
              position: 'absolute', inset: 20, border: '1px solid rgba(201,168,76,0.1)',
              borderRadius: '50%', animation: 'spin 15s linear infinite reverse'
            }} />
            {/* Emoji */}
            <div style={{
              fontSize: '8rem', transition: 'all 0.6s ease',
              animation: 'float 4s ease-in-out infinite',
              filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))'
            }}>
              {shakes[activeShake].emoji}
            </div>
          </div>

          {/* Shake name */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--cream)', marginBottom: 4, transition: 'all 0.5s' }}>
              {shakes[activeShake].name}
            </div>
            <div style={{ color: 'var(--gold)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              {shakes[activeShake].subtitle}
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: 'flex', gap: 8 }}>
            {shakes.map((_, i) => (
              <button key={i} onClick={() => setActiveShake(i)} style={{
                width: i === activeShake ? 24 : 8, height: 8,
                background: i === activeShake ? 'var(--gold)' : '#333',
                border: 'none', cursor: 'pointer', transition: 'all 0.3s'
              }} />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
        Scroll to Explore
        <ChevronDown size={16} style={{ animation: 'float 2s ease-in-out infinite' }} />
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}

function FeaturedSection() {
  const { addItem } = useCart();
  return (
    <section style={{ padding: '120px 0', background: 'var(--dark-bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Our Finest</div>
          <h2 className="section-title">Featured Shakes</h2>
          <div className="gold-divider" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {featuredShakes.map((item, idx) => (
            <div key={item.id} className="card" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div style={{ height: 200, background: 'linear-gradient(135deg, #1a1a1a, #111)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', position: 'relative' }}>
                {item.emoji}
                {item.badge && (
                  <span style={{ position: 'absolute', top: 16, right: 16, background: 'var(--gold)', color: 'var(--black)', padding: '4px 10px', fontSize: '0.65rem', letterSpacing: '0.1em', fontWeight: 700, textTransform: 'uppercase' }}>
                    {item.badge}
                  </span>
                )}
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 8 }}>{item.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', lineHeight: 1.7, marginBottom: 20 }}>{item.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)' }}>₹{item.price}</span>
                  <button className="btn-gold" style={{ padding: '10px 20px', fontSize: '0.75rem' }} onClick={() => addItem(item)}>
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link to="/menu"><button className="btn-outline">View Full Menu</button></Link>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section style={{ padding: '120px 0', background: '#080808' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>What They Say</div>
          <h2 className="section-title">Guest Reviews</h2>
          <div className="gold-divider" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {testimonials.map((t) => (
            <div key={t.id} style={{ background: '#111', border: '1px solid #1a1a1a', padding: 32, position: 'relative' }}>
              <div style={{ color: 'var(--gold)', fontSize: '2rem', fontFamily: 'serif', lineHeight: 0.5, marginBottom: 20, opacity: 0.4 }}>"</div>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24 }}>{t.review}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--black)', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--cream)', fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{t.role}</div>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 2 }}>
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={12} fill="var(--gold)" color="var(--gold)" />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section style={{ padding: '120px 0', background: 'linear-gradient(135deg, #0a0a0a 0%, var(--brown) 50%, #0a0a0a 100%)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.1) 0%, transparent 60%)' }} />
      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div className="section-label" style={{ justifyContent: 'center' }}>Begin Your Journey</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--cream)', marginBottom: 20, fontWeight: 700 }}>
          A Table Awaits You
        </h2>
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto 48px', lineHeight: 1.8 }}>
          Reserve your spot at London's most celebrated milkshake experience. Elegance served in every glass.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/reservation"><button className="btn-gold"><span>Reserve a Table</span></button></Link>
          <Link to="/order"><button className="btn-outline">Order for Delivery</button></Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}