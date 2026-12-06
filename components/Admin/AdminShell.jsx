'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  PackagePlus,
  ExternalLink,
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  MessageSquareHeart,
  Inbox,
  TicketPercent,
  Users,
} from 'lucide-react';

export default function AdminShell({
  title = 'Dashboard',
  subtitle,
  userEmail,
  onLogout,
  headerActions,
  children,
}) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileOpen]);

  const navItems = [
    {
      label: 'Orders Dashboard',
      href: '/admin',
      icon: LayoutDashboard,
      active: pathname === '/admin',
    },
    {
      label: 'Products & Inventory',
      href: '/AddProduct',
      icon: PackagePlus,
      active: pathname === '/AddProduct',
    },
    {
      label: 'Customers',
      href: '/admin/customers',
      icon: Users,
      active: pathname === '/admin/customers',
    },
    {
      label: 'Coupons',
      href: '/admin/coupons',
      icon: TicketPercent,
      active: pathname === '/admin/coupons',
    },
    {
      label: 'Reviews',
      href: '/admin/reviews',
      icon: MessageSquareHeart,
      active: pathname === '/admin/reviews',
    },
    {
      label: 'Messages',
      href: '/admin/messages',
      icon: Inbox,
      active: pathname === '/admin/messages',
    },
  ];

  const userInitials = userEmail ? userEmail.slice(0, 2).toUpperCase() : 'AD';

  const renderSidebarInner = (mobile = false) => {
    const collapsed = !mobile && isCollapsed;

    return (
      <div className="flex flex-col h-full bg-[#0F2419] text-emerald-50 select-none">
        {/* Brand Header */}
        <div
          className={`h-16 flex items-center border-b border-white/10 px-4 ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          <Link
            href="/admin"
            onClick={() => mobile && setIsMobileOpen(false)}
            className="flex items-center gap-3 min-w-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <span className="block font-bold text-white text-base leading-tight truncate">
                  দেশি<span className="text-amber-400">আম</span>
                </span>
                <span className="block text-[11px] text-emerald-300/70 font-medium">
                  Admin Console
                </span>
              </div>
            )}
          </Link>

          {mobile && (
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Close sidebar"
              className="p-2 rounded-lg text-emerald-200/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          <div>
            {!collapsed && (
              <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-emerald-300/50">
                Management
              </p>
            )}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => mobile && setIsMobileOpen(false)}
                    title={collapsed ? item.label : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      collapsed ? 'justify-center' : ''
                    } ${
                      item.active
                        ? 'bg-orange-600 text-white shadow-sm shadow-black/20'
                        : 'text-emerald-100/75 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div>
            {!collapsed && (
              <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-emerald-300/50">
                Storefront
              </p>
            )}
            <Link
              href="/"
              onClick={() => mobile && setIsMobileOpen(false)}
              title={collapsed ? 'View Live Store' : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-emerald-100/75 hover:text-white hover:bg-white/10 transition-colors ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              <ExternalLink className="w-5 h-5 shrink-0" />
              {!collapsed && <span className="truncate">View Live Store</span>}
            </Link>
          </div>
        </div>

        {/* Footer / User & Collapse */}
        <div className="p-3 border-t border-white/10 space-y-2">
          {!mobile && (
            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className={`flex items-center gap-3 w-full px-3 py-2 rounded-xl text-xs font-medium text-emerald-200/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4 shrink-0" />
              ) : (
                <>
                  <PanelLeftClose className="w-4 h-4 shrink-0" />
                  <span>Collapse Sidebar</span>
                </>
              )}
            </button>
          )}

          {!collapsed && userEmail && (
            <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/10">
              <p className="text-[11px] text-emerald-300/60 font-medium">Signed in as</p>
              <p className="text-xs font-semibold text-white truncate">{userEmail}</p>
            </div>
          )}

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              title={collapsed ? 'Sign Out' : undefined}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-300 hover:text-white hover:bg-rose-500/20 transition-colors cursor-pointer ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              <LogOut className="w-5 h-5 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 transition-all duration-200 ${
          isCollapsed ? 'lg:w-20' : 'lg:w-64'
        }`}
      >
        {renderSidebarInner(false)}
      </aside>

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setIsMobileOpen(false)}
        />
        <aside
          id="mobile-sidebar"
          className={`fixed top-0 left-0 bottom-0 w-72 max-w-[85vw] z-50 transition-transform duration-200 ease-out shadow-2xl ${
            isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {renderSidebarInner(true)}
        </aside>
      </div>

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        {/* Top Header */}
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              id="sidebar-toggle"
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">{title}</h1>
              {subtitle && (
                <p className="text-xs text-slate-500 truncate hidden sm:block">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {headerActions}
            <div className="w-9 h-9 rounded-xl bg-[#132A1E] text-white flex items-center justify-center text-xs font-bold shadow-xs">
              {userInitials}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
