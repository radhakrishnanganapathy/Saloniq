import React from 'react';
import { Clock, Scissors, Sparkles } from 'lucide-react';
import { QueueEntry } from '../../types';
import { EmptyState } from '../ui/States';

interface InServiceCardProps {
  entries: QueueEntry[];
}

export const InServiceCard: React.FC<InServiceCardProps> = ({ entries }) => {
  return (
    <section className="bg-surface-card border border-line rounded-card p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-content-primary">In-Service Customers</h3>
          <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-brand-light text-content-primary">
            {entries.length}
          </span>
        </div>
        <span className="text-xs text-content-secondary">Live chairs</span>
      </div>

      {entries.length === 0 ? (
        <EmptyState
          title="No active services"
          description="No customers are currently in a chair."
          icon={<Scissors className="h-5 w-5" />}
        />
      ) : (
        <div className="space-y-2.5">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between gap-3 p-3 rounded-input bg-surface-bg border border-line"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2 py-1 rounded-md bg-brand text-white text-xs font-bold tracking-wide shrink-0">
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
                  <div className="flex items-center gap-2 mt-0.5 text-[11px] text-content-secondary">
                    <span>Stylist: {entry.stylistName}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {entry.elapsedMinutes ?? 0}m elapsed
                    </span>
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60 shrink-0">
                <Sparkles className="h-3 w-3" />
                In service
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
