'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { ServiceCard, ServiceItem } from '../components/ServiceCard';
import { IncidentTimeline, Incident } from '../components/IncidentTimeline';
import { Activity, Moon, RefreshCw, ShieldCheck, Sun } from 'lucide-react';

interface StatusPayload {
  status: string;
  updated_at: string;
  services: ServiceItem[];
  incidents: Incident[];
}

const COPY = {
  en: {
    welcome: 'Welcome',
    subtitle: 'Live operational dashboard & incident feed',
    allOperational: 'All Systems Operational',
    components: 'System Components',
    incidents: 'Recent Incidents',
    refresh: 'Refresh',
    retry: 'Retry',
    errorLoad: 'Failed to load service status.',
    emptyServices: 'No services registered.',
    footer: 'StatusPulse · Auto-refreshes every 60s',
    updated: 'Last checked',
  },
  uk: {
    welcome: 'Вітаю',
    subtitle: 'Панель стану сервісів і стрічка інцидентів',
    allOperational: 'Усі системи працюють стабільно',
    components: 'Компоненти системи',
    incidents: 'Останні інциденти',
    refresh: 'Оновити',
    retry: 'Повторити',
    errorLoad: 'Не вдалося завантажити статус сервісів.',
    emptyServices: 'Немає зареєстрованих сервісів.',
    footer: 'StatusPulse · Автооновлення кожні 60 с',
    updated: 'Перевірено',
  },
} as const;

export default function HomePage() {
  const [lang, setLang] = useState<'en' | 'uk'>('en');
  const [dark, setDark] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const [data, setData] = useState<StatusPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('statuspulse_lang');
      const nextLang = savedLang === 'uk' ? 'uk' : 'en';
      setLang(nextLang);
      document.documentElement.lang = nextLang;

      const savedTheme = localStorage.getItem('statuspulse_theme');
      const isDark = savedTheme === 'dark';
      setDark(isDark);
      document.documentElement.classList.toggle('dark', isDark);

      if (!sessionStorage.getItem('statuspulse_splash_seen')) {
        sessionStorage.setItem('statuspulse_splash_seen', '1');
        setShowSplash(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!showSplash) return;
    const timer = setTimeout(() => setShowSplash(false), 2100);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSplash(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [showSplash]);

  const fetchStatus = useCallback(async () => {
    setError(null);
    try {
      const res = await fetch('/api/status', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: StatusPayload = await res.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
    const id = setInterval(fetchStatus, 60_000);
    return () => clearInterval(id);
  }, [fetchStatus]);

  const toggleLang = () => {
    const next = lang === 'en' ? 'uk' : 'en';
    setLang(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('statuspulse_lang', next);
    } catch {}
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('statuspulse_theme', next ? 'dark' : 'light');
    } catch {}
  };

  const t = COPY[lang];

  return (
    <div className="space-y-8">
      {showSplash && (
        <div
          role="dialog"
          aria-label={t.welcome}
          onClick={() => setShowSplash(false)}
          className="fixed inset-0 z-50 grid place-items-center bg-[#fafafa] dark:bg-[#0d1117] text-zinc-900 dark:text-zinc-100 cursor-pointer select-none"
        >
          <div className="text-4xl sm:text-5xl font-bold tracking-tight flex gap-0.5">
            {Array.from(t.welcome).map((ch, idx) => (
              <span key={idx} className="splash-letter" style={{ animationDelay: `${idx * 75}ms` }}>
                {ch}
              </span>
            ))}
          </div>
        </div>
      )}

      <header className="flex flex-wrap justify-between items-center gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">StatusPulse</h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" /> {t.allOperational}
          </div>
          <button
            type="button"
            onClick={fetchStatus}
            aria-label={t.refresh}
            className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-medium hover:border-zinc-400 dark:hover:border-zinc-600 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> {t.refresh}
          </button>
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-xs font-bold hover:border-zinc-400 dark:hover:border-zinc-600"
          >
            {lang === 'uk' ? 'UA' : 'EN'}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {error && (
        <div role="alert" className="flex items-center justify-between gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
          <span>{t.errorLoad} ({error})</span>
          <button
            type="button"
            onClick={() => { setLoading(true); fetchStatus(); }}
            className="px-3 py-1 rounded-lg border border-rose-500/40 text-xs font-semibold hover:bg-rose-500/10"
          >
            {t.retry}
          </button>
        </div>
      )}

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{t.components}</h2>
          {data?.updated_at && (
            <span className="text-xs text-zinc-400">{t.updated}: {new Date(data.updated_at).toLocaleTimeString(lang === 'uk' ? 'uk-UA' : 'en-US')}</span>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-28 rounded-xl bg-zinc-200/60 dark:bg-zinc-800/50 animate-pulse" />
            ))}
          </div>
        ) : data && data.services.length > 0 ? (
          <div className="space-y-3">
            {data.services.map(svc => (
              <ServiceCard key={svc.id} service={svc} lang={lang} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 text-center text-sm text-zinc-500">
            {t.emptyServices}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{t.incidents}</h2>
        <IncidentTimeline incidents={data?.incidents ?? []} lang={lang} />
      </section>

      <footer className="text-center text-xs text-zinc-500 pt-8 border-t border-zinc-200 dark:border-zinc-800">
        {t.footer}
      </footer>
    </div>
  );
}
