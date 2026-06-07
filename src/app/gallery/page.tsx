'use client';

import React, { useState } from 'react';
import { X, Search, Image as ImageIcon } from 'lucide-react';

interface GalleryItem {
  id: number;
  category: 'interior' | 'food' | 'kitchen' | 'events';
  title: string;
  desc: string;
  gradient: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, category: 'food', title: 'Wood-Fired Spanish Octopus', desc: 'Searing on cherry wood fire embers, garnished with squid ink aioli.', gradient: 'linear-gradient(135deg, #120c08, #2a1b10, #120c08)' },
  { id: 2, category: 'interior', title: 'Main Dining Hall', desc: 'An layout of dark oak wood, bespoke leather seating under low vault lighting.', gradient: 'linear-gradient(135deg, #161616, #2d2a26, #161616)' },
  { id: 3, category: 'kitchen', title: 'The Custom Hearth', desc: 'Central wood fire grill fueled by kiln-dried oak and apple tree logs.', gradient: 'linear-gradient(135deg, #1f0f08, #361b0c, #1f0f08)' },
  { id: 4, category: 'events', title: 'Boardroom Banquet', desc: 'A custom corporate board dinner setup in The Library room.', gradient: 'linear-gradient(135deg, #0e121a, #1a2336, #0e121a)' },
  { id: 5, category: 'food', title: 'Dry-Aged Hereford Ribeye', desc: 'Seared to medium-rare, finished with charcoal bone marrow glaze.', gradient: 'linear-gradient(135deg, #1f090d, #381219, #1f090d)' },
  { id: 6, category: 'food', title: 'Saffron Milk Cake', desc: 'Plated sweet finish decorated with cardamom froth and edible gold leaf.', gradient: 'linear-gradient(135deg, #1f1b0f, #332b1a, #1f1b0f)' },
  { id: 7, category: 'interior', title: 'Private Sommelier Dome', desc: 'Centred wine room holding rare vintage selections from Burgundy.', gradient: 'linear-gradient(135deg, #0f0a14, #1b1226, #0f0a14)' },
  { id: 8, category: 'kitchen', title: 'Dessert Prep Table', desc: 'Chef Arjun Kapoor arranging plated cardamom panna cotta spheres.', gradient: 'linear-gradient(135deg, #161616, #222222, #161616)' },
  { id: 9, category: 'events', title: 'Wedding Reception Arch', desc: ' Conservatory room transformed under floral arrays for an intimate toast.', gradient: 'linear-gradient(135deg, #1a1608, #302810, #1a1608)' },
];

const categories = [
  { id: 'all', label: 'All Media' },
  { id: 'interior', label: 'Interior' },
  { id: 'food', label: 'Food Art' },
  { id: 'kitchen', label: 'The Hearth' },
  { id: 'events', label: 'Private Events' },
];

export default function GalleryPage() {
  const [activeCat, setActiveCat] = useState('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems = activeCat === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCat);

  return (
    <div className="page-wrapper" style={{ background: 'var(--black)', color: 'var(--text-primary)' }}>
      
      {/* Page Header */}
      <div 
        style={{ 
          background: 'linear-gradient(180deg, #0a060b 0%, var(--dark-bg) 100%)', 
          padding: '80px 0 60px', 
          textAlign: 'center',
          borderBottom: '1px solid rgba(201, 168, 76, 0.08)'
        }}
      >
        <div className="container">
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Visual Moments</div>
          <h1 className="section-title">The Media <em>Gallery</em></h1>
          <div className="gold-divider" />
        </div>
      </div>

      {/* Media Filter Tabs */}
      <div style={{ background: '#0a0a0a', borderBottom: '1px solid rgba(201, 168, 76, 0.1)', padding: '12px 0' }}>
        <div className="container flex justify-start md:justify-center overflow-x-auto gap-2 py-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`menu-tab ${activeCat === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div style={{ padding: '80px 0 120px' }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                style={{
                  background: item.gradient,
                  border: '1px solid var(--dark-border)',
                  aspectRatio: '1.4',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  position: 'relative',
                }}
                className="group food-photo overflow-hidden"
              >
                {/* Center Icon */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--gold)', opacity: 0.4 }} className="group-hover:opacity-100 transition-opacity duration-300">
                  <ImageIcon size={28} />
                  <span style={{ fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Expand Photo</span>
                </div>

                {/* Overlay Text */}
                <div 
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(0deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.2) 60%, transparent 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '24px',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                  }}
                  className="group-hover:opacity-100"
                >
                  <span style={{ fontSize: '0.62rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>
                    {item.category.toUpperCase()}
                  </span>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)' }}>
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            background: 'rgba(0, 0, 0, 0.95)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          {/* Backdrop Close */}
          <div onClick={() => setLightboxItem(null)} style={{ position: 'absolute', inset: 0 }} />

          {/* Dialog Container */}
          <div
            style={{
              maxWidth: '900px',
              width: '100%',
              background: 'var(--black)',
              border: '1px solid rgba(201, 168, 76, 0.2)',
              position: 'relative',
              zIndex: 2,
              animation: 'scaleIn 0.3s ease-out',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxItem(null)}
              style={{
                position: 'absolute',
                top: '-48px',
                right: '0',
                background: 'none',
                border: 'none',
                color: 'var(--cream)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
              className="hover:text-gold transition-colors"
            >
              <X size={18} />
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Close</span>
            </button>

            {/* Cinematic Gradient Frame */}
            <div
              style={{
                height: 'min(450px, 60vh)',
                background: lightboxItem.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
              className="food-photo"
            >
              <span style={{ fontSize: '4rem', filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.6))' }}>🖼️</span>
            </div>

            {/* Caption & Info */}
            <div style={{ padding: '32px', background: '#0d0d0d', borderTop: '1px solid var(--dark-border)' }}>
              <span style={{ fontSize: '0.62rem', color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                {lightboxItem.category} Media Entry
              </span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cream)', marginBottom: '12px' }}>
                {lightboxItem.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.7 }}>
                {lightboxItem.desc}
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
