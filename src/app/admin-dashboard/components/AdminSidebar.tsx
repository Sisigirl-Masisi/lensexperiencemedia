'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Camera,
  LayoutDashboard,
  Images,
  Star,
  Package,
  Handshake,
  Calendar,
  MessageSquare,
  Info,
  Heart,
  Phone,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useOverview } from '../useOverview';

const navGroups = [
  {
    id: 'group-main',
    label: 'Overview',
    items: [
      { id: 'nav-dashboard', label: 'Dashboard', href: '/admin-dashboard', icon: LayoutDashboard, badge: null },
    ],
  },
  {
    id: 'group-content',
    label: 'Content',
    items: [
      { id: 'nav-portfolio', label: 'Portfolio', href: '/admin-dashboard/portfolio', icon: Images, badge: null },
      { id: 'nav-services', label: 'Services', href: '/admin-dashboard/services', icon: Camera, badge: null },
      { id: 'nav-packages', label: 'Packages', href: '/admin-dashboard/packages', icon: Package, badge: null },
      { id: 'nav-testimonials', label: 'Testimonials', href: '/admin-dashboard/testimonials', icon: Star, badge: null },
      { id: 'nav-collaborations', label: 'Collaborations', href: '/admin-dashboard/collaborations', icon: Handshake, badge: null },
      { id: 'nav-events', label: 'Events', href: '/admin-dashboard/events', icon: Calendar, badge: null },
    ],
  },
  {
    id: 'group-business',
    label: 'Business',
    items: [
      { id: 'nav-bookings', label: 'Booking Requests', href: '/admin-dashboard/bookings', icon: MessageSquare, badge: 4 },
      { id: 'nav-about', label: 'About', href: '/admin-dashboard/about', icon: Info, badge: null },
      { id: 'nav-reezy', label: 'Reezy Tribute', href: '/admin-dashboard/reezy', icon: Heart, badge: null },
      { id: 'nav-contact', label: 'Contact Info', href: '/admin-dashboard/contact', icon: Phone, badge: null },
    ],
  },
];

// Pages that exist so far. Add a link here as each new admin page is built;
// the rest show as "Soon" instead of leading to a 404.
const LIVE_PAGES = ['/admin-dashboard', '/admin-dashboard/portfolio', '/admin-dashboard/bookings'];

export default function AdminSidebar() {
  const { data } = useOverview();
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={`relative flex flex-col bg-card border-r border-border transition-all duration-300 ease-in-out shrink-0 ${
        collapsed ? 'w-16' : 'w-60'
      }`}
      style={{ minHeight: '100vh' }}
    >
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-border ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center shrink-0">
          <Camera size={15} className="text-primary-foreground" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-xs font-700 text-foreground leading-tight truncate">
              Lens Experience
            </p>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        )}
      </div>
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {navGroups?.map((group) => (
          <div key={group?.id} className="mb-5">
            {!collapsed && (
              <p className="px-3 mb-1.5 text-xs font-600 tracking-widest uppercase text-muted-foreground/60">
                {group?.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group?.items?.map((item) => {
                const isActive = pathname === item?.href;
                const live = LIVE_PAGES.includes(item.href);
                const badge =
                  item.id === 'nav-bookings' ? (data && data.bookingsUnread > 0 ? data.bookingsUnread : null) : null;
                const layout = `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 relative ${
                  collapsed ? 'justify-center' : ''
                }`;
                return (
                  <li key={item?.id}>
                    {live ? (
                      <Link
                        href={item.href}
                        className={`sidebar-item transition-all duration-200 group ${layout} ${
                          isActive ? 'sidebar-item-active' : 'text-muted-foreground'
                        }`}
                        title={collapsed ? item?.label : undefined}
                      >
                        <item.icon size={17} className="shrink-0" />
                        {!collapsed && (
                          <>
                            <span className="truncate">{item?.label}</span>
                            {badge && (
                              <span className="ml-auto flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-700">
                                {badge}
                              </span>
                            )}
                          </>
                        )}
                        {collapsed && badge && (
                          <span
                            className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-amber-500 text-primary-foreground flex items-center justify-center font-700"
                            style={{ fontSize: '9px' }}
                          >
                            {badge}
                          </span>
                        )}
                      </Link>
                    ) : (
                      <div
                        className={`${layout} text-muted-foreground/40 cursor-not-allowed`}
                        title={`${item.label} - coming soon`}
                        aria-disabled="true"
                      >
                        <item.icon size={17} className="shrink-0" />
                        {!collapsed && (
                          <>
                            <span className="truncate">{item?.label}</span>
                            <span className="ml-auto text-[10px] uppercase tracking-wide">Soon</span>
                          </>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      {/* Bottom */}
      <div className="border-t border-border p-2 space-y-1">
        <Link
          href="/"
          className={`sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-500 text-muted-foreground ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'View Public Site' : undefined}
        >
          <ExternalLink size={15} className="shrink-0" />
          {!collapsed && <span>View Public Site</span>}
        </Link>
        {/* Plain <a>, not <Link>: a prefetch must never trigger the sign-out */}
        <a
          href="/admin-logout"
          className={`sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-500 text-muted-foreground ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Sign out' : undefined}
        >
          <LogOut size={15} className="shrink-0" />
          {!collapsed && <span>Sign out</span>}
        </a>
      </div>
      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/40 transition-all duration-200 z-10"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}