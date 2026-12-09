import React from 'react';
import { Coffee, LayoutDashboard, Utensils, History } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'Beverage', label: 'Beverage', Icon: Coffee },
  { id: 'Dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'Food', label: 'Food', Icon: Utensils },
  { id: 'History', label: 'History', Icon: History },
];

export default function FloatingBottomNav({ activeTab, onSelectTab, historyCount = 0 }) {
  return (
    <nav
      aria-label="Main Navigation"
      className="fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 pointer-events-none"
    >
      <div className="floating-nav-pill pointer-events-auto relative flex items-center gap-2 sm:gap-5 px-4 sm:px-7 py-2.5 border border-slate-100">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className="group relative flex flex-col items-center justify-center min-w-[68px] sm:min-w-[82px] pt-1 focus:outline-none cursor-pointer"
            >
              <div
                className={`flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'active-center-orb -mt-9 mb-1.5 h-14 w-14 rounded-full text-white scale-105'
                    : 'h-7 w-7 mb-1 rounded-full text-slate-500 group-hover:text-blue-600 group-hover:bg-blue-50/70'
                }`}
              >
                <Icon className={isActive ? 'h-6 w-6 stroke-[2.2]' : 'h-5 w-5 stroke-[1.9]'} />
              </div>

              {id === 'History' && historyCount > 0 && !isActive && (
                <span className="absolute -top-1.5 right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                  {historyCount}
                </span>
              )}

              <span
                className={`text-[11px] sm:text-xs transition-colors ${
                  isActive
                    ? 'font-bold text-blue-600'
                    : 'font-medium text-slate-500 group-hover:text-slate-800'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
