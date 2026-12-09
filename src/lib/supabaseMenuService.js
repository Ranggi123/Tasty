import { supabase, isSupabaseConfigured } from './supabaseClient';

/**
 * Login menggunakan Google OAuth via Supabase Auth.
 * Mengembalikan { error, fallback } agar UI bisa memberi notifikasi jelas.
 */
export async function signInWithGoogle() {
  if (!isSupabaseConfigured || !supabase) {
    return { error: null, fallback: true };
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin,
    },
  });

  return { data, error, fallback: false };
}

export async function signOutFromSupabase() {
  if (!isSupabaseConfigured || !supabase) {
    return { error: null, fallback: true };
  }

  const { error } = await supabase.auth.signOut();
  return { error, fallback: false };
}

export async function getCurrentSupabaseSession() {
  if (!isSupabaseConfigured || !supabase) {
    return { session: null, fallback: true };
  }

  const { data, error } = await supabase.auth.getSession();
  return { session: data?.session || null, error, fallback: false };
}

export function onSupabaseAuthStateChange(callback) {
  if (!isSupabaseConfigured || !supabase) {
    return { data: { subscription: { unsubscribe: () => {} } } };
  }

  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
}

/**
 * Contoh helper sinkronisasi Menu Hari Ini & Riwayat Pesanan ke Supabase.
 * Jika VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY belum diisi di .env.local,
 * fungsi akan mengembalikan { data: null, fallback: true } agar aplikasi tetap berjalan via localStorage.
 */
export async function fetchTodayMenuFromSupabase() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: null, fallback: true };
  }

  const { data, error } = await supabase
    .from('daily_menus')
    .select('*')
    .order('created_at', { ascending: true });

  return { data, error, fallback: false };
}

export async function saveTodayMenuToSupabase(items) {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: null, fallback: true };
  }

  const { error: deleteError } = await supabase
    .from('daily_menus')
    .delete()
    .not('id', 'is', null);

  if (deleteError) {
    return { data: null, error: deleteError, fallback: false };
  }

  if (!items || items.length === 0) {
    return { data: [], error: null, fallback: false };
  }

  const rows = items.map((item) => ({
    name: item.name,
    category: item.category,
    price: item.price,
    badge: item.badge || 'Menu Hari Ini',
    description: item.description || '',
    image_emoji: item.imageEmoji || '🍽️',
    accent_bg: item.accentBg || 'from-amber-100 to-orange-100',
  }));

  const { data, error } = await supabase.from('daily_menus').insert(rows).select();
  return { data, error, fallback: false };
}

export async function saveOrderToSupabase(order) {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: null, fallback: true };
  }

  const { data, error } = await supabase
    .from('orders')
    .insert([
      {
        order_code: order.id,
        order_date: order.date,
        status: order.status,
        items: order.items,
        total: order.total,
      },
    ])
    .select();

  return { data, error, fallback: false };
}
