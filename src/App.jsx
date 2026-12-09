import React, { useState, useEffect } from 'react';
import MainLayout from './layouts/MainLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import CategoryMenuPage from './pages/CategoryMenuPage';
import HistoryPage from './pages/HistoryPage';
import AdminDailyMenuModal from './components/AdminDailyMenuModal';
import CartDrawer from './components/CartDrawer';
import ProfileDetailsModal from './components/ProfileDetailsModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  signInWithGoogle,
  signOutFromSupabase,
  getCurrentSupabaseSession,
  onSupabaseAuthStateChange,
  fetchTodayMenuFromSupabase,
  saveTodayMenuToSupabase,
  saveOrderToSupabase,
} from './lib/supabaseMenuService';
import {
  INITIAL_TODAY_MENU,
  PERPETUAL_MENUS,
  INITIAL_HISTORY,
  DEFAULT_USER,
} from './lib/menuData';

const DEVICE_AUTH_STORAGE_KEY = 'tasty_device_auth_v1';

function mapSessionUser(session, fallbackUser) {
  const sbUser = session?.user;
  if (!sbUser) return null;
  const meta = sbUser.user_metadata || {};
  return {
    name: meta.full_name || meta.name || sbUser.email?.split('@')[0] || fallbackUser.name,
    role: 'Google Member',
    email: sbUser.email || fallbackUser.email,
    phone: meta.phone || fallbackUser.phone,
    location: fallbackUser.location,
    avatarUrl: meta.avatar_url || meta.picture || '',
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage('tasty_active_tab_v1', 'Dashboard');
  const [todayMenu, setTodayMenu] = useLocalStorage('today_menu_v1', INITIAL_TODAY_MENU);
  const [cartItems, setCartItems] = useLocalStorage('cart_items_v1', []);
  const [historyOrders, setHistoryOrders] = useLocalStorage('history_orders_v1', INITIAL_HISTORY);
  const [user, setUser] = useLocalStorage('user_profile_v1', DEFAULT_USER);
  const [savedDeviceLogin, setSavedDeviceLogin] = useLocalStorage(DEVICE_AUTH_STORAGE_KEY, false);

  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(savedDeviceLogin));
  const [authChecking, setAuthChecking] = useState(true);
  const [loginStatusMessage, setLoginStatusMessage] = useState('');

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  function showToast(msg) {
    setToastMessage(msg);
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(() => {
      setToastMessage('');
    }, 2400);
  }

  useEffect(() => {
    let active = true;

    (async () => {
      const { session } = await getCurrentSupabaseSession();
      if (!active) return;

      if (session?.user) {
        setIsAuthenticated(true);
        setSavedDeviceLogin(true);
        setUser((prev) => mapSessionUser(session, prev || DEFAULT_USER));
      } else if (savedDeviceLogin) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
      setAuthChecking(false);
    })();

    const { data: authListener } = onSupabaseAuthStateChange((session) => {
      if (!active) return;
      if (session?.user) {
        setIsAuthenticated(true);
        setSavedDeviceLogin(true);
        setLoginStatusMessage('');
        setUser((prev) => mapSessionUser(session, prev || DEFAULT_USER));
      } else if (!savedDeviceLogin) {
        setIsAuthenticated(false);
      }
      setAuthChecking(false);
    });

    return () => {
      active = false;
      authListener?.subscription?.unsubscribe();
    };
  }, [savedDeviceLogin, setSavedDeviceLogin, setUser]);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error, fallback } = await fetchTodayMenuFromSupabase();
      if (!active || fallback || error || !data || data.length === 0) return;

      const mapped = data.map((row) => ({
        id: String(row.id),
        name: row.name,
        category: row.category,
        price: Number(row.price),
        badge: row.badge || 'Menu Hari Ini',
        description: row.description || '',
        imageEmoji: row.image_emoji || '🍽️',
        accentBg:
          row.accent_bg ||
          (row.category === 'Beverage'
            ? 'from-emerald-100 to-teal-100'
            : 'from-amber-100 to-orange-100'),
      }));

      setTodayMenu((prev) => ({ ...prev, items: mapped }));
    })();
    return () => {
      active = false;
    };
  }, [setTodayMenu]);

  function handleAddToCart(menuItem) {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === menuItem.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          qty: updated[existingIndex].qty + 1,
        };
        return updated;
      }
      return [...prev, { ...menuItem, qty: 1 }];
    });
    showToast(`"${menuItem.name}" ditambahkan ke keranjang`);
  }

  function handleIncreaseQty(id) {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
    );
  }

  function handleDecreaseQty(id) {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function handleRemoveCartItem(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleCheckout() {
    if (cartItems.length === 0) return;
    const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Selesai',
      items: cartItems.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total,
    };
    setHistoryOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setIsCartOpen(false);
    setActiveTab('History');

    const { error, fallback } = await saveOrderToSupabase(newOrder);
    if (!fallback && error) {
      showToast('Tersimpan lokal (gagal sync Supabase)');
    } else {
      showToast('Pesanan berhasil disimpan ke History');
    }
  }

  async function handleLoginGoogle() {
    setLoginStatusMessage('');
    const { error, fallback } = await signInWithGoogle();
    if (fallback) {
      setSavedDeviceLogin(true);
      setIsAuthenticated(true);
      showToast('Login tersimpan di device ini');
      return;
    }
    if (error) {
      setLoginStatusMessage(`Gagal login Google: ${error.message}`);
    }
  }

  async function handleLogout() {
    await signOutFromSupabase();
    setSavedDeviceLogin(false);
    setIsAuthenticated(false);
    setIsCartOpen(false);
    setIsAdminModalOpen(false);
    setIsProfileModalOpen(false);
    setActiveTab('Dashboard');
    showToast('Anda telah logout');
  }

  async function handleSaveTodayMenu(updated) {
    setTodayMenu(updated);
    const { error, fallback } = await saveTodayMenuToSupabase(updated.items);
    if (!fallback && error) {
      showToast('Menu diperbarui lokal (cek koneksi/RLS Supabase)');
    } else {
      showToast('Menu hari ini berhasil diperbarui');
    }
  }

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm font-medium text-slate-500">
        Memeriksa sesi...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <LoginPage
        onLoginGoogle={handleLoginGoogle}
        statusMessage={loginStatusMessage}
      />
    );
  }

  const totalCartBadge = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const allMenus = [...todayMenu.items, ...PERPETUAL_MENUS];

  return (
    <>
      <MainLayout
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        cartCount={totalCartBadge}
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfileDetails={() => setIsProfileModalOpen(true)}
        onLogout={handleLogout}
        user={user}
        historyCount={historyOrders.length}
      >
        {activeTab === 'Dashboard' && (
          <DashboardPage
            todayMenu={todayMenu}
            perpetualMenus={PERPETUAL_MENUS}
            onAddToCart={handleAddToCart}
            onOpenAdminModal={() => setIsAdminModalOpen(true)}
          />
        )}

        {activeTab === 'Beverage' && (
          <CategoryMenuPage
            category="Beverage"
            menus={allMenus}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'Food' && (
          <CategoryMenuPage
            category="Food"
            menus={allMenus}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'History' && (
          <HistoryPage historyOrders={historyOrders} />
        )}
      </MainLayout>

      <AdminDailyMenuModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        todayMenu={todayMenu}
        onSaveTodayMenu={handleSaveTodayMenu}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onIncrease={handleIncreaseQty}
        onDecrease={handleDecreaseQty}
        onRemove={handleRemoveCartItem}
        onCheckout={handleCheckout}
      />

      <ProfileDetailsModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={user}
        orderCount={historyOrders.length}
      />

      {toastMessage && (
        <div className="fixed top-20 right-5 z-50 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          {toastMessage}
        </div>
      )}
    </>
  );
}
