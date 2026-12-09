import React from 'react';
import { CalendarDays, SlidersHorizontal, Flame } from 'lucide-react';
import MenuCard from '../components/MenuCard';

export default function DashboardPage({
  todayMenu,
  perpetualMenus,
  onAddToCart,
  onOpenAdminModal,
}) {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-blue-200/70 bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/50 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-blue-100/80 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-700">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>{todayMenu.dateLabel}</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
              {todayMenu.title}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {todayMenu.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdminModal}
            className="inline-flex items-center justify-center gap-2 self-start sm:self-center rounded-2xl bg-slate-900 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600 cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Ubah Menu Hari Ini (Admin)</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {todayMenu.items.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white/80 p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">
                Menu hari ini belum diatur.
              </p>
              <button
                type="button"
                onClick={onOpenAdminModal}
                className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Atur Sekarang
              </button>
            </div>
          ) : (
            todayMenu.items.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                badgeText={item.badge || 'Hari Ini'}
                onAdd={onAddToCart}
              />
            ))
          )}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Menu Favorit Tersedia Terus
              </h2>
              <p className="text-xs text-slate-500">
                Pilihan menu andalan yang selalu tersedia setiap hari
              </p>
            </div>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600 border border-slate-200">
            {perpetualMenus.length} Menu
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {perpetualMenus.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              onAdd={onAddToCart}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
