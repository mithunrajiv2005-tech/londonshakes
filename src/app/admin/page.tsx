'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRestaurantStore, Order, Reservation } from '@/store/restaurantStore';
import { menuCategories } from '@/data/restaurantData';
import { LayoutDashboard, ShoppingBag, Calendar, Package, Plus, Trash2, ShieldCheck, DollarSign, TrendingUp, Users, Edit2, Settings } from 'lucide-react';
import toast from 'react-hot-toast';

const TABS = ['Overview', 'Orders', 'Reservations', 'Menu Editor', 'Site Settings'] as const;

export default function AdminPage() {
  const router = useRouter();
  const user = useRestaurantStore((state) => state.user);
  
  const orders = useRestaurantStore((state) => state.orders);
  const reservations = useRestaurantStore((state) => state.reservations);
  const menuItems = useRestaurantStore((state) => state.menuItems);
  
  const updateOrderStatus = useRestaurantStore((state) => state.updateOrderStatus);
  const cancelReservation = useRestaurantStore((state) => state.cancelReservation);
  const addMenuItem = useRestaurantStore((state) => state.addMenuItem);
  const deleteMenuItem = useRestaurantStore((state) => state.deleteMenuItem);
  const updateMenuItem = useRestaurantStore((state) => state.updateMenuItem);

  const restaurantInfo = useRestaurantStore((state) => state.restaurantInfo);
  const updateRestaurantInfo = useRestaurantStore((state) => state.updateRestaurantInfo);
  const chef = useRestaurantStore((state) => state.chef);
  const updateChefInfo = useRestaurantStore((state) => state.updateChefInfo);
  const upcomingEvents = useRestaurantStore((state) => state.upcomingEvents);
  const updateUpcomingEvents = useRestaurantStore((state) => state.updateUpcomingEvents);

  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('Overview');
  const [addingItem, setAddingItem] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  
  // Menu form
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    category: 'shakes',
    course: 'Thick Shakes',
    badge: '',
    dietary: [] as string[],
    allergens: [] as string[]
  });

  const [editItemForm, setEditItemForm] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    course: '',
    badge: ''
  });

  const startEditing = (item: any) => {
    setEditingItemId(item.id);
    setEditItemForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      course: item.course,
      badge: item.badge || ''
    });
  };

  // Authorization check
  useEffect(() => {
    if (!user || user.email !== 'admin@thelondon.co.uk') {
      toast.error('Access Denied. Admin credentials required.');
      router.push('/account');
    }
  }, [user, router]);

  if (!user || user.email !== 'admin@thelondon.co.uk') {
    return (
      <div className="page-wrapper" style={{ background: 'var(--black)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Redirecting to login...</p>
      </div>
    );
  }

  // Math calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.status !== 'cancelled' ? o.total : 0), 0);
  const activeOrdersCount = orders.filter(o => o.status === 'preparing' || o.status === 'out for delivery').length;
  const avgOrderValue = orders.length ? Math.round(totalRevenue / orders.length) : 0;

  // Add Item to Menu Handler
  const handleAddMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price) {
      toast.error('Item name and price are required.');
      return;
    }
    
    // Choose appropriate simulated gradient based on category
    const catGradients: Record<string, string> = {
      shakes: 'food-photo-cocktail',
      burgers: 'food-photo-lunch',
      pastas: 'food-photo-dinner',
      snacks: 'food-photo-brunch',
      waffles: 'food-photo-dessert',
      drinks: 'food-photo-beverage',
    };

    addMenuItem({
      name: newItem.name,
      description: newItem.description,
      price: parseFloat(newItem.price),
      category: newItem.category,
      course: newItem.course,
      badge: newItem.badge || null,
      dietary: newItem.dietary,
      allergens: newItem.allergens,
      gradient: catGradients[newItem.category] || 'food-photo-dinner'
    });

    toast.success(`${newItem.name} added to the active menu.`);
    setAddingItem(false);
    setNewItem({
      name: '',
      description: '',
      price: '',
      category: 'shakes',
      course: 'Thick Shakes',
      badge: '',
      dietary: [],
      allergens: []
    });
  };

  const handleDeleteItem = (id: string, name: string) => {
    deleteMenuItem(id);
    toast.success(`${name} deleted from active menu.`);
  };

  return (
    <div className="page-wrapper" style={{ background: '#050505', minHeight: '100vh' }}>
      
      {/* Header */}
      <div style={{ background: '#0a0a0a', borderBottom: '1px solid var(--dark-border)', padding: '40px 0 0' }}>
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '8px' }}>
                System Controls
              </div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: 'var(--cream)' }}>
                Maître d&apos; Control Portal
              </h1>
            </div>
            
            <span 
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                padding: '6px 16px',
                background: 'rgba(201,168,76,0.08)',
                color: 'var(--gold)',
                border: '1px solid rgba(201,168,76,0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <ShieldCheck size={14} />
              Session Authorized
            </span>
          </div>

          {/* Admin Tabs */}
          <div className="flex gap-2 overflow-x-auto">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setAddingItem(false);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '14px 24px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: activeTab === tab ? 'var(--gold)' : 'var(--text-secondary)',
                  borderBottom: activeTab === tab ? '2px solid var(--gold)' : '2px solid transparent',
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Tab Panels */}
      <div style={{ padding: '48px 0 100px' }}>
        <div className="container">
          
          {/* OVERVIEW PANEL */}
          {activeTab === 'Overview' && (
            <div>
              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                  { Icon: DollarSign, label: 'Gross Revenue', val: `£${totalRevenue.toLocaleString()}`, desc: `${orders.length} placed orders` },
                  { Icon: ShoppingBag, label: 'Active Pipeline', val: activeOrdersCount, desc: 'Awaiting dispatch' },
                  { Icon: Calendar, label: 'Total Bookings', val: reservations.length, desc: 'Reservations logged' },
                  { Icon: TrendingUp, label: 'Avg Order Value', val: `£${avgOrderValue}`, desc: 'Per delivery checkout' }
                ].map(({ Icon, label, val, desc }) => (
                  <div key={label} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', color: 'var(--cream)', fontWeight: 600 }}>{val}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginTop: '4px' }}>{desc}</div>
                    </div>
                    <div style={{ width: '44px', height: '44px', background: 'var(--black)', border: '1px solid var(--dark-border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={18} color="var(--gold)" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Active Lists */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Orders */}
                <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '32px' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--cream)', marginBottom: '20px' }}>
                    Recent Order Pipeline
                  </h3>
                  {orders.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>No orders logged.</p>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {orders.slice(0, 5).map(order => (
                        <div key={order.id} className="flex justify-between items-center py-3 border-b border-dark-border-2">
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--cream)' }}>#{order.id}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{order.address.name} · {order.type}</div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--gold)' }}>£{order.total}</div>
                            <span 
                              style={{ 
                                fontSize: '0.58rem', 
                                padding: '2px 6px', 
                                textTransform: 'uppercase', 
                                border: '1px solid rgba(201,168,76,0.2)', 
                                color: order.status === 'delivered' ? '#10b981' : '#f59e0b',
                                background: 'rgba(5,5,5,0.6)',
                              }}
                            >
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Bookings */}
                <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '32px' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--cream)', marginBottom: '20px' }}>
                    Recent Reservations
                  </h3>
                  {reservations.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>No table reservations logged.</p>
                  ) : (
                    <div className="flex flex-col gap-4">
                      {reservations.slice(0, 5).map(res => (
                        <div key={res.id} className="flex justify-between items-center py-3 border-b border-dark-border-2">
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--cream)' }}>{res.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{res.date} at {res.time} · {res.guests} Guests</div>
                          </div>
                          <span 
                            style={{ 
                              fontSize: '0.58rem', 
                              padding: '2px 6px', 
                              textTransform: 'uppercase', 
                              border: '1px solid rgba(201,168,76,0.2)', 
                              color: res.status === 'confirmed' ? '#10b981' : '#ef4444',
                              background: 'rgba(5,5,5,0.6)',
                            }}
                          >
                            {res.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ORDERS MANAGEMENT TAB */}
          {activeTab === 'Orders' && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cream)', marginBottom: '24px' }}>
                All Incoming Orders ({orders.length})
              </h2>
              
              {orders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)', background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}>
                  No customer orders logged.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {orders.map(order => (
                    <div key={order.id} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '32px' }}>
                      <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-3">
                            <span style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--cream)', fontFamily: 'monospace' }}>#{order.id}</span>
                            <span className={`status-badge status-${order.status.replace(/ /g, '-')}`}>
                              {order.status}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
                            Customer: {order.address.name} · Contact: {order.address.phone} <br />
                            {order.type === 'delivery' && `Address: ${order.address.flat}, ${order.address.street}, ${order.address.city}`}
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)' }}>£{order.total}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Type: {order.type.toUpperCase()}</div>
                        </div>
                      </div>

                      {/* Items Row */}
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                        {order.items.map(item => (
                          <span key={item.id} style={{ background: 'var(--black)', border: '1px solid var(--dark-border-2)', padding: '4px 10px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            {item.name} ×{item.qty}
                          </span>
                        ))}
                      </div>

                      {/* Controls */}
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-dark-border-2">
                        {(['preparing', 'out for delivery', 'delivered', 'cancelled'] as const).map(status => (
                          <button
                            key={status}
                            onClick={() => {
                              updateOrderStatus(order.id, status);
                              toast.success(`Order #${order.id} updated to ${status}`);
                            }}
                            style={{
                              padding: '8px 16px',
                              fontSize: '0.68rem',
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                              fontWeight: 600,
                              background: order.status === status ? 'var(--gold)' : 'transparent',
                              color: order.status === status ? 'var(--black)' : 'var(--text-secondary)',
                              border: `1px solid ${order.status === status ? 'var(--gold)' : 'var(--dark-border-2)'}`,
                              cursor: 'pointer',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* RESERVATIONS TAB */}
          {activeTab === 'Reservations' && (
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cream)', marginBottom: '24px' }}>
                All Reservations ({reservations.length})
              </h2>

              {reservations.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)', background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}>
                  No table bookings logged.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {reservations.map(res => (
                    <div key={res.id} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div className="flex justify-between items-start gap-4 mb-4">
                          <div>
                            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--cream)' }}>{res.name}</h4>
                            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Code: #{res.id}</span>
                          </div>
                          <span 
                            style={{
                              fontSize: '0.62rem',
                              padding: '2px 8px',
                              textTransform: 'uppercase',
                              background: res.status === 'confirmed' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                              color: res.status === 'confirmed' ? '#10b981' : '#ef4444',
                              border: res.status === 'confirmed' ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(239,68,68,0.3)'
                            }}
                          >
                            {res.status}
                          </span>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                          <div>Date: <strong style={{ color: 'var(--cream)' }}>{res.date}</strong></div>
                          <div>Time: <strong style={{ color: 'var(--cream)' }}>{res.time}</strong></div>
                          <div>Guests: <strong style={{ color: 'var(--cream)' }}>{res.guests} Guests</strong></div>
                          <div>Phone: <strong style={{ color: 'var(--cream)' }}>{res.phone}</strong></div>
                          <div>Email: <strong style={{ color: 'var(--cream)' }}>{res.email}</strong></div>
                          {res.occasion !== 'None' && <div>Occasion: <strong style={{ color: 'var(--gold)' }}>{res.occasion}</strong></div>}
                        </div>

                        {res.requests && (
                          <div style={{ background: 'var(--black)', padding: '12px', fontSize: '0.78rem', color: 'var(--text-secondary)', border: '1px solid var(--dark-border-2)', fontStyle: 'italic', marginBottom: '20px' }}>
                            &ldquo;{res.requests}&rdquo;
                          </div>
                        )}
                      </div>

                      {res.status === 'confirmed' && (
                        <button 
                          onClick={() => {
                            cancelReservation(res.id);
                            toast.success(`Booking #${res.id} cancelled.`);
                          }}
                          style={{
                            width: '100%',
                            padding: '10px 0',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            background: 'transparent',
                            color: '#ef4444',
                            fontSize: '0.68rem',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            cursor: 'pointer'
                          }}
                          className="hover:bg-red-500/10 transition-colors"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* MENU EDITOR TAB */}
          {activeTab === 'Menu Editor' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cream)' }}>
                  Menu Catalog Override ({menuItems.length} items)
                </h2>
                
                <button 
                  onClick={() => setAddingItem(!addingItem)} 
                  className="btn-gold"
                  style={{ padding: '10px 20px', fontSize: '0.72rem' }}
                >
                  <span>
                    <Plus size={12} style={{ display: 'inline', marginRight: '4px' }} />
                    Add New Dish
                  </span>
                </button>
              </div>

              {/* Add Item form panel */}
              {addingItem && (
                <div style={{ background: 'var(--dark-card)', border: '1px solid var(--gold)', padding: '40px', marginBottom: '40px' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                    New Hearth Recipe
                  </h3>
                  
                  <form onSubmit={handleAddMenuItem} className="flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="form-label">Dish / Drink Title *</label>
                        <input 
                          type="text" 
                          required
                          value={newItem.name}
                          onChange={e => setNewItem(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Strawberry Monster ..."
                        />
                      </div>
                      <div>
                        <label className="form-label">Price (₹) *</label>
                        <input 
                          type="number" 
                          required
                          value={newItem.price}
                          onChange={e => setNewItem(prev => ({ ...prev, price: e.target.value }))}
                          placeholder="200"
                        />
                      </div>
                      <div>
                        <label className="form-label">Menu Category *</label>
                        <select 
                          value={newItem.category}
                          onChange={e => setNewItem(prev => ({ ...prev, category: e.target.value }))}
                        >
                          {menuCategories.map(cat => (
                            <option key={cat.id} value={cat.id}>{cat.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="form-label">Course (e.g. Thick Shakes, Burgers, Pasta)</label>
                        <input 
                          type="text"
                          value={newItem.course}
                          onChange={e => setNewItem(prev => ({ ...prev, course: e.target.value }))}
                          placeholder="Thick Shakes"
                        />
                      </div>
                      <div>
                        <label className="form-label">Special Badge Tag (Optional)</label>
                        <input 
                          type="text"
                          value={newItem.badge}
                          onChange={e => setNewItem(prev => ({ ...prev, badge: e.target.value }))}
                          placeholder="Chef's Signature"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="form-label">Description & Inclusions *</label>
                      <textarea 
                        required
                        value={newItem.description}
                        onChange={e => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Detail of ingredients, garnish..."
                        rows={3}
                      />
                    </div>

                    <div className="flex gap-4">
                      <button type="submit" className="btn-gold">
                        <span>Save to Catalog</span>
                      </button>
                      <button type="button" onClick={() => setAddingItem(false)} className="btn-outline">
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Items Table / List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {menuItems.map(item => (
                  <div key={item.id} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '24px 32px' }}>
                    {editingItemId === item.id ? (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          updateMenuItem(item.id, {
                            name: editItemForm.name,
                            description: editItemForm.description,
                            price: parseFloat(editItemForm.price),
                            category: editItemForm.category,
                            course: editItemForm.course,
                            badge: editItemForm.badge || null,
                          });
                          setEditingItemId(null);
                          toast.success(`${editItemForm.name} updated.`);
                        }}
                        className="flex flex-col gap-4 w-full"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="form-label">Dish Title</label>
                            <input 
                              value={editItemForm.name}
                              onChange={e => setEditItemForm(prev => ({ ...prev, name: e.target.value }))}
                              required
                            />
                          </div>
                          <div>
                            <label className="form-label">Price (₹)</label>
                            <input 
                              type="number"
                              value={editItemForm.price}
                              onChange={e => setEditItemForm(prev => ({ ...prev, price: e.target.value }))}
                              required
                            />
                          </div>
                          <div>
                            <label className="form-label">Category</label>
                            <select 
                              value={editItemForm.category}
                              onChange={e => setEditItemForm(prev => ({ ...prev, category: e.target.value }))}
                            >
                              {menuCategories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.label}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="form-label">Course</label>
                            <input 
                              value={editItemForm.course}
                              onChange={e => setEditItemForm(prev => ({ ...prev, course: e.target.value }))}
                            />
                          </div>
                          <div>
                            <label className="form-label">Tag Badge</label>
                            <input 
                              value={editItemForm.badge}
                              onChange={e => setEditItemForm(prev => ({ ...prev, badge: e.target.value }))}
                            />
                          </div>
                        </div>
                        <div>
                          <label className="form-label">Description</label>
                          <textarea 
                            value={editItemForm.description}
                            onChange={e => setEditItemForm(prev => ({ ...prev, description: e.target.value }))}
                            required
                            rows={2}
                          />
                        </div>
                        <div className="flex gap-2">
                          <button type="submit" className="btn-gold" style={{ padding: '8px 16px', fontSize: '0.68rem' }}>
                            Save
                          </button>
                          <button type="button" onClick={() => setEditingItemId(null)} className="btn-outline" style={{ padding: '8px 16px', fontSize: '0.68rem' }}>
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex justify-between items-center w-full">
                        <div>
                          <div className="flex items-center gap-3">
                            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--cream)' }}>
                              {item.name}
                            </h4>
                            <span style={{ fontSize: '0.62rem', padding: '2px 6px', background: 'var(--black)', border: '1px solid var(--dark-border-2)', color: 'var(--text-secondary)' }}>
                              {item.category.toUpperCase()} · {item.course}
                            </span>
                          </div>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>{item.description}</p>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--gold)', fontWeight: 600 }}>
                            ₹{item.price}
                          </span>
                          <button
                            onClick={() => startEditing(item)}
                            style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}
                            className="hover:text-gold transition-colors"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item.id, item.name)}
                            style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}
                            className="hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SITE SETTINGS TAB */}
          {activeTab === 'Site Settings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              
              {/* Brand Settings Form */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                  Brand Settings
                </h3>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    updateRestaurantInfo({
                      name: formData.get('name') as string,
                      tagline: formData.get('tagline') as string,
                      description: formData.get('description') as string,
                    });
                    toast.success('Brand settings updated!');
                  }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="form-label">Restaurant Name</label>
                      <input name="name" defaultValue={restaurantInfo.name} required />
                    </div>
                    <div>
                      <label className="form-label">Tagline</label>
                      <input name="tagline" defaultValue={restaurantInfo.tagline} required />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Description</label>
                    <textarea name="description" defaultValue={restaurantInfo.description} rows={3} required />
                  </div>
                  <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
                    <span>Save Brand Settings</span>
                  </button>
                </form>
              </div>

              {/* Contact & Location Form */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                  Contact & Location
                </h3>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    updateRestaurantInfo({
                      location: {
                        ...restaurantInfo.location,
                        fullAddress: formData.get('fullAddress') as string,
                      },
                      contact: {
                        ...restaurantInfo.contact,
                        phone: formData.get('phone') as string,
                        email: formData.get('email') as string,
                      }
                    });
                    toast.success('Contact and location settings updated!');
                  }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="form-label">Phone Number</label>
                      <input name="phone" defaultValue={restaurantInfo.contact.phone} required />
                    </div>
                    <div>
                      <label className="form-label">Email Enquiries</label>
                      <input name="email" type="email" defaultValue={restaurantInfo.contact.email} required />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Full Address</label>
                    <input name="fullAddress" defaultValue={restaurantInfo.location.fullAddress} required />
                  </div>
                  <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
                    <span>Save Contact & Location</span>
                  </button>
                </form>
              </div>

              {/* Chef Settings Form */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                  Chef Biography & Philosophy
                </h3>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    updateChefInfo({
                      name: formData.get('chefName') as string,
                      title: formData.get('chefTitle') as string,
                      bio: formData.get('chefBio') as string,
                      philosophy: formData.get('chefPhilosophy') as string,
                    });
                    toast.success('Chef settings updated!');
                  }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="form-label">Chef Name</label>
                      <input name="chefName" defaultValue={chef.name} required />
                    </div>
                    <div>
                      <label className="form-label">Chef Title</label>
                      <input name="chefTitle" defaultValue={chef.title} required />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Chef Philosophy (Quote)</label>
                    <input name="chefPhilosophy" defaultValue={chef.philosophy} required />
                  </div>
                  <div>
                    <label className="form-label">Chef Biography</label>
                    <textarea name="chefBio" defaultValue={chef.bio} rows={4} required />
                  </div>
                  <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
                    <span>Save Chef Settings</span>
                  </button>
                </form>
              </div>

              {/* Upcoming Events Form */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                  Upcoming Lounge Events
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                  {upcomingEvents.map((event, index) => (
                    <form 
                      key={event.id}
                      onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        const updatedEvents = [...upcomingEvents];
                        updatedEvents[index] = {
                          ...event,
                          title: formData.get('title') as string,
                          subtitle: formData.get('subtitle') as string,
                          description: formData.get('description') as string,
                          date: formData.get('date') as string,
                          time: formData.get('time') as string,
                          price: formData.get('price') as string,
                          capacity: formData.get('capacity') as string,
                        };
                        updateUpcomingEvents(updatedEvents);
                        toast.success(`Event "${event.title}" updated!`);
                      }}
                      style={{ borderBottom: '1px solid var(--dark-border-2)', paddingBottom: '28px' }}
                      className="flex flex-col gap-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="form-label">Event Title</label>
                          <input name="title" defaultValue={event.title} required />
                        </div>
                        <div>
                          <label className="form-label">Subtitle</label>
                          <input name="subtitle" defaultValue={event.subtitle} required />
                        </div>
                        <div>
                          <label className="form-label">Date</label>
                          <input name="date" defaultValue={event.date} required />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="form-label">Time</label>
                          <input name="time" defaultValue={event.time} required />
                        </div>
                        <div>
                          <label className="form-label">Ticket Price</label>
                          <input name="price" defaultValue={event.price} required />
                        </div>
                        <div>
                          <label className="form-label">Capacity / Status</label>
                          <input name="capacity" defaultValue={event.capacity} required />
                        </div>
                      </div>
                      <div>
                        <label className="form-label">Description</label>
                        <textarea name="description" defaultValue={event.description} rows={2} required />
                      </div>
                      <button type="submit" className="btn-outline" style={{ alignSelf: 'flex-start', padding: '8px 16px', fontSize: '0.68rem' }}>
                        <span>Update Event {index + 1}</span>
                      </button>
                    </form>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>
      </div>

    </div>
  );
}
