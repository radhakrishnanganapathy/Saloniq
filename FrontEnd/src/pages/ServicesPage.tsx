import React, { useState } from 'react';
import { Clock, Edit2, Layers, Plus, Scissors, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Service, ServiceEmployeeOverride } from '../types';
import { Modal } from '../components/ui/Modal';

export const ServicesPage: React.FC = () => {
  const {
    services,
    employees,
    activeBusiness,
    addService,
    updateService,
    toggleServiceActive,
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Hair');
  const [price, setPrice] = useState(300);
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [eligibleEmployeeIds, setEligibleEmployeeIds] = useState<string[]>([]);
  const [overrides, setOverrides] = useState<ServiceEmployeeOverride[]>([]);
  const [active, setActive] = useState(true);
  const [isCombo, setIsCombo] = useState(false);
  const [comboServiceIds, setComboServiceIds] = useState<string[]>([]);

  const openCreateModal = () => {
    setEditingService(null);
    setName('');
    setCategory('Hair');
    setPrice(300);
    setDurationMinutes(30);
    setEligibleEmployeeIds(employees.slice(0, 3).map((e) => e.id));
    setOverrides([]);
    setActive(true);
    setIsCombo(false);
    setComboServiceIds([]);
    setModalOpen(true);
  };

  const openEditModal = (srv: Service) => {
    setEditingService(srv);
    setName(srv.name);
    setCategory(srv.category);
    setPrice(srv.price);
    setDurationMinutes(srv.durationMinutes);
    setEligibleEmployeeIds(srv.eligibleEmployeeIds);
    setOverrides(srv.employeeOverrides);
    setActive(srv.active);
    setIsCombo(srv.isCombo);
    setComboServiceIds(srv.comboServiceIds || []);
    setModalOpen(true);
  };

  const toggleEmployee = (empId: string) => {
    setEligibleEmployeeIds((prev) =>
      prev.includes(empId) ? prev.filter((id) => id !== empId) : [...prev, empId],
    );
  };

  const setEmployeeOverride = (empId: string, mins: string) => {
    const val = Number(mins);
    if (!mins || Number.isNaN(val) || val <= 0) {
      setOverrides((prev) => prev.filter((o) => o.employeeId !== empId));
      return;
    }
    setOverrides((prev) => {
      const exists = prev.some((o) => o.employeeId === empId);
      if (exists) {
        return prev.map((o) => (o.employeeId === empId ? { ...o, durationMinutes: val } : o));
      }
      return [...prev, { employeeId: empId, durationMinutes: val }];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const payload = {
      businessId: activeBusiness.id,
      name: name.trim(),
      category: category.trim() || 'General',
      price: Number(price) || 0,
      durationMinutes: Number(durationMinutes) || 15,
      eligibleEmployeeIds,
      employeeOverrides: overrides.filter((o) => eligibleEmployeeIds.includes(o.employeeId)),
      active,
      isCombo,
      comboServiceIds: isCombo ? comboServiceIds : undefined,
    };

    if (editingService) {
      updateService({ ...payload, id: editingService.id });
    } else {
      addService(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-content-primary">Service Management</h1>
          <p className="text-xs text-content-secondary mt-0.5">
            Configure tenant-defined services, combos, pricing, durations, and stylist overrides.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-input bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((srv) => (
          <article
            key={srv.id}
            className={`bg-surface-card border border-line rounded-card p-4 sm:p-5 flex flex-col justify-between gap-4 ${
              !srv.active ? 'opacity-65' : ''
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-surface-elevated text-content-secondary">
                      {srv.category}
                    </span>
                    {srv.isCombo && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-brand-light text-content-primary">
                        <Layers className="h-3 w-3" />
                        Combo
                      </span>
                    )}
                  </div>
                  <h2 className="text-base font-semibold text-content-primary mt-2">
                    {srv.name}
                  </h2>
                </div>

                <span className="text-base font-bold text-content-primary">
                  {activeBusiness.currencySymbol}
                  {srv.price}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-content-secondary">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {srv.durationMinutes} min
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {srv.eligibleEmployeeIds.length} stylists
                </span>
                {srv.employeeOverrides.length > 0 && (
                  <span className="inline-flex items-center gap-1 text-brand-hover dark:text-brand">
                    <Scissors className="h-3.5 w-3.5" />
                    {srv.employeeOverrides.length} custom duration
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-line">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-content-secondary cursor-pointer">
                <input
                  type="checkbox"
                  checked={srv.active}
                  onChange={() => toggleServiceActive(srv.id)}
                  className="h-4 w-4 accent-[#9CAB84]"
                />
                <span>{srv.active ? 'Active' : 'Inactive'}</span>
              </label>

              <button
                type="button"
                onClick={() => openEditModal(srv)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-input border border-line bg-surface-bg hover:bg-surface-elevated text-xs font-medium text-content-primary transition-colors"
              >
                <Edit2 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Create / Edit Service Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingService ? 'Edit Service' : 'Create Service'}
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-content-primary mb-1">
                Service name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Haircut"
                className="w-full px-3 py-2 text-xs rounded-input bg-surface-bg border border-line text-content-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-content-primary mb-1">
                Category
              </label>
              <input
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Hair, Grooming"
                className="w-full px-3 py-2 text-xs rounded-input bg-surface-bg border border-line text-content-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-content-primary mb-1">
                Price ({activeBusiness.currencySymbol})
              </label>
              <input
                type="number"
                min={0}
                required
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-input bg-surface-bg border border-line text-content-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-content-primary mb-1">
                Estimated duration (min)
              </label>
              <input
                type="number"
                min={5}
                step={5}
                required
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-input bg-surface-bg border border-line text-content-primary"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-content-primary cursor-pointer">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="h-4 w-4 accent-[#9CAB84]"
              />
              <span>Active</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-content-primary cursor-pointer">
              <input
                type="checkbox"
                checked={isCombo}
                onChange={(e) => setIsCombo(e.target.checked)}
                className="h-4 w-4 accent-[#9CAB84]"
              />
              <span>Combo service</span>
            </label>
          </div>

          {isCombo && (
            <div className="p-3 rounded-input bg-surface-bg border border-line space-y-2">
              <p className="text-xs font-medium text-content-primary">Included services</p>
              <div className="grid grid-cols-2 gap-1.5">
                {services
                  .filter((s) => !s.isCombo && s.id !== editingService?.id)
                  .map((s) => (
                    <label
                      key={s.id}
                      className="inline-flex items-center gap-2 text-xs text-content-secondary cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={comboServiceIds.includes(s.id)}
                        onChange={() =>
                          setComboServiceIds((prev) =>
                            prev.includes(s.id)
                              ? prev.filter((id) => id !== s.id)
                              : [...prev, s.id],
                          )
                        }
                        className="h-3.5 w-3.5 accent-[#9CAB84]"
                      />
                      <span className="truncate">{s.name}</span>
                    </label>
                  ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-xs font-medium text-content-primary">
              Eligible Employees &amp; Optional Duration Overrides
            </p>
            <div className="divide-y divide-line border border-line rounded-input max-h-48 overflow-y-auto">
              {employees.map((emp) => {
                const isEligible = eligibleEmployeeIds.includes(emp.id);
                const override = overrides.find((o) => o.employeeId === emp.id);
                return (
                  <div
                    key={emp.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 bg-surface-bg"
                  >
                    <label className="inline-flex items-center gap-2 text-xs text-content-primary cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isEligible}
                        onChange={() => toggleEmployee(emp.id)}
                        className="h-3.5 w-3.5 accent-[#9CAB84]"
                      />
                      <span>{emp.name}</span>
                    </label>

                    {isEligible && (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={5}
                          placeholder={`${durationMinutes}`}
                          value={override?.durationMinutes ?? ''}
                          onChange={(e) => setEmployeeOverride(emp.id, e.target.value)}
                          className="w-16 px-2 py-1 text-xs rounded border border-line bg-surface-card text-content-primary"
                          aria-label={`Custom duration for ${emp.name}`}
                        />
                        <span className="text-[11px] text-content-secondary">min</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-3.5 py-2 rounded-input border border-line text-xs font-medium text-content-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-input bg-brand hover:bg-brand-hover text-white text-xs font-medium"
            >
              {editingService ? 'Save Changes' : 'Create Service'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
