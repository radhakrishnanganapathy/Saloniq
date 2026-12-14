import React, { useMemo, useState } from 'react';
import {
  Ban,
  Calendar,
  CheckCircle2,
  IndianRupee,
  Power,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TimeFrame } from '../types';
import { MOCK_KPI_BY_TIMEFRAME } from '../data/mockData';
import { ShopStateBadge } from '../components/ui/StatusBadge';
import { ShopAvailabilityModal } from '../components/dashboard/ShopAvailabilityModal';
import { InServiceCard } from '../components/dashboard/InServiceCard';
import { UpcomingQueueCard } from '../components/dashboard/UpcomingQueueCard';
import { BookingOverviewChart } from '../components/dashboard/BookingOverviewChart';
import { BookingSourcesCard } from '../components/dashboard/BookingSourcesCard';
import { EmployeeAvailabilityCard } from '../components/dashboard/EmployeeAvailabilityCard';

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export const OwnerDashboardPage: React.FC = () => {
  const {
    currentUser,
    activeBusiness,
    activeBranch,
    updateBranchShopState,
    inServiceEntries,
    waitingEntries,
    branchEmployees,
  } = useApp();

  const [timeFrame, setTimeFrame] = useState<TimeFrame>('day');
  const [availabilityModalOpen, setAvailabilityModalOpen] = useState(false);

  const greeting = useMemo(() => getTimeGreeting(), []);
  const formattedDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    [],
  );

  const kpis = MOCK_KPI_BY_TIMEFRAME[timeFrame];
  const liveQueueCount = waitingEntries.length;

  const isShopClosed =
    activeBranch.shopState === 'closed' || activeBranch.shopState === 'opening_scheduled';

  const timeFrameOptions: { id: TimeFrame; label: string }[] = [
    { id: 'day', label: 'Day' },
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
  ];

  const kpiCards = [
    {
      label: 'Total Completed Bookings',
      value: kpis.completed.toLocaleString('en-IN'),
      delta: kpis.completedDelta,
      icon: CheckCircle2,
    },
    {
      label: 'Customers in Queue',
      value: String(liveQueueCount),
      delta: 'Live queue (real-time)',
      icon: Users,
    },
    {
      label: 'Revenue',
      value: kpis.revenueFormatted,
      delta: kpis.revenueDelta,
      icon: IndianRupee,
    },
    {
      label: 'Cancelled Bookings',
      value: String(kpis.cancelled),
      delta: kpis.cancelledDelta,
      icon: Ban,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Section A — Welcome Banner */}
      <section className="w-full rounded-card bg-brand text-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              {greeting}, {currentUser?.name}!
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-white/90">
              <span className="font-medium">{activeBusiness.name}</span>
              <span aria-hidden="true">·</span>
              <span>{activeBranch.name}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formattedDate}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-white/15 backdrop-blur-xs border border-white/20 rounded-card px-4 py-3 self-start sm:self-auto">
            <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold leading-none">{liveQueueCount}</div>
              <div className="text-xs text-white/90 mt-1">Customers waiting</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B — Overview and Shop Availability */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-base sm:text-lg font-semibold text-content-primary">Overview</h2>
          <div
            className="inline-flex p-0.5 rounded-input bg-surface-card border border-line"
            role="tablist"
            aria-label="Overview timeframe"
          >
            {timeFrameOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={timeFrame === opt.id}
                onClick={() => setTimeFrame(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[6px] transition-colors ${
                  timeFrame === opt.id
                    ? 'bg-brand text-white shadow-sm'
                    : 'text-content-secondary hover:text-content-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Shop availability toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          <ShopStateBadge
            state={activeBranch.shopState}
            scheduledTime={activeBranch.scheduledTime}
          />
          <button
            type="button"
            onClick={() => setAvailabilityModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-input bg-surface-card border border-line text-xs font-medium text-content-primary hover:bg-surface-elevated transition-colors"
          >
            <Power className="h-3.5 w-3.5 text-brand-hover dark:text-brand" />
            <span>{isShopClosed ? 'Open Shop' : 'Change Availability'}</span>
          </button>
        </div>
      </section>

      {/* Section C — KPI Cards */}
      <section
        aria-label="Key Performance Indicators"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-surface-card border border-line rounded-card p-4 sm:p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium text-content-secondary leading-snug">
                  {card.label}
                </span>
                <div className="h-8 w-8 rounded-lg bg-brand-light flex items-center justify-center text-brand-hover dark:text-brand shrink-0">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-content-primary tracking-tight">
                  {card.value}
                </div>
                <p className="mt-1 text-[11px] text-content-secondary">{card.delta}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Section D — Operational Dashboard Grid (12-column on desktop: 4 / 5 / 3) */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* Left column (4 units): In-service + Upcoming queue */}
        <div className="md:col-span-1 lg:col-span-4 space-y-4 sm:space-y-5">
          <InServiceCard entries={inServiceEntries} />
          <UpcomingQueueCard
            entries={waitingEntries}
            totalWaitingCount={waitingEntries.length}
          />
        </div>

        {/* Middle column (5 units): Booking overview chart + Booking sources */}
        <div className="md:col-span-1 lg:col-span-5 space-y-4 sm:space-y-5">
          <BookingOverviewChart />
          <BookingSourcesCard />
        </div>

        {/* Right column (3 units): Employee availability */}
        <div className="md:col-span-2 lg:col-span-3">
          <EmployeeAvailabilityCard employees={branchEmployees} />
        </div>
      </section>

      <ShopAvailabilityModal
        open={availabilityModalOpen}
        onClose={() => setAvailabilityModalOpen(false)}
        currentState={activeBranch.shopState}
        waitingCount={waitingEntries.length}
        onConfirm={(nextState, scheduledTime) =>
          updateBranchShopState(activeBranch.id, nextState, scheduledTime)
        }
      />
    </div>
  );
};
