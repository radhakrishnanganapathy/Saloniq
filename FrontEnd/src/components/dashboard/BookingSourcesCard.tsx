import React from 'react';
import { Footprints, Globe, MessageCircle, QrCode } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MOCK_BOOKING_SOURCES } from '../../data/mockData';

export const BookingSourcesCard: React.FC = () => {
  const { activeBusiness, toggleQrGrouping } = useApp();
  const sources = MOCK_BOOKING_SOURCES(activeBusiness.qrGroupedUnderWhatsapp);

  const iconMap = {
    whatsapp: <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
    qr: <QrCode className="h-4 w-4 text-brand-hover dark:text-brand" />,
    walk_in: <Footprints className="h-4 w-4 text-amber-600 dark:text-amber-400" />,
    other: <Globe className="h-4 w-4 text-content-secondary" />,
  };

  return (
    <section className="bg-surface-card border border-line rounded-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-content-primary">Booking Sources</h3>
          <p className="text-xs text-content-secondary">Distribution by booking channel</p>
        </div>
        <button
          type="button"
          onClick={toggleQrGrouping}
          className="text-[11px] font-medium px-2.5 py-1 rounded-input border border-line bg-surface-bg text-content-secondary hover:text-content-primary transition-colors"
          title="Toggle whether In-Shop QR bookings are grouped under WhatsApp"
        >
          {activeBusiness.qrGroupedUnderWhatsapp ? 'QR: Grouped in WhatsApp' : 'QR: Tracked Separately'}
        </button>
      </div>

      <div className="space-y-4">
        {sources.map((src) => (
          <div key={src.id} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 font-medium text-content-primary">
                {iconMap[src.id]}
                <span>{src.label}</span>
              </span>
              <span className="font-semibold text-content-primary">{src.percentage}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-surface-elevated overflow-hidden">
              <div
                className="h-full rounded-full bg-brand transition-all duration-300"
                style={{ width: `${src.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
