import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, total, count } = useCart();
  const navigate = useNavigate();

  return (
    <>
      {/* Overlay */}
      <div onClick={() => setIsOpen(false)} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
        zIndex: 1100, opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? 'all' : 'none',
        transition: 'opacity 0.3s'
      }} />

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: 420,
        background: '#111', borderLeft: '1px solid #222',
        zIndex: 1200,
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column'
      }}>
        {/* Header */}
        <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid #222', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--cream)' }}>Your Order</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>
              {count} item{count !== 1 ? 's' : ''}
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: '1px solid #333', color: 'var(--text-secondary)', cursor: 'pointer', padding: 8 }}>
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
              <ShoppingBag size={40} style={{ margin: '0 auto 16px', opacity: 0.3, display: 'block' }} />
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }}>Your cart is empty</div>
              <div style={{ fontSize: '0.8rem', marginTop: 8 }}>Add some shakes to get started</div>
            </div>
          ) : items.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: 16, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid #1a1a1a' }}>
              <div style={{ width: 56, height: 56, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>
                {item.emoji || '🥛'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, color: 'var(--cream)', fontSize: '0.9rem' }}>{item.name}</div>
                <div style={{ color: 'var(--gold)', fontSize: '0.85rem', marginTop: 4 }}>₹{item.price}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                  <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ background: '#222', border: 'none', color: 'var(--gold)', cursor: 'pointer', width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Minus size={12} />
                  </button>
                  <span style={{ color: 'var(--cream)', fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ background: '#222', border: 'none', color: 'var(--gold)', cursor: 'pointer', width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Plus size={12} />
                  </button>
                  <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', marginLeft: 'auto' }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, color: 'var(--gold)', fontSize: '0.9rem' }}>
                ₹{item.price * item.qty}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: 24, borderTop: '1px solid #222' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Subtotal</span>
              <span style={{ color: 'var(--cream)', fontWeight: 600 }}>₹{total}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Delivery</span>
              <span style={{ color: 'var(--gold)', fontSize: '0.85rem' }}>₹{total > 500 ? 'Free' : 49}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24, paddingTop: 16, borderTop: '1px solid #222' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--cream)' }}>Total</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--gold)' }}>₹{total + (total > 500 ? 0 : 49)}</span>
            </div>
            <button className="btn-gold" style={{ width: '100%', textAlign: 'center' }} onClick={() => { setIsOpen(false); navigate('/order'); }}>
              <span>Proceed to Checkout</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}