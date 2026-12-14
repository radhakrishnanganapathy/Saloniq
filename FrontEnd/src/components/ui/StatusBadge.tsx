import React from 'react';
import {
  CheckCircle2,
  Clock,
  Coffee,
  MinusCircle,
  PauseCircle,
  Sparkles,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';
import { EmployeeStatus, ShopState } from '../../types';

interface EmployeeStatusBadgeProps {
  status: EmployeeStatus;
}

const EMPLOYEE_STATUS_CONFIG: Record<
  EmployeeStatus,
  { label: string; classes: string; icon: React.ReactNode }
> = {
  available: {
    label: 'Available',
    classes:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
    icon: <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />,
  },
  in_service: {
    label: 'In service',
    classes:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
    icon: <Sparkles className="h-3.5 w-3.5 shrink-0" />,
  },
  lunch: {
    label: 'Lunch',
    classes:
      'bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-950/40 dark:text-yellow-300 dark:border-yellow-800/60',
    icon: <UtensilsCrossed className="h-3.5 w-3.5 shrink-0" />,
  },
  break: {
    label: 'Break',
    classes:
      'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800/60',
    icon: <Coffee className="h-3.5 w-3.5 shrink-0" />,
  },
  leave: {
    label: 'Leave',
    classes:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60',
    icon: <XCircle className="h-3.5 w-3.5 shrink-0" />,
  },
  off_duty: {
    label: 'Off duty',
    classes:
      'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800/70 dark:text-zinc-300 dark:border-zinc-700',
    icon: <MinusCircle className="h-3.5 w-3.5 shrink-0" />,
  },
};

export const EmployeeStatusBadge: React.FC<EmployeeStatusBadgeProps> = ({ status }) => {
  const cfg = EMPLOYEE_STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.classes}`}
    >
      {cfg.icon}
      <span>{cfg.label}</span>
    </span>
  );
};

interface ShopStateBadgeProps {
  state: ShopState;
  scheduledTime?: string;
}

const SHOP_STATE_CONFIG: Record<
  ShopState,
  { label: string; classes: string; icon: React.ReactNode }
> = {
  open: {
    label: 'Open',
    classes:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60',
    icon: <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />,
  },
  closed: {
    label: 'Closed',
    classes:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60',
    icon: <XCircle className="h-3.5 w-3.5 shrink-0" />,
  },
  opening_scheduled: {
    label: 'Opening scheduled',
    classes:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60',
    icon: <Clock className="h-3.5 w-3.5 shrink-0" />,
  },
  closing_scheduled: {
    label: 'Closing scheduled',
    classes:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
    icon: <Clock className="h-3.5 w-3.5 shrink-0" />,
  },
  finishing_queue: {
    label: 'Finishing existing queue',
    classes:
      'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800/60',
    icon: <PauseCircle className="h-3.5 w-3.5 shrink-0" />,
  },
};

export const ShopStateBadge: React.FC<ShopStateBadgeProps> = ({ state, scheduledTime }) => {
  const cfg = SHOP_STATE_CONFIG[state];
  const suffix =
    (state === 'opening_scheduled' || state === 'closing_scheduled') && scheduledTime
      ? ` (${scheduledTime})`
      : '';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.classes}`}
    >
      {cfg.icon}
      <span>
        {cfg.label}
        {suffix}
      </span>
    </span>
  );
};
