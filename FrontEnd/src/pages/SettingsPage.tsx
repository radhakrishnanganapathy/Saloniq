import React, { useState } from 'react';
import { Calendar, Clock, Plus, Power, Save, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BookingWindowMode, ShopConfiguration } from '../types';
import { ShopStateBadge } from '../components/ui/StatusBadge';
import { ShopAvailabilityModal } from '../components/dashboard/ShopAvailabilityModal';

export const SettingsPage: React.FC = () => {
  const {
    activeBranch,
    updateBranchConfig,
    updateBranchShopState,
    waitingEntries,
    holidays,
    addHoliday,
    removeHoliday,
  } = useApp();

  const [config, setConfig] = useState<ShopConfiguration>(activeBranch.config);
  const [availabilityOpen, setAvailabilityOpen] = useState(false);
  const [newHolidayDate, setNewHolidayDate] = useState('');
  const [newHolidayName, setNewHolidayName] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBranchConfig(activeBranch.id, config);
  };

  const handleDayToggle = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      weeklySchedule: prev.weeklySchedule.map((d, i) =>
        i === index ? { ...d, enabled: !d.enabled } : d,
      ),
    }));
  };

  const handleDayTimeChange = (index: number, field: 'openTime' | 'closeTime', value: string) => {
    setConfig((prev) => ({
      ...prev,
      weeklySchedule: prev.weeklySchedule.map((d, i) =>
        i === index ? { ...d, [field]: value } : d,
      ),
    }));
  };

  const handleAddHoliday = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHolidayDate || !newHolidayName.trim()) return;
    addHoliday({
      branchId: activeBranch.id,
      date: newHolidayDate,
      name: newHolidayName.trim(),
      isFullDay: true,
    });
    setNewHolidayDate('');
    setNewHolidayName('');
  };

  const bookingWindowOptions: { id: BookingWindowMode; label: string; desc: string }[] = [
    {
      id: 'same_day_after_open',
      label: 'Same day, only after shop opens',
      desc: 'Customers can book once the shop is marked open for the day.',
    },
    {
      id: 'same_day_before_open',
      label: 'Same day, before opening if availability is published',
      desc: 'Allow early morning bookings when today’s schedule is published.',
    },
    {
      id: 'one_day_advance',
      label: 'One day in advance',
      desc: 'Customers can reserve slots for today and tomorrow.',
    },
    {
      id: 'two_days_advance',
      label: 'Two days in advance',
      desc: 'Customers can reserve slots up to 2 days ahead.',
    },
    {
      id: 'custom_days',
      label: 'Configurable advance booking period',
      desc: 'Set a custom number of days in advance.',
    },
  ];

  const branchHolidays = holidays.filter((h) => h.branchId === activeBranch.id);

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-content-primary">Shop Configuration</h1>
          <p className="text-xs text-content-secondary mt-0.5">
            Operating hours, availability controls, and booking window rules for {activeBranch.name}
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-input bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          <Save className="h-4 w-4" />
          <span>Save Settings</span>
        </button>
      </div>

      {/* Operating Model */}
      <section className="bg-surface-card border border-line rounded-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-content-primary">Operating Model</h2>
            <p className="text-xs text-content-secondary">
              Choose between flexible manual hours or a fixed corporate schedule.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ShopStateBadge
              state={activeBranch.shopState}
              scheduledTime={activeBranch.scheduledTime}
            />
            <button
              type="button"
              onClick={() => setAvailabilityOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-input border border-line bg-surface-bg text-xs font-medium text-content-primary hover:bg-surface-elevated transition-colors"
            >
              <Power className="h-3.5 w-3.5 text-brand-hover dark:text-brand" />
              <span>Availability Controls</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setConfig((p) => ({ ...p, operatingModel: 'flexible' }))}
            className={`p-4 rounded-input border text-left transition-colors ${
              config.operatingModel === 'flexible'
                ? 'border-brand bg-brand-light/40'
                : 'border-line bg-surface-bg hover:bg-surface-elevated'
            }`}
          >
            <div className="text-sm font-semibold text-content-primary">
              Flexible Operating Hours
            </div>
            <p className="text-xs text-content-secondary mt-1">
              Ideal for independent &amp; rural salons. Open/close manually, schedule times, or finish existing queue.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setConfig((p) => ({ ...p, operatingModel: 'fixed' }))}
            className={`p-4 rounded-input border text-left transition-colors ${
              config.operatingModel === 'fixed'
                ? 'border-brand bg-brand-light/40'
                : 'border-line bg-surface-bg hover:bg-surface-elevated'
            }`}
          >
            <div className="text-sm font-semibold text-content-primary">
              Fixed Operating Hours
            </div>
            <p className="text-xs text-content-secondary mt-1">
              Configure recurring daily opening/closing times, working days, and holiday exceptions.
            </p>
          </button>
        </div>

        {config.operatingModel === 'fixed' && (
          <div className="pt-3 border-t border-line space-y-4">
            <label className="flex items-center gap-2.5 text-xs font-medium text-content-primary cursor-pointer">
              <input
                type="checkbox"
                checked={config.allowManualOverride}
                onChange={(e) =>
                  setConfig((p) => ({ ...p, allowManualOverride: e.target.checked }))
                }
                className="h-4 w-4 accent-[#9CAB84]"
              />
              <span>Allow authorized manual overrides outside fixed schedule</span>
            </label>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-content-secondary">
                Weekly Working Days &amp; Hours
              </h3>
              <div className="divide-y divide-line border border-line rounded-input overflow-hidden">
                {config.weeklySchedule.map((day, idx) => (
                  <div
                    key={day.day}
                    className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 bg-surface-bg"
                  >
                    <label className="flex items-center gap-2.5 min-w-[120px] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={day.enabled}
                        onChange={() => handleDayToggle(idx)}
                        className="h-4 w-4 accent-[#9CAB84]"
                      />
                      <span className="text-xs font-medium text-content-primary">{day.day}</span>
                    </label>

                    <div className="flex items-center gap-2 text-xs">
                      <Clock className="h-3.5 w-3.5 text-content-secondary" />
                      <input
                        type="time"
                        disabled={!day.enabled}
                        value={day.openTime}
                        onChange={(e) => handleDayTimeChange(idx, 'openTime', e.target.value)}
                        className="px-2 py-1 rounded border border-line bg-surface-card text-content-primary disabled:opacity-40"
                      />
                      <span className="text-content-secondary">to</span>
                      <input
                        type="time"
                        disabled={!day.enabled}
                        value={day.closeTime}
                        onChange={(e) => handleDayTimeChange(idx, 'closeTime', e.target.value)}
                        className="px-2 py-1 rounded border border-line bg-surface-card text-content-primary disabled:opacity-40"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Holidays */}
      <section className="bg-surface-card border border-line rounded-card p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-brand-hover dark:text-brand" />
          <h2 className="text-sm font-semibold text-content-primary">Holidays</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="date"
            value={newHolidayDate}
            onChange={(e) => setNewHolidayDate(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-input bg-surface-bg border border-line text-content-primary"
          />
          <input
            type="text"
            value={newHolidayName}
            onChange={(e) => setNewHolidayName(e.target.value)}
            placeholder="Holiday name (e.g. Pongal)"
            className="flex-1 min-w-[180px] px-3 py-1.5 text-xs rounded-input bg-surface-bg border border-line text-content-primary"
          />
          <button
            type="button"
            onClick={handleAddHoliday}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-input bg-surface-elevated border border-line text-xs font-medium text-content-primary hover:bg-brand-light transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Holiday</span>
          </button>
        </div>

        {branchHolidays.length > 0 && (
          <div className="divide-y divide-line border border-line rounded-input">
            {branchHolidays.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between px-3.5 py-2 text-xs bg-surface-bg"
              >
                <div>
                  <span className="font-semibold text-content-primary">{h.name}</span>
                  <span className="text-content-secondary ml-2">{h.date}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeHoliday(h.id)}
                  className="p-1 text-content-secondary hover:text-rose-600 transition-colors"
                  aria-label={`Remove ${h.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Booking Window */}
      <section className="bg-surface-card border border-line rounded-card p-5 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-content-primary">Booking Window</h2>
          <p className="text-xs text-content-secondary">
            Control when customers can book appointments via WhatsApp. Future appointments depend on confirmed availability.
          </p>
        </div>

        <div className="space-y-2">
          {bookingWindowOptions.map((opt) => (
            <label
              key={opt.id}
              className={`flex items-start gap-3 p-3 rounded-input border cursor-pointer transition-colors ${
                config.bookingWindowMode === opt.id
                  ? 'border-brand bg-brand-light/40'
                  : 'border-line bg-surface-bg hover:bg-surface-elevated'
              }`}
            >
              <input
                type="radio"
                name="bookingWindowMode"
                checked={config.bookingWindowMode === opt.id}
                onChange={() => setConfig((p) => ({ ...p, bookingWindowMode: opt.id }))}
                className="mt-0.5 accent-[#9CAB84]"
              />
              <div className="flex-1">
                <div className="text-xs font-semibold text-content-primary">{opt.label}</div>
                <p className="text-[11px] text-content-secondary mt-0.5">{opt.desc}</p>
                {opt.id === 'custom_days' && config.bookingWindowMode === 'custom_days' && (
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={config.customAdvanceDays}
                      onChange={(e) =>
                        setConfig((p) => ({
                          ...p,
                          customAdvanceDays: Math.max(1, Number(e.target.value) || 1),
                        }))
                      }
                      className="w-20 px-2.5 py-1 text-xs rounded-input bg-surface-card border border-line text-content-primary"
                    />
                    <span className="text-xs text-content-secondary">days in advance</span>
                  </div>
                )}
              </div>
            </label>
          ))}
        </div>

        <label className="flex items-center gap-2.5 pt-2 text-xs font-medium text-content-primary cursor-pointer">
          <input
            type="checkbox"
            checked={config.requireConfirmedAvailability}
            onChange={(e) =>
              setConfig((p) => ({ ...p, requireConfirmedAvailability: e.target.checked }))
            }
            className="h-4 w-4 accent-[#9CAB84]"
          />
          <span>Require confirmed shop &amp; staff availability for all future appointments</span>
        </label>
      </section>

      <ShopAvailabilityModal
        open={availabilityOpen}
        onClose={() => setAvailabilityOpen(false)}
        currentState={activeBranch.shopState}
        waitingCount={waitingEntries.length}
        onConfirm={(nextState, scheduledTime) =>
          updateBranchShopState(activeBranch.id, nextState, scheduledTime)
        }
      />
    </form>
  );
};
