import { supabase, isSupabaseConfigured } from './supabaseClient';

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

  // Ganti isi tabel daily_menus sesuai daftar menu harian terbaru dari admin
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
