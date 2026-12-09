import React from 'react';
import { X, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export default function ProfileDetailsModal({ isOpen, onClose, user, orderCount }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">Profile Details</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex items-center gap-4">
          {user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name || 'Profile'}
              className="h-14 w-14 rounded-2xl object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'M'}
            </div>
          )}
          <div>
            <h3 className="text-base font-bold text-slate-900">{user?.name}</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              {user?.role}
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-slate-400" />
            <span>{user?.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-slate-400" />
            <span>{user?.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-slate-400" />
            <span>{user?.location}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-xs">
          <span className="font-medium text-slate-500">Total Riwayat Pesanan</span>
          <span className="font-bold text-slate-900">{orderCount} Transaksi</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
