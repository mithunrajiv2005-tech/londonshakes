import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Package, Truck, CheckCircle, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

const DELIVERY_FEE = 49;

const ORDER_STATUSES = ['Order Placed', 'Preparing', 'Out for Delivery', 'Delivered'];

export default function Order() {
  const { items, updateQty, removeItem, total, clearCart } = useCart();
  const [step, setStep] = useState(1); // 1: cart, 2: address, 3: payment, 4: tracking
  const [address, setAddress] = useState({ name: '', phone: '', flat: '', street: '', city: '', pincode: '' });
  const [orderId, setOrderId] = useState('');
  const [orderStatus, setOrderStatus] = useState(0);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const deliveryFee = total > 500 ? 0 : DELIVERY_FEE;
  const grandTotal = total + deliveryFee;

  const handleAddress = e => setAddress(a => ({ ...a, [e.target.name]: e.target.value }));

  const placeOrder = async () => {
    setPaymentLoading(true);
    try {
      // Razorpay integration
      const options = {
        // ─── REPLACE WITH YOUR RAZORPAY KEY ───────────────────────────
        key: 'YOUR_RAZORPAY_KEY_ID',
        // ──────────────────────────────────────────────────────────────
        amount: grandTotal * 100, // in paise
        currency: 'INR',
        name: 'London Shakes',
        description: `Order of ${items.length} item(s)`,
        image: '♛',
        prefill: { name: address.name, contact: address.phone },
        theme: { color: '#c9a84c' },
        handler: async (response) => {
          // Payment successful - save to Firestore
          const ref = await addDoc(collection(db, 'orders'), {
            items: items.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
            address,
            total: grandTotal,
            paymentId: response.razorpay_payment_id,
            status: 'preparing',
            createdAt: serverTimestamp()
          });
          setOrderId(ref.id.slice(0, 8).toUpperCase());
          clearCart();
          setStep(4);
          toast.success('Order placed successfully!');
          // Simulate status progression
          let s = 0;
          const interval = setInterval(() => {
            s++;
            setOrderStatus(s);
            if (s >= ORDER_STATUSES.length - 1) clearInterval(interval);
          }, 8000);
        },
        modal: { ondismiss: () => setPaymentLoading(false) }
      };

      if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        // Fallback for demo (Razorpay not loaded)
        const ref = await addDoc(collection(db, 'orders'), {
          items: items.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
          address,
          total: grandTotal,
          paymentId: 'demo_' + Date.now(),
          status: 'preparing',
          createdAt: serverTimestamp()
        });
        setOrderId(ref.id.slice(0, 8).toUpperCase());
        clearCart();
        setStep(4);
        toast.success('Order placed! (Demo mode)');
      }
    } catch (err) {
      toast.error('Payment failed. Please try again.');
      console.error(err);
    } finally {
      setPaymentLoading(false);
    }
  };

  if (items.length === 0 && step !== 4) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <ShoppingBag size={60} style={{ color: 'var(--text-secondary)', margin: '0 auto 24px', display: 'block', opacity: 0.3 }} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cream)', marginBottom: 12 }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>Add some shakes from our menu to get started</p>
          <Link to="/menu"><button className="btn-gold"><span>Browse Menu</span></button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ background: 'linear-gradient(180deg, #0f0a04 0%, var(--dark-bg) 100%)', padding: '80px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="section-title">
            {step === 1 ? 'Your Order' : step === 2 ? 'Delivery Address' : step === 3 ? 'Payment' : 'Order Tracking'}
          </h1>
          <div className="gold-divider" />
          {/* Steps indicator */}
          {step < 4 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0, marginTop: 32 }}>
              {['Cart', 'Address', 'Payment'].map((s, i) => (
                <React.Fragment key={s}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', border: '2px solid', borderColor: step > i ? 'var(--gold)' : step === i + 1 ? 'var(--gold)' : '#333', background: step > i ? 'var(--gold)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: step > i ? 'var(--black)' : step === i + 1 ? 'var(--gold)' : '#555', fontSize: '0.8rem', fontWeight: 700 }}>
                      {step > i ? '✓' : i + 1}
                    </div>
                    <span style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: step === i + 1 ? 'var(--gold)' : 'var(--text-secondary)' }}>{s}</span>
                  </div>
                  {i < 2 && <div style={{ width: 60, height: 1, background: step > i + 1 ? 'var(--gold)' : '#333', marginBottom: 24 }} />}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={{ padding: '60px 0 120px' }}>
        <div className="container">
          {step === 1 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 24 }}>Order Items</h3>
                {items.map(item => (
                  <div key={item.id} style={{ background: '#111', border: '1px solid #1a1a1a', padding: 24, marginBottom: 16, display: 'flex', gap: 20, alignItems: 'center' }}>
                    <div style={{ fontSize: '2.5rem', width: 60, textAlign: 'center' }}>{item.emoji}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--cream)', marginBottom: 4 }}>{item.name}</div>
                      <div style={{ color: 'var(--gold)', fontSize: '0.9rem' }}>₹{item.price} each</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: 'var(--gold)', cursor: 'pointer', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={14} /></button>
                      <span style={{ color: 'var(--cream)', fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: 'var(--gold)', cursor: 'pointer', width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={14} /></button>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--gold)', minWidth: 80, textAlign: 'right' }}>₹{item.price * item.qty}</div>
                    <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer', padding: 8 }}><Trash2 size={16} /></button>
                  </div>
                ))}
              </div>
              <OrderSummary total={total} deliveryFee={deliveryFee} grandTotal={grandTotal} onNext={() => setStep(2)} btnLabel="Proceed to Address" />
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 24 }}>Delivery Address</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div><label>Full Name *</label><input name="name" value={address.name} onChange={handleAddress} placeholder="Your name" /></div>
                  <div><label>Phone *</label><input name="phone" value={address.phone} onChange={handleAddress} placeholder="+91 98765 43210" /></div>
                  <div style={{ gridColumn: '1/-1' }}><label>Flat / Building / Floor *</label><input name="flat" value={address.flat} onChange={handleAddress} placeholder="Flat 4B, Sunrise Tower" /></div>
                  <div style={{ gridColumn: '1/-1' }}><label>Street / Area *</label><input name="street" value={address.street} onChange={handleAddress} placeholder="MG Road, Bandra West" /></div>
                  <div><label>City *</label><input name="city" value={address.city} onChange={handleAddress} placeholder="Mumbai" /></div>
                  <div><label>PIN Code *</label><input name="pincode" value={address.pincode} onChange={handleAddress} placeholder="400001" /></div>
                </div>
                <div style={{ display: 'flex', gap: 16, marginTop: 32 }}>
                  <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
                  <button className="btn-gold" onClick={() => { if (!address.name || !address.phone || !address.flat || !address.street || !address.city || !address.pincode) { toast.error('Please fill all address fields'); return; } setStep(3); }}>
                    <span>Review & Pay →</span>
                  </button>
                </div>
              </div>
              <OrderSummary total={total} deliveryFee={deliveryFee} grandTotal={grandTotal} />
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48 }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 24 }}>Payment</h3>
                <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 32, marginBottom: 24 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--cream)', marginBottom: 20 }}>Secure Payment via Razorpay</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 12 }}>
                    {['UPI', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallets'].map(m => (
                      <div key={m} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', padding: '10px 12px', textAlign: 'center', fontSize: '0.72rem', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>{m}</div>
                    ))}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: 20, lineHeight: 1.6 }}>
                    🔒 Your payment is secured with 256-bit SSL encryption. We never store your card details.
                  </p>
                </div>
                <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 24, marginBottom: 24 }}>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 16 }}>Delivering to</div>
                  <p style={{ color: 'var(--cream)', fontSize: '0.9rem', lineHeight: 1.8 }}>{address.flat}, {address.street}, {address.city} — {address.pincode}</p>
                </div>
                <div style={{ display: 'flex', gap: 16 }}>
                  <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
                  <button className="btn-gold" style={{ flex: 1, opacity: paymentLoading ? 0.7 : 1 }} onClick={placeOrder} disabled={paymentLoading}>
                    <span>{paymentLoading ? 'Processing...' : `Pay ₹${grandTotal}`}</span>
                  </button>
                </div>
              </div>
              <OrderSummary total={total} deliveryFee={deliveryFee} grandTotal={grandTotal} />
            </div>
          )}

          {step === 4 && (
            <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
              <div style={{ width: 80, height: 80, background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))', margin: '0 auto 32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle size={36} color="#0a0a0a" />
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--gold)', marginBottom: 8 }}>Order Confirmed!</h2>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', letterSpacing: '0.2em', marginBottom: 48 }}>ORDER #{orderId}</div>

              {/* Tracking */}
              <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 40, textAlign: 'left' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 32 }}>Live Order Tracking</div>
                {ORDER_STATUSES.map((status, idx) => (
                  <div key={status} style={{ display: 'flex', gap: 16, marginBottom: idx < ORDER_STATUSES.length - 1 ? 0 : 0 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: idx <= orderStatus ? 'var(--gold)' : '#1a1a1a', border: `2px solid ${idx <= orderStatus ? 'var(--gold)' : '#333'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, animation: idx === orderStatus ? 'pulse-gold 2s infinite' : 'none' }}>
                        {idx <= orderStatus ? <CheckCircle size={16} color="#0a0a0a" /> : <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#333' }} />}
                      </div>
                      {idx < ORDER_STATUSES.length - 1 && <div style={{ width: 2, height: 32, background: idx < orderStatus ? 'var(--gold)' : '#1a1a1a', transition: 'background 1s' }} />}
                    </div>
                    <div style={{ paddingTop: 6, paddingBottom: idx < ORDER_STATUSES.length - 1 ? 32 : 0 }}>
                      <div style={{ color: idx <= orderStatus ? 'var(--cream)' : 'var(--text-secondary)', fontWeight: idx === orderStatus ? 700 : 400, fontFamily: 'var(--font-sans)', fontSize: '0.9rem' }}>{status}</div>
                      {idx === orderStatus && <div style={{ color: 'var(--gold)', fontSize: '0.75rem', marginTop: 4 }}>In progress...</div>}
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '24px 0 32px' }}>Estimated delivery: <strong style={{ color: 'var(--gold)' }}>30-45 minutes</strong></p>
              <Link to="/menu"><button className="btn-outline">Order More</button></Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function OrderSummary({ total, deliveryFee, grandTotal, onNext, btnLabel }) {
  return (
    <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 32, position: 'sticky', top: 100 }}>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 24 }}>Order Summary</h3>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Subtotal</span>
        <span style={{ color: 'var(--cream)' }}>₹{total}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Delivery</span>
        <span style={{ color: deliveryFee === 0 ? '#4ade80' : 'var(--cream)' }}>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span>
      </div>
      {deliveryFee > 0 && (
        <div style={{ background: '#1a1a1a', padding: '8px 12px', fontSize: '0.75rem', color: 'var(--gold)', marginBottom: 12 }}>
          Add ₹{500 - total} more for free delivery
        </div>
      )}
      <div style={{ borderTop: '1px solid #222', paddingTop: 16, marginTop: 16, display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--cream)' }}>Total</span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--gold)', fontWeight: 700 }}>₹{grandTotal}</span>
      </div>
      {onNext && (
        <button className="btn-gold" style={{ width: '100%' }} onClick={onNext}>
          <span>{btnLabel}</span>
        </button>
      )}
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', textAlign: 'center', marginTop: 16, letterSpacing: '0.05em' }}>
        🔒 Secure checkout powered by Razorpay
      </p>
    </div>
  );
}