import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { MapPin, Phone, Mail, Instagram, Twitter, Facebook, Youtube, Send, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const SOCIALS = [
  { Icon: Instagram, label: 'Instagram', handle: '@londonshakes', url: '#' },
  { Icon: Twitter, label: 'Twitter', handle: '@londonshakes', url: '#' },
  { Icon: Facebook, label: 'Facebook', handle: 'London Shakes', url: '#' },
  { Icon: Youtube, label: 'YouTube', handle: 'London Shakes Official', url: '#' },
];

const LOCATIONS = [
  { name: 'Connaught Place', address: '12 Royal Exchange, CP, New Delhi — 110001', hours: 'Mon–Sun: 11AM–10PM', phone: '+91 98765 43210' },
  { name: 'Khan Market', address: '7 Middle Lane, Khan Market, New Delhi — 110003', hours: 'Mon–Sun: 11AM–10PM', phone: '+91 98765 43211' },
  { name: 'Cyber Hub', address: 'Level 2, Cyber Hub, DLF Phase 2, Gurugram — 122002', hours: 'Mon–Sun: 12PM–11PM', phone: '+91 98765 43212' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error('Please fill all required fields'); return; }
    setLoading(true);
    try {
      await addDoc(collection(db, 'contacts'), { ...form, createdAt: serverTimestamp() });
      setSent(true);
      toast.success('Message sent!');
    } catch { toast.error('Failed to send. Try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <div style={{ background: 'linear-gradient(180deg, #0f0a04 0%, var(--dark-bg) 100%)', padding: '80px 0 60px', textAlign: 'center', borderBottom: '1px solid #1a1a1a' }}>
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center' }}>Get In Touch</div>
          <h1 className="section-title">Contact Us</h1>
          <div className="gold-divider" />
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-secondary)', marginTop: 16 }}>
            We'd love to hear from you. Our team is always ready to help.
          </p>
        </div>
      </div>

      {/* Locations */}
      <div style={{ padding: '80px 0', background: '#080808', borderBottom: '1px solid #1a1a1a' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Our Locations</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cream)' }}>Find Us</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {LOCATIONS.map((loc, i) => (
              <div key={i} style={{ background: '#111', border: '1px solid #1a1a1a', padding: 32, transition: 'border-color 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold-dark)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1a1a1a'}>
                <div style={{ color: 'var(--gold)', fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 12 }}>Location 0{i + 1}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--cream)', marginBottom: 20 }}>{loc.name}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <MapPin size={14} color="var(--gold)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', lineHeight: 1.6 }}>{loc.address}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <Phone size={14} color="var(--gold)" />
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.83rem' }}>{loc.phone}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>🕐 {loc.hours}</span>
                  </div>
                </div>
                <button style={{ marginTop: 24, background: 'none', border: '1px solid #2a2a2a', color: 'var(--gold)', padding: '9px 18px', cursor: 'pointer', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontFamily: 'var(--font-sans)', transition: 'all 0.2s', width: '100%' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.background = 'rgba(201,168,76,0.06)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a2a'; e.currentTarget.style.background = 'none'; }}>
                  Get Directions
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Map embed placeholder */}
      <div style={{ height: 380, background: '#0f0f0f', position: 'relative', overflow: 'hidden', borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
          <MapPin size={48} color="var(--gold)" style={{ opacity: 0.4 }} />
          <div style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Interactive Map</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', maxWidth: 400, textAlign: 'center' }}>
            Embed your Google Maps API here. Replace this placeholder with an &lt;iframe&gt; using your Google Maps Embed API key.
          </div>
          <a href="https://maps.google.com/maps?q=Connaught+Place+New+Delhi" target="_blank" rel="noreferrer"
            style={{ color: 'var(--gold)', fontSize: '0.8rem', borderBottom: '1px solid var(--gold-dark)', textDecoration: 'none', paddingBottom: 2 }}>
            Open in Google Maps →
          </a>
        </div>
        {/* Decorative grid */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.02, backgroundImage: 'linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Contact Form + Info */}
      <div style={{ padding: '80px 0 120px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            {/* Form */}
            <div>
              <div className="section-label">Send a Message</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cream)', marginBottom: 32 }}>We'd Love to Hear From You</h2>

              {sent ? (
                <div style={{ background: '#111', border: '1px solid var(--gold-dark)', padding: 48, textAlign: 'center' }}>
                  <CheckCircle size={40} color="var(--gold)" style={{ margin: '0 auto 16px', display: 'block' }} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: 12 }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>We'll get back to you at <strong style={{ color: 'var(--cream)' }}>{form.email}</strong> within 24 hours.</p>
                  <button className="btn-outline" style={{ marginTop: 24 }} onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                    <div><label>Your Name *</label><input name="name" value={form.name} onChange={handle} placeholder="Full name" /></div>
                    <div><label>Email Address *</label><input name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" /></div>
                    <div style={{ gridColumn: '1/-1' }}><label>Subject</label><input name="subject" value={form.subject} onChange={handle} placeholder="What is this about?" /></div>
                    <div style={{ gridColumn: '1/-1' }}><label>Message *</label><textarea name="message" value={form.message} onChange={handle} rows={6} placeholder="Tell us how we can help..." style={{ resize: 'vertical' }} /></div>
                  </div>
                  <button type="submit" className="btn-gold" style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10, opacity: loading ? 0.7 : 1 }} disabled={loading}>
                    <span>{loading ? 'Sending...' : 'Send Message'}</span>
                    <Send size={15} />
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div>
                <div className="section-label">Direct Contact</div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cream)', marginBottom: 32 }}>Reach Out Directly</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {[
                    { Icon: Phone, label: 'Phone', value: '+91 98765 43210', sub: 'Mon–Sun, 10AM–10PM' },
                    { Icon: Mail, label: 'Email', value: 'hello@londonshakes.in', sub: 'Response within 24 hours' },
                    { Icon: MapPin, label: 'Head Office', value: '12 Royal Exchange, CP, New Delhi', sub: 'Flagship Location' },
                  ].map(({ Icon, label, value, sub }) => (
                    <div key={label} style={{ background: '#111', border: '1px solid #1a1a1a', padding: 24, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                      <div style={{ width: 44, height: 44, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={18} color="var(--gold)" />
                      </div>
                      <div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>{label}</div>
                        <div style={{ color: 'var(--cream)', fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: 2 }}>{value}</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem' }}>{sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Socials */}
              <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 32 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 24 }}>Follow Our Journey</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {SOCIALS.map(({ Icon, label, handle, url }) => (
                    <a key={label} href={url} style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none', padding: '12px 0', borderBottom: '1px solid #1a1a1a' }}
                      onMouseEnter={e => e.currentTarget.querySelector('.social-icon').style.color = 'var(--gold)'}
                      onMouseLeave={e => e.currentTarget.querySelector('.social-icon').style.color = 'var(--text-secondary)'}>
                      <Icon size={18} className="social-icon" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }} />
                      <div>
                        <div style={{ color: 'var(--cream)', fontSize: '0.85rem', fontWeight: 600 }}>{label}</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}