import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, ListOrdered } from 'lucide-react';
import { QueueEntry } from '../../types';
import { EmptyState } from '../ui/States';

interface UpcomingQueueCardProps {
  entries: QueueEntry[];
  totalWaitingCount: number;
}

export const UpcomingQueueCard: React.FC<UpcomingQueueCardProps> = ({
  entries,
  totalWaitingCount,
}) => {
  const navigate = useNavigate();
  const nextThree = entries.slice(0, 3);

  return (
    <section className="bg-surface-card border border-line rounded-card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div>
          <h3 className="text-sm font-semibold text-content-primary">Upcoming Queue</h3>
          <p className="text-xs text-content-secondary">
            Next {nextThree.length} of {totalWaitingCount} waiting
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/queue')}
          className="inline-flex items-center gap-1 text-xs font-medium text-brand-hover dark:text-brand hover:underline"
        >
          <span>View Full Queue</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {nextThree.length === 0 ? (
        <EmptyState
          title="No customers in queue"
          description="New WhatsApp and walk-in bookings will appear here."
          icon={<ListOrdered className="h-5 w-5" />}
        />
      ) : (
        <div className="space-y-2.5">
          {nextThree.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between gap-3 p-3 rounded-input bg-surface-bg border border-line"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2 py-1 rounded-md bg-brand-light text-content-primary text-xs font-bold tracking-wide shrink-0">
                  {entry.token}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-content-primary truncate">
                      {entry.customerName}
                    </span>
                    <span className="text-xs text-content-secondary">·</span>
                    <span className="text-xs font-medium text-content-secondary truncate">
                      {entry.serviceName}
                    </span>
                  </div>
                  <div className="text-[11px] text-content-secondary mt-0.5">
                    Stylist: {entry.stylistName} · Est. {entry.estimatedStartTime}
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-semibold text-content-primary shrink-0">
                <Clock className="h-3.5 w-3.5 text-content-secondary" />
                {entry.estimatedWaitMinutes} min
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
