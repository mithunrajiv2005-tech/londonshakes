'use client';

import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import { Toaster } from 'react-hot-toast';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen background-black text-text-primary">
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#111',
            color: 'var(--cream)',
            border: '1px solid rgba(201, 168, 76, 0.2)',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8rem',
            borderRadius: '0px',
          },
          success: {
            iconTheme: {
              primary: 'var(--gold)',
              secondary: '#111',
            },
          },
        }}
      />

      {/* Navigation */}
      <Navbar onOpenCart={() => setCartOpen(true)} />

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
