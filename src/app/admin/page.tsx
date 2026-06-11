'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRestaurantStore, Order, Reservation } from '@/store/restaurantStore';
import { 
  LayoutDashboard, ShoppingBag, Calendar, Package, Plus, Trash2, 
  ShieldCheck, DollarSign, TrendingUp, Users, Edit2, Settings, 
  Image as ImageIcon, Award, BookOpen, Clock, Heart, CreditCard, Check, MapPin
} from 'lucide-react';
import toast from 'react-hot-toast';

const TABS = [
  'Overview', 'Orders', 'Payments Manager', 'Reservations', 'Menu Manager', 
  'Events Manager', 'Private Dining', 'Chef & Site Settings'
] as const;

const IMAGE_PRESETS = [
  {
    category: 'Shakes & Coolers',
    items: [
      { name: 'Strawberry Monster', url: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=600&auto=format&fit=crop' },
      { name: 'Chocolate Oreo Shake', url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=600&auto=format&fit=crop' },
      { name: 'Mango Fusion Shake', url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop' },
      { name: 'Tropical Mojito', url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    category: 'Burgers & Savories',
    items: [
      { name: 'Classic Cheeseburger', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop' },
      { name: 'Toasted Club Sandwich', url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    category: 'Pasta & Noodles',
    items: [
      { name: 'Creamy Alfredo Pasta', url: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600&auto=format&fit=crop' },
      { name: 'Garlic Spaghetti', url: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    category: 'Waffles & Desserts',
    items: [
      { name: 'Fresh Waffle with Ice Cream', url: 'https://images.unsplash.com/photo-1562376502-6f769499c886?q=80&w=600&auto=format&fit=crop' },
      { name: 'Warm Chocolate Lava Cake', url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=600&auto=format&fit=crop' }
    ]
  },
  {
    category: 'Lounge Events',
    items: [
      { name: 'Acoustic Band Night', url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=600&auto=format&fit=crop' },
      { name: 'Gastronomy Dining Hall', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop' }
    ]
  }
];

export default function AdminPage() {
  const router = useRouter();
  const user = useRestaurantStore((state) => state.user);
  
  const orders = useRestaurantStore((state) => state.orders);
  const reservations = useRestaurantStore((state) => state.reservations);
  const menuItems = useRestaurantStore((state) => state.menuItems);
  const menuCategories = useRestaurantStore((state) => state.menuCategories);
  const upcomingEvents = useRestaurantStore((state) => state.upcomingEvents);
  const privateEventTypes = useRestaurantStore((state) => state.privateEventTypes);
  const restaurantInfo = useRestaurantStore((state) => state.restaurantInfo);
  const chef = useRestaurantStore((state) => state.chef);
  
  const updateOrderStatus = useRestaurantStore((state) => state.updateOrderStatus);
  const updateOrderPaymentStatus = useRestaurantStore((state) => state.updateOrderPaymentStatus);
  const cancelReservation = useRestaurantStore((state) => state.cancelReservation);
  
  const addMenuItem = useRestaurantStore((state) => state.addMenuItem);
  const deleteMenuItem = useRestaurantStore((state) => state.deleteMenuItem);
  const updateMenuItem = useRestaurantStore((state) => state.updateMenuItem);

  const addMenuCategory = useRestaurantStore((state) => state.addMenuCategory);
  const deleteMenuCategory = useRestaurantStore((state) => state.deleteMenuCategory);
  const updateMenuCategory = useRestaurantStore((state) => state.updateMenuCategory);

  const addUpcomingEvent = useRestaurantStore((state) => state.addUpcomingEvent);
  const deleteUpcomingEvent = useRestaurantStore((state) => state.deleteUpcomingEvent);
  const updateUpcomingEvent = useRestaurantStore((state) => state.updateUpcomingEvent);

  const addPrivateEventType = useRestaurantStore((state) => state.addPrivateEventType);
  const deletePrivateEventType = useRestaurantStore((state) => state.deletePrivateEventType);
  const updatePrivateEventType = useRestaurantStore((state) => state.updatePrivateEventType);

  const updateRestaurantInfo = useRestaurantStore((state) => state.updateRestaurantInfo);
  const updateChefInfo = useRestaurantStore((state) => state.updateChefInfo);

  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('Overview');
  
  // Modals / Form States
  const [addingItem, setAddingItem] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  
  const [addingCategory, setAddingCategory] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);

  const [addingEvent, setAddingEvent] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  const [addingPrivate, setAddingPrivate] = useState(false);
  const [editingPrivateId, setEditingPrivateId] = useState<string | null>(null);

  // Forms
  const [newItem, setNewItem] = useState({
    name: '', description: '', price: '', category: 'shakes', course: 'Thick Shakes', badge: '', dietary: [] as string[], allergens: [] as string[], image: ''
  });
  const [editItemForm, setEditItemForm] = useState({
    name: '', description: '', price: '', category: '', course: '', badge: '', dietary: [] as string[], allergens: [] as string[], image: ''
  });

  const [newCategory, setNewCategory] = useState({ id: '', label: '', icon: '✦', desc: '' });
  const [editCategoryForm, setEditCategoryForm] = useState({ label: '', icon: '✦', desc: '' });

  const [newEvent, setNewEvent] = useState({
    title: '', subtitle: '', description: '', date: '', time: '', price: '', capacity: '', type: 'shakes', image: ''
  });
  const [editEventForm, setEditEventForm] = useState({
    title: '', subtitle: '', description: '', date: '', time: '', price: '', capacity: '', type: '', image: ''
  });

  const [newPrivate, setNewPrivate] = useState({
    title: '', subtitle: '', description: '', capacity: '', rooms: '', includes: '', icon: '◈', image: ''
  });
  const [editPrivateForm, setEditPrivateForm] = useState({
    title: '', subtitle: '', description: '', capacity: '', rooms: '', includes: '', icon: '', image: ''
  });

  // Hours, Awards, Instagram Adders
  const [newHour, setNewHour] = useState({ days: '', lunch: '', dinner: '' });
  const [newAward, setNewAward] = useState({ year: '', award: '', org: '' });
  const [newInsta, setNewInsta] = useState({ caption: '', url: '', gradient: 'linear-gradient(135deg, #0d0d0d, #1a1a1a, #0d0d0d)' });

  // Chef List strings
  const [chefEducationStr, setChefEducationStr] = useState('');
  const [chefMediaStr, setChefMediaStr] = useState('');
  const [chefSignatureStr, setChefSignatureStr] = useState('');

  // Image Presets Selector Helper
  const [selectedPresetInputId, setSelectedPresetInputId] = useState<string | null>(null);

  // Helper to compress and convert file to Base64 Data URL
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const loadingToast = toast.loading('Processing image...');
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 800;
            const MAX_HEIGHT = 600;
            let width = img.width;
            let height = img.height;

            if (width > height) {
              if (width > MAX_WIDTH) {
                height *= MAX_WIDTH / width;
                width = MAX_WIDTH;
              }
            } else {
              if (height > MAX_HEIGHT) {
                width *= MAX_HEIGHT / height;
                height = MAX_HEIGHT;
              }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(img, 0, 0, width, height);
              const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
              resolve(dataUrl);
            } else {
              resolve(event.target?.result as string);
            }
          };
          img.src = event.target?.result as string;
        };
        reader.onerror = (err) => reject(err);
        reader.readAsDataURL(file);
      });

      callback(base64);
      toast.dismiss(loadingToast);
      toast.success('Image processed successfully!');
    } catch (err) {
      toast.dismiss(loadingToast);
      toast.error('Failed to process image file.');
      console.error(err);
    }
  };

  // Authorization check
  useEffect(() => {
    if (!user || user.email !== 'admin@thelondon.co.uk') {
      toast.error('Access Denied. Admin credentials required.');
      router.push('/account');
    }
  }, [user, router]);

  // Load Chef details lists initially
  useEffect(() => {
    if (chef) {
      setChefEducationStr(chef.education.join('\n'));
      setChefMediaStr(chef.media.join(', '));
      setChefSignatureStr(chef.signature.join(', '));
    }
  }, [chef]);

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

  // Image Presets Overlay
  const renderImagePresets = (onSelect: (url: string) => void) => (
    <div style={{ background: '#0e0e0e', border: '1px solid var(--dark-border)', padding: '16px', marginTop: '8px' }}>
      <p style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold)', marginBottom: '12px' }}>
        Choose a premium Unsplash preset photo:
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {IMAGE_PRESETS.map((grp) => (
          <div key={grp.category}>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>{grp.category}</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {grp.items.map((img) => (
                <button
                  key={img.name}
                  type="button"
                  onClick={() => {
                    onSelect(img.url);
                    toast.success(`Selected preset: ${img.name}`);
                  }}
                  style={{
                    background: 'var(--black)',
                    border: '1px solid var(--dark-border-2)',
                    padding: '4px 8px',
                    fontSize: '0.68rem',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  className="hover:border-gold hover:text-cream"
                >
                  {img.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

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
                  setEditingItemId(null);
                  setAddingCategory(false);
                  setEditingCategoryId(null);
                  setAddingEvent(false);
                  setEditingEventId(null);
                  setAddingPrivate(false);
                  setEditingPrivateId(null);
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
                  { Icon: DollarSign, label: 'Gross Revenue', val: `₹${totalRevenue.toLocaleString()}`, desc: `${orders.length} placed orders` },
                  { Icon: ShoppingBag, label: 'Active Pipeline', val: activeOrdersCount, desc: 'Awaiting dispatch' },
                  { Icon: Calendar, label: 'Total Bookings', val: reservations.length, desc: 'Reservations logged' },
                  { Icon: TrendingUp, label: 'Avg Order Value', val: `₹${avgOrderValue}`, desc: 'Per delivery checkout' }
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
                            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--gold)' }}>₹{order.total}</div>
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
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)' }}>₹{order.total}</div>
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

          {/* PAYMENTS MANAGER TAB */}
          {activeTab === 'Payments Manager' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              
              {/* Analytics Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { 
                    Icon: DollarSign, 
                    label: 'Payments Received (Paid)', 
                    val: `₹${orders.reduce((sum, o) => sum + (o.paymentStatus === 'paid' && o.status !== 'cancelled' ? o.total : 0), 0).toLocaleString()}`, 
                    desc: `${orders.filter(o => o.paymentStatus === 'paid').length} verified transactions` 
                  },
                  { 
                    Icon: Clock, 
                    label: 'Pending Verification', 
                    val: `₹${orders.reduce((sum, o) => sum + (o.paymentStatus === 'pending_verification' && o.status !== 'cancelled' ? o.total : 0), 0).toLocaleString()}`, 
                    desc: `${orders.filter(o => o.paymentStatus === 'pending_verification').length} UPI transfers awaiting approval` 
                  },
                  { 
                    Icon: ShoppingBag, 
                    label: 'COD/Card Outstanding', 
                    val: `₹${orders.reduce((sum, o) => sum + (o.paymentStatus === 'unpaid' && o.status !== 'cancelled' && o.paymentMethod !== 'upi' ? o.total : 0), 0).toLocaleString()}`, 
                    desc: `${orders.filter(o => o.paymentStatus === 'unpaid' && o.paymentMethod !== 'upi').length} unpaid delivery items` 
                  },
                  { 
                    Icon: TrendingUp, 
                    label: 'Total Billing Pipeline', 
                    val: `₹${orders.reduce((sum, o) => sum + (o.status !== 'cancelled' ? o.total : 0), 0).toLocaleString()}`, 
                    desc: `Across ${orders.filter(o => o.status !== 'cancelled').length} active invoices` 
                  }
                ].map(({ Icon, label, val, desc }) => (
                  <div key={label} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--cream)', fontWeight: 600 }}>{val}</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', marginTop: '4px' }}>{desc}</div>
                    </div>
                    <div style={{ width: '38px', height: '38px', background: 'var(--black)', border: '1px solid var(--dark-border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={16} color="var(--gold)" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment Account Credentials configuration */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                  Configure Payment Account Credentials
                </h3>
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    updateRestaurantInfo({
                      paymentInfo: {
                        ...restaurantInfo.paymentInfo,
                        upiId: formData.get('upiId') as string,
                        accountHolder: formData.get('accountHolder') as string,
                        bankName: formData.get('bankName') as string,
                        accountNumber: formData.get('accountNumber') as string,
                        ifscCode: formData.get('ifscCode') as string,
                        instructions: formData.get('instructions') as string,
                      }
                    });
                    toast.success('Payment account configuration updated!');
                  }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="form-label">UPI ID Address *</label>
                      <input name="upiId" defaultValue={restaurantInfo.paymentInfo?.upiId} required />
                    </div>
                    <div>
                      <label className="form-label">Account Holder Name *</label>
                      <input name="accountHolder" defaultValue={restaurantInfo.paymentInfo?.accountHolder} required />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="form-label">Bank Name</label>
                      <input name="bankName" defaultValue={restaurantInfo.paymentInfo?.bankName} />
                    </div>
                    <div>
                      <label className="form-label">Account Number</label>
                      <input name="accountNumber" defaultValue={restaurantInfo.paymentInfo?.accountNumber} />
                    </div>
                    <div>
                      <label className="form-label">IFSC Code</label>
                      <input name="ifscCode" defaultValue={restaurantInfo.paymentInfo?.ifscCode} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="form-label">Payment Instructions at Checkout</label>
                      <textarea name="instructions" defaultValue={restaurantInfo.paymentInfo?.instructions} rows={3} />
                    </div>
                    
                    <div>
                      <label className="form-label">Payment QR Code Image</label>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Upload QR code from system:</span>
                          <input 
                            type="file" accept="image/*"
                            onChange={(e) => handleFileChange(e, (base64) => {
                              updateRestaurantInfo({
                                paymentInfo: {
                                  ...restaurantInfo.paymentInfo,
                                  qrCodeImage: base64
                                }
                              });
                              toast.success('QR Code image uploaded successfully!');
                            })}
                            style={{ background: 'none', border: 'none', padding: 0 }}
                          />
                        </div>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Or enter Image URL:</span>
                        <input 
                          type="text" 
                          value={restaurantInfo.paymentInfo?.qrCodeImage || ''} 
                          onChange={(e) => updateRestaurantInfo({
                            paymentInfo: {
                              ...restaurantInfo.paymentInfo,
                              qrCodeImage: e.target.value
                            }
                          })}
                          placeholder="https://images.unsplash.com/photo-..." 
                        />
                      </div>
                      
                      {restaurantInfo.paymentInfo?.qrCodeImage && (
                        <div style={{ marginTop: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={restaurantInfo.paymentInfo.qrCodeImage} alt="QR Code Preview" style={{ width: '64px', height: '64px', objectFit: 'contain', border: '1px solid var(--dark-border-2)' }} />
                          <button 
                            type="button" 
                            className="btn-outline" 
                            style={{ padding: '4px 8px', fontSize: '0.68rem', color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}
                            onClick={() => {
                              updateRestaurantInfo({
                                paymentInfo: {
                                  ...restaurantInfo.paymentInfo,
                                  qrCodeImage: null
                                }
                              });
                              toast.success('QR Code removed.');
                            }}
                          >
                            Remove QR Code
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
                    <span>Save Payment Configuration</span>
                  </button>
                </form>
              </div>

              {/* Payments Received Ledger */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '32px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--cream)', marginBottom: '24px' }}>
                  Payments Ledger
                </h3>

                {orders.length === 0 ? (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>No orders or transactions recorded yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {orders.map(order => (
                      <div key={order.id} style={{ background: 'var(--black)', border: '1px solid var(--dark-border-2)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
                          <div>
                            <div className="flex items-center gap-3">
                              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--cream)', fontFamily: 'monospace' }}>#{order.id}</span>
                              <span 
                                style={{ 
                                  fontSize: '0.6rem',
                                  padding: '2px 6px',
                                  textTransform: 'uppercase',
                                  background: order.paymentStatus === 'paid' ? 'rgba(16,185,129,0.1)' : order.paymentStatus === 'pending_verification' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                                  color: order.paymentStatus === 'paid' ? '#10b981' : order.paymentStatus === 'pending_verification' ? '#f59e0b' : '#ef4444',
                                  border: `1px solid ${order.paymentStatus === 'paid' ? 'rgba(16,185,129,0.3)' : order.paymentStatus === 'pending_verification' ? 'rgba(245,158,11,0.3)' : 'rgba(239,68,68,0.3)'}`
                                }}
                              >
                                {order.paymentStatus.replace('_', ' ')}
                              </span>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                              </span>
                            </div>
                            
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                              <strong>Customer:</strong> {order.address.name} ({order.address.phone}) · <strong>Type:</strong> {order.type.toUpperCase()}
                            </div>
                          </div>

                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1.2rem', fontFamily: 'var(--font-display)', color: 'var(--gold)', fontWeight: 600 }}>₹{order.total}</div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                              Mode: {order.paymentMethod === 'upi' ? 'UPI (Scan & Pay)' : order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card on Delivery'}
                            </div>
                          </div>
                        </div>

                        {/* UPI Txn block */}
                        {order.paymentMethod === 'upi' && (
                          <div style={{ background: '#070707', border: '1px solid var(--dark-border-3)', padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem' }}>
                            <div>
                              <span style={{ color: 'var(--text-muted)', marginRight: '8px' }}>UPI Txn / UTR ID:</span>
                              <span style={{ color: 'var(--cream)', fontFamily: 'monospace', fontWeight: 600 }}>{order.upiTxnId || 'N/A'}</span>
                            </div>
                            <button
                              onClick={() => {
                                if (order.upiTxnId) {
                                  navigator.clipboard.writeText(order.upiTxnId);
                                  toast.success('Txn ID copied!');
                                }
                              }}
                              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                              className="hover:text-gold"
                            >
                              Copy
                            </button>
                          </div>
                        )}

                        {/* Verification & Action Actions */}
                        <div className="flex flex-wrap gap-2 pt-2 border-t border-dark-border-3 justify-between items-center">
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Order Kitchen Status: <strong style={{ color: 'var(--cream)', textTransform: 'capitalize' }}>{order.status}</strong>
                          </div>

                          <div className="flex gap-2">
                            {order.paymentStatus !== 'paid' ? (
                              <button
                                onClick={() => {
                                  updateOrderPaymentStatus(order.id, 'paid');
                                  toast.success(`Payment verified & approved for Order #${order.id}`);
                                }}
                                className="btn-gold"
                                style={{ padding: '6px 14px', fontSize: '0.68rem' }}
                              >
                                Approve & Mark Paid
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  updateOrderPaymentStatus(order.id, 'unpaid');
                                  toast.success(`Order #${order.id} marked as Unpaid`);
                                }}
                                className="btn-outline"
                                style={{ padding: '6px 14px', fontSize: '0.68rem', borderColor: 'rgba(239,68,68,0.2)', color: '#ef4444' }}
                              >
                                Mark as Unpaid
                              </button>
                            )}

                            {order.paymentStatus === 'pending_verification' && (
                              <button
                                onClick={() => {
                                  if (confirm('Are you sure you want to reject this payment transaction? The customer will see Unpaid status.')) {
                                    updateOrderPaymentStatus(order.id, 'unpaid');
                                    toast.error(`Payment transaction rejected for Order #${order.id}`);
                                  }
                                }}
                                className="btn-outline"
                                style={{ padding: '6px 14px', fontSize: '0.68rem', borderColor: 'rgba(239,68,68,0.2)', color: '#ef4444' }}
                              >
                                Reject / Flag Invalid
                              </button>
                            )}
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>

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

          {/* MENU MANAGER TAB */}
          {activeTab === 'Menu Manager' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
              
              {/* Category Management Block */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '32px' }}>
                <div className="flex justify-between items-center mb-6">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--cream)' }}>
                    Menu Categories Manager
                  </h3>
                  <button 
                    onClick={() => setAddingCategory(!addingCategory)} 
                    className="btn-outline"
                    style={{ padding: '8px 16px', fontSize: '0.68rem' }}
                  >
                    <Plus size={12} style={{ display: 'inline', marginRight: '4px' }} />
                    Add Category
                  </button>
                </div>

                {addingCategory && (
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newCategory.id || !newCategory.label) {
                        toast.error('ID and Label are required');
                        return;
                      }
                      addMenuCategory(newCategory);
                      toast.success(`Category "${newCategory.label}" added.`);
                      setAddingCategory(false);
                      setNewCategory({ id: '', label: '', icon: '✦', desc: '' });
                    }}
                    style={{ background: 'var(--black)', padding: '24px', border: '1px solid var(--gold)', marginBottom: '24px' }}
                    className="flex flex-col gap-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="form-label">Category ID * (e.g. burgers)</label>
                        <input 
                          value={newCategory.id}
                          onChange={e => setNewCategory(prev => ({ ...prev, id: e.target.value }))}
                          required
                        />
                      </div>
                      <div>
                        <label className="form-label">Label * (e.g. Burgers & Buns)</label>
                        <input 
                          value={newCategory.label}
                          onChange={e => setNewCategory(prev => ({ ...prev, label: e.target.value }))}
                          required
                        />
                      </div>
                      <div>
                        <label className="form-label">Icon (Emoji/Character)</label>
                        <input 
                          value={newCategory.icon}
                          onChange={e => setNewCategory(prev => ({ ...prev, icon: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="form-label">Description</label>
                        <input 
                          value={newCategory.desc}
                          onChange={e => setNewCategory(prev => ({ ...prev, desc: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="btn-gold" style={{ padding: '8px 16px', fontSize: '0.68rem' }}>Save Category</button>
                      <button type="button" onClick={() => setAddingCategory(false)} className="btn-outline" style={{ padding: '8px 16px', fontSize: '0.68rem' }}>Cancel</button>
                    </div>
                  </form>
                )}

                {/* Categories Table */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {menuCategories.map(cat => (
                    <div key={cat.id} style={{ background: 'var(--black)', border: '1px solid var(--dark-border-2)', padding: '16px', position: 'relative' }}>
                      {editingCategoryId === cat.id ? (
                        <form 
                          onSubmit={(e) => {
                            e.preventDefault();
                            updateMenuCategory(cat.id, editCategoryForm);
                            setEditingCategoryId(null);
                            toast.success(`Category updated.`);
                          }}
                          className="flex flex-col gap-2"
                        >
                          <input 
                            value={editCategoryForm.label}
                            onChange={e => setEditCategoryForm(prev => ({ ...prev, label: e.target.value }))}
                            placeholder="Label" required
                          />
                          <input 
                            value={editCategoryForm.icon}
                            onChange={e => setEditCategoryForm(prev => ({ ...prev, icon: e.target.value }))}
                            placeholder="Icon"
                          />
                          <input 
                            value={editCategoryForm.desc}
                            onChange={e => setEditCategoryForm(prev => ({ ...prev, desc: e.target.value }))}
                            placeholder="Description"
                          />
                          <div className="flex gap-2">
                            <button type="submit" className="btn-gold" style={{ padding: '4px 8px', fontSize: '0.6rem' }}>Save</button>
                            <button type="button" onClick={() => setEditingCategoryId(null)} className="btn-outline" style={{ padding: '4px 8px', fontSize: '0.6rem' }}>Cancel</button>
                          </div>
                        </form>
                      ) : (
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span style={{ color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem' }}>
                              {cat.icon} {cat.label}
                            </span>
                            <span style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>ID: {cat.id}</span>
                          </div>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{cat.desc}</p>
                          <div style={{ display: 'flex', gap: '10px', marginTop: '12px', justifyContent: 'flex-end' }}>
                            <button 
                              onClick={() => {
                                setEditingCategoryId(cat.id);
                                setEditCategoryForm({ label: cat.label, icon: cat.icon, desc: cat.desc });
                              }}
                              style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}
                              className="hover:text-gold"
                            >
                              <Edit2 size={12} />
                            </button>
                            <button 
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this category? Dishes inside it will remain but won\'t map to it.')) {
                                  deleteMenuCategory(cat.id);
                                  toast.success('Category removed');
                                }
                              }}
                              style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }}
                              className="hover:text-red-500"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Items Management Block */}
              <div>
                <div className="flex justify-between items-center mb-8">
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cream)' }}>
                    Menu Catalog Override ({menuItems.length} items)
                  </h2>
                  
                  <button 
                    onClick={() => {
                      setAddingItem(!addingItem);
                      setSelectedPresetInputId('newItem');
                    }} 
                    className="btn-gold"
                    style={{ padding: '10px 20px', fontSize: '0.72rem' }}
                  >
                    <span>
                      <Plus size={12} style={{ display: 'inline', marginRight: '4px' }} />
                      Add New Dish
                    </span>
                  </button>
                </div>

                {/* Add Item Form */}
                {addingItem && (
                  <div style={{ background: 'var(--dark-card)', border: '1px solid var(--gold)', padding: '40px', marginBottom: '40px' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                      New Hearth Recipe
                    </h3>
                    
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newItem.name || !newItem.price) {
                          toast.error('Item name and price are required.');
                          return;
                        }
                        addMenuItem({
                          name: newItem.name,
                          description: newItem.description,
                          price: parseFloat(newItem.price),
                          category: newItem.category,
                          course: newItem.course,
                          badge: newItem.badge || null,
                          dietary: newItem.dietary,
                          allergens: newItem.allergens,
                          image: newItem.image || null
                        });
                        toast.success(`${newItem.name} added.`);
                        setAddingItem(false);
                        setNewItem({ name: '', description: '', price: '', category: 'shakes', course: 'Thick Shakes', badge: '', dietary: [], allergens: [], image: '' });
                      }} 
                      className="flex flex-col gap-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <label className="form-label">Dish / Drink Title *</label>
                          <input 
                            type="text" required value={newItem.name}
                            onChange={e => setNewItem(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Strawberry Monster ..."
                          />
                        </div>
                        <div>
                          <label className="form-label">Price (₹) *</label>
                          <input 
                            type="number" required value={newItem.price}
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
                            type="text" value={newItem.course}
                            onChange={e => setNewItem(prev => ({ ...prev, course: e.target.value }))}
                          />
                        </div>
                        <div>
                          <label className="form-label">Special Badge Tag (Optional)</label>
                          <input 
                            type="text" value={newItem.badge}
                            onChange={e => setNewItem(prev => ({ ...prev, badge: e.target.value }))}
                            placeholder="Chef's Signature"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="form-label">Dish Image</label>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Upload Image from System:</span>
                              <input 
                                type="file" accept="image/*"
                                onChange={(e) => handleFileChange(e, (base64) => setNewItem(prev => ({ ...prev, image: base64 })))}
                                style={{ background: 'none', border: 'none', padding: 0 }}
                              />
                            </div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Or enter Image URL / select a preset below:</span>
                            <input 
                              type="text" value={newItem.image}
                              onChange={e => setNewItem(prev => ({ ...prev, image: e.target.value }))}
                              placeholder="https://images.unsplash.com/photo-..."
                            />
                          </div>
                          {renderImagePresets((url) => setNewItem(prev => ({ ...prev, image: url })))}
                        </div>
                      </div>

                      <div>
                        <label className="form-label">Description & Inclusions *</label>
                        <textarea 
                          required value={newItem.description}
                          onChange={e => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="Detail of ingredients..." rows={3}
                        />
                      </div>

                      <div className="flex gap-4">
                        <button type="submit" className="btn-gold">Save to Catalog</button>
                        <button type="button" onClick={() => setAddingItem(false)} className="btn-outline">Cancel</button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Items Catalog List */}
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
                              image: editItemForm.image || null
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
                                type="number" value={editItemForm.price}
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
                            <label className="form-label">Dish Image</label>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Upload Image from System:</span>
                                <input 
                                  type="file" accept="image/*"
                                  onChange={(e) => handleFileChange(e, (base64) => setEditItemForm(prev => ({ ...prev, image: base64 })))}
                                  style={{ background: 'none', border: 'none', padding: 0 }}
                                />
                              </div>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Or enter Image URL / select a preset:</span>
                              <input 
                                value={editItemForm.image}
                                onChange={e => setEditItemForm(prev => ({ ...prev, image: e.target.value }))}
                                placeholder="https://images.unsplash.com/..."
                              />
                            </div>
                            {renderImagePresets((url) => setEditItemForm(prev => ({ ...prev, image: url })))}
                          </div>
                          <div>
                            <label className="form-label">Description</label>
                            <textarea 
                              value={editItemForm.description}
                              onChange={e => setEditItemForm(prev => ({ ...prev, description: e.target.value }))}
                              required rows={2}
                            />
                          </div>
                          <div className="flex gap-2">
                            <button type="submit" className="btn-gold" style={{ padding: '8px 16px', fontSize: '0.68rem' }}>Save</button>
                            <button type="button" onClick={() => setEditingItemId(null)} className="btn-outline" style={{ padding: '8px 16px', fontSize: '0.68rem' }}>Cancel</button>
                          </div>
                        </form>
                      ) : (
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 w-full">
                          <div className="flex gap-4 items-center">
                            <div 
                              style={{ 
                                width: '64px', height: '64px', background: !item.image ? item.gradient : 'none', 
                                border: '1px solid var(--dark-border-2)', position: 'relative', overflow: 'hidden',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                              }}
                            >
                              {item.image ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                              ) : (
                                <span style={{ fontSize: '1.2rem' }}>🍽️</span>
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-3 flex-wrap">
                                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--cream)' }}>
                                  {item.name}
                                </h4>
                                <span style={{ fontSize: '0.62rem', padding: '2px 6px', background: 'var(--black)', border: '1px solid var(--dark-border-2)', color: 'var(--text-secondary)' }}>
                                  {item.category.toUpperCase()} · {item.course}
                                </span>
                              </div>
                              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>{item.description}</p>
                            </div>
                          </div>
                          
                          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', alignSelf: 'flex-end' }}>
                            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--gold)', fontWeight: 600 }}>
                              ₹{item.price}
                            </span>
                            <button
                              onClick={() => {
                                setEditingItemId(item.id);
                                setEditItemForm({
                                  name: item.name, description: item.description, price: item.price.toString(),
                                  category: item.category, course: item.course, badge: item.badge || '',
                                  dietary: item.dietary, allergens: item.allergens, image: item.image || ''
                                });
                                setSelectedPresetInputId(item.id);
                              }}
                              style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}
                              className="hover:text-gold"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`Delete ${item.name}?`)) {
                                  deleteMenuItem(item.id);
                                  toast.success('Removed.');
                                }
                              }}
                              style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer' }}
                              className="hover:text-red-500"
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

            </div>
          )}

          {/* EVENTS MANAGER TAB */}
          {activeTab === 'Events Manager' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cream)' }}>
                  Lounge Events Calendar ({upcomingEvents.length} events)
                </h2>
                <button 
                  onClick={() => setAddingEvent(!addingEvent)} 
                  className="btn-gold"
                  style={{ padding: '10px 20px', fontSize: '0.72rem' }}
                >
                  <Plus size={12} style={{ display: 'inline', marginRight: '4px' }} />
                  Add New Event
                </button>
              </div>

              {/* Add Event Form */}
              {addingEvent && (
                <div style={{ background: 'var(--dark-card)', border: '1px solid var(--gold)', padding: '40px', marginBottom: '40px' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                    Create Lounge Event
                  </h3>
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newEvent.title || !newEvent.date || !newEvent.time) {
                        toast.error('Title, Date and Time are required.');
                        return;
                      }
                      addUpcomingEvent({
                        title: newEvent.title,
                        subtitle: newEvent.subtitle,
                        description: newEvent.description,
                        date: newEvent.date,
                        time: newEvent.time,
                        price: newEvent.price || 'À la carte',
                        capacity: newEvent.capacity || 'All welcome',
                        type: newEvent.type,
                        image: newEvent.image || null
                      });
                      toast.success(`Event "${newEvent.title}" created!`);
                      setAddingEvent(false);
                      setNewEvent({ title: '', subtitle: '', description: '', date: '', time: '', price: '', capacity: '', type: 'shakes', image: '' });
                    }}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2">
                        <label className="form-label">Event Title *</label>
                        <input 
                          type="text" required value={newEvent.title}
                          onChange={e => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="Summer Shake Fest..."
                        />
                      </div>
                      <div>
                        <label className="form-label">Event Subtitle / Tagline</label>
                        <input 
                          type="text" value={newEvent.subtitle}
                          onChange={e => setNewEvent(prev => ({ ...prev, subtitle: e.target.value }))}
                          placeholder="Exotic Shakes Festival"
                        />
                      </div>
                      <div>
                        <label className="form-label">Date *</label>
                        <input 
                          type="text" required value={newEvent.date}
                          onChange={e => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                          placeholder="e.g. 15 June — 20 June"
                        />
                      </div>
                      <div>
                        <label className="form-label">Time *</label>
                        <input 
                          type="text" required value={newEvent.time}
                          onChange={e => setNewEvent(prev => ({ ...prev, time: e.target.value }))}
                          placeholder="e.g. 11:00 AM — 10:00 PM"
                        />
                      </div>
                      <div>
                        <label className="form-label">Ticket / Entry Price</label>
                        <input 
                          type="text" value={newEvent.price}
                          onChange={e => setNewEvent(prev => ({ ...prev, price: e.target.value }))}
                          placeholder="₹199 onwards"
                        />
                      </div>
                      <div>
                        <label className="form-label">Capacity (e.g. Res. recommended)</label>
                        <input 
                          type="text" value={newEvent.capacity}
                          onChange={e => setNewEvent(prev => ({ ...prev, capacity: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="form-label">Event Classification Type</label>
                        <select 
                          value={newEvent.type}
                          onChange={e => setNewEvent(prev => ({ ...prev, type: e.target.value }))}
                        >
                          <option value="shakes">Shakes</option>
                          <option value="waffles">Waffles</option>
                          <option value="music">Music</option>
                          <option value="dining">Dining</option>
                        </select>
                      </div>
                      <div className="md:col-span-3">
                        <label className="form-label">Event Banner Image</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Upload Image from System:</span>
                            <input 
                              type="file" accept="image/*"
                              onChange={(e) => handleFileChange(e, (base64) => setNewEvent(prev => ({ ...prev, image: base64 })))}
                              style={{ background: 'none', border: 'none', padding: 0 }}
                            />
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Or enter Image URL / select a preset:</span>
                          <input 
                            type="text" value={newEvent.image}
                            onChange={e => setNewEvent(prev => ({ ...prev, image: e.target.value }))}
                            placeholder="https://images.unsplash.com/..."
                          />
                        </div>
                        {renderImagePresets((url) => setNewEvent(prev => ({ ...prev, image: url })))}
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Description</label>
                      <textarea 
                        required value={newEvent.description}
                        onChange={e => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                      />
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="btn-gold">Create Event</button>
                      <button type="button" onClick={() => setAddingEvent(false)} className="btn-outline">Cancel</button>
                    </div>
                  </form>
                </div>
              )}

              {/* Events Listing */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {upcomingEvents.map(event => (
                  <div key={event.id} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '32px' }}>
                    {editingEventId === event.id ? (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          updateUpcomingEvent(event.id, editEventForm);
                          setEditingEventId(null);
                          toast.success(`Event updated.`);
                        }}
                        className="flex flex-col gap-4"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="form-label">Title</label>
                            <input value={editEventForm.title} onChange={e => setEditEventForm(prev => ({ ...prev, title: e.target.value }))} required />
                          </div>
                          <div>
                            <label className="form-label">Subtitle</label>
                            <input value={editEventForm.subtitle} onChange={e => setEditEventForm(prev => ({ ...prev, subtitle: e.target.value }))} />
                          </div>
                          <div>
                            <label className="form-label">Date</label>
                            <input value={editEventForm.date} onChange={e => setEditEventForm(prev => ({ ...prev, date: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="form-label">Time</label>
                            <input value={editEventForm.time} onChange={e => setEditEventForm(prev => ({ ...prev, time: e.target.value }))} required />
                          </div>
                          <div>
                            <label className="form-label">Price</label>
                            <input value={editEventForm.price} onChange={e => setEditEventForm(prev => ({ ...prev, price: e.target.value }))} />
                          </div>
                          <div>
                            <label className="form-label">Capacity / Status</label>
                            <input value={editEventForm.capacity} onChange={e => setEditEventForm(prev => ({ ...prev, capacity: e.target.value }))} />
                          </div>
                        </div>
                        <div>
                          <label className="form-label">Event Banner Image</label>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Upload Image from System:</span>
                              <input 
                                type="file" accept="image/*"
                                onChange={(e) => handleFileChange(e, (base64) => setEditEventForm(prev => ({ ...prev, image: base64 })))}
                                style={{ background: 'none', border: 'none', padding: 0 }}
                              />
                            </div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Or enter Image URL / select a preset:</span>
                            <input value={editEventForm.image} onChange={e => setEditEventForm(prev => ({ ...prev, image: e.target.value }))} />
                          </div>
                          {renderImagePresets((url) => setEditEventForm(prev => ({ ...prev, image: url })))}
                        </div>
                        <div>
                          <label className="form-label">Description</label>
                          <textarea value={editEventForm.description} onChange={e => setEditEventForm(prev => ({ ...prev, description: e.target.value }))} required rows={2} />
                        </div>
                        <div className="flex gap-2">
                          <button type="submit" className="btn-gold" style={{ padding: '8px 16px', fontSize: '0.68rem' }}>Save Event</button>
                          <button type="button" onClick={() => setEditingEventId(null)} className="btn-outline" style={{ padding: '8px 16px', fontSize: '0.68rem' }}>Cancel</button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="flex gap-4">
                          <div style={{ width: '120px', height: '80px', background: !event.image ? event.gradient : 'none', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--dark-border-2)', flexShrink: 0 }}>
                            {event.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={event.image} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                              <span style={{ fontSize: '1.5rem' }}>📅</span>
                            )}
                          </div>
                          <div>
                            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--cream)', marginBottom: '4px' }}>
                              {event.title}
                            </h4>
                            <div style={{ color: 'var(--gold)', fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '8px' }}>
                              {event.subtitle}
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                              {event.description}
                            </p>
                            <div style={{ marginTop: '8px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                              {event.date} at {event.time} | Capacity: {event.capacity} | Price: {event.price}
                            </div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', alignSelf: 'flex-end' }}>
                          <button 
                            onClick={() => {
                              setEditingEventId(event.id);
                              setEditEventForm({
                                title: event.title, subtitle: event.subtitle, description: event.description,
                                date: event.date, time: event.time, price: event.price, capacity: event.capacity,
                                type: event.type, image: event.image || ''
                              });
                            }}
                            className="btn-outline"
                            style={{ padding: '8px 12px' }}
                          >
                            <Edit2 size={14} />
                          </button>
                          <button 
                            onClick={() => {
                              if (confirm(`Remove event "${event.title}"?`)) {
                                deleteUpcomingEvent(event.id);
                                toast.success('Event removed.');
                              }
                            }}
                            className="btn-outline"
                            style={{ padding: '8px 12px', color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PRIVATE DINING TAB */}
          {activeTab === 'Private Dining' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--cream)' }}>
                  Private Event Packages ({privateEventTypes.length} options)
                </h2>
                <button 
                  onClick={() => setAddingPrivate(!addingPrivate)} 
                  className="btn-gold"
                  style={{ padding: '10px 20px', fontSize: '0.72rem' }}
                >
                  <Plus size={12} style={{ display: 'inline', marginRight: '4px' }} />
                  Add Package
                </button>
              </div>

              {/* Add Private Package Form */}
              {addingPrivate && (
                <div style={{ background: 'var(--dark-card)', border: '1px solid var(--gold)', padding: '40px', marginBottom: '40px' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                    Create Private Package
                  </h3>
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newPrivate.title) {
                        toast.error('Title is required');
                        return;
                      }
                      addPrivateEventType({
                        title: newPrivate.title,
                        subtitle: newPrivate.subtitle,
                        description: newPrivate.description,
                        capacity: newPrivate.capacity,
                        rooms: newPrivate.rooms.split(',').map(r => r.trim()).filter(Boolean),
                        includes: newPrivate.includes.split(',').map(i => i.trim()).filter(Boolean),
                        icon: newPrivate.icon,
                        image: newPrivate.image || null
                      });
                      toast.success(`Package "${newPrivate.title}" created.`);
                      setAddingPrivate(false);
                      setNewPrivate({ title: '', subtitle: '', description: '', capacity: '', rooms: '', includes: '', icon: '◈', image: '' });
                    }}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="form-label">Package Title *</label>
                        <input type="text" required value={newPrivate.title} onChange={e => setNewPrivate(prev => ({ ...prev, title: e.target.value }))} />
                      </div>
                      <div>
                        <label className="form-label">Subtitle</label>
                        <input type="text" value={newPrivate.subtitle} onChange={e => setNewPrivate(prev => ({ ...prev, subtitle: e.target.value }))} />
                      </div>
                      <div>
                        <label className="form-label">Capacity (e.g. 10 — 40 guests)</label>
                        <input type="text" value={newPrivate.capacity} onChange={e => setNewPrivate(prev => ({ ...prev, capacity: e.target.value }))} />
                      </div>
                      <div>
                        <label className="form-label">Icon (Character, e.g. ◈)</label>
                        <input type="text" value={newPrivate.icon} onChange={e => setNewPrivate(prev => ({ ...prev, icon: e.target.value }))} />
                      </div>
                      <div className="md:col-span-2">
                        <label className="form-label">Suitable Rooms (Comma-separated, e.g. Main Lounge Area (30 guests), Library)</label>
                        <input type="text" value={newPrivate.rooms} onChange={e => setNewPrivate(prev => ({ ...prev, rooms: e.target.value }))} />
                      </div>
                      <div className="md:col-span-2">
                        <label className="form-label">Package Includes (Comma-separated list)</label>
                        <input type="text" value={newPrivate.includes} onChange={e => setNewPrivate(prev => ({ ...prev, includes: e.target.value }))} />
                      </div>
                      <div className="md:col-span-2">
                        <label className="form-label">Package Cover Image</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Upload Image from System:</span>
                            <input 
                              type="file" accept="image/*"
                              onChange={(e) => handleFileChange(e, (base64) => setNewPrivate(prev => ({ ...prev, image: base64 })))}
                              style={{ background: 'none', border: 'none', padding: 0 }}
                            />
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Or enter Image URL / select a preset:</span>
                          <input type="text" value={newPrivate.image} onChange={e => setNewPrivate(prev => ({ ...prev, image: e.target.value }))} />
                        </div>
                        {renderImagePresets((url) => setNewPrivate(prev => ({ ...prev, image: url })))}
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Description</label>
                      <textarea required value={newPrivate.description} onChange={e => setNewPrivate(prev => ({ ...prev, description: e.target.value }))} rows={3} />
                    </div>
                    <div className="flex gap-4">
                      <button type="submit" className="btn-gold">Create Package</button>
                      <button type="button" onClick={() => setAddingPrivate(false)} className="btn-outline">Cancel</button>
                    </div>
                  </form>
                </div>
              )}

              {/* Private Packages Listing */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {privateEventTypes.map(pType => (
                  <div key={pType.id} style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '32px' }}>
                    {editingPrivateId === pType.id ? (
                      <form 
                        onSubmit={(e) => {
                          e.preventDefault();
                          updatePrivateEventType(pType.id, {
                            title: editPrivateForm.title,
                            subtitle: editPrivateForm.subtitle,
                            description: editPrivateForm.description,
                            capacity: editPrivateForm.capacity,
                            rooms: editPrivateForm.rooms.split(',').map(r => r.trim()).filter(Boolean),
                            includes: editPrivateForm.includes.split(',').map(i => i.trim()).filter(Boolean),
                            icon: editPrivateForm.icon,
                            image: editPrivateForm.image || null
                          });
                          setEditingPrivateId(null);
                          toast.success(`Package updated.`);
                        }}
                        className="flex flex-col gap-4"
                      >
                        <input value={editPrivateForm.title} onChange={e => setEditPrivateForm(prev => ({ ...prev, title: e.target.value }))} placeholder="Title" required />
                        <input value={editPrivateForm.subtitle} onChange={e => setEditPrivateForm(prev => ({ ...prev, subtitle: e.target.value }))} placeholder="Subtitle" />
                        <input value={editPrivateForm.capacity} onChange={e => setEditPrivateForm(prev => ({ ...prev, capacity: e.target.value }))} placeholder="Capacity" />
                        <input value={editPrivateForm.rooms} onChange={e => setEditPrivateForm(prev => ({ ...prev, rooms: e.target.value }))} placeholder="Rooms (comma separated)" />
                        <input value={editPrivateForm.includes} onChange={e => setEditPrivateForm(prev => ({ ...prev, includes: e.target.value }))} placeholder="Inclusions (comma separated)" />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Upload Image from System:</span>
                            <input 
                              type="file" accept="image/*"
                              onChange={(e) => handleFileChange(e, (base64) => setEditPrivateForm(prev => ({ ...prev, image: base64 })))}
                              style={{ background: 'none', border: 'none', padding: 0 }}
                            />
                          </div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Or enter Image URL / select a preset:</span>
                          <input value={editPrivateForm.image} onChange={e => setEditPrivateForm(prev => ({ ...prev, image: e.target.value }))} placeholder="Image URL" />
                        </div>
                        {renderImagePresets((url) => setEditPrivateForm(prev => ({ ...prev, image: url })))}
                        <textarea value={editPrivateForm.description} onChange={e => setEditPrivateForm(prev => ({ ...prev, description: e.target.value }))} placeholder="Description" required rows={3} />
                        <div className="flex gap-2">
                          <button type="submit" className="btn-gold" style={{ padding: '8px 16px' }}>Save</button>
                          <button type="button" onClick={() => setEditingPrivateId(null)} className="btn-outline" style={{ padding: '8px 16px' }}>Cancel</button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex flex-col h-full justify-between">
                        <div>
                          {pType.image && (
                            <div style={{ height: '140px', width: '100%', overflow: 'hidden', position: 'relative', borderBottom: '1px solid var(--dark-border-2)', marginBottom: '16px' }}>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={pType.image} alt={pType.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                          )}
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--cream)' }}>
                                {pType.icon} {pType.title}
                              </h4>
                              <span style={{ fontSize: '0.75rem', color: 'var(--gold)', fontStyle: 'italic' }}>{pType.subtitle}</span>
                            </div>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pType.capacity}</span>
                          </div>
                          <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '16px' }}>{pType.description}</p>
                          
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                            <strong>Rooms:</strong> {pType.rooms.join(', ')}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            <strong>Includes:</strong> {pType.includes.join(', ')}
                          </div>
                        </div>

                        <div className="flex gap-2 mt-6 justify-end pt-4 border-t border-dark-border-2">
                          <button 
                            onClick={() => {
                              setEditingPrivateId(pType.id);
                              setEditPrivateForm({
                                title: pType.title, subtitle: pType.subtitle, description: pType.description,
                                capacity: pType.capacity, rooms: pType.rooms.join(', '), includes: pType.includes.join(', '),
                                icon: pType.icon, image: pType.image || ''
                              });
                            }}
                            className="btn-outline"
                            style={{ padding: '6px 12px' }}
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => {
                              if (confirm(`Remove private package "${pType.title}"?`)) {
                                deletePrivateEventType(pType.id);
                                toast.success('Package deleted.');
                              }
                            }}
                            className="btn-outline"
                            style={{ padding: '6px 12px', color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CHEF & SITE SETTINGS TAB */}
          {activeTab === 'Chef & Site Settings' && (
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
                        latitude: formData.get('latitude') as string,
                        longitude: formData.get('longitude') as string,
                        googleMapsEmbedUrl: formData.get('googleMapsEmbedUrl') as string,
                      },
                      contact: {
                        ...restaurantInfo.contact,
                        phone: formData.get('phone') as string,
                        email: formData.get('email') as string,
                        instagram: formData.get('instagram') as string,
                      }
                    });
                    toast.success('Contact and location settings updated!');
                  }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="form-label">Phone Number</label>
                      <input name="phone" defaultValue={restaurantInfo.contact.phone} required />
                    </div>
                    <div>
                      <label className="form-label">Email Enquiries</label>
                      <input name="email" type="email" defaultValue={restaurantInfo.contact.email} required />
                    </div>
                    <div>
                      <label className="form-label">Instagram Handle</label>
                      <input name="instagram" defaultValue={restaurantInfo.contact.instagram} required />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Full Address</label>
                    <input name="fullAddress" defaultValue={restaurantInfo.location.fullAddress} required />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="form-label">Latitude Coordinate (e.g. 24.8208)</label>
                      <input name="latitude" defaultValue={restaurantInfo.location.latitude} />
                    </div>
                    <div>
                      <label className="form-label">Longitude Coordinate (e.g. 92.8005)</label>
                      <input name="longitude" defaultValue={restaurantInfo.location.longitude} />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Custom Google Maps Embed URL (Optional Override)</label>
                    <input name="googleMapsEmbedUrl" defaultValue={restaurantInfo.location.googleMapsEmbedUrl} placeholder="https://www.google.com/maps/embed?pb=..." />
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                      Leave blank to auto-generate the map from coordinates or full address.
                    </span>
                  </div>
                  <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
                    <span>Save Contact & Location</span>
                  </button>
                </form>
              </div>

              {/* Operating Hours Block */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                  Operating Hours Manager
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                  {restaurantInfo.hours.map((hr, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-dark-border-2">
                      <span style={{ fontSize: '0.84rem', color: 'var(--cream)' }}>
                        <strong>{hr.days}:</strong> Lunch ({hr.lunch}) · Dinner ({hr.dinner})
                      </span>
                      <button 
                        onClick={() => {
                          const updatedHours = restaurantInfo.hours.filter((_, i) => i !== idx);
                          updateRestaurantInfo({ hours: updatedHours });
                          toast.success('Hours configuration removed.');
                        }}
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                        className="hover:text-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newHour.days || !newHour.lunch) {
                      toast.error('Days and hours are required.');
                      return;
                    }
                    updateRestaurantInfo({
                      hours: [...restaurantInfo.hours, newHour]
                    });
                    setNewHour({ days: '', lunch: '', dinner: '' });
                    toast.success('Hours added.');
                  }}
                  className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
                >
                  <div>
                    <label className="form-label">Days (e.g. Monday — Friday)</label>
                    <input value={newHour.days} onChange={e => setNewHour(prev => ({ ...prev, days: e.target.value }))} required />
                  </div>
                  <div>
                    <label className="form-label">Lunch hours (e.g. 11:00 — 16:00)</label>
                    <input value={newHour.lunch} onChange={e => setNewHour(prev => ({ ...prev, lunch: e.target.value }))} required />
                  </div>
                  <div>
                    <label className="form-label">Dinner hours (e.g. 16:00 — 22:00)</label>
                    <input value={newHour.dinner} onChange={e => setNewHour(prev => ({ ...prev, dinner: e.target.value }))} />
                  </div>
                  <button type="submit" className="btn-outline" style={{ height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Add Hours Config
                  </button>
                </form>
              </div>

              {/* Awards Manager */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                  Awards & Accolades
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                  {restaurantInfo.awards.map((aw, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-dark-border-2">
                      <span style={{ fontSize: '0.84rem', color: 'var(--cream)' }}>
                        <strong>{aw.year}</strong> - {aw.award} by <em>{aw.org}</em>
                      </span>
                      <button 
                        onClick={() => {
                          const updatedAwards = restaurantInfo.awards.filter((_, i) => i !== idx);
                          updateRestaurantInfo({ awards: updatedAwards });
                          toast.success('Award removed.');
                        }}
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                        className="hover:text-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newAward.award || !newAward.year) {
                      toast.error('Year and Award title are required.');
                      return;
                    }
                    updateRestaurantInfo({
                      awards: [...restaurantInfo.awards, newAward]
                    });
                    setNewAward({ year: '', award: '', org: '' });
                    toast.success('Award added!');
                  }}
                  className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
                >
                  <div>
                    <label className="form-label">Year</label>
                    <input value={newAward.year} onChange={e => setNewAward(prev => ({ ...prev, year: e.target.value }))} required placeholder="2026" />
                  </div>
                  <div>
                    <label className="form-label">Award Name</label>
                    <input value={newAward.award} onChange={e => setNewAward(prev => ({ ...prev, award: e.target.value }))} required placeholder="Best Shake Brand" />
                  </div>
                  <div>
                    <label className="form-label">Organization</label>
                    <input value={newAward.org} onChange={e => setNewAward(prev => ({ ...prev, org: e.target.value }))} placeholder="Silchar Food Awards" />
                  </div>
                  <button type="submit" className="btn-outline" style={{ height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Add Award Log
                  </button>
                </form>
              </div>

              {/* Instagram Vault Feed */}
              <div style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)', padding: '40px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--gold)', marginBottom: '24px' }}>
                  Simulated Instagram Feed
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {restaurantInfo.instagram.map((post: any, idx) => (
                    <div key={post.id} style={{ background: 'var(--black)', border: '1px solid var(--dark-border-2)', padding: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                      <div style={{ width: '60px', height: '60px', background: !post.image ? post.gradient : 'none', overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--dark-border)' }}>
                        {post.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={post.image} alt="Instagram Post" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <span style={{ fontSize: '1.2rem' }}>📷</span>
                        )}
                      </div>
                      <div style={{ flexGrow: 1 }}>
                        <p style={{ color: 'var(--cream)', fontSize: '0.78rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {post.caption}
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          const updatedFeed = restaurantInfo.instagram.filter((_, i) => i !== idx);
                          updateRestaurantInfo({ instagram: updatedFeed });
                          toast.success('Instagram post removed.');
                        }}
                        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                        className="hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newInsta.caption) {
                      toast.error('Caption is required');
                      return;
                    }
                    const nextId = restaurantInfo.instagram.length ? Math.max(...restaurantInfo.instagram.map(i => i.id)) + 1 : 1;
                    updateRestaurantInfo({
                      instagram: [
                        ...restaurantInfo.instagram,
                        {
                          id: nextId,
                          caption: newInsta.caption,
                          image: newInsta.url || null,
                          gradient: newInsta.gradient
                        }
                      ]
                    });
                    setNewInsta({ caption: '', url: '', gradient: 'linear-gradient(135deg, #0d0d0d, #1a1a1a, #0d0d0d)' });
                    toast.success('Instagram post simulated.');
                  }}
                  className="flex flex-col gap-4"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Instagram Post Image</label>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Upload Image from System:</span>
                          <input 
                            type="file" accept="image/*"
                            onChange={(e) => handleFileChange(e, (base64) => setNewInsta(prev => ({ ...prev, url: base64 })))}
                            style={{ background: 'none', border: 'none', padding: 0 }}
                          />
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Or enter Image URL / select a preset:</span>
                        <input value={newInsta.url} onChange={e => setNewInsta(prev => ({ ...prev, url: e.target.value }))} placeholder="https://images.unsplash.com/..." />
                      </div>
                      {renderImagePresets((url) => setNewInsta(prev => ({ ...prev, url: url })))}
                    </div>
                    <div>
                      <label className="form-label">Alternative CSS Gradient Style</label>
                      <input value={newInsta.gradient} onChange={e => setNewInsta(prev => ({ ...prev, gradient: e.target.value }))} />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Caption Text *</label>
                    <textarea value={newInsta.caption} onChange={e => setNewInsta(prev => ({ ...prev, caption: e.target.value }))} required rows={2} />
                  </div>
                  <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
                    Simulate Instagram Post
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
                    
                    const eduList = chefEducationStr.split('\n').map(line => line.trim()).filter(Boolean);
                    const mediaList = chefMediaStr.split(',').map(tag => tag.trim()).filter(Boolean);
                    const sigList = chefSignatureStr.split(',').map(tag => tag.trim()).filter(Boolean);

                    updateChefInfo({
                      name: formData.get('chefName') as string,
                      title: formData.get('chefTitle') as string,
                      bio: formData.get('chefBio') as string,
                      philosophy: formData.get('chefPhilosophy') as string,
                      education: eduList,
                      media: mediaList,
                      signature: sigList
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

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="form-label">Education & Experience (One per line)</label>
                      <textarea 
                        value={chefEducationStr} 
                        onChange={e => setChefEducationStr(e.target.value)} 
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="form-label">Media Publications (Comma separated)</label>
                      <textarea 
                        value={chefMediaStr} 
                        onChange={e => setChefMediaStr(e.target.value)} 
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="form-label">Signature Dishes (Comma separated)</label>
                      <textarea 
                        value={chefSignatureStr} 
                        onChange={e => setChefSignatureStr(e.target.value)} 
                        rows={4}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-gold" style={{ alignSelf: 'flex-start' }}>
                    <span>Save Chef Settings</span>
                  </button>
                </form>
              </div>

            </div>
          )}

        </div>
      </div>

    </div>
  );
}
