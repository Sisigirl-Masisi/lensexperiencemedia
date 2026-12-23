'use client';

import React from 'react';
import { Bell, Search } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';

export default function AdminTopbar() {
  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-6 xl:px-8 shrink-0">
      {/* Search */}
      <div className="flex items-center gap-2.5 bg-input border border-border rounded-lg px-3 py-2 w-64 xl:w-80">
        <Search size={14} className="text-muted-foreground shrink-0" />
        <input
          type="search"
          placeholder="Search bookings, clients..."
          className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-full"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/40 transition-all duration-200">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2.5 cursor-pointer group">
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-border group-hover:border-gold/40 transition-colors">
            <AppImage
              src="/assets/images/IMG-20260709-WA0024-1783604456241.jpg"
              alt="Administrator profile photo"
              width={32}
              height={32}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-600 text-foreground leading-tight">Admin</p>
            <p className="text-xs text-muted-foreground">Lens Experience</p>
          </div>
        </div>
      </div>
    </header>
  );
}