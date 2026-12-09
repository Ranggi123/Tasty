import React from 'react';
import { ReceiptText, CheckCircle2 } from 'lucide-react';
import { formatRupiah } from '../lib/menuData';

export default function HistoryPage({ historyOrders }) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <ReceiptText className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">History Pesanan</h1>
            <p className="text-xs text-slate-500">
              Riwayat transaksi menu yang sudah Anda pesan
            </p>
          </div>
        </div>
      </div>

      {historyOrders.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Belum ada riwayat pesanan.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {historyOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-sm font-bold text-slate-900">
                    #{order.id}
                  </span>
                  <span className="ml-2 text-xs text-slate-500">{order.date}</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {order.status}
                </span>
              </div>

              <ul className="space-y-1.5 text-sm text-slate-700">
                {order.items.map((it, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <span>
                      {it.qty}x {it.name}
                    </span>
                    <span className="font-medium text-slate-600">
                      {formatRupiah(it.price * it.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Total
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  {formatRupiah(order.total)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
