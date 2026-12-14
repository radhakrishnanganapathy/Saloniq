import {
  BarChart3,
  Bot,
  Building2,
  CalendarCheck,
  CreditCard,
  LayoutDashboard,
  ListOrdered,
  Monitor,
  Receipt,
  Scissors,
  Settings,
  UserCheck,
  Users,
  UsersRound,
} from 'lucide-react';
import { ModuleId, UserRole } from '../types';

export interface NavModuleItem {
  id: ModuleId;
  label: string;
  path: string;
  icon: typeof LayoutDashboard;
  roles: UserRole[];
  implemented?: boolean;
}

export const MODULE_NAV_ITEMS: NavModuleItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    roles: ['owner', 'manager'],
    implemented: true,
  },
  {
    id: 'bookings',
    label: 'Booking Management',
    path: '/bookings',
    icon: CalendarCheck,
    roles: ['owner', 'manager'],
  },
  {
    id: 'queue',
    label: 'Live Queue',
    path: '/queue',
    icon: ListOrdered,
    roles: ['owner', 'manager'],
  },
  {
    id: 'pos',
    label: 'POS and Billing',
    path: '/pos',
    icon: Receipt,
    roles: ['owner', 'manager'],
  },
  {
    id: 'customers',
    label: 'Customer Management',
    path: '/customers',
    icon: UsersRound,
    roles: ['owner', 'manager'],
  },
  {
    id: 'employees',
    label: 'Employee Management',
    path: '/employees',
    icon: Users,
    roles: ['owner', 'manager'],
  },
  {
    id: 'attendance',
    label: 'Attendance',
    path: '/attendance',
    icon: UserCheck,
    roles: ['owner', 'manager'],
  },
  {
    id: 'services',
    label: 'Service Management',
    path: '/services',
    icon: Scissors,
    roles: ['owner', 'manager'],
    implemented: true,
  },
  {
    id: 'branches',
    label: 'Branch Management',
    path: '/branches',
    icon: Building2,
    roles: ['owner'],
  },
  {
    id: 'reports',
    label: 'Reports and Analytics',
    path: '/reports',
    icon: BarChart3,
    roles: ['owner', 'manager'],
  },
  {
    id: 'ai-automation',
    label: 'AI and Automation',
    path: '/ai-automation',
    icon: Bot,
    roles: ['owner', 'manager'],
  },
  {
    id: 'tv-display',
    label: 'TV Display',
    path: '/tv-display',
    icon: Monitor,
    roles: ['owner', 'manager'],
    implemented: true,
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/settings',
    icon: Settings,
    roles: ['owner', 'manager'],
    implemented: true,
  },
  {
    id: 'subscription',
    label: 'Subscription',
    path: '/subscription',
    icon: CreditCard,
    roles: ['owner'],
  },
];

export function getAccessibleModules(role: UserRole): NavModuleItem[] {
  return MODULE_NAV_ITEMS.filter((item) => item.roles.includes(role));
}

export function getDefaultRouteForRole(role: UserRole): string {
  return role === 'employee' ? '/employee' : '/dashboard';
}
