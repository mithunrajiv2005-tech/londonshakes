import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  MenuItem, 
  MenuCategory,
  UpcomingEvent,
  PrivateEventType,
  menuItems as initialMenuItems,
  restaurantInfo as initialRestaurantInfo,
  chef as initialChef,
  upcomingEvents as initialUpcomingEvents,
  menuCategories as initialMenuCategories,
  privateEventTypes as initialPrivateEventTypes
} from '../data/restaurantData';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  gradient: string;
}

export interface User {
  name: string;
  email: string;
  membershipStatus: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  tierPoints: number;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  requests: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  type: 'pickup' | 'delivery';
  address: {
    name: string;
    phone: string;
    email: string;
    flat: string;
    street: string;
    city: string;
  };
  status: 'preparing' | 'out for delivery' | 'delivered' | 'cancelled';
  paymentMethod: 'upi' | 'cod' | 'card_on_delivery';
  upiTxnId?: string;
  paymentStatus: 'unpaid' | 'pending_verification' | 'paid';
  createdAt: string;
}

interface RestaurantState {
  // Auth
  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;

  // Cart
  cart: {
    items: CartItem[];
    type: 'pickup' | 'delivery';
    address: {
      name: string;
      phone: string;
      email: string;
      flat: string;
      street: string;
      city: string;
    };
  };
  addToCart: (item: Omit<CartItem, 'qty'>) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  setOrderType: (type: 'pickup' | 'delivery') => void;
  setDeliveryAddress: (address: RestaurantState['cart']['address']) => void;

  // Reservations
  reservations: Reservation[];
  addReservation: (res: Omit<Reservation, 'id' | 'status' | 'createdAt'>) => string;
  cancelReservation: (id: string) => void;

  // Orders
  orders: Order[];
  placeOrder: (paymentMethod?: Order['paymentMethod'], upiTxnId?: string) => string;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  updateOrderPaymentStatus: (id: string, status: Order['paymentStatus']) => void;

  // Menu Management (for Admin override)
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id' | 'gradient'> & { gradient?: string; image?: string | null }) => void;
  deleteMenuItem: (id: string) => void;
  updateMenuItem: (id: string, updated: Partial<MenuItem>) => void;

  // Menu Categories Management
  menuCategories: MenuCategory[];
  addMenuCategory: (category: MenuCategory) => void;
  deleteMenuCategory: (id: string) => void;
  updateMenuCategory: (id: string, updated: Partial<MenuCategory>) => void;

  // Upcoming Events Management
  upcomingEvents: UpcomingEvent[];
  addUpcomingEvent: (event: Omit<UpcomingEvent, 'id' | 'gradient'> & { gradient?: string; image?: string | null }) => void;
  deleteUpcomingEvent: (id: string) => void;
  updateUpcomingEvent: (id: string, updated: Partial<UpcomingEvent>) => void;

  // Private Events Management
  privateEventTypes: PrivateEventType[];
  addPrivateEventType: (event: Omit<PrivateEventType, 'id'>) => void;
  deletePrivateEventType: (id: string) => void;
  updatePrivateEventType: (id: string, updated: Partial<PrivateEventType>) => void;

  // Site Settings Management (CMS)
  restaurantInfo: typeof initialRestaurantInfo;
  chef: typeof initialChef;
  updateRestaurantInfo: (info: Partial<typeof initialRestaurantInfo>) => void;
  updateChefInfo: (chef: Partial<typeof initialChef>) => void;
  updateUpcomingEvents: (events: typeof initialUpcomingEvents) => void;
}

