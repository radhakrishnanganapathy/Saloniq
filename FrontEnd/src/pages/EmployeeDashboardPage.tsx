import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Coffee,
  LogIn,
  LogOut,
  Play,
  Scissors,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EmployeeStatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/States';

export const EmployeeDashboardPage: React.FC = () => {
  const {
    currentUser,
    activeBusiness,
    activeBranch,
    currentEmployee,
    branchQueue,
    clockInEmployee,
    clockOutEmployee,
    startQueueService,
    completeQueueService,
    startEmployeeBreak,
    endEmployeeBreak,
    scheduleEmployeeBreak,
  } = useApp();

  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [breakType, setBreakType] = useState<'lunch' | 'break'>('lunch');
  const [breakTime, setBreakTime] = useState('13:30');

  if (!currentEmployee) {
    return (
      <EmptyState
        title="Employee profile not found"
        description="Your account is not linked to an employee record."
      />
    );
  }

  const myQueue = branchQueue.filter((q) => q.stylistId === currentEmployee.id);
  const currentCustomer = myQueue.find((q) => q.status === 'in_service');
  const upcomingCustomers = myQueue.filter((q) => q.status === 'waiting');

  const isOnBreakOrLunch =
    currentEmployee.status === 'lunch' || currentEmployee.status === 'break';

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const [hStr, mStr] = breakTime.split(':');
    const h = Number(hStr);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    scheduleEmployeeBreak(currentEmployee.id, breakType, `${h12}:${mStr} ${suffix}`);
    setScheduleModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Employee Header Card */}
      <section className="rounded-card bg-brand text-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-white/80 font-medium">
              {activeBusiness.name} · {activeBranch.name}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold mt-1">
              Hello, {currentUser?.name}
            </h1>
            <p className="text-xs sm:text-sm text-white/90 mt-0.5">
              {currentEmployee.roleTitle} · {currentEmployee.chairNumber}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <EmployeeStatusBadge status={currentEmployee.status} />
            {currentEmployee.clockedIn ? (
              <button
                type="button"
                onClick={() => clockOutEmployee(currentEmployee.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-input bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-semibold text-white transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Clock Out</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => clockInEmployee(currentEmployee.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-input bg-white text-content-primary hover:bg-white/90 text-xs font-semibold transition-colors"
              >
                <LogIn className="h-4 w-4" />
                <span>Clock In</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Shift & Break Controls */}
      <section className="bg-surface-card border border-line rounded-card p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-content-primary">Shift &amp; Break Controls</h2>
            <p className="text-xs text-content-secondary">
              {currentEmployee.clockedIn
                ? `Clocked in at ${currentEmployee.clockInTime || '09:00 AM'}`
                : 'You are currently clocked out.'}
              {currentEmployee.scheduledBreakTime &&
                ` · Scheduled ${currentEmployee.scheduledBreakType} at ${currentEmployee.scheduledBreakTime}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isOnBreakOrLunch ? (
              <button
                type="button"
                onClick={() => endEmployeeBreak(currentEmployee.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-input bg-brand hover:bg-brand-hover text-white text-xs font-medium transition-colors"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  End {currentEmployee.status === 'lunch' ? 'Lunch' : 'Break'}
                </span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={!currentEmployee.clockedIn}
                  onClick={() => startEmployeeBreak(currentEmployee.id, 'lunch')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-input border border-line bg-surface-bg hover:bg-surface-elevated disabled:opacity-50 text-xs font-medium text-content-primary transition-colors"
                >
                  <UtensilsCrossed className="h-3.5 w-3.5 text-yellow-600 dark:text-yellow-400" />
                  <span>Start Lunch</span>
                </button>
                <button
                  type="button"
                  disabled={!currentEmployee.clockedIn}
                  onClick={() => startEmployeeBreak(currentEmployee.id, 'break')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-input border border-line bg-surface-bg hover:bg-surface-elevated disabled:opacity-50 text-xs font-medium text-content-primary transition-colors"
                >
                  <Coffee className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                  <span>Start Break</span>
                </button>
                <button
                  type="button"
                  disabled={!currentEmployee.clockedIn}
                  onClick={() => setScheduleModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-input border border-line bg-surface-bg hover:bg-surface-elevated disabled:opacity-50 text-xs font-medium text-content-primary transition-colors"
                >
                  <Clock className="h-3.5 w-3.5 text-brand-hover dark:text-brand" />
                  <span>Schedule Break</span>
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Operational Grid: Current Customer + Assigned Upcoming Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Current Customer */}
        <section className="lg:col-span-5 bg-surface-card border border-line rounded-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-content-primary">Current Customer</h2>
            <span className="text-xs text-content-secondary">{currentEmployee.chairNumber}</span>
          </div>

          {currentCustomer ? (
            <div className="p-4 rounded-card bg-surface-bg border border-line space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-brand text-white text-xs font-bold">
                    {currentCustomer.token}
                  </span>
                  <h3 className="text-lg font-bold text-content-primary mt-2">
                    {currentCustomer.customerName}
                  </h3>
                  <p className="text-sm text-content-secondary">{currentCustomer.serviceName}</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60">
                  <Sparkles className="h-3.5 w-3.5" />
                  In service
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-content-secondary pt-2 border-t border-line">
                <span>Started: {currentCustomer.startTime || 'Just now'}</span>
                <span>Elapsed: {currentCustomer.elapsedMinutes ?? 0} min</span>
              </div>

              <button
                type="button"
                onClick={() => completeQueueService(currentCustomer.id)}
                className="w-full py-2.5 px-4 rounded-input bg-brand hover:bg-brand-hover text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Complete Service</span>
              </button>
            </div>
          ) : (
            <EmptyState
              title="No active customer"
              description="Start the next customer from your assigned queue when ready."
              icon={<Scissors className="h-5 w-5" />}
            />
          )}
        </section>

        {/* Assigned Queue */}
        <section className="lg:col-span-7 bg-surface-card border border-line rounded-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-content-primary">
                My Assigned Queue ({upcomingCustomers.length})
              </h2>
              <p className="text-xs text-content-secondary">
                Customers waiting for {currentEmployee.name}
              </p>
            </div>
          </div>

          {upcomingCustomers.length === 0 ? (
            <EmptyState
              title="Your queue is empty"
              description="New appointments assigned to you will appear here."
            />
          ) : (
            <div className="space-y-3">
              {upcomingCustomers.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-input bg-surface-bg border border-line"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="px-2.5 py-1 rounded-md bg-brand-light text-content-primary text-xs font-bold shrink-0">
                      {entry.token}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-content-primary truncate">
                        {entry.customerName}
                      </p>
                      <p className="text-xs text-content-secondary truncate">
                        {entry.serviceName} · Est. {entry.estimatedStartTime} ({entry.estimatedWaitMinutes}m wait)
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={
                      Boolean(currentCustomer) || !currentEmployee.clockedIn || isOnBreakOrLunch
                    }
                    onClick={() => startQueueService(entry.id)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-input bg-brand hover:bg-brand-hover disabled:opacity-45 text-white text-xs font-medium transition-colors shrink-0"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>{idx === 0 ? 'Start Service' : 'Start Now'}</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Schedule Lunch/Break Modal */}
      <Modal
        open={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        title="Schedule Lunch or Break"
        description="Pick a planned time so upcoming queue estimates stay accurate."
      >
        <form onSubmit={handleScheduleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {(['lunch', 'break'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setBreakType(t)}
                className={`py-2 px-3 rounded-input border text-xs font-medium capitalize transition-colors ${
                  breakType === t
                    ? 'border-brand bg-brand-light text-content-primary'
                    : 'border-line bg-surface-bg text-content-secondary'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div>
            <label
              htmlFor="break-time"
              className="block text-xs font-medium text-content-primary mb-1.5"
            >
              Scheduled time
            </label>
            <input
              id="break-time"
              type="time"
              value={breakTime}
              onChange={(e) => setBreakTime(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-input bg-surface-bg border border-line text-content-primary focus:outline-none focus:ring-2 focus:ring-brand/50"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setScheduleModalOpen(false)}
              className="px-3.5 py-2 rounded-input border border-line text-xs font-medium text-content-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-input bg-brand hover:bg-brand-hover text-white text-xs font-medium"
            >
              Save schedule
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
