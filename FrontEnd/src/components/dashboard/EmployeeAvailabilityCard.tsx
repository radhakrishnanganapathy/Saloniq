import React from 'react';
import { Users } from 'lucide-react';
import { Employee } from '../../types';
import { EmployeeStatusBadge } from '../ui/StatusBadge';
import { EmptyState } from '../ui/States';

interface EmployeeAvailabilityCardProps {
  employees: Employee[];
}

export const EmployeeAvailabilityCard: React.FC<EmployeeAvailabilityCardProps> = ({
  employees,
}) => {
  return (
    <section className="bg-surface-card border border-line rounded-card p-4 sm:p-5 h-full">
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <div>
          <h3 className="text-sm font-semibold text-content-primary">Employee Availability</h3>
          <p className="text-xs text-content-secondary">Live staff status &amp; queue</p>
        </div>
        <span className="text-xs font-medium text-content-secondary">
          {employees.filter((e) => e.status === 'available' || e.status === 'in_service').length}/
          {employees.length} active
        </span>
      </div>

      {employees.length === 0 ? (
        <EmptyState
          title="No staff assigned"
          description="Add employees to this branch to track availability."
          icon={<Users className="h-5 w-5" />}
        />
      ) : (
        <div className="divide-y divide-line">
          <div className="grid grid-cols-[1fr_auto_auto] gap-2 pb-2 text-[11px] font-medium uppercase tracking-wider text-content-secondary">
            <span>Stylist</span>
            <span>Status</span>
            <span className="text-right">Queue</span>
          </div>
          {employees.map((emp) => (
            <div
              key={emp.id}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-2.5 py-2.5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-8 w-8 rounded-full bg-brand-light text-content-primary text-xs font-semibold flex items-center justify-center shrink-0">
                  {emp.avatarInitials}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-content-primary truncate">
                    {emp.name}
                  </p>
                  <p className="text-[11px] text-content-secondary truncate">
                    {emp.chairNumber}
                  </p>
                </div>
              </div>

              <EmployeeStatusBadge status={emp.status} />

              <span className="w-7 text-right text-xs font-semibold text-content-primary">
                {emp.queueCount}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