export const useRestaurantStore = create<RestaurantState>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      login: (email, name = 'Valued Guest') => {
        const isDefaultAdmin = email === 'admin@thelondon.co.uk';
        set({
          user: {
            name: isDefaultAdmin ? 'Maître d\' London' : name,
            email,
            membershipStatus: isDefaultAdmin ? 'Platinum' : 'Gold',
            tierPoints: isDefaultAdmin ? 9999 : 320,
          },
        });
      },
      logout: () => set({ user: null }),

      // Cart
      cart: {
        items: [],
        type: 'pickup',
        address: {
          name: '',
          phone: '',
          email: '',
          flat: '',
          street: '',
          city: '',
        },
      },
      addToCart: (item) => {
        set((state) => {
          const existing = state.cart.items.find((i) => i.id === item.id);
          let newItems;
          if (existing) {
            newItems = state.cart.items.map((i) =>
              i.id === item.id ? { ...i, qty: i.qty + 1 } : i
            );
          } else {
            newItems = [...state.cart.items, { ...item, qty: 1 }];
          }
          return { cart: { ...state.cart, items: newItems } };
        });
      },
      removeFromCart: (id) => {
        set((state) => ({
          cart: {
            ...state.cart,
            items: state.cart.items.filter((i) => i.id !== id),
          },
        }));
      },
      updateQty: (id, qty) => {
        if (qty <= 0) {
          get().removeFromCart(id);
          return;
        }
        set((state) => ({
          cart: {
            ...state.cart,
            items: state.cart.items.map((i) => (i.id === id ? { ...i, qty } : i)),
          },
        }));
      },
      clearCart: () => {
        set((state) => ({
          cart: {
            ...state.cart,
            items: [],
          },
        }));
      },
      setOrderType: (type) => {
        set((state) => ({
          cart: { ...state.cart, type },
        }));
      },
      setDeliveryAddress: (address) => {
        set((state) => ({
          cart: { ...state.cart, address },
        }));
      },

      // Reservations
      reservations: [],
      addReservation: (res) => {
        const id = 'RES-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        const newRes: Reservation = {
          ...res,
          id,
          status: 'confirmed',
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          reservations: [newRes, ...state.reservations],
        }));
        return id;
      },
      cancelReservation: (id) => {
        set((state) => ({
          reservations: state.reservations.map((r) =>
            r.id === id ? { ...r, status: 'cancelled' as const } : r
          ),
        }));
      },

      // Orders
      orders: [],
      placeOrder: (paymentMethod = 'cod', upiTxnId = '') => {
        const id = 'ORD-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        const items = get().cart.items;
        const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
        const deliveryFee = get().cart.type === 'delivery' ? 30 : 0;
        const total = subtotal + deliveryFee;
        const newOrder: Order = {
          id,
          items,
          total,
          type: get().cart.type,
          address: get().cart.address,
          status: 'preparing',
          paymentMethod,
          upiTxnId,
          paymentStatus: paymentMethod === 'upi' ? 'pending_verification' : 'unpaid',
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));
        get().clearCart();
        return id;
      },
      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        }));
      },
      updateOrderPaymentStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((o) => (o.id === id ? { ...o, paymentStatus: status } : o)),
        }));
      },

      // Menu overrides
      menuItems: initialMenuItems,
      addMenuItem: (item) => {
        const id = 'custom-' + Math.random().toString(36).substring(2, 8);
        const newItem: MenuItem = {
          ...item,
          id,
          gradient: item.gradient || 'food-photo-dinner',
          image: item.image || null,
        };
        set((state) => ({
          menuItems: [...state.menuItems, newItem],
        }));
      },
      deleteMenuItem: (id) => {
        set((state) => ({
          menuItems: state.menuItems.filter((i) => i.id !== id),
        }));
      },
      updateMenuItem: (id, updated) => {
        set((state) => ({
          menuItems: state.menuItems.map((item) =>
            item.id === id ? { ...item, ...updated } : item
          ),
        }));
      },

      // Menu Categories
      menuCategories: initialMenuCategories,
      addMenuCategory: (category) => {
        set((state) => ({
          menuCategories: [...state.menuCategories, category],
        }));
      },
      deleteMenuCategory: (id) => {
        set((state) => ({
          menuCategories: state.menuCategories.filter((c) => c.id !== id),
        }));
      },
      updateMenuCategory: (id, updated) => {
        set((state) => ({
          menuCategories: state.menuCategories.map((c) =>
            c.id === id ? { ...c, ...updated } : c
          ),
        }));
      },

      // Upcoming Events
      upcomingEvents: initialUpcomingEvents,
      addUpcomingEvent: (event) => {
        const id = 'event-' + Math.random().toString(36).substring(2, 8);
        const newEvent: UpcomingEvent = {
          ...event,
          id,
          gradient: event.gradient || 'linear-gradient(135deg, #0e0514, #190924, #0e0514)',
          image: event.image || null,
        };
        set((state) => ({
          upcomingEvents: [...state.upcomingEvents, newEvent],
        }));
      },
      deleteUpcomingEvent: (id) => {
        set((state) => ({
          upcomingEvents: state.upcomingEvents.filter((e) => e.id !== id),
        }));
      },
      updateUpcomingEvent: (id, updated) => {
        set((state) => ({
          upcomingEvents: state.upcomingEvents.map((e) =>
            e.id === id ? { ...e, ...updated } : e
          ),
        }));
      },

      // Private Events
      privateEventTypes: initialPrivateEventTypes,
      addPrivateEventType: (event) => {
        const id = 'private-' + Math.random().toString(36).substring(2, 8);
        const newEvent: PrivateEventType = {
          ...event,
          id,
          rooms: event.rooms || [],
          includes: event.includes || [],
          image: event.image || null,
        };
        set((state) => ({
          privateEventTypes: [...state.privateEventTypes, newEvent],
        }));
      },
      deletePrivateEventType: (id) => {
        set((state) => ({
          privateEventTypes: state.privateEventTypes.filter((e) => e.id !== id),
        }));
      },
      updatePrivateEventType: (id, updated) => {
        set((state) => ({
          privateEventTypes: state.privateEventTypes.map((e) =>
            e.id === id ? { ...e, ...updated } : e
          ),
        }));
      },

      // Site Settings Management (CMS)
      restaurantInfo: initialRestaurantInfo,
      chef: initialChef,
      updateRestaurantInfo: (info) => {
        set((state) => ({
          restaurantInfo: { ...state.restaurantInfo, ...info }
        }));
      },
      updateChefInfo: (chefInfo) => {
        set((state) => ({
          chef: { ...state.chef, ...chefInfo }
        }));
      },
      updateUpcomingEvents: (events) => {
        set({ upcomingEvents: events });
      },
    }),
    {
      name: 'thelondon-restaurant-store',
    }
  )
);
