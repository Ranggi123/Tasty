import React from 'react';
import TopNav from '../components/TopNav';
import FloatingBottomNav from '../components/FloatingBottomNav';

export default function MainLayout({
  children,
  activeTab,
  onSelectTab,
  cartCount,
  cartItems,
  onOpenCart,
  onOpenProfileDetails,
  onLogout,
  user,
  historyCount,
}) {
  return (
    <div className="min-h-screen bg-slate-100 pb-28">
      <TopNav
        cartCount={cartCount}
        cartItems={cartItems}
        onOpenCart={onOpenCart}
        onOpenProfileDetails={onOpenProfileDetails}
        onLogout={onLogout}
        user={user}
        onNavigate={onSelectTab}
      />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 pt-6">
        {children}
      </main>

      <FloatingBottomNav
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        historyCount={historyCount}
      />
    </div>
  );
}
