import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Construction } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EmptyState } from '../components/ui/States';

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
  showLiveQueuePreview?: boolean;
}

export const ModulePlaceholderPage: React.FC<ModulePlaceholderPageProps> = ({
  title,
  description,
  showLiveQueuePreview = false,
}) => {
  const navigate = useNavigate();
  const { activeBranch, inServiceEntries, waitingEntries } = useApp();

  if (showLiveQueuePreview) {
    const allEntries = [...inServiceEntries, ...waitingEntries];
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-content-primary">
              Live Queue — {activeBranch.name}
            </h1>
            <p className="text-xs text-content-secondary mt-0.5">
              {inServiceEntries.length} in service · {waitingEntries.length} waiting
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-input border border-line bg-surface-card text-xs font-medium text-content-primary hover:bg-surface-elevated"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Dashboard</span>
          </button>
        </div>

        <div className="bg-surface-card border border-line rounded-card overflow-hidden">
          {allEntries.length === 0 ? (
            <EmptyState
              title="No active or waiting tokens"
              description="Queue entries for this branch will appear here."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-bg border-b border-line text-content-secondary uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="px-4 py-3">Token</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Stylist</th>
                    <th className="px-4 py-3">Source</th>
                    <th className="px-4 py-3">Est. Time / Wait</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {allEntries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-surface-bg/60">
                      <td className="px-4 py-3 font-bold text-content-primary">{entry.token}</td>
                      <td className="px-4 py-3 font-medium text-content-primary">
                        {entry.customerName}
                      </td>
                      <td className="px-4 py-3 text-content-secondary">{entry.serviceName}</td>
                      <td className="px-4 py-3 text-content-secondary">{entry.stylistName}</td>
                      <td className="px-4 py-3 capitalize text-content-secondary">
                        {entry.source.replace('_', '-')}
                      </td>
                      <td className="px-4 py-3 text-content-secondary">
                        {entry.status === 'in_service' ? (
                          <span>{entry.elapsedMinutes ?? 0}m elapsed</span>
                        ) : (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {entry.estimatedStartTime} ({entry.estimatedWaitMinutes}m)
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${
                            entry.status === 'in_service'
                              ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                              : 'bg-brand-light text-content-primary'
                          }`}
                        >
                          {entry.status === 'in_service' ? 'In service' : 'Waiting'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-card border border-line rounded-card p-8 max-w-2xl mx-auto text-center space-y-4">
      <div className="h-12 w-12 rounded-full bg-brand-light text-brand-hover dark:text-brand flex items-center justify-center mx-auto">
        <Construction className="h-6 w-6" />
      </div>
      <div>
        <h1 className="text-lg font-bold text-content-primary">{title}</h1>
        <p className="text-xs sm:text-sm text-content-secondary mt-1">{description}</p>
      </div>
      <p className="text-xs text-content-secondary">
        This module route is configured with role-based access protection and will be expanded in the next implementation milestone.
      </p>
      <button
        type="button"
        onClick={() => navigate('/dashboard')}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-input bg-brand hover:bg-brand-hover text-white text-xs font-medium transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return to Dashboard</span>
      </button>
    </div>
  );
};
