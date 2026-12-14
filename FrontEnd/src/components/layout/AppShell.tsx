import React from 'react';
import { TopNavbar } from './TopNavbar';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-surface-bg text-content-primary flex flex-col">
      <TopNavbar />
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-5 sm:py-6">
        {children}
      </main>
    </div>
  );
};
