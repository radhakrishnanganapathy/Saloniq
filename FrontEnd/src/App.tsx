import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppProvider, useApp } from './context/AppContext';
import { ToastContainer } from './components/ui/ToastContainer';
import { AppShell } from './components/layout/AppShell';
import { LoginPage } from './pages/LoginPage';
import { OwnerDashboardPage } from './pages/OwnerDashboardPage';
import { EmployeeDashboardPage } from './pages/EmployeeDashboardPage';
import { SettingsPage } from './pages/SettingsPage';
import { ServicesPage } from './pages/ServicesPage';
import { TvDisplayPage } from './pages/TvDisplayPage';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage';
import { getDefaultRouteForRole } from './config/navigation';
import { UserRole } from './types';

interface ProtectedRouteProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
  withShell?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  allowedRoles,
  children,
  withShell = true,
}) => {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(currentUser.role)) {
    return <Navigate to={getDefaultRouteForRole(currentUser.role)} replace />;
  }

  return withShell ? <AppShell>{children}</AppShell> : <>{children}</>;
};

const RootRedirect: React.FC = () => {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/login" replace />;
  return <Navigate to={getDefaultRouteForRole(currentUser.role)} replace />;
};

const LoginGuard: React.FC = () => {
  const { currentUser } = useApp();
  if (currentUser) {
    return <Navigate to={getDefaultRouteForRole(currentUser.role)} replace />;
  }
  return <LoginPage />;
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<RootRedirect />} />
            <Route path="/login" element={<LoginGuard />} />

            {/* Owner & Manager Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <OwnerDashboardPage />
                </ProtectedRoute>
              }
            />

            {/* Employee Operational Dashboard */}
            <Route
              path="/employee"
              element={
                <ProtectedRoute allowedRoles={['employee']}>
                  <EmployeeDashboardPage />
                </ProtectedRoute>
              }
            />

            {/* Implemented Core Modules */}
            <Route
              path="/settings"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/services"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ServicesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tv-display"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']} withShell={false}>
                  <TvDisplayPage />
                </ProtectedRoute>
              }
            />

            {/* Live Queue (shows full branch queue) */}
            <Route
              path="/queue"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ModulePlaceholderPage
                    title="Live Queue"
                    description="Real-time token queue management."
                    showLiveQueuePreview
                  />
                </ProtectedRoute>
              }
            />

            {/* Remaining Module Route Placeholders */}
            <Route
              path="/bookings"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ModulePlaceholderPage
                    title="Booking Management"
                    description="Manage WhatsApp, walk-in, and scheduled appointments."
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pos"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ModulePlaceholderPage
                    title="POS and Billing"
                    description="Service checkout, payment recording, and walk-in registration."
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customers"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ModulePlaceholderPage
                    title="Customer Management"
                    description="Customer profiles, visit history, and stylist preferences."
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employees"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ModulePlaceholderPage
                    title="Employee Management"
                    description="Manage stylists, chairs, skills, and shift schedules."
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/attendance"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ModulePlaceholderPage
                    title="Attendance"
                    description="Track employee clock-ins, breaks, and leave records."
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/branches"
              element={
                <ProtectedRoute allowedRoles={['owner']}>
                  <ModulePlaceholderPage
                    title="Branch Management"
                    description="Configure multi-branch locations, managers, and branch status."
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reports"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ModulePlaceholderPage
                    title="Reports and Analytics"
                    description="Revenue trends, peak hours, and stylist performance analytics."
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ai-automation"
              element={
                <ProtectedRoute allowedRoles={['owner', 'manager']}>
                  <ModulePlaceholderPage
                    title="AI and Automation"
                    description="WhatsApp booking assistant, delay predictions, and smart scheduling."
                  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/subscription"
              element={
                <ProtectedRoute allowedRoles={['owner']}>
                  <ModulePlaceholderPage
                    title="Subscription"
                    description="Manage your Saloniq SaaS plan, billing, and branch limits."
                  />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<RootRedirect />} />
          </Routes>
          <ToastContainer />
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
};

export default App;
