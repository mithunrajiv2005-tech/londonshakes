import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, updateDoc, doc, orderBy, query, deleteDoc, addDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BarChart2, ShoppingBag, Calendar, Package, Plus, Trash2, Edit3, Check, X, TrendingUp, Users, DollarSign, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const TABS = ['Overview', 'Orders', 'Reservations', 'Menu Items'];

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.email !== 'admin@londonshakes.com') {
      navigate('/');
      return;
    }
    fetchAll();
  }, [user]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [ordersSnap, resSnap, menuSnap] = await Promise.all([
        getDocs(query(collection(db, 'orders'), orderBy('createdAt', 'desc'))),
        getDocs(query(collection(db, 'reservations'), orderBy('createdAt', 'desc'))),
        getDocs(collection(db, 'menuItems')),
      ]);
      setOrders(ordersSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      setReservations(resSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      setMenuItems(menuSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (id, status) => {
    await updateDoc(doc(db, 'orders', id), { status });
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    toast.success('Order status updated');
  };

  const deleteReservation = async (id) => {
    await deleteDoc(doc(db, 'reservations', id));
    setReservations(prev => prev.filter(r => r.id !== id));
    toast.success('Reservation deleted');
  };

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const todayOrders = orders.filter(o => {
    if (!o.createdAt?.toDate) return false;
    const d = o.createdAt.toDate();
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;

  if (!user || user.email !== 'admin@londonshakes.com') return null;

  return (
    <div className="page-wrapper" style={{ background: '#080808', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ background: '#0a0a0a', borderBottom: '1px solid #1a1a1a', padding: '40px 0 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>Admin Dashboard</div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--cream)' }}>London Shakes Control</h1>
            </div>
            <button onClick={fetchAll} className="btn-outline" style={{ fontSize: '0.75rem', padding: '10px 20px' }}>Refresh Data</button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 0 }}>
            {TABS.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '14px 28px', fontFamily: 'var(--font-sans)', fontSize: '0.78rem',
                letterSpacing: '0.1em', textTransform: 'uppercase',
                color: activeTab === tab ? 'var(--gold)' : 'var(--text-secondary)',
                borderBottom: activeTab === tab ? '2px solid var(--gold)' : '2px solid transparent',
                transition: 'all 0.2s'
              }}>
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '48px 0 100px' }}>
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-secondary)' }}>
              <div style={{ fontSize: '2rem', marginBottom: 16 }}>⟳</div>
              Loading dashboard...
            </div>
          ) : (
            <>
              {activeTab === 'Overview' && <OverviewTab orders={orders} reservations={reservations} totalRevenue={totalRevenue} todayOrders={todayOrders} />}
              {activeTab === 'Orders' && <OrdersTab orders={orders} onUpdateStatus={updateOrderStatus} />}
              {activeTab === 'Reservations' && <ReservationsTab reservations={reservations} onDelete={deleteReservation} />}
              {activeTab === 'Menu Items' && <MenuItemsTab items={menuItems} setItems={setMenuItems} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 28 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 12 }}>{label}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: color || 'var(--cream)', fontWeight: 700 }}>{value}</div>
          {sub && <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: 6 }}>{sub}</div>}
        </div>
        <div style={{ width: 48, height: 48, background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={20} color="var(--gold)" />
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ orders, reservations, totalRevenue, todayOrders }) {
  const statusCounts = orders.reduce((acc, o) => { acc[o.status] = (acc[o.status] || 0) + 1; return acc; }, {});

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 48 }}>
        <StatCard icon={DollarSign} label="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} sub={`${orders.length} orders total`} color="var(--gold)" />
        <StatCard icon={ShoppingBag} label="Today's Orders" value={todayOrders} sub="Last 24 hours" />
        <StatCard icon={Calendar} label="Reservations" value={reservations.length} sub="All time" />
        <StatCard icon={TrendingUp} label="Avg Order Value" value={orders.length ? `₹${Math.round(totalRevenue / orders.length)}` : '₹0'} />
      </div>

      {/* Recent Orders */}
      <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 32, marginBottom: 32 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 24 }}>Recent Orders</h3>
        {orders.slice(0, 5).map(order => (
          <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #1a1a1a' }}>
            <div>
              <div style={{ color: 'var(--cream)', fontSize: '0.85rem', fontWeight: 600 }}>#{order.id.slice(0, 8).toUpperCase()}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: 2 }}>{order.address?.name || 'Customer'}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)', fontSize: '1rem' }}>₹{order.total}</div>
              <StatusBadge status={order.status} />
            </div>
          </div>
        ))}
      </div>

      {/* Order Status Breakdown */}
      <div style={{ background: '#111', border: '1px solid #1a1a1a', padding: 32 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--cream)', marginBottom: 24 }}>Order Status Breakdown</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          {[['preparing', '#f59e0b'], ['out for delivery', '#3b82f6'], ['delivered', '#10b981'], ['cancelled', '#ef4444']].map(([s, color]) => (
            <div key={s} style={{ textAlign: 'center', padding: 20, background: '#1a1a1a' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color, marginBottom: 8 }}>{statusCounts[s] || 0}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = { preparing: '#f59e0b', 'out for delivery': '#3b82f6', delivered: '#10b981', cancelled: '#ef4444', confirmed: '#10b981', pending: '#f59e0b' };
  return (
    <span style={{ fontSize: '0.68rem', padding: '3px 8px', background: `${colors[status] || '#666'}22`, color: colors[status] || '#666', border: `1px solid ${colors[status] || '#666'}44`, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
      {status || 'pending'}
    </span>
  );
}

function OrdersTab({ orders, onUpdateStatus }) {
  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--cream)', marginBottom: 24 }}>All Orders ({orders.length})</h2>
      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-secondary)' }}>No orders yet</div>
      ) : orders.map(order => (
        <div key={order.id} style={{ background: '#111', border: '1px solid #1a1a1a', padding: 28, marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, color: 'var(--cream)' }}>#{order.id.slice(0, 8).toUpperCase()}</span>
                <StatusBadge status={order.status} />
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: 6 }}>
                {order.address?.name} · {order.address?.phone}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: 2 }}>
                {order.address?.flat}, {order.address?.street}, {order.address?.city}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)' }}>₹{order.total}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{order.items?.length} item(s)</div>
            </div>
          </div>

          {/* Items */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
            {order.items?.map((item, i) => (
              <span key={i} style={{ background: '#1a1a1a', padding: '4px 10px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {item.name} ×{item.qty}
              </span>
            ))}
          </div>

          {/* Status Update */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['preparing', 'out for delivery', 'delivered', 'cancelled'].map(s => (
              <button key={s} onClick={() => onUpdateStatus(order.id, s)} style={{
                padding: '7px 14px', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                background: order.status === s ? 'var(--gold)' : 'transparent',
                color: order.status === s ? 'var(--black)' : 'var(--text-secondary)',
                border: `1px solid ${order.status === s ? 'var(--gold)' : '#2a2a2a'}`,
                cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--font-sans)'
              }}>{s}</button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ReservationsTab({ reservations, onDelete }) {
  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--cream)', marginBottom: 24 }}>Reservations ({reservations.length})</h2>
      {reservations.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-secondary)' }}>No reservations yet</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
          {reservations.map(res => (
            <div key={res.id} style={{ background: '#111', border: '1px solid #1a1a1a', padding: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--cream)' }}>{res.name}</div>
                <button onClick={() => onDelete(res.id)} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}>
                  <Trash2 size={14} />
                </button>
              </div>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[['📅 Date', res.date], ['🕐 Time', res.time], ['👥 Guests', res.guests], ['📞 Phone', res.phone], ['📧 Email', res.email]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                    <span style={{ color: 'var(--cream)' }}>{v}</span>
                  </div>
                ))}
                {res.requests && (
                  <div style={{ background: '#1a1a1a', padding: '10px 12px', marginTop: 8, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    "{res.requests}"
                  </div>
                )}
              </div>
              <div style={{ marginTop: 16 }}>
                <StatusBadge status={res.status || 'confirmed'} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MenuItemsTab({ items, setItems }) {
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', description: '', price: '', category: 'signature', emoji: '🥛' });

  const handleAdd = async () => {
    if (!newItem.name || !newItem.price) { toast.error('Name and price are required'); return; }
    try {
      const ref = await addDoc(collection(db, 'menuItems'), { ...newItem, price: Number(newItem.price), createdAt: serverTimestamp() });
      setItems(prev => [...prev, { id: ref.id, ...newItem, price: Number(newItem.price) }]);
      setAdding(false);
      setNewItem({ name: '', description: '', price: '', category: 'signature', emoji: '🥛' });
      toast.success('Menu item added');
    } catch { toast.error('Failed to add item'); }
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, 'menuItems', id));
    setItems(prev => prev.filter(i => i.id !== id));
    toast.success('Item deleted');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--cream)' }}>Custom Menu Items ({items.length})</h2>
        <button className="btn-gold" onClick={() => setAdding(a => !a)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', fontSize: '0.78rem' }}>
          <span><Plus size={14} style={{ display: 'inline', marginRight: 4 }} />Add Item</span>
        </button>
      </div>

      {adding && (
        <div style={{ background: '#111', border: '1px solid var(--gold-dark)', padding: 32, marginBottom: 32 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--gold)', marginBottom: 24 }}>New Menu Item</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ gridColumn: '1/-1' }}><label>Name *</label><input value={newItem.name} onChange={e => setNewItem(n => ({ ...n, name: e.target.value }))} placeholder="Shake name" /></div>
            <div><label>Price (₹) *</label><input type="number" value={newItem.price} onChange={e => setNewItem(n => ({ ...n, price: e.target.value }))} placeholder="399" /></div>
            <div><label>Emoji</label><input value={newItem.emoji} onChange={e => setNewItem(n => ({ ...n, emoji: e.target.value }))} placeholder="🥛" /></div>
            <div style={{ gridColumn: '1/-1' }}><label>Category</label>
              <select value={newItem.category} onChange={e => setNewItem(n => ({ ...n, category: e.target.value }))}>
                {['signature', 'chocolate', 'fruit', 'icecream', 'premium'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ gridColumn: '1/-1' }}><label>Description</label><textarea value={newItem.description} onChange={e => setNewItem(n => ({ ...n, description: e.target.value }))} rows={3} /></div>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
            <button className="btn-gold" onClick={handleAdd}><span>Save Item</span></button>
            <button className="btn-outline" onClick={() => setAdding(false)}>Cancel</button>
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-secondary)' }}>No custom menu items yet. Items from code are shown on the Menu page.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
          {items.map(item => (
            <div key={item.id} style={{ background: '#111', border: '1px solid #1a1a1a', padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '2rem' }}>{item.emoji}</span>
                <button onClick={() => handleDelete(item.id)} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}><Trash2 size={14} /></button>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: 'var(--cream)', marginTop: 12 }}>{item.name}</div>
              <div style={{ color: 'var(--gold)', fontWeight: 700, marginTop: 4 }}>₹{item.price}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: 8, lineHeight: 1.6 }}>{item.description}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}