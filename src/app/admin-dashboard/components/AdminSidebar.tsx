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
  Settings,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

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

export default function AdminSidebar() {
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
                return (
                  <li key={item?.id}>
                    <Link
                      href={item?.href}
                      className={`sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-500 transition-all duration-200 relative group ${
                        isActive
                          ? 'sidebar-item-active' :'text-muted-foreground'
                      } ${collapsed ? 'justify-center' : ''}`}
                      title={collapsed ? item?.label : undefined}
                    >
                      <item.icon size={17} className="shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="truncate">{item?.label}</span>
                          {item?.badge && (
                            <span className="ml-auto flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-700">
                              {item?.badge}
                            </span>
                          )}
                        </>
                      )}
                      {collapsed && item?.badge && (
                        <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-amber-500 text-primary-foreground text-xs flex items-center justify-center font-700" style={{ fontSize: '9px' }}>
                          {item?.badge}
                        </span>
                      )}
                    </Link>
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
        <Link
          href="/admin-dashboard/settings"
          className={`sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-500 text-muted-foreground ${collapsed ? 'justify-center' : ''}`}
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings size={15} className="shrink-0" />
          {!collapsed && <span>Settings</span>}
        </Link>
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