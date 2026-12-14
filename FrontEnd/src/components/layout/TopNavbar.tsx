import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  LogOut,
  MapPin,
  Moon,
  RotateCcw,
  Search,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { Logo } from '../ui/Logo';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { getAccessibleModules } from '../../config/navigation';

export const TopNavbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const {
    currentUser,
    logout,
    activeBusiness,
    accessibleBranches,
    activeBranch,
    setActiveBranchId,
    customers,
    branchQueue,
    branchEmployees,
    notifications,
    markAllNotificationsRead,
    resetDemoState,
  } = useApp();

  const [moduleMenuOpen, setModuleMenuOpen] = useState(false);
  const [branchMenuOpen, setBranchMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const moduleMenuRef = useRef<HTMLDivElement>(null);
  const branchMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<number | null>(null);

  const role = currentUser?.role || 'owner';
  const accessibleModules = useMemo(() => getAccessibleModules(role), [role]);

  const roleNotifications = useMemo(
    () => notifications.filter((n) => n.roles.includes(role)),
    [notifications, role],
  );
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  // Close menus on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (moduleMenuRef.current && !moduleMenuRef.current.contains(target)) {
        setModuleMenuOpen(false);
      }
      if (branchMenuRef.current && !branchMenuRef.current.contains(target)) {
        setBranchMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setProfileOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchFocused(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModuleMenuOpen(false);
        setBranchMenuOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
        setSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Role-restricted global search
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const results: { id: string; category: string; title: string; subtitle: string; path: string }[] = [];

    if (role === 'employee') {
      // Employee can only search their own assigned queue tokens
      branchQueue
        .filter(
          (item) =>
            item.stylistId === currentUser?.employeeId &&
            (item.token.toLowerCase().includes(q) ||
              item.customerName.toLowerCase().includes(q) ||
              item.serviceName.toLowerCase().includes(q)),
        )
        .slice(0, 5)
        .forEach((item) => {
          results.push({
            id: item.id,
            category: 'My Queue',
            title: `${item.token} — ${item.customerName}`,
            subtitle: `${item.serviceName} · ${item.status === 'in_service' ? 'In Service' : `Wait ${item.estimatedWaitMinutes}m`}`,
            path: '/employee',
          });
        });
      return results;
    }

    // Owner & Manager search: tokens/bookings, customers, employees
    branchQueue
      .filter(
        (item) =>
          item.token.toLowerCase().includes(q) ||
          item.customerName.toLowerCase().includes(q) ||
          item.serviceName.toLowerCase().includes(q),
      )
      .slice(0, 4)
      .forEach((item) => {
        results.push({
          id: `q-${item.id}`,
          category: 'Token / Queue',
          title: `${item.token} — ${item.customerName}`,
          subtitle: `${item.serviceName} · Stylist: ${item.stylistName}`,
          path: '/queue',
        });
      });

    customers
      .filter((c) => c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((c) => {
        results.push({
          id: `c-${c.id}`,
          category: 'Customer',
          title: c.name,
          subtitle: `${c.phone} · ${c.visitsCount} visits`,
          path: '/customers',
        });
      });

    branchEmployees
      .filter((e) => e.name.toLowerCase().includes(q) || e.roleTitle.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((e) => {
        results.push({
          id: `e-${e.id}`,
          category: 'Employee',
          title: e.name,
          subtitle: `${e.roleTitle} · ${e.chairNumber}`,
          path: '/employees',
        });
      });

    return results.slice(0, 8);
  }, [searchQuery, role, branchQueue, customers, branchEmployees, currentUser]);

  const handleModuleMouseEnter = () => {
    if (window.matchMedia('(hover: hover)').matches) {
      if (hoverTimeoutRef.current) window.clearTimeout(hoverTimeoutRef.current);
      setModuleMenuOpen(true);
    }
  };

  const handleModuleMouseLeave = () => {
    if (window.matchMedia('(hover: hover)').matches) {
      hoverTimeoutRef.current = window.setTimeout(() => {
        setModuleMenuOpen(false);
      }, 180);
    }
  };

  const canSwitchBranches = role === 'owner' && accessibleBranches.length > 1;

  return (
    <header className="sticky top-0 z-40 w-full bg-surface-card/95 backdrop-blur border-b border-line">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left section: Logo (module menu trigger) + Business & Branch Selector */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          {/* Logo & Module Navigation Menu */}
          <div
            ref={moduleMenuRef}
            className="relative"
            onMouseEnter={handleModuleMouseEnter}
            onMouseLeave={handleModuleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setModuleMenuOpen((prev) => !prev)}
              aria-expanded={moduleMenuOpen}
              aria-haspopup="menu"
              aria-label="Open Saloniq module navigation"
              className="flex items-center gap-1.5 p-1.5 -ml-1.5 rounded-input hover:bg-surface-elevated transition-colors focus:outline-none focus:ring-2 focus:ring-brand/50"
            >
              <Logo size="sm" showText={false} />
              <span className="hidden sm:inline font-bold text-base tracking-tight text-content-primary">
                Saloniq
              </span>
              {role !== 'employee' && (
                <ChevronDown
                  className={`h-3.5 w-3.5 text-content-secondary transition-transform ${
                    moduleMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              )}
            </button>

            {moduleMenuOpen && (
              <div
                role="menu"
                aria-label="Saloniq Modules"
                className="absolute left-0 top-full mt-1.5 w-72 sm:w-80 bg-surface-card border border-line rounded-card shadow-lg p-2 z-50"
              >
                <div className="px-3 py-2 border-b border-line mb-1.5 flex items-center justify-between">
                  <Logo size="sm" subtitle="Workspace Modules" />
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-brand-light text-content-primary capitalize">
                    {role}
                  </span>
                </div>

                {role === 'employee' ? (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      navigate('/employee');
                      setModuleMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-input text-sm font-medium bg-brand-light text-content-primary"
                  >
                    <span>My Operational Dashboard</span>
                  </button>
                ) : (
                  <div className="grid grid-cols-1 gap-0.5 max-h-[70vh] overflow-y-auto">
                    {accessibleModules.map((mod) => {
                      const Icon = mod.icon;
                      const isActive = location.pathname === mod.path;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            navigate(mod.path);
                            setModuleMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-input text-sm transition-colors text-left ${
                            isActive
                              ? 'bg-brand-light text-content-primary font-semibold'
                              : 'text-content-secondary hover:text-content-primary hover:bg-surface-elevated'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? 'text-brand-hover dark:text-brand' : ''
                              }`}
                            />
                            <span className="truncate">{mod.label}</span>
                          </span>
                          {!mod.implemented && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface-elevated text-content-secondary">
                              Soon
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-line hidden sm:block" aria-hidden="true" />

          {/* Business & Branch Selector */}
          <div ref={branchMenuRef} className="relative min-w-0">
            <button
              type="button"
              onClick={() => canSwitchBranches && setBranchMenuOpen((prev) => !prev)}
              disabled={!canSwitchBranches}
              aria-expanded={canSwitchBranches ? branchMenuOpen : undefined}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-input text-left transition-colors ${
                canSwitchBranches
                  ? 'hover:bg-surface-elevated cursor-pointer'
                  : 'cursor-default'
              }`}
            >
              <MapPin className="h-4 w-4 text-brand-hover dark:text-brand shrink-0" />
              <div className="min-w-0 leading-tight">
                <div className="text-xs sm:text-sm font-semibold text-content-primary truncate">
                  {activeBusiness.name}
                </div>
                <div className="text-[11px] text-content-secondary truncate flex items-center gap-1">
                  <span>{activeBranch.name}</span>
                  {!canSwitchBranches && (
                    <span className="hidden md:inline text-[10px] opacity-75">
                      · Assigned
                    </span>
                  )}
                </div>
              </div>
              {canSwitchBranches && (
                <ChevronDown
                  className={`h-3.5 w-3.5 text-content-secondary shrink-0 transition-transform ${
                    branchMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              )}
            </button>

            {branchMenuOpen && canSwitchBranches && (
              <div className="absolute left-0 top-full mt-1.5 w-64 bg-surface-card border border-line rounded-card shadow-lg p-1.5 z-50">
                <div className="px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-content-secondary">
                  Select Branch
                </div>
                {accessibleBranches.map((branch) => {
                  const selected = branch.id === activeBranch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => {
                        setActiveBranchId(branch.id);
                        setBranchMenuOpen(false);
                      }}
                      className={`w-full flex items-start justify-between gap-2 px-2.5 py-2 rounded-input text-left transition-colors ${
                        selected
                          ? 'bg-brand-light text-content-primary'
                          : 'hover:bg-surface-elevated text-content-primary'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{branch.name}</p>
                        <p className="text-[11px] text-content-secondary truncate">
                          {branch.address}
                        </p>
                      </div>
                      {selected && (
                        <span className="h-2 w-2 rounded-full bg-brand mt-1.5 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right section: Global Search, Notifications, Settings, Theme, Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Desktop/Tablet Global Search */}
          <div ref={searchRef} className="relative hidden md:block w-56 lg:w-72">
            <Search className="h-4 w-4 text-content-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder={
                role === 'employee'
                  ? 'Search my tokens...'
                  : 'Search tokens, customers, staff...'
              }
              aria-label="Global search"
              className="w-full pl-9 pr-3 py-1.5 text-sm rounded-input bg-surface-bg border border-line text-content-primary placeholder:text-content-secondary/70 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand transition-colors"
            />
            {searchFocused && searchQuery.trim() && (
              <div className="absolute right-0 top-full mt-1.5 w-80 bg-surface-card border border-line rounded-card shadow-lg p-1.5 z-50">
                {searchResults.length === 0 ? (
                  <p className="px-3 py-4 text-xs text-center text-content-secondary">
                    No matching results for &ldquo;{searchQuery}&rdquo;
                  </p>
                ) : (
                  <div className="max-h-72 overflow-y-auto divide-y divide-line/60">
                    {searchResults.map((res) => (
                      <button
                        key={res.id}
                        type="button"
                        onClick={() => {
                          navigate(res.path);
                          setSearchFocused(false);
                          setSearchQuery('');
                        }}
                        className="w-full flex flex-col items-start px-3 py-2 text-left hover:bg-surface-elevated rounded-input transition-colors"
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-hover dark:text-brand">
                          {res.category}
                        </span>
                        <span className="text-xs font-medium text-content-primary">
                          {res.title}
                        </span>
                        <span className="text-[11px] text-content-secondary">
                          {res.subtitle}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Search toggle */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-input text-content-secondary hover:text-content-primary hover:bg-surface-elevated transition-colors"
            aria-label="Toggle search"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-input text-content-secondary hover:text-content-primary hover:bg-surface-elevated transition-colors"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* Notifications */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative p-2 rounded-input text-content-secondary hover:text-content-primary hover:bg-surface-elevated transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-surface-card" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-80 bg-surface-card border border-line rounded-card shadow-lg overflow-hidden z-50">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-line">
                  <span className="text-xs font-semibold text-content-primary">
                    Notifications ({unreadCount} unread)
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-medium text-brand-hover dark:text-brand hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-line">
                  {roleNotifications.length === 0 ? (
                    <p className="p-4 text-xs text-center text-content-secondary">
                      No notifications
                    </p>
                  ) : (
                    roleNotifications.map((n) => (
                      <div
                        key={n.id}
                        className={`px-4 py-3 ${!n.read ? 'bg-brand-light/25' : ''}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-content-primary">
                            {n.title}
                          </span>
                          <span className="text-[10px] text-content-secondary">{n.time}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-content-secondary">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Settings Icon (Owner & Manager only) */}
          {role !== 'employee' && (
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className={`p-2 rounded-input transition-colors ${
                location.pathname === '/settings'
                  ? 'bg-brand-light text-content-primary'
                  : 'text-content-secondary hover:text-content-primary hover:bg-surface-elevated'
              }`}
              aria-label="Shop Settings"
              title="Shop Settings"
            >
              <Settings className="h-4 w-4" />
            </button>
          )}

          {/* Profile Avatar & Dropdown */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-input hover:bg-surface-elevated transition-colors"
              aria-expanded={profileOpen}
              aria-label="User profile menu"
            >
              <div className="h-8 w-8 rounded-full bg-brand text-white text-xs font-semibold flex items-center justify-center">
                {currentUser?.avatarInitials || 'U'}
              </div>
              <div className="hidden lg:block text-left leading-tight">
                <div className="text-xs font-semibold text-content-primary">
                  {currentUser?.name}
                </div>
                <div className="text-[11px] text-content-secondary capitalize">
                  {currentUser?.role}
                </div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-content-secondary hidden sm:block" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-56 bg-surface-card border border-line rounded-card shadow-lg p-1.5 z-50">
                <div className="px-3 py-2 border-b border-line mb-1">
                  <p className="text-xs font-semibold text-content-primary">
                    {currentUser?.name}
                  </p>
                  <p className="text-[11px] text-content-secondary truncate">
                    {currentUser?.email}
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-brand-light text-content-primary capitalize">
                    {currentUser?.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    resetDemoState();
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-input text-xs text-content-secondary hover:text-content-primary hover:bg-surface-elevated transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset mock data</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/login', { replace: true });
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-input text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile expandable search bar */}
      {mobileSearchOpen && (
        <div className="md:hidden px-3 pb-3 border-t border-line pt-2 bg-surface-card">
          <div className="relative">
            <Search className="h-4 w-4 text-content-secondary absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                role === 'employee'
                  ? 'Search my tokens...'
                  : 'Search tokens, customers, staff...'
              }
              className="w-full pl-9 pr-8 py-2 text-sm rounded-input bg-surface-bg border border-line text-content-primary focus:outline-none focus:ring-2 focus:ring-brand/50"
            />
            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen(false);
                setSearchQuery('');
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-content-secondary"
              aria-label="Close search"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {searchQuery.trim() && (
            <div className="mt-2 max-h-56 overflow-y-auto divide-y divide-line rounded-input border border-line bg-surface-bg">
              {searchResults.length === 0 ? (
                <p className="p-3 text-xs text-content-secondary text-center">
                  No results found
                </p>
              ) : (
                searchResults.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      navigate(res.path);
                      setMobileSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="w-full flex flex-col items-start px-3 py-2 text-left"
                  >
                    <span className="text-[10px] font-semibold uppercase text-brand-hover dark:text-brand">
                      {res.category}
                    </span>
                    <span className="text-xs font-medium text-content-primary">{res.title}</span>
                    <span className="text-[11px] text-content-secondary">{res.subtitle}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
};
