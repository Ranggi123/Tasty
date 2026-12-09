import React from 'react';
import MenuCard from '../components/MenuCard';

export default function CategoryMenuPage({ category, menus, onAddToCart }) {
  const filtered = menus.filter((m) => m.category === category);
  const isBeverage = category === 'Beverage';

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Kategori {category}
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
          {isBeverage ? 'Daftar Beverage Segar' : 'Daftar Food Pilihan'}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {isBeverage
            ? 'Pilih aneka kopi, teh, dan minuman segar lalu klik Add untuk masuk ke keranjang.'
            : 'Pilih aneka hidangan utama dan makanan favorit lalu klik Add untuk masuk ke keranjang.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <MenuCard
            key={item.id}
            item={item}
            badgeText={item.badge || null}
            onAdd={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
