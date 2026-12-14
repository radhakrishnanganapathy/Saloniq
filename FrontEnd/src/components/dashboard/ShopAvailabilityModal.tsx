import React, { useState } from 'react';
import { AlertTriangle, Clock, PauseCircle, Power } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { ShopState } from '../../types';

interface ShopAvailabilityModalProps {
  open: boolean;
  onClose: () => void;
  currentState: ShopState;
  waitingCount: number;
  onConfirm: (nextState: ShopState, scheduledTime?: string) => void;
}

export const ShopAvailabilityModal: React.FC<ShopAvailabilityModalProps> = ({
  open,
  onClose,
  currentState,
  waitingCount,
  onConfirm,
}) => {
  const isCurrentlyClosed = currentState === 'closed' || currentState === 'opening_scheduled';
  const [selectedAction, setSelectedAction] = useState<'now' | 'schedule' | 'finish_queue'>('now');
  const [scheduledTime, setScheduledTime] = useState(isCurrentlyClosed ? '09:30' : '21:00');

  const formatDisplayTime = (time24: string) => {
    const [hStr, mStr] = time24.split(':');
    const h = Number(hStr);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${mStr} ${suffix}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCurrentlyClosed) {
      if (selectedAction === 'now') {
        onConfirm('open');
      } else {
        onConfirm('opening_scheduled', formatDisplayTime(scheduledTime));
      }
    } else {
      if (selectedAction === 'now') {
        onConfirm('closed');
      } else if (selectedAction === 'schedule') {
        onConfirm('closing_scheduled', formatDisplayTime(scheduledTime));
      } else {
        onConfirm('finishing_queue');
      }
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isCurrentlyClosed ? 'Open Shop Availability' : 'Update Shop Availability'}
      description={
        isCurrentlyClosed
          ? 'Choose whether to open immediately or schedule an opening time.'
          : 'Choose how to close the shop without disrupting confirmed bookings.'
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isCurrentlyClosed && waitingCount > 0 && (
          <div className="flex items-start gap-2.5 p-3 rounded-input bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-800 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              <strong>{waitingCount} customers</strong> are currently in the queue. Existing confirmed
              bookings will never be silently cancelled.
            </span>
          </div>
        )}

        <div className="space-y-2">
          <label
            className={`flex items-start gap-3 p-3 rounded-input border cursor-pointer transition-colors ${
              selectedAction === 'now'
                ? 'border-brand bg-brand-light/40'
                : 'border-line hover:bg-surface-elevated'
            }`}
          >
            <input
              type="radio"
              name="shopAction"
              checked={selectedAction === 'now'}
              onChange={() => setSelectedAction('now')}
              className="mt-0.5 accent-[#9CAB84]"
            />
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-sm font-medium text-content-primary">
                <Power className="h-4 w-4 text-brand-hover dark:text-brand" />
                <span>{isCurrentlyClosed ? 'Open now' : 'Close now'}</span>
              </div>
              <p className="text-xs text-content-secondary mt-0.5">
                {isCurrentlyClosed
                  ? 'Start accepting WhatsApp and walk-in bookings immediately.'
                  : 'Stop accepting new bookings immediately. Existing bookings remain preserved.'}
              </p>
            </div>
          </label>

          <label
            className={`flex items-start gap-3 p-3 rounded-input border cursor-pointer transition-colors ${
              selectedAction === 'schedule'
                ? 'border-brand bg-brand-light/40'
                : 'border-line hover:bg-surface-elevated'
            }`}
          >
            <input
              type="radio"
              name="shopAction"
              checked={selectedAction === 'schedule'}
              onChange={() => setSelectedAction('schedule')}
              className="mt-0.5 accent-[#9CAB84]"
            />
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-sm font-medium text-content-primary">
                <Clock className="h-4 w-4 text-brand-hover dark:text-brand" />
                <span>
                  {isCurrentlyClosed ? 'Schedule opening time' : 'Schedule closing time'}
                </span>
              </div>
              <p className="text-xs text-content-secondary mt-0.5">
                {isCurrentlyClosed
                  ? 'Publish availability for a planned opening time.'
                  : 'Automatically stop new bookings at the selected time.'}
              </p>
              {selectedAction === 'schedule' && (
                <div className="mt-2.5">
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="px-3 py-1.5 text-sm rounded-input bg-surface-bg border border-line text-content-primary focus:outline-none focus:ring-2 focus:ring-brand/50"
                  />
                </div>
              )}
            </div>
          </label>

          {!isCurrentlyClosed && (
            <label
              className={`flex items-start gap-3 p-3 rounded-input border cursor-pointer transition-colors ${
                selectedAction === 'finish_queue'
                  ? 'border-brand bg-brand-light/40'
                  : 'border-line hover:bg-surface-elevated'
              }`}
            >
              <input
                type="radio"
                name="shopAction"
                checked={selectedAction === 'finish_queue'}
                onChange={() => setSelectedAction('finish_queue')}
                className="mt-0.5 accent-[#9CAB84]"
              />
              <div className="flex-1">
                <div className="flex items-center gap-1.5 text-sm font-medium text-content-primary">
                  <PauseCircle className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  <span>Stop accepting bookings and finish the existing queue</span>
                </div>
                <p className="text-xs text-content-secondary mt-0.5">
                  Pause new bookings while stylists complete all currently waiting tokens.
                </p>
              </div>
            </label>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 rounded-input border border-line text-xs font-medium text-content-secondary hover:text-content-primary transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-input bg-brand hover:bg-brand-hover text-white text-xs font-medium transition-colors"
          >
            Confirm
          </button>
        </div>
      </form>
    </Modal>
  );
};
