'use client';

import React, { useState, useEffect } from 'react';
import { useRestaurantStore } from '@/store/restaurantStore';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Compass } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const restaurantInfo = useRestaurantStore((state) => state.restaurantInfo);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(false);

  useEffect(() => {
    // Check if open now based on restaurant hours (11:00 to 22:00)
    const checkOpenStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      const min = now.getMinutes();
      const currentMinutes = hour * 60 + min;

      // 11:00 AM is 660 mins, 10:00 PM is 1320 mins
      const open = currentMinutes >= 660 && currentMinutes <= 1320;
      setIsOpenNow(open);
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please complete all required fields.');
      return;
    }
    setSubmitted(true);
    toast.success('Your message has been dispatched.');
  };

  return (
    <div className="page-wrapper" style={{ background: 'var(--black)', color: 'var(--text-primary)' }}>
      
      {/* Page Header */}
      <div 
        style={{ 
          background: 'linear-gradient(180deg, #05080b 0%, var(--dark-bg) 100%)', 
          padding: '80px 0 60px', 
          textAlign: 'center',
          borderBottom: '1px solid rgba(201, 168, 76, 0.08)'
        }}
      >
        <div className="container">
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Location & Hours</div>
          <h1 className="section-title">Contact <em>The London Shakes</em></h1>
          <div className="gold-divider" />
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '80px 0 120px' }}>
        <div className="container">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
            {/* Left Info Column */}
            <div className="flex flex-col gap-8">
              
              {/* Address details */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--cream)' }}>
                    Our Location
                  </h3>
                  
                  {/* Open Status Badge */}
                  <span 
                    style={{
                      fontSize: '0.62rem',
                      fontWeight: 700,
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      padding: '4px 12px',
                      background: isOpenNow ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                      color: isOpenNow ? '#10b981' : '#ef4444',
                      border: isOpenNow ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(239,68,68,0.3)',
                    }}
                  >
                    {isOpenNow ? 'Open Now' : 'Closed Now'}
                  </span>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#111', border: '1px solid var(--dark-border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <MapPin size={16} color="var(--gold)" />
                    </div>
                    <div>
                      <div style={{ color: 'var(--cream)', fontWeight: 600, fontSize: '0.86rem', marginBottom: '4px' }}>Address</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.6 }}>
                        {restaurantInfo.location.fullAddress}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#111', border: '1px solid var(--dark-border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Phone size={16} color="var(--gold)" />
                    </div>
                    <div>
                      <div style={{ color: 'var(--cream)', fontWeight: 600, fontSize: '0.86rem', marginBottom: '4px' }}>Direct Lines</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.6 }}>
                        Lounge: {restaurantInfo.contact.phone} <br />
                        Office Inquiry: {restaurantInfo.contact.phone}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#111', border: '1px solid var(--dark-border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Mail size={16} color="var(--gold)" />
                    </div>
                    <div>
                      <div style={{ color: 'var(--cream)', fontWeight: 600, fontSize: '0.86rem', marginBottom: '4px' }}>Email Enquiries</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.6 }}>
                        General: {restaurantInfo.contact.email} <br />
                        Private Events: {restaurantInfo.contact.email}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Transit directions */}
              <div style={{ background: '#0d0d0d', border: '1px solid rgba(201,168,76,0.15)', padding: '40px' }}>
                <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--cream)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Compass size={14} color="var(--gold)" />
                  Transit Directions
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.7, marginBottom: '16px' }}>
                  We are situated in Premtala, the vibrant heart of Silchar. We are located on the 3rd floor, near Goldighi Mall Office.
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.7 }}>
                  Convenient auto-rickshaw transit and public/mall parking options are available right nearby.
                </p>
              </div>

            </div>

            {/* Custom Inquiry Contact Form */}
            <div style={{ background: '#0d0d0d', border: '1px solid rgba(201,168,76,0.15)', padding: '48px' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: '64px', height: '64px', background: 'var(--gold-muted)', border: '1px solid var(--gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                    <ShieldCheck size={28} color="var(--gold)" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cream)', marginBottom: '12px' }}>
                    Message Dispatched
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '32px' }}>
                    Dear {form.name}, your contact submission has been logged. Our host concierge will review and reply within 12 hours.
                  </p>
                  <button className="btn-gold" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--gold)', marginBottom: '8px' }}>
                    Send Us a Message
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: '16px' }}>
                    For media inquiries, general suggestions, or corporate account relationships, please fill in the fields below.
                  </p>

                  <div>
                    <label className="form-label">Full Name *</label>
                    <input 
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="form-label">Email Address *</label>
                    <input 
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label className="form-label">Subject</label>
                    <input 
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                    />
                  </div>

                  <div>
                    <label className="form-label">Your Message *</label>
                    <textarea 
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your details here..."
                      rows={5}
                      style={{ resize: 'vertical' }}
                    />
                  </div>

                  <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '12px' }}>
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Styled Map Placeholder */}
          <div style={{ background: '#0a0a0a', border: '1px solid var(--dark-border)', padding: '24px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--cream)', marginBottom: '16px' }}>
              Map Location
            </h3>
            
            {/* Visual Grid representing map grids */}
            <div 
              style={{ 
                height: '380px',
                background: 'radial-gradient(circle at 50% 50%, #1a1a1a 0%, #0d0d0d 70%, #050505 100%)',
                border: '1px solid var(--dark-border-2)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}
            >
              {/* Graphic map lines */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: 0.05,
                  backgroundImage: 'linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }}
              />
              
              {/* Map pin element */}
              <div style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
                <div style={{ width: '50px', height: '50px', background: 'var(--gold-muted)', border: '2px solid var(--gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', boxShadow: '0 0 30px var(--gold)' }} className="animate-pulse">
                  <MapPin size={20} color="var(--gold)" />
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)' }}>
                  {restaurantInfo?.name || "The London Shakes"}
                </div>
                <div style={{ fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  Silchar 788001 · 24.8333° N, 92.8000° E
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
