'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Star, ChevronDown, Award } from 'lucide-react';
import { useRestaurantStore } from '@/store/restaurantStore';
import { motion } from 'framer-motion';

export default function Home() {
  const addToCart = useRestaurantStore((state) => state.addToCart);
  const menuItems = useRestaurantStore((state) => state.menuItems);
  const restaurantInfo = useRestaurantStore((state) => state.restaurantInfo);
  const chef = useRestaurantStore((state) => state.chef);
  const upcomingEvents = useRestaurantStore((state) => state.upcomingEvents);
  
  // Showcase 3 signature/best-seller items
  const featuredDishes = menuItems.filter(item => 
    ['s1', 'bg2', 'wf1'].includes(item.id)
  );

  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh', overflow: 'hidden' }}>
      
      {/* ─── Hero Section ─────────────────────────────────────────── */}
      <section 
        style={{ 
          minHeight: '100vh', 
          position: 'relative', 
          display: 'flex', 
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}
        className="hero-bg-gradient"
      >
        {/* Ambient Moving Gold Light Ring */}
        <div 
          style={{ 
            position: 'absolute', 
            inset: 0, 
            opacity: 0.03,
            backgroundImage: 'radial-gradient(var(--gold) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} 
        />
        <div className="hero-overlay" />
        
        {/* Cinematic Content */}
        <div className="container relative z-10 text-center flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="section-eyebrow"
          >
            Fine Dining & Wood-Fired Hearth
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{ 
              fontFamily: 'var(--font-display)', 
              fontSize: 'clamp(3.5rem, 8vw, 7.5rem)', 
              fontWeight: 300, 
              letterSpacing: '0.04em',
              lineHeight: 1,
              color: 'var(--cream)',
              marginBottom: '20px'
            }}
          >
            The London Shakes
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ 
              fontFamily: 'var(--font-serif)', 
              fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', 
              color: 'var(--gold)',
              fontStyle: 'italic',
              letterSpacing: '0.05em',
              maxWidth: '650px',
              marginBottom: '48px',
              lineHeight: 1.6
            }}
          >
            &ldquo;{restaurantInfo.tagline}&rdquo;
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link href="/reservations">
              <button className="btn-gold flex items-center gap-3">
                <span>Reserve a Table</span>
                <ArrowRight size={14} />
              </button>
            </Link>
            <Link href="/menu">
              <button className="btn-outline">Explore Menu</button>
            </Link>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div 
          style={{ 
            position: 'absolute', 
            bottom: '32px', 
            left: '50%', 
            transform: 'translateX(-50%)',
            color: 'var(--text-secondary)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.65rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase'
          }}
          className="relative z-10"
        >
          <span>Scroll to Discover</span>
          <ChevronDown size={14} className="animate-bounce" style={{ color: 'var(--gold)' }} />
        </div>
      </section>

      {/* ─── About Preview Section ─────────────────────────────────── */}
      <section style={{ padding: 'var(--section-padding) 0', position: 'relative' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Story text */}
            <div>
              <div className="section-eyebrow">Our Story</div>
              <h2 className="section-title">An Intimate Hearth of <em>Open Fire</em></h2>
              <div className="gold-divider-left" />
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--cream-muted)', lineHeight: 1.8, marginBottom: '24px' }}>
                {restaurantInfo.description}
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '40px' }}>
                Every element at The London Shakes is deliberate. The custom hearth burns kiln-dried cherry and ash wood, imparting delicate smokiness to our plates, while our sommelier team curates pairings from an 800-bottle glass room centered in the dining salon.
              </p>
              <Link href="/chef">
                <button className="btn-outline">Meet Chef Kapoor</button>
              </Link>
            </div>

            {/* Visual Frame */}
            <div className="relative p-6 border border-rgba(201,168,76,0.15) bg-[#0a0a0a]">
              <div 
                style={{ 
                  height: '450px',
                  background: 'linear-gradient(135deg, #120a03, #221206, #090502)',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                className="food-photo"
              >
                <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
                  <Award size={48} color="var(--gold)" className="mx-auto mb-4 animate-pulse" />
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--cream)' }}>Michelin Dining</div>
                  <div style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginTop: '8px' }}>
                    Guide Great Britain 2025
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Dishes Section ───────────────────────────────── */}
      <section style={{ padding: 'var(--section-padding) 0', background: '#080808' }}>
        <div className="container">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <div className="section-eyebrow">The Signature Selection</div>
            <h2 className="section-title">Hearth-Roasted <em>Dishes</em></h2>
            <div className="gold-divider" />
            <p className="section-subtitle mx-auto">
              A selection of our guest favourites, demonstrating the robust, smoky profiles curated from the central fire pit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((item) => (
              <div key={item.id} className="card flex flex-col justify-between h-full">
                <div>
                  {/* Visual Gradient/Photo/Image Simulation */}
                  <div 
                    className={`food-photo ${!item.image ? item.gradient : ''}`}
                    style={{ 
                      height: '240px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                  >
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <span style={{ fontSize: '3rem', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.6))' }}>
                        {item.category === 'shakes' ? '🍹' : item.category === 'burgers' ? '🍔' : '🧇'}
                      </span>
                    )}
                    {item.badge && (
                      <span 
                        style={{
                          position: 'absolute',
                          top: '16px',
                          right: '16px',
                          background: 'var(--gold)',
                          color: 'var(--black)',
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          letterSpacing: '0.15em',
                          textTransform: 'uppercase',
                          padding: '4px 10px'
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div style={{ padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '12px' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--cream)' }}>
                        {item.name}
                      </h3>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--gold)' }}>
                        ₹{item.price}
                      </span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.7, marginBottom: '24px' }}>
                      {item.description}
                    </p>
                    
                    {/* Dietary Tags */}
                    <div className="flex gap-2">
                      {item.dietary.map(d => (
                        <span key={d} className={`dietary-tag ${d}`}>{d}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ padding: '0 32px 32px' }}>
                  <button 
                    onClick={() => {
                      addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        gradient: item.gradient
                      });
                    }}
                    className="btn-outline w-full"
                    style={{ padding: '12px 0', fontSize: '0.68rem' }}
                  >
                    Add to Dining Order
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '56px' }}>
            <Link href="/menu">
              <button className="btn-gold">
                <span>View Full Menu</span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Chef Quote Section ────────────────────────────────────── */}
      <section 
        style={{ 
          padding: '140px 0', 
          background: 'linear-gradient(180deg, #080808 0%, #050505 100%)',
          position: 'relative' 
        }}
      >
        <div className="container text-center relative z-10">
          <span style={{ fontSize: '3rem', color: 'var(--gold)', fontFamily: 'serif', display: 'block', marginBottom: '24px', opacity: 0.3 }}>&ldquo;</span>
          <h3 
            style={{ 
              fontFamily: 'var(--font-serif)', 
              fontSize: 'clamp(1.5rem, 3vw, 2.3rem)', 
              color: 'var(--cream)', 
              lineHeight: 1.6, 
              maxWidth: '850px',
              margin: '0 auto 40px',
              fontStyle: 'italic',
              fontWeight: 300
            }}
          >
            {chef.philosophy}
          </h3>
          <div 
            style={{ 
              fontFamily: 'var(--font-sans)', 
              fontSize: '0.75rem', 
              letterSpacing: '0.25em', 
              textTransform: 'uppercase', 
              color: 'var(--gold)',
              fontWeight: 600
            }}
          >
            — {chef.name}, {chef.title}
          </div>
        </div>
      </section>

      {/* ─── Upcoming Culinary Events ─────────────────────────────── */}
      <section style={{ padding: 'var(--section-padding) 0', background: '#0a0a0a' }}>
        <div className="container">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <div className="section-eyebrow">Gastronomy Calendar</div>
            <h2 className="section-title">Upcoming <em>Experiences</em></h2>
            <div className="gold-divider" />
            <p className="section-subtitle mx-auto">
              Join us for highly curated evenings of rare wine flights, live artful jazz, or direct counter culinary hosting.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <div 
                key={event.id}
                style={{ 
                  background: 'var(--dark-card)',
                  border: '1px solid var(--dark-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '460px',
                  overflow: 'hidden'
                }}
                className="hover:border-gold transition-colors"
              >
                {(event.image || event.gradient) && (
                  <div 
                    style={{ 
                      height: '180px', 
                      width: '100%', 
                      position: 'relative', 
                      background: !event.image ? event.gradient : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                      borderBottom: '1px solid var(--dark-border-2)'
                    }}
                  >
                    {event.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img 
                        src={event.image} 
                        alt={event.title} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <span style={{ fontSize: '3rem', opacity: 0.15 }}>📅</span>
                    )}
                  </div>
                )}
                <div style={{ padding: '32px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--gold)', fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>
                      <Calendar size={14} />
                      <span>{event.date}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--cream)', marginBottom: '8px' }}>
                      {event.title}
                    </h3>
                    <div style={{ fontFamily: 'var(--font-serif)', color: 'var(--gold)', fontSize: '0.85rem', fontStyle: 'italic', marginBottom: '16px' }}>
                      {event.subtitle}
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: 1.6, marginBottom: '20px' }}>
                      {event.description}
                    </p>
                  </div>
                  
                  <div style={{ borderTop: '1px solid var(--dark-border-2)', paddingTop: '16px' }}>
                    <div className="flex justify-between items-center text-xs mb-4">
                      <span style={{ color: 'var(--text-secondary)' }}>Tickets: {event.price}</span>
                      <span style={{ color: 'var(--gold)' }}>{event.capacity}</span>
                    </div>
                    <Link href="/reservations">
                      <button className="btn-outline w-full" style={{ padding: '10px 0', fontSize: '0.68rem' }}>
                        Book Seat
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Instagram Vault Grid ─────────────────────────────────── */}
      <section style={{ padding: 'var(--section-padding) 0', background: 'var(--black)', borderTop: '1px solid rgba(201,168,76,0.08)' }}>
        <div className="container">
          <div className="text-center max-w-[700px] mx-auto mb-16">
            <div className="section-eyebrow">Visual Moments</div>
            <h2 className="section-title">The Instagram <em>Journal</em></h2>
            <div className="gold-divider" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {restaurantInfo.instagram.map((item: any) => (
              <div 
                key={item.id}
                className="instagram-cell aspect-square flex items-center justify-center relative group overflow-hidden"
                style={{ 
                  background: !item.image ? item.gradient : 'none',
                  border: '1px solid var(--dark-border)'
                }}
              >
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img 
                    src={item.image} 
                    alt={item.caption} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <span style={{ fontSize: '1.8rem', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.5))' }}>📷</span>
                )}
                {/* Hover overlay details */}
                <div 
                  className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center p-4 text-center transition-all duration-300"
                >
                  <p style={{ color: 'var(--gold)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Instagram
                  </p>
                  <p style={{ color: 'var(--cream)', fontSize: '0.75rem', lineHeight: 1.5 }}>
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
