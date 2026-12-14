import React from 'react';
import { AlertCircle, Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
}) => (
  <div className="flex flex-col items-center justify-center text-center py-8 px-4">
    <div className="h-10 w-10 rounded-full bg-surface-elevated flex items-center justify-center text-content-secondary mb-3">
      {icon || <Inbox className="h-5 w-5" />}
    </div>
    <p className="text-sm font-medium text-content-primary">{title}</p>
    {description && (
      <p className="mt-1 text-xs text-content-secondary max-w-xs">{description}</p>
    )}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message,
  onRetry,
}) => (
  <div className="flex flex-col items-center justify-center text-center py-8 px-4 rounded-card border border-rose-200 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20">
    <AlertCircle className="h-6 w-6 text-rose-600 dark:text-rose-400 mb-2" />
    <p className="text-sm font-medium text-content-primary">{title}</p>
    <p className="mt-1 text-xs text-content-secondary max-w-sm">{message}</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-3 px-3 py-1.5 rounded-input text-xs font-medium bg-surface-card border border-line text-content-primary hover:bg-surface-elevated transition-colors"
      >
        Retry
      </button>
    )}
  </div>
);

export const SkeletonLine: React.FC<{ className?: string }> = ({ className = 'h-4 w-full' }) => (
  <div className={`animate-pulse rounded bg-surface-elevated ${className}`} />
);
