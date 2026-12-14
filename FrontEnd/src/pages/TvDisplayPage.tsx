import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Moon, Radio, Sun, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { Logo } from '../components/ui/Logo';
import { ShopStateBadge } from '../components/ui/StatusBadge';

export const TvDisplayPage: React.FC = () => {
  const navigate = useNavigate();
  const { activeBusiness, activeBranch, inServiceEntries, waitingEntries } = useApp();
  const { theme, toggleTheme } = useTheme();
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClockText(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-surface-bg text-content-primary flex flex-col p-5 sm:p-8">
      {/* Top TV Display Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line">
        <div className="flex items-center gap-4">
          <Logo size="lg" showText={false} />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-content-primary">
              {activeBusiness.name} — {activeBranch.name}
            </h1>
            <p className="text-xs sm:text-sm text-content-secondary">
              Live Token &amp; Queue Display · Privacy Protected
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            LIVE
          </span>
          <ShopStateBadge
            state={activeBranch.shopState}
            scheduledTime={activeBranch.scheduledTime}
          />
          <span className="text-lg sm:text-xl font-bold tabular-nums text-content-primary px-2">
            {clockText}
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-input bg-surface-card border border-line text-content-secondary hover:text-content-primary"
            aria-label="Toggle TV display theme"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-input bg-surface-card border border-line text-xs font-medium text-content-secondary hover:text-content-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Exit TV</span>
          </button>
        </div>
      </header>

      {/* Main Display Grid */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        {/* Now Serving */}
        <section className="lg:col-span-6 bg-surface-card border border-line rounded-card p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg sm:text-xl font-bold text-content-primary">Now Serving</h2>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-light text-content-primary">
              {inServiceEntries.length} active
            </span>
          </div>

          {inServiceEntries.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-sm text-content-secondary">
              No tokens currently in service.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {inServiceEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="p-5 rounded-card bg-brand text-white shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                      {entry.token}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/20 text-xs font-semibold">
                      {entry.chairNumber}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{entry.serviceName}</p>
                    <p className="text-xs text-white/90 mt-0.5">
                      Stylist: {entry.stylistName}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Waiting count banner */}
          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between p-4 rounded-card bg-surface-bg border border-line">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-brand-light flex items-center justify-center text-brand-hover dark:text-brand">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-content-secondary">Current Waiting Count</p>
                  <p className="text-sm font-semibold text-content-primary">
                    Please watch for your token number
                  </p>
                </div>
              </div>
              <span className="text-3xl font-bold text-content-primary">
                {waitingEntries.length}
              </span>
            </div>
          </div>
        </section>

        {/* Upcoming Tokens */}
        <section className="lg:col-span-6 bg-surface-card border border-line rounded-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg sm:text-xl font-bold text-content-primary">Upcoming Tokens</h2>
            <span className="text-xs text-content-secondary">Estimated start times</span>
          </div>

          {waitingEntries.length === 0 ? (
            <div className="py-12 text-center text-sm text-content-secondary">
              Queue is currently clear.
            </div>
          ) : (
            <div className="space-y-3">
              {waitingEntries.slice(0, 7).map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between gap-4 p-4 rounded-input bg-surface-bg border border-line"
                >
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1.5 rounded-lg bg-brand-light text-content-primary text-lg font-bold tracking-wide">
                      {entry.token}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-content-primary">
                        {entry.serviceName}
                      </p>
                      <p className="text-xs text-content-secondary">
                        {entry.stylistName} · {entry.chairNumber}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-content-primary">
                      <Clock className="h-4 w-4 text-brand-hover dark:text-brand" />
                      <span>{entry.estimatedStartTime}</span>
                    </div>
                    <p className="text-xs text-content-secondary">
                      ~{entry.estimatedWaitMinutes} min wait
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
