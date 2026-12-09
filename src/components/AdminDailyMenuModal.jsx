import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, CalendarCheck } from 'lucide-react';
import { formatRupiah } from '../lib/menuData';

const EMOJI_CHOICES = ['🍛', '🍜', '🍵', '🥗', '🍣', '🥟', '🥤', '🍰'];

export default function AdminDailyMenuModal({ isOpen, onClose, todayMenu, onSaveTodayMenu }) {
  const [title, setTitle] = useState(todayMenu.title);
  const [items, setItems] = useState(todayMenu.items);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Food');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [emoji, setEmoji] = useState('🍛');

  useEffect(() => {
    if (isOpen) {
      setTitle(todayMenu.title);
      setItems(todayMenu.items);
    }
  }, [isOpen, todayMenu]);

  if (!isOpen) return null;

  function handleAddItem(e) {
    e.preventDefault();
    const numericPrice = Number(price);
    if (!name.trim() || !numericPrice || numericPrice <= 0) return;

    const newItem = {
      id: `today-${Date.now()}`,
      name: name.trim(),
      category,
      price: numericPrice,
      badge: 'Menu Hari Ini',
      description:
        description.trim() ||
        'Menu spesial harian yang disiapkan fresh oleh admin untuk hari ini.',
      imageEmoji: emoji,
      accentBg: category === 'Beverage' ? 'from-emerald-100 to-teal-100' : 'from-amber-100 to-orange-100',
    };

    setItems((prev) => [...prev, newItem]);
    setName('');
    setPrice('');
    setDescription('');
  }

  function handleRemoveItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleSave(e) {
    e.preventDefault();
    onSaveTodayMenu({
      ...todayMenu,
      title: title.trim() || 'Spesial Menu Hari Ini',
      dateLabel: new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      items,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <CalendarCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Admin: Atur Menu Hari Ini
              </h2>
              <p className="text-xs text-slate-500">
                Ubah daftar menu harian yang tampil di bagian atas Dashboard
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-5 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Judul Banner Menu Hari Ini
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
              placeholder="Contoh: Spesial Menu Hari Ini"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Item Menu Hari Ini ({items.length})
            </p>
            {items.length === 0 ? (
              <p className="mt-2 rounded-xl border border-dashed border-slate-300 p-4 text-center text-xs text-slate-500">
                Belum ada item menu hari ini. Tambahkan di bawah ini.
              </p>
            ) : (
              <div className="mt-2 space-y-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{item.imageEmoji}</span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {item.name}{' '}
                          <span className="ml-1 rounded-md bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-700">
                            {item.category}
                          </span>
                        </p>
                        <p className="text-xs text-slate-500">
                          {formatRupiah(item.price)} • {item.description}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                      title="Hapus item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <p className="text-xs font-bold text-slate-800">
              + Tambah Item ke Menu Hari Ini
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama menu (cth: Soto Ayam)"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              >
                <option value="Food">Food</option>
                <option value="Beverage">Beverage</option>
              </select>
              <input
                type="number"
                min="1000"
                step="500"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Harga (Rp)"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                {EMOJI_CHOICES.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setEmoji(em)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-base transition ${
                      emoji === em
                        ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                        : 'bg-white border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddItem}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Plus className="h-4 w-4" />
                <span>Tambah ke List</span>
              </button>
            </div>

            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Deskripsi singkat menu (opsional)"
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              Simpan Menu Hari Ini
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
