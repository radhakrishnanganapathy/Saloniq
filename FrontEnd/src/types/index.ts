export type UserRole = 'owner' | 'manager' | 'employee';

export type ShopState =
  | 'open'
  | 'closed'
  | 'opening_scheduled'
  | 'closing_scheduled'
  | 'finishing_queue';

export type EmployeeStatus =
  | 'available'
  | 'in_service'
  | 'lunch'
  | 'break'
  | 'leave'
  | 'off_duty';

export type TimeFrame = 'day' | 'week' | 'month';
export type ChartTimeFrame = 'hours' | 'week' | 'month';

export type ModuleId =
  | 'dashboard'
  | 'bookings'
  | 'queue'
  | 'pos'
  | 'customers'
  | 'employees'
  | 'attendance'
  | 'services'
  | 'branches'
  | 'reports'
  | 'ai-automation'
  | 'tv-display'
  | 'settings'
  | 'subscription';

export interface Business {
  id: string;
  name: string;
  type: 'single_owner' | 'multi_employee' | 'franchise';
  tagline: string;
  currencySymbol: string;
  qrGroupedUnderWhatsapp: boolean;
}

export interface OperatingScheduleDay {
  day: string;
  enabled: boolean;
  openTime: string;
  closeTime: string;
}

export type BookingWindowMode =
  | 'same_day_after_open'
  | 'same_day_before_open'
  | 'one_day_advance'
  | 'two_days_advance'
  | 'custom_days';

export interface ShopConfiguration {
  operatingModel: 'flexible' | 'fixed';
  allowManualOverride: boolean;
  weeklySchedule: OperatingScheduleDay[];
  bookingWindowMode: BookingWindowMode;
  customAdvanceDays: number;
  requireConfirmedAvailability: boolean;
}

export interface Branch {
  id: string;
  businessId: string;
  name: string;
  address: string;
  phone: string;
  shopState: ShopState;
  scheduledTime?: string;
  config: ShopConfiguration;
}

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  password: string;
  role: UserRole;
  businessId: string;
  assignedBranchId?: string;
  employeeId?: string;
  avatarInitials: string;
  title: string;
}

export interface Employee {
  id: string;
  branchId: string;
  name: string;
  roleTitle: string;
  chairNumber: string;
  status: EmployeeStatus;
  queueCount: number;
  avatarInitials: string;
  clockedIn: boolean;
  clockInTime?: string;
  scheduledBreakTime?: string;
  scheduledBreakType?: 'lunch' | 'break';
  skills: string[];
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  visitsCount: number;
  lastVisit: string;
  preferredStylistId?: string;
  notes?: string;
}

export interface ServiceEmployeeOverride {
  employeeId: string;
  durationMinutes: number;
}

export interface Service {
  id: string;
  businessId: string;
  name: string;
  category: string;
  price: number;
  durationMinutes: number;
  eligibleEmployeeIds: string[];
  employeeOverrides: ServiceEmployeeOverride[];
  active: boolean;
  isCombo: boolean;
  comboServiceIds?: string[];
}

export type QueueEntryStatus = 'in_service' | 'waiting' | 'completed' | 'cancelled';
export type BookingSource = 'whatsapp' | 'walk_in' | 'qr' | 'other';

export interface QueueEntry {
  id: string;
  branchId: string;
  token: string;
  customerId: string;
  customerName: string;
  serviceId: string;
  serviceName: string;
  stylistId: string;
  stylistName: string;
  chairNumber: string;
  status: QueueEntryStatus;
  source: BookingSource;
  startTime?: string;
  elapsedMinutes?: number;
  estimatedWaitMinutes: number;
  estimatedStartTime: string;
  price: number;
}

export interface Appointment {
  id: string;
  branchId: string;
  token: string;
  customerId: string;
  customerName: string;
  serviceId: string;
  serviceName: string;
  stylistId: string;
  stylistName: string;
  date: string;
  timeSlot: string;
  source: BookingSource;
  status: 'confirmed' | 'in_service' | 'completed' | 'cancelled' | 'no_show';
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  branchId: string;
  date: string;
  clockIn?: string;
  clockOut?: string;
  status: 'present' | 'on_leave' | 'absent';
}

export interface BreakRecord {
  id: string;
  employeeId: string;
  type: 'lunch' | 'break';
  startTime: string;
  endTime?: string;
  scheduledFor?: string;
  status: 'active' | 'scheduled' | 'completed';
}

export interface Holiday {
  id: string;
  branchId: string;
  date: string;
  name: string;
  isFullDay: boolean;
}

export interface Payment {
  id: string;
  branchId: string;
  token: string;
  customerName: string;
  amount: number;
  method: 'UPI' | 'Cash' | 'Card';
  paidAt: string;
  status: 'paid' | 'refunded';
}

export interface KpiMetrics {
  completed: number;
  completedDelta: string;
  queueCount: number;
  revenue: number;
  revenueFormatted: string;
  revenueDelta: string;
  cancelled: number;
  cancelledDelta: string;
}

export interface ChartPoint {
  label: string;
  bookings: number;
}

export interface BookingSourceItem {
  id: 'whatsapp' | 'walk_in' | 'qr' | 'other';
  label: string;
  percentage: number;
  count: number;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
  roles: UserRole[];
}
