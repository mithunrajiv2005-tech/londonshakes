'use client';

import React, { useState } from 'react';
import { MenuItem } from '@/data/restaurantData';
import { useRestaurantStore } from '@/store/restaurantStore';
import toast from 'react-hot-toast';
import { ShoppingBag, Flame, Sparkles } from 'lucide-react';

export default function MenuPage() {
  const menuCategories = useRestaurantStore((state) => state.menuCategories);
  const [activeCategory, setActiveCategory] = useState('shakes');
  const menuItems = useRestaurantStore((state) => state.menuItems);
  const addToCart = useRestaurantStore((state) => state.addToCart);

  // Safe check: fallback if active category is deleted
  const activeCatObj = menuCategories.find(c => c.id === activeCategory) || menuCategories[0];
  const currentCategory = activeCatObj?.id || 'shakes';

  const filteredItems = menuItems.filter(item => item.category === currentCategory);

  // Group items by course (e.g. "Small Plates", "Mains", etc.)
  const courses = Array.from(new Set(filteredItems.map(item => item.course)));

  const handleAddItem = (item: MenuItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      gradient: item.gradient
    });
    toast.success(`${item.name} added to your dining order.`);
  };

  const getCategoryDesc = () => {
    return menuCategories.find(c => c.id === activeCategory)?.desc || '';
  };

  return (
    <div className="page-wrapper" style={{ background: 'var(--black)', color: 'var(--text-primary)' }}>
      
      {/* Page Header */}
      <div 
        style={{ 
          background: 'linear-gradient(180deg, #0f0a04 0%, var(--dark-bg) 100%)', 
          padding: '80px 0 60px', 
          textAlign: 'center',
          borderBottom: '1px solid rgba(201, 168, 76, 0.08)'
        }}
      >
        <div className="container">
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>The Gastronomic Journey</div>
          <h1 className="section-title">The Culinary <em>Menu</em></h1>
          <div className="gold-divider" />
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '16px auto 0', lineHeight: 1.6 }}>
            Bespoke wood-fired plates and artisanal elixirs, prepared daily under the direction of Chef Arjun Kapoor.
          </p>
        </div>
      </div>

      {/* Tabs Selector */}
      <div 
        style={{ 
          position: 'sticky', 
          top: '90px', 
          background: 'rgba(5, 5, 5, 0.95)', 
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(201, 168, 76, 0.12)',
          zIndex: 40,
          padding: '12px 0',
        }}
      >
        <div className="container flex justify-start md:justify-center overflow-x-auto gap-2 py-2">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`menu-tab ${currentCategory === cat.id ? 'active' : ''}`}
            >
              <span className="mr-2 text-[0.62rem]" style={{ color: currentCategory === cat.id ? 'var(--gold)' : 'var(--text-muted)' }}>
                {cat.icon}
              </span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Catalog */}
      <div style={{ padding: '80px 0 120px' }}>
        <div className="container">
          {/* Active category description banner */}
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p 
              style={{ 
                fontFamily: 'var(--font-serif)', 
                fontSize: '1.25rem', 
                color: 'var(--gold)', 
                fontStyle: 'italic',
                letterSpacing: '0.04em'
              }}
            >
              &mdash; {getCategoryDesc()} &mdash;
            </p>
          </div>

          {filteredItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-secondary)' }}>
              No items listed under this category.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
              {courses.map((course) => (
                <div key={course}>
                  {/* Course Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '40px' }}>
                    <h2 
                      style={{ 
                        fontFamily: 'var(--font-display)', 
                        fontSize: '1.8rem', 
                        color: 'var(--cream)',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase'
                      }}
                    >
                      {course}
                    </h2>
                    <div style={{ flexGrow: 1, height: '1px', background: 'linear-gradient(90deg, rgba(201,168,76,0.2), transparent)' }} />
                  </div>

                  {/* Course Items List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                    {filteredItems
                      .filter(item => item.course === course)
                      .map((item) => (
                        <div 
                          key={item.id}
                          className="flex gap-6 items-start pb-8 border-b border-dark-border-2"
                        >
                           {/* Photo Placeholder / Image */}
                          <div 
                            className={`food-photo ${!item.image ? item.gradient : ''} flex-shrink-0 w-24 h-24`}
                            style={{ 
                              border: '1px solid rgba(201, 168, 76, 0.1)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '2rem',
                              overflow: 'hidden',
                              position: 'relative'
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
                              <span>{item.category === 'shakes' ? '🍹' : item.category === 'drinks' ? '☕' : item.category === 'waffles' ? '🧇' : item.category === 'burgers' ? '🍔' : item.category === 'pastas' ? '🍝' : '🍽️'}</span>
                            )}
                          </div>

                          {/* Details */}
                          <div style={{ flexGrow: 1 }}>
                            <div className="flex justify-between items-baseline gap-4 mb-2">
                              <h3 
                                style={{ 
                                  fontFamily: 'var(--font-display)', 
                                  fontSize: '1.15rem', 
                                  color: 'var(--cream)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px'
                                }}
                              >
                                {item.name}
                                {item.badge && (
                                  <span style={{ fontSize: '0.55rem', padding: '2px 6px', background: 'var(--gold-muted)', border: '1px solid rgba(201,168,76,0.3)', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                                    {item.badge}
                                  </span>
                                )}
                              </h3>
                              <span 
                                style={{ 
                                  fontFamily: 'var(--font-display)', 
                                  fontSize: '1.15rem', 
                                  color: 'var(--gold)',
                                  fontWeight: 500
                                }}
                              >
                                ₹{item.price}
                              </span>
                            </div>

                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.7, marginBottom: '16px' }}>
                              {item.description}
                            </p>

                            {/* Tags and Action */}
                            <div className="flex flex-wrap items-center justify-between gap-4">
                              {/* Dietary Tags */}
                              <div className="flex gap-2">
                                {item.dietary.map(tag => (
                                  <span key={tag} className={`dietary-tag ${tag}`}>{tag}</span>
                                ))}
                                {item.allergens.length > 0 && (
                                  <span 
                                    style={{ fontSize: '0.58rem', color: 'var(--text-muted)', border: '1px solid var(--dark-border)', padding: '3px 8px' }}
                                    title={`Allergens: ${item.allergens.join(', ')}`}
                                  >
                                    Allergens: {item.allergens.join(', ')}
                                  </span>
                                )}
                              </div>

                              {/* Order CTA */}
                              <button
                                onClick={() => handleAddItem(item)}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: 'var(--gold)',
                                  fontSize: '0.68rem',
                                  fontWeight: 600,
                                  letterSpacing: '0.15em',
                                  textTransform: 'uppercase',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  cursor: 'pointer',
                                  padding: '4px 0',
                                }}
                                className="hover:text-cream transition-colors"
                              >
                                <ShoppingBag size={12} />
                                <span>Add to Order</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
