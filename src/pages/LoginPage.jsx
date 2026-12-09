import React, { useState, useEffect } from 'react';

function GoogleLogo({ className = 'h-5 w-5' }) {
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

function WeatherBadgeIcon({ code = 80 }) {
  const isRainy = (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
  return (
    <span className="inline-flex items-center justify-center" aria-hidden="true">
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
        <path
          d="M7.5 16.5h9a4.5 4.5 0 0 0 .52-8.97A5.5 5.5 0 0 0 6.26 6.1 4 4 0 0 0 7.5 16.5Z"
          fill="#93C5FD"
          stroke="#60A5FA"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {isRainy && (
          <>
            <path
              d="M9 19l-1 2.5"
              stroke="#3B82F6"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M13 19l-1 2.5"
              stroke="#3B82F6"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </span>
  );
}

function formatDateTimePill(now) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const dayNum = now.getDate();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${dayName}, ${monthName} ${dayNum} - ${hh}:${mm}`;
}

export default function LoginPage({ onLoginGoogle, statusMessage }) {
  const [isLoading, setIsLoading] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState({ tempC: 28, code: 80 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    async function loadWeather() {
      try {
        const url =
          'https://api.open-meteo.com/v1/forecast?latitude=-8.8305&longitude=115.1725&current=temperature_2m,weather_code&timezone=auto';
        const res = await fetch(url);
        if (!res.ok) return;
        const data = await res.json();
        const temp = data?.current?.temperature_2m;
        const code = data?.current?.weather_code;
        if (active && typeof temp === 'number') {
          setWeather({
            tempC: Math.round(temp),
            code: typeof code === 'number' ? code : 80,
          });
        }
      } catch {
        // Fallback 28°C
      }
    }
    loadWeather();
    return () => {
      active = false;
    };
  }, []);

  async function handleGoogleClick() {
    setIsLoading(true);
    try {
      await onLoginGoogle();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3f4f6] px-4 py-10">
      <div className="w-full max-w-[440px] rounded-[28px] bg-white px-7 py-9 sm:px-9 sm:py-10 shadow-[0_18px_45px_-15px_rgba(15,23,42,0.12)] border border-slate-100">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-slate-50/90 px-4 py-1.5 text-xs font-medium text-slate-500">
            <span>{formatDateTimePill(now)}</span>
            <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <WeatherBadgeIcon code={weather.code} />
              <span>{weather.tempC}°C</span>
            </span>
          </div>
        </div>

        <div className="mt-6 text-center">
          <h1 className="text-[32px] font-extrabold tracking-tight text-[#2563eb]">
            Tasty
          </h1>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleGoogleClick}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
          >
            <GoogleLogo className="h-5 w-5 shrink-0" />
            <span>{isLoading ? 'Redirecting to Google...' : 'Log in with Google'}</span>
          </button>
        </div>

        {statusMessage && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-800 text-center">
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
}
