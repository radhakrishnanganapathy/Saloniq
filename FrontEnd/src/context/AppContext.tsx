import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AppNotification,
  Branch,
  Business,
  Customer,
  Employee,
  EmployeeStatus,
  Holiday,
  QueueEntry,
  Service,
  ShopConfiguration,
  ShopState,
  User,
} from '../types';
import {
  MOCK_BRANCHES,
  MOCK_BUSINESSES,
  MOCK_CUSTOMERS,
  MOCK_EMPLOYEES,
  MOCK_HOLIDAYS,
  MOCK_NOTIFICATIONS,
  MOCK_QUEUE_ENTRIES,
  MOCK_SERVICES,
  MOCK_USERS,
} from '../data/mockData';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface AppContextValue {
  currentUser: User | null;
  login: (identifier: string, password: string, remember: boolean) => Promise<{ ok: boolean; error?: string; user?: User }>;
  logout: () => void;

  businesses: Business[];
  activeBusiness: Business;
  toggleQrGrouping: () => void;

  branches: Branch[];
  accessibleBranches: Branch[];
  activeBranch: Branch;
  setActiveBranchId: (branchId: string) => void;
  updateBranchShopState: (branchId: string, shopState: ShopState, scheduledTime?: string) => void;
  updateBranchConfig: (branchId: string, config: ShopConfiguration) => void;

  employees: Employee[];
  branchEmployees: Employee[];
  currentEmployee: Employee | undefined;

  queueEntries: QueueEntry[];
  branchQueue: QueueEntry[];
  inServiceEntries: QueueEntry[];
  waitingEntries: QueueEntry[];

  services: Service[];
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (service: Service) => void;
  toggleServiceActive: (serviceId: string) => void;

  customers: Customer[];
  holidays: Holiday[];
  addHoliday: (holiday: Omit<Holiday, 'id'>) => void;
  removeHoliday: (holidayId: string) => void;

  notifications: AppNotification[];
  markAllNotificationsRead: () => void;

  // Employee & queue operational actions
  clockInEmployee: (employeeId: string) => void;
  clockOutEmployee: (employeeId: string) => void;
  startQueueService: (queueId: string) => void;
  completeQueueService: (queueId: string) => void;
  startEmployeeBreak: (employeeId: string, type: 'lunch' | 'break') => void;
  endEmployeeBreak: (employeeId: string) => void;
  scheduleEmployeeBreak: (employeeId: string, type: 'lunch' | 'break', time: string) => void;

  toasts: ToastMessage[];
  addToast: (title: string, message?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  resetDemoState: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const AUTH_STORAGE_KEY = 'saloniq_auth_user_id';
const BRANCH_STORAGE_KEY = 'saloniq_active_branch_id';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const savedId = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY);
      if (savedId) {
        return MOCK_USERS.find((u) => u.id === savedId) ?? null;
      }
    } catch {
      // ignore
    }
    return null;
  });

  const [businesses, setBusinesses] = useState<Business[]>(MOCK_BUSINESSES);
  const [branches, setBranches] = useState<Branch[]>(MOCK_BRANCHES);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(() => {
    try {
      return localStorage.getItem(BRANCH_STORAGE_KEY) || MOCK_BRANCHES[0].id;
    } catch {
      return MOCK_BRANCHES[0].id;
    }
  });

  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
  const [queueEntries, setQueueEntries] = useState<QueueEntry[]>(MOCK_QUEUE_ENTRIES);
  const [services, setServices] = useState<Service[]>(MOCK_SERVICES);
  const [customers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [holidays, setHolidays] = useState<Holiday[]>(MOCK_HOLIDAYS);
  const [notifications, setNotifications] = useState<AppNotification[]>(MOCK_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback(
    (title: string, message?: string, type: ToastMessage['type'] = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    [],
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Ensure branch selection respects role restrictions
  useEffect(() => {
    if (currentUser?.assignedBranchId) {
      setSelectedBranchId(currentUser.assignedBranchId);
    }
  }, [currentUser]);

  const activeBusiness = businesses[0];

  const accessibleBranches = currentUser?.role === 'owner'
    ? branches
    : branches.filter((b) => b.id === (currentUser?.assignedBranchId || branches[0].id));

  const activeBranch =
    accessibleBranches.find((b) => b.id === selectedBranchId) || accessibleBranches[0] || branches[0];

  const setActiveBranchId = useCallback(
    (branchId: string) => {
      if (currentUser?.role !== 'owner') return;
      setSelectedBranchId(branchId);
      try {
        localStorage.setItem(BRANCH_STORAGE_KEY, branchId);
      } catch {
        // ignore
      }
      const br = branches.find((b) => b.id === branchId);
      if (br) {
        addToast('Branch Switched', `Now viewing ${br.name}`, 'info');
      }
    },
    [currentUser, branches, addToast],
  );

  const login = useCallback(
    async (identifier: string, password: string, remember: boolean) => {
      await new Promise((resolve) => setTimeout(resolve, 550));
      const normalized = identifier.trim().toLowerCase();
      const found = MOCK_USERS.find(
        (u) => u.email.toLowerCase() === normalized || u.username.toLowerCase() === normalized,
      );

      if (!found || found.password !== password) {
        return { ok: false, error: 'Invalid email/username or password. Try one of the demo accounts below.' };
      }

      setCurrentUser(found);
      if (found.assignedBranchId) {
        setSelectedBranchId(found.assignedBranchId);
      }
      try {
        if (remember) {
          localStorage.setItem(AUTH_STORAGE_KEY, found.id);
          sessionStorage.removeItem(AUTH_STORAGE_KEY);
        } else {
          sessionStorage.setItem(AUTH_STORAGE_KEY, found.id);
          localStorage.removeItem(AUTH_STORAGE_KEY);
        }
      } catch {
        // ignore
      }
      return { ok: true, user: found };
    },
    [],
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const toggleQrGrouping = useCallback(() => {
    setBusinesses((prev) =>
      prev.map((b, idx) =>
        idx === 0 ? { ...b, qrGroupedUnderWhatsapp: !b.qrGroupedUnderWhatsapp } : b,
      ),
    );
  }, []);

  const updateBranchShopState = useCallback(
    (branchId: string, shopState: ShopState, scheduledTime?: string) => {
      setBranches((prev) =>
        prev.map((b) =>
          b.id === branchId ? { ...b, shopState, scheduledTime } : b,
        ),
      );

      const labelMap: Record<ShopState, string> = {
        open: 'Shop is now Open',
        closed: 'Shop is now Closed',
        opening_scheduled: `Opening scheduled for ${scheduledTime || 'later'}`,
        closing_scheduled: `Closing scheduled for ${scheduledTime || 'later'}`,
        finishing_queue: 'Finishing existing queue before closing',
      };
      addToast('Availability Updated', labelMap[shopState], 'success');
    },
    [addToast],
  );

  const updateBranchConfig = useCallback(
    (branchId: string, config: ShopConfiguration) => {
      setBranches((prev) =>
        prev.map((b) => (b.id === branchId ? { ...b, config } : b)),
      );
      addToast('Settings Saved', 'Shop configuration and booking rules updated.', 'success');
    },
    [addToast],
  );

  const addService = useCallback(
    (service: Omit<Service, 'id'>) => {
      const id = `srv-${Date.now()}`;
      setServices((prev) => [...prev, { ...service, id }]);
      addToast('Service Created', `${service.name} has been added.`, 'success');
    },
    [addToast],
  );

  const updateService = useCallback(
    (updated: Service) => {
      setServices((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      addToast('Service Updated', `${updated.name} changes saved.`, 'success');
    },
    [addToast],
  );

  const toggleServiceActive = useCallback(
    (serviceId: string) => {
      setServices((prev) =>
        prev.map((s) => (s.id === serviceId ? { ...s, active: !s.active } : s)),
      );
    },
    [],
  );

  const addHoliday = useCallback(
    (holiday: Omit<Holiday, 'id'>) => {
      setHolidays((prev) => [...prev, { ...holiday, id: `hol-${Date.now()}` }]);
      addToast('Holiday Added', `${holiday.name} added to calendar.`, 'success');
    },
    [addToast],
  );

  const removeHoliday = useCallback((holidayId: string) => {
    setHolidays((prev) => prev.filter((h) => h.id !== holidayId));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clockInEmployee = useCallback(
    (employeeId: string) => {
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setEmployees((prev) =>
        prev.map((e) =>
          e.id === employeeId
            ? { ...e, clockedIn: true, clockInTime: nowTime, status: 'available' }
            : e,
        ),
      );
      addToast('Clocked In', `Shift started at ${nowTime}.`, 'success');
    },
    [addToast],
  );

  const clockOutEmployee = useCallback(
    (employeeId: string) => {
      setEmployees((prev) =>
        prev.map((e) =>
          e.id === employeeId
            ? { ...e, clockedIn: false, status: 'off_duty' }
            : e,
        ),
      );
      addToast('Clocked Out', 'Your shift has ended.', 'info');
    },
    [addToast],
  );

  const startQueueService = useCallback(
    (queueId: string) => {
      const target = queueEntries.find((q) => q.id === queueId);
      if (!target) return;
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setQueueEntries((prev) =>
        prev.map((q) =>
          q.id === queueId
            ? { ...q, status: 'in_service', startTime: nowTime, elapsedMinutes: 0, estimatedWaitMinutes: 0 }
            : q,
        ),
      );

      setEmployees((prev) =>
        prev.map((e) =>
          e.id === target.stylistId
            ? { ...e, status: 'in_service', queueCount: Math.max(0, e.queueCount - 1) }
            : e,
        ),
      );

      addToast('Service Started', `Now serving ${target.token} — ${target.customerName}`, 'success');
    },
    [queueEntries, addToast],
  );

  const completeQueueService = useCallback(
    (queueId: string) => {
      const target = queueEntries.find((q) => q.id === queueId);
      if (!target) return;

      const updatedQueue = queueEntries.map((q) =>
        q.id === queueId ? { ...q, status: 'completed' as const } : q,
      );
      setQueueEntries(updatedQueue);

      const stillServing = updatedQueue.some(
        (q) => q.stylistId === target.stylistId && q.status === 'in_service',
      );
      if (!stillServing) {
        setEmployees((prev) =>
          prev.map((e) =>
            e.id === target.stylistId && e.status === 'in_service'
              ? { ...e, status: 'available' }
              : e,
          ),
        );
      }

      addToast('Service Completed', `Completed ${target.token} — ${target.serviceName}`, 'success');
    },
    [queueEntries, addToast],
  );

  const startEmployeeBreak = useCallback(
    (employeeId: string, type: 'lunch' | 'break') => {
      const nextStatus: EmployeeStatus = type === 'lunch' ? 'lunch' : 'break';
      setEmployees((prev) =>
        prev.map((e) =>
          e.id === employeeId
            ? { ...e, status: nextStatus, scheduledBreakTime: undefined, scheduledBreakType: undefined }
            : e,
        ),
      );
      addToast(
        type === 'lunch' ? 'Lunch Started' : 'Break Started',
        'Your status has been updated.',
        'info',
      );
    },
    [addToast],
  );

  const endEmployeeBreak = useCallback(
    (employeeId: string) => {
      setEmployees((prev) =>
        prev.map((e) => (e.id === employeeId ? { ...e, status: 'available' } : e)),
      );
      addToast('Back Available', 'You are now available for customers.', 'success');
    },
    [addToast],
  );

  const scheduleEmployeeBreak = useCallback(
    (employeeId: string, type: 'lunch' | 'break', time: string) => {
      setEmployees((prev) =>
        prev.map((e) =>
          e.id === employeeId
            ? { ...e, scheduledBreakTime: time, scheduledBreakType: type }
            : e,
        ),
      );
      addToast(
        'Break Scheduled',
        `${type === 'lunch' ? 'Lunch' : 'Break'} scheduled for ${time}.`,
        'success',
      );
    },
    [addToast],
  );

  const resetDemoState = useCallback(() => {
    setBusinesses(MOCK_BUSINESSES);
    setBranches(MOCK_BRANCHES);
    setEmployees(MOCK_EMPLOYEES);
    setQueueEntries(MOCK_QUEUE_ENTRIES);
    setServices(MOCK_SERVICES);
    setHolidays(MOCK_HOLIDAYS);
    setNotifications(MOCK_NOTIFICATIONS);
    addToast('Demo Reset', 'All mock data restored to defaults.', 'info');
  }, [addToast]);

  const branchEmployees = employees.filter((e) => e.branchId === activeBranch.id);
  const currentEmployee = currentUser?.employeeId
    ? employees.find((e) => e.id === currentUser.employeeId)
    : undefined;

  const branchQueue = queueEntries.filter((q) => q.branchId === activeBranch.id);
  const inServiceEntries = branchQueue.filter((q) => q.status === 'in_service');
  const waitingEntries = branchQueue.filter((q) => q.status === 'waiting');

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        businesses,
        activeBusiness,
        toggleQrGrouping,
        branches,
        accessibleBranches,
        activeBranch,
        setActiveBranchId,
        updateBranchShopState,
        updateBranchConfig,
        employees,
        branchEmployees,
        currentEmployee,
        queueEntries,
        branchQueue,
        inServiceEntries,
        waitingEntries,
        services,
        addService,
        updateService,
        toggleServiceActive,
        customers,
        holidays,
        addHoliday,
        removeHoliday,
        notifications,
        markAllNotificationsRead,
        clockInEmployee,
        clockOutEmployee,
        startQueueService,
        completeQueueService,
        startEmployeeBreak,
        endEmployeeBreak,
        scheduleEmployeeBreak,
        toasts,
        addToast,
        dismissToast,
        resetDemoState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
