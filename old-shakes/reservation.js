import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Calendar, Clock, Users, MessageSquare, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const timeSlots = ['11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

export default function Reservation() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', date: '', time: '', guests: '2', requests: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.time) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      const ref = await addDoc(collection(db, 'reservations'), {
        ...form,
        status: 'confirmed',
        createdAt: serverTimestamp()
      });
      setBookingId(ref.id.slice(0, 8).toUpperCase());
      setSubmitted(true);
      toast.success('Reservation confirmed!');
    } catch (err) {
      toast.error('Failed to book. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ textAlign: 'center', padding: 60 }}>
          <div style={{ width: 80, height: 80, background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
            <CheckCircle size={36} color="#0a0a0a" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--gold)', marginBottom: 12 }}>Table Reserved!</h2>
          <div style={{ fontFamily: 'var(--font-sans)', color: 'var(--text-secondary)', fontSize: '0.8rem', letterSpacing: '0.2em', marginBottom: 32 }}>BOOKING REFERENCE: #{bookingId}</div>
          <div style={{ background: '#111', border: '1px solid #222', padding: 32, maxWidth: 400, margin: '0 auto 32px' }}>
            {[['Name', form.name], ['Date', form.date], ['Time', form.time], ['Guests', form.guests], ['Phone', form.phone]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #1a1a1a' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{k}</span>
                <span style={{ color: 'var(--cream)', fontSize: '0.85rem', fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 32, fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>
            A confirmation has been sent to <strong style={{ color: 'var(--gold)' }}>{form.email}</strong>
          </p>
          <button className="btn-gold" onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', date: '', time: '', guests: '2', requests: '' }); }}>
            <span>Make Another Booking</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ background: 'linear-gradient(180deg, #0f0a04 0%, var(--dark-bg) 100%)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <div className="section-label" style={{ justifyContent: 'center' }}>Book Your Experience</div>
          <h1 className="section-title">Reserve a Table</h1>
          <div className="gold-divider" />
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', color: 'var(--text-secondary)', marginTop: 16 }}>
            Secure your seat at London's finest milkshake destination
          </p>
        </div>
      </div>

      <div style={{ padding: '80px 0 120px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
            {/* Form */}
            <div>
              <form onSubmit={submit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div style={{ gridColumn: '1/-1' }}>
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handle} placeholder="Your full name" required />
                  </div>
                  <div>
                    <label>Phone Number *</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handle} placeholder="+91 98765 43210" required />
                  </div>
                  <div>
                    <label>Email Address *</label>
                    <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" required />
                  </div>
                  <div>
                    <label>Date *</label>
                    <input name="date" type="date" value={form.date} onChange={handle} min={new Date().toISOString().split('T')[0]} required />
                  </div>
                  <div>
                    <label>Time *</label>
                    <select name="time" value={form.time} onChange={handle} required>
                      <option value="">Select time</option>
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div style={{ gridColumn: '1/-1' }}>
                    <label>Number of Guests</label>
                    <select name="guests" value={form.guests} onChange={handle}>
                      {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                    </select>
                  </div>
                  <div style={{ gridColumn: '1/-1' }}>
                    <label>Special Requests</label>
                    <textarea name="requests" value={form.requests} onChange={handle} placeholder="Dietary requirements, celebrations, accessibility needs..." rows={4} style={{ resize: 'vertical' }} />
                  </div>
                </div>
                <button type="submit" className="btn-gold" style={{ marginTop: 24, width: '100%', opacity: loading ? 0.7 : 1 }} disabled={loading}>
                  <span>{loading ? 'Confirming...' : 'Confirm Reservation'}</span>
                </button>
              </form>
            </div>

            {/* Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 40 }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--gold)', marginBottom: 32 }}>Reservation Details</h3>
                {[
                  { Icon: Calendar, title: 'Opening Days', info: 'Monday to Sunday' },
                  { Icon: Clock, title: 'Serving Hours', info: '11:00 AM — 10:00 PM' },
                  { Icon: Users, title: 'Group Size', info: 'Up to 8 guests per table' },
                  { Icon: MessageSquare, title: 'Confirmation', info: 'Email confirmation within 10 minutes' },
                ].map(({ Icon, title, info }) => (
                  <div key={title} style={{ display: 'flex', gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: '1px solid #1a1a1a' }}>
                    <div style={{ width: 44, height: 44, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} color="var(--gold)" />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--cream)', fontSize: '0.85rem', marginBottom: 4 }}>{title}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{info}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'linear-gradient(135deg, #1a0f00, #0a0a0a)', border: '1px solid rgba(201,168,76,0.2)', padding: 32 }}>
                <div style={{ color: 'var(--gold)', fontSize: '2rem', marginBottom: 12 }}>♛</div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 12 }}>Premium Experience</h4>
                <p style={{ fontFamily: 'var(--font-serif)', color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                  Every reservation includes a complimentary welcome amuse-bouche — our signature miniature shake to begin your luxury journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}