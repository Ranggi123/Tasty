import React, { useState, useRef, useEffect } from 'react';
import { ShoppingCart, ChevronDown, User, LogOut, UtensilsCrossed } from 'lucide-react';
import { formatRupiah } from '../lib/menuData';

function GoogleIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.88c2.27-2.09 3.54-5.17 3.54-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.09C3.23 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.26C.46 8.21 0 10.05 0 12s.46 3.79 1.26 5.38l4.02-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.62l4.02 3.09c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export default function TopNav({
  cartCount,
  cartItems,
  onOpenCart,
  onOpenProfileDetails,
  onLoginGoogle,
  onLogout,
  isAuthenticated,
  user,
  onNavigate,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('Dashboard')}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition group-hover:bg-blue-700">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-slate-900">
              Tasty
            </p>
            <p className="text-[11px] font-medium text-slate-500">
              Pesan cepat • Update menu harian
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Tombol Login Google */}
          {!isAuthenticated && (
            <button
              type="button"
              onClick={onLoginGoogle}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-blue-300 hover:bg-blue-50/60 cursor-pointer"
            >
              <GoogleIcon className="h-4 w-4 shrink-0" />
              <span>Login Google</span>
            </button>
          )}

          {/* Icon Keranjang + Badge */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Buka Keranjang"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 cursor-pointer"
          >
            <ShoppingCart className="h-5 w-5" />
            <span
              data-testid="cart-badge"
              className={`absolute -right-1.5 -top-1.5 flex min-w-5 h-5 items-center justify-center rounded-full px-1 text-[11px] font-bold text-white shadow transition-transform ${
                cartCount > 0 ? 'scale-100 bg-rose-500' : 'scale-95 bg-slate-400'
              }`}
            >
              {cartCount}
            </span>
          </button>

          {/* My Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-2 pr-3 text-left shadow-2xs transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
            >
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user.name || 'My Profile'}
                  className="h-7 w-7 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'M'}
                </div>
              )}
              <span className="text-sm font-semibold text-slate-800">
                My Profile
              </span>
              <ChevronDown
                className={`h-4 w-4 text-slate-500 transition-transform ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl">
                <div className="border-b border-slate-100 px-3 py-2">
                  <p className="text-xs font-semibold text-slate-900">
                    {user?.name || 'Pengguna'}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {user?.email || 'user@example.com'}
                  </p>
                  {cartCount > 0 && (
                    <p className="mt-1 text-[11px] font-medium text-blue-600">
                      Keranjang: {cartCount} item ({formatRupiah(subtotal)})
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen(false);
                    onOpenProfileDetails();
                  }}
                  className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  <User className="h-4 w-4 text-slate-500" />
                  <span>Details</span>
                </button>

                {!isAuthenticated && (
                  <button
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      onLoginGoogle();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-50"
                  >
                    <GoogleIcon className="h-4 w-4 shrink-0" />
                    <span>Login dengan Google</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen(false);
                    onLogout();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
