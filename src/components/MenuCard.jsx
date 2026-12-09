import React from 'react';
import { Plus, Sparkles, Infinity as InfinityIcon } from 'lucide-react';
import { formatRupiah } from '../lib/menuData';

export default function MenuCard({ item, onAdd, badgeText }) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${
              item.accentBg || 'from-blue-100 to-indigo-100'
            } text-3xl shadow-inner`}
          >
            {item.imageEmoji || '🍽️'}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            {badgeText && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                <Sparkles className="h-3 w-3" />
                {badgeText}
              </span>
            )}
            {item.isAlwaysAvailable && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <InfinityIcon className="h-3 w-3" />
                Tersedia Terus
              </span>
            )}
          </div>
        </div>

        <div className="mt-3.5">
          <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
            {item.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
            {item.description}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <div>
          <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
            {item.category}
          </span>
          <span className="text-sm font-bold text-slate-900">
            {formatRupiah(item.price)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAdd(item)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 active:scale-95 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
}
